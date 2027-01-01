// Self-check: the skill file has valid frontmatter and the one command it exists for.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const text = readFileSync(new URL('./keep-awake/SKILL.md', import.meta.url), 'utf8');
const fm = /^---\n([\s\S]*?)\n---\n/.exec(text.replace(/\r\n/g, '\n'));
assert.ok(fm, 'frontmatter block missing');
assert.match(fm[1], /^name: keep-awake$/m);
assert.match(fm[1], /^description: .{20,1024}$/m);
assert.match(fm[1], /^allowed-tools:\n  - Bash\n  - TaskStop$/m);
assert.match(text, /run_in_background: true/);
assert.match(text, /^sleep 604800$/m);
assert.match(text, /\*\*Keep computer awake\*\*/, 'the reminder about computer sleep is missing');
assert.match(text, /stop the old one with `TaskStop`/);
console.log('keep-awake skill: OK');
