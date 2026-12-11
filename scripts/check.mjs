// Validates every manifest in this repository. No dependencies: node scripts/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const URL = 'https://api.contentflow.click/mcp';
const problems = [];
const json = (p) => {
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch (e) { problems.push(`${p}: ${e.message}`); return {}; }
};

const claude = json('plugin/.claude-plugin/plugin.json');
const codex = json('.codex-plugin/plugin.json');
const cursor = json('.cursor-plugin/plugin.json');
const gemini = json('gemini-extension.json');
const server = json('server.json');
const market = json('.claude-plugin/marketplace.json');
const version = codex.version;
// The Claude plugin is versioned on its own (the directory re-reviews each version).
if (market.plugins?.[0]?.version !== claude.version) problems.push('marketplace: version differs from plugin/.claude-plugin/plugin.json');

for (const [p, m] of [['.codex-plugin/plugin.json', codex], ['.cursor-plugin/plugin.json', cursor], ['gemini-extension.json', gemini], ['server.json', server]]) {
  if (m.version !== version) problems.push(`${p}: version ${m.version} is not ${version}`);
}
for (const [p, m] of [['plugin/.claude-plugin/plugin.json', claude], ['.codex-plugin/plugin.json', codex], ['.cursor-plugin/plugin.json', cursor], ['gemini-extension.json', gemini]]) {
  if (m.name !== 'contentflow') problems.push(`${p}: name must be contentflow`);
  if (!m.description) problems.push(`${p}: no description`);
}
if (!/^[a-z0-9-]{1,64}$/.test(claude.name || '')) problems.push('claude plugin name');
if (!claude.license) problems.push('plugin/.claude-plugin/plugin.json: no license');
if (market.plugins?.[0]?.source !== './plugin') problems.push('marketplace: plugin source must be ./plugin');
// The Claude plugin folder is a copy of the shared skills and connector: keep them identical.
if (readFileSync('plugin/.mcp.json', 'utf8') !== readFileSync('.mcp.json', 'utf8')) problems.push('plugin/.mcp.json differs from .mcp.json');
for (const d of readdirSync('skills')) if (readFileSync(join('plugin/skills', d, 'SKILL.md'), 'utf8') !== readFileSync(join('skills', d, 'SKILL.md'), 'utf8')) problems.push(`plugin/skills/${d} differs from skills/${d}`);
for (const p of ['.mcp.json', 'mcp.json']) if (json(p).mcpServers?.contentflow?.url !== URL) problems.push(`${p}: contentflow url`);
if (gemini.mcpServers?.contentflow?.httpUrl !== URL) problems.push('gemini-extension.json: httpUrl');
if (server.remotes?.[0]?.url !== URL || server.remotes?.[0]?.type !== 'streamable-http') problems.push('server.json: remote');
if ((server.description || '').length > 100) problems.push('server.json: description over 100 characters');
if (!/^io\.github\.ContentflowSystem\//.test(server.name || '')) problems.push('server.json: name namespace');

// Skills: one folder each with SKILL.md whose front matter names the folder.
const skills = readdirSync('skills').filter((d) => statSync(join('skills', d)).isDirectory());
if (skills.length < 6) problems.push(`only ${skills.length} skills`);
for (const d of skills) {
  const f = join('skills', d, 'SKILL.md');
  if (!existsSync(f)) { problems.push(`${f} missing`); continue; }
  const m = readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) { problems.push(`${f}: no front matter`); continue; }
  if (!new RegExp(`^name: ${d}$`, 'm').test(m[1])) problems.push(`${f}: name must be ${d}`);
  if (!/^description: .{20,1024}$/m.test(m[1])) problems.push(`${f}: description`);
  if (!readFileSync('GEMINI.md', 'utf8').includes(`skills/${d}/SKILL.md`)) problems.push(`GEMINI.md does not list ${d}`);
}

// Claude plugin directory rules: small files, no binaries other than images.
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  if (n === '.git') return [];
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk('.');
// The directory accepts only Markdown, JSON and images inside the plugin folder.
for (const f of walk('plugin')) if (!/\.(md|json)$/.test(f)) problems.push(`plugin folder: ${f} is not md or json (the Claude directory refuses images it cannot check)`);

if (files.length > 512) problems.push('more than 512 files');
for (const f of files) {
  if (statSync(f).size > 256 * 1024) problems.push(`${f}: over 256 KiB`);
  if (/\.(exe|dll|so|dylib|bin|zip|tgz|jar)$/i.test(f)) problems.push(`${f}: binary`);
}

// Microsoft 365 package.
const ms = 'microsoft/appPackage';
const agent = json(`${ms}/declarativeAgent.json`);
const plugin = json(`${ms}/ai-plugin.json`);
const tools = json(`${ms}/mcp-tools.json`).tools || [];
const rt = plugin.runtimes?.[0];
if (rt?.type !== 'RemoteMCPServer' || rt?.spec?.url !== URL) problems.push('ai-plugin.json: runtime');
const names = new Set(tools.map((t) => t.name));
for (const f of plugin.functions || []) if (!names.has(f.name)) problems.push(`ai-plugin.json: ${f.name} not in mcp-tools.json`);
if (json(`${ms}/manifest.json`).version !== version) problems.push('manifest.json: version');
if (!agent.instructions) problems.push('declarativeAgent.json: instructions');

for (const [k, v] of Object.entries(codex.interface ?? {})) {
  if (/URL$/.test(k) && !/^https:\/\/[^\s@]+$/.test(String(v))) problems.push(`.codex-plugin: interface.${k} must be an https URL`);
}
// ChatGPT directory categories (developers.openai.com/plugins/deploy/submission-errors, plugin_category_unknown).
const OPENAI_CATEGORIES = ['Productivity', 'Creativity', 'Developer Tools', 'Business & Operations', 'Data & Analytics', 'Communication', 'Education & Research', 'Security', 'Finance', 'Healthcare', 'Travel', 'Entertainment', 'Other'];
if (!OPENAI_CATEGORIES.includes(codex.interface?.category)) problems.push(`.codex-plugin: category ${codex.interface?.category} is not an OpenAI category`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`ok: version ${version}, ${skills.length} skills, ${tools.length} Microsoft tools, ${files.length} files`);
