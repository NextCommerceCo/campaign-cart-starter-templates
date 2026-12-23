import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const init = require.resolve('next-campaign-page-kit/lib/actions/init.js');
const context = readFileSync(join(root, 'docs/campaign-page-kit-template-context.md'), 'utf8');
const targets = {
  codex: 'AGENTS.md',
  claude: 'CLAUDE.md',
  cursor: '.cursor/rules/campaign-page-kit.mdc',
  copilot: '.github/copilot-instructions.md',
};

test('the project guide works away from the starter checkout and links to real reference sections', () => {
  assert.doesNotMatch(context, /CLAUDE\.md|AGENTS\.md|--ai-context|\.cursor\/rules|copilot-instructions/i);
  const links = [...context.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);
  assert.ok(links.includes('https://developers.nextcommerce.com/docs/agent-setup'));
  assert.ok(links.includes('https://developers.nextcommerce.com/agent-setup/prompt.md'));
  const reference = 'https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/';
  assert.ok(links.some(link => link.startsWith(reference + 'campaign-page-kit-reference.md#')));
  for (const link of links) {
    assert.equal(new URL(link).protocol, 'https:', link);
    const prefix = [reference, 'https://raw.githubusercontent.com/NextCommerceCo/campaign-cart-starter-templates/main/docs/']
      .find(base => link.startsWith(base));
    if (!prefix) continue;
    const [file, anchor] = link.slice(prefix.length).split('#');
    const source = readFileSync(join(root, 'docs', file), 'utf8');
    if (anchor) {
      // The guide targets simple headings such as "Page frontmatter".
      const headings = [...source.matchAll(/^##+ (.+)$/gm)].map(m => m[1].toLowerCase().replaceAll(' ', '-'));
      assert.ok(headings.includes(anchor), 'Missing heading for ' + link);
    }
  }
});

test('campaign-init writes only the chosen short guide and preserves hand edits on request', t => {
  const parent = mkdtempSync(join(tmpdir(), 'starter-context-'));
  t.after(() => rmSync(parent, { recursive: true, force: true }));
  // Use the installed Page Kit and a local source to avoid registry and GitHub requests.
  for (const tool of [...Object.keys(targets), 'none']) {
    const project = join(parent, tool);
    mkdirSync(join(project, '_data'), { recursive: true });
    writeFileSync(join(project, 'package.json'), '{}');
    writeFileSync(join(project, '_data/template-sources.json'), JSON.stringify({
      sources: { starter: { type: 'local', path: root } },
    }));
    const scaffold = (slug, ...flags) => execFileSync(process.execPath, [
      init, '--non-interactive', '--json', '--source', 'starter', '--template', 'apollo',
      '--slug', slug, '--name', 'Starter preview', '--ai-context', tool, ...flags,
    ], { cwd: project });
    scaffold('summer');
    for (const [agent, file] of Object.entries(targets)) {
      const path = join(project, file);
      assert.equal(existsSync(path), tool === agent, `${tool} → ${file}`);
      if (tool !== agent) continue;
      const guide = readFileSync(path, 'utf8');
      assert.ok(guide.endsWith(context), file + ' must contain the upstream guide');
      assert.ok(guide.trim().split(/\s+/).length < 800, file + ' exceeds the installed context budget');
      if (tool === 'codex') {
        writeFileSync(path, 'Project instructions');
        scaffold('winter', '--keep-ai-context');
        assert.equal(readFileSync(path, 'utf8'), 'Project instructions');
      }
    }
  }
});
