import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../.claude/hooks/guard-bash.mjs';

const blocked = {
  'vercel deploy --prod': 'prod-deploy',
  'npx vercel --prod --yes': 'prod-deploy',
  'vercel promote dpl_123': 'prod-deploy',
  'npx prisma migrate reset --force': 'db-destroy',
  'psql -c "DROP TABLE users"': 'db-destroy',
  'npx prisma migrate deploy': 'prod-migrate',
  'git push -f origin main': 'force-push',
};
const allowed = ['vercel deploy', 'npx prisma migrate dev', 'git push origin feat/x', 'npm test', 'echo "--prod 옵션 설명"'];

for (const [cmd, id] of Object.entries(blocked))
  test(`막아야 함: ${cmd}`, () => assert.equal(check(cmd)?.id, id));
for (const cmd of allowed)
  test(`통과해야 함: ${cmd}`, () => assert.equal(check(cmd), null));
