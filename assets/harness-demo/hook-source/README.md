# 가드 훅 데모 소스

1분 데모 영상에 나온 검사 스크립트입니다. 실제 서비스에서 쓰는 훅을 데모용으로 줄여 다시 만든 예시라, 규칙은 실제와 다릅니다.

- `.claude/settings.json`: Claude Code가 Bash 명령을 실행하기 직전에 훅을 부르도록 설정
- `.claude/hooks/guard-bash.mjs`: 운영 배포와 main 강제 푸시를 exit 2로 막음
- `tests/guard-bash.test.mjs`: 막아야 할 명령 6개, 통과해야 할 명령 6개 (`node --test tests/`)
- `bin/vercel`: 데모용 가짜 vercel CLI (실제 배포 안 함)
