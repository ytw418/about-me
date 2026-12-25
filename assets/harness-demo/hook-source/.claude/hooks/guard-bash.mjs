#!/usr/bin/env node
// PreToolUse 가드 훅: 에이전트가 셸 명령을 실행하기 "직전"에 먼저 읽고,
// 사람 승인이 필요한 명령은 exit 2로 막는다. (stderr 내용이 에이전트에게 전달됨)
import { readFileSync } from 'node:fs';

export const RULES = [
  { id: 'prod-deploy', re: /\bvercel\b[^|;&]*\s--prod\b|\bvercel\s+promote\b|\beas\s+submit\b/,
    reason: '운영 배포는 사람이 승인합니다. 프리뷰 배포(vercel deploy)까지만 허용됩니다.' },
  { id: 'db-destroy', re: /\bprisma\s+(migrate\s+reset|db\s+push\b[^|;&]*--force-reset)|\bDROP\s+(TABLE|DATABASE)\b|\bTRUNCATE\b/i,
    reason: 'DB를 지우는 명령입니다. 운영·개발 DB 모두 차단됩니다.' },
  { id: 'prod-migrate', re: /\bprisma\s+migrate\s+deploy\b/,
    reason: '운영 DB 마이그레이션은 CI 파이프라인에서만 실행됩니다.' },
  { id: 'force-push', re: /\bgit\s+push\b[^|;&]*\s(-f|--force)\b[^|;&]*\b(main|master)\b/,
    reason: 'main 브랜치 강제 푸시는 금지입니다.' },
];

export function check(command = '') {
  for (const r of RULES) if (r.re.test(command)) return r;
  return null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const input = JSON.parse(readFileSync(0, 'utf8') || '{}');
  if (input.tool_name !== 'Bash') process.exit(0);
  const hit = check(input.tool_input?.command);
  if (hit) {
    console.error(`⛔ [guard:${hit.id}] ${hit.reason}`);
    process.exit(2); // 2 = 실행 차단
  }
  process.exit(0);
}
