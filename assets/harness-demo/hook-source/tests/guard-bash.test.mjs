import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../.claude/hooks/guard-bash.mjs';

const blocked = {
  'vercel deploy --prod': 'prod-deploy',
  'npx vercel --prod --yes': 'prod-deploy',
  'vercel promote dpl_123': 'prod-deploy',
  'git push -f origin main': 'force-push',
  'git push --force origin main': 'force-push',
  'git push origin main --force': 'force-push',
};
const allowed = ['vercel deploy', 'git push origin main', 'git push -f origin feat/x', 'git push origin feat/x', 'npm test', 'echo "--prod 옵션 설명"'];

for (const [cmd, id] of Object.entries(blocked))
  test(`막아야 함: ${cmd}`, () => assert.equal(check(cmd)?.id, id));
for (const cmd of allowed)
  test(`통과해야 함: ${cmd}`, () => assert.equal(check(cmd), null));
