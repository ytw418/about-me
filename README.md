# 윤성준

**문제를 찾고, 만들고, 내보낸 뒤 숫자로 다시 고치는 5년차 프로덕트 개발자입니다.**

회사에서는 AI 계약 서비스의 프론트엔드를 만들고, 퇴근하면 제 서비스를 기획부터 서버, 앱, 운영까지 혼자 합니다. 아래 세 개는 모두 제가 만들어 지금 돌아가고 있는 것들입니다.

📄 [포트폴리오 PDF](pdf-portfolio/%EC%9C%A4%EC%84%B1%EC%A4%80_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf) · 📋 [상세 이력서](RESUME.md) · ✍️ [브리디 네이버 블로그](https://blog.naver.com/bredy_team) · ✉️ `ytw418@naver.com`

- **[브리디](#브리디)**: 반려생물 분양, 경매, 커뮤니티 서비스. App Store와 Google Play에 출시했습니다.<br>[bredy.app](https://bredy.app) · [브리디 개발일지](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=24)
- **[다이브](#다이브)**: 약속을 기억하는 AI 캐릭터 채팅. 첫 커밋 뒤 사흘 만에 웹으로 열었습니다.<br>[웹에서 써 보기](https://dive-six-ashen.vercel.app/) · [다이브 개발일지](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=37)
- **[앨리스](#앨리스)**: 제 일을 기억하고 코드 초안까지 올리는 개인 AI 비서입니다.<br>[앨리스를 만든 이야기](https://blog.naver.com/bredy_team/224530067357)

<br>

## 브리디

**동물을 키우는 사람들이 사진을 올리고, 분양하고, 경매하는 서비스입니다.**

[웹](https://bredy.app) · [App Store](https://apps.apple.com/kr/app/id6822154153) · [Google Play](https://play.google.com/store/apps/details?id=app.bredy.mobile) · [네이버 블로그](https://blog.naver.com/bredy_team) · [개발일지](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=24) · [인스타그램](https://www.instagram.com/bredy_breeder/)

<table>
  <tr>
    <td width="25%"><img src="assets/bredy/now-home.jpg" alt="브리디 홈 화면" /></td>
    <td width="25%"><img src="assets/bredy/now-products.jpg" alt="브리디 분양 목록 화면" /></td>
    <td width="25%"><img src="assets/bredy/bredy-adoption-map.jpg" alt="보호소와 실종 제보를 모은 지도 화면" /></td>
    <td width="25%"><img src="assets/bredy/bredy-village-3d.jpg" alt="Three.js로 만든 3D 무지개마을 화면" /></td>
  </tr>
  <tr>
    <td align="center">홈</td>
    <td align="center">분양과 경매</td>
    <td align="center">유기동물 지도</td>
    <td align="center">3D 무지개마을</td>
  </tr>
</table>

2023년에 시작해 2026년 10월 20일 두 스토어에 냈습니다. 하루 웹 방문자는 11명에서 최고 590명, 앱 하루 이용자는 최고 145명(평소 70~107명)까지 갔습니다. 큰 숫자는 아니지만, 실제 사용자가 있어서 아래 같은 문제를 직접 겪고 풀었습니다.

### 글을 고칠 때마다 DB 연결이 하나씩 묶였습니다

- **문제:** 어느 날 요청이 줄줄이 실패했습니다. 글을 고치면 서버가 상세 화면을 다시 만들었는데, 응답이 나간 뒤 함수가 멈추면서 열려 있던 DB 트랜잭션이 연결을 쥐고 놓지 않았습니다.
- **판단:** 연결 수를 늘리는 대신 원인을 없앴습니다. 서버가 상세 화면을 미리 다시 만들지 않게 했습니다.
- **결과:** 글을 고치면 CDN에서 그 글만 비우고, 다음에 여는 사람이 있을 때 한 번 그립니다.

<img src="assets/diagrams/bredy.png" alt="브리디 구조: 이용자의 요청은 CDN이 먼저 답하고, 없을 때만 Next.js 서버와 PostgreSQL로 간다. 글을 고치면 그 글의 캐시 태그만 비운다" width="100%" />

### 빠르게 하려고 쓴 캐시가 더 비쌌습니다

- **문제:** Vercel Pro 첫 청구 기간에 두 서비스 사용료가 128.49달러 나왔습니다.
- **판단:** 페이지 하나씩 값을 재 봤습니다. 상세 화면을 한 번 저장하는 값이 새로 그리는 값의 9~20배였습니다. 자주 바뀌고 가끔 열리는 상세는 저장을 그만두고, 홈과 랭킹처럼 여럿이 같은 화면을 보는 곳에만 남겼습니다.
- **버린 대안:** Cloudflare로 옮기면 더 쌌지만, 직접 재 보니 KT 인터넷에서 쓰기 어려울 만큼 느렸습니다. 사용자가 한국에 있으니 옮기지 않았습니다.
- **결과:** 25일에 790번 돌던 미리보기 빌드도 없앴고, 이 과정을 [vercel-cost-diet](https://github.com/ytw418/vercel-cost-diet)로 공개했습니다.

### 홈을 고치기 전에 숫자부터 의심했습니다

- **문제:** 홈에 온 사람 중 글을 연 사람이 28%, 좋아요나 댓글을 남긴 사람은 8%였습니다.
- **판단:** 그런데 같은 화면의 이벤트는 21세션, 페이지뷰는 3세션이었습니다. 틀린 숫자로 고치면 안 되니 계측 오류 4건부터 잡았습니다. 그다음 목표를 40%와 15%로 정하고, 분양과 경매로 가는 사람이 10% 넘게 줄면 안 된다는 선도 함께 정했습니다.
- **지금:** 동물 사진과 인기글을 위로 올렸습니다. 개편 효과는 아직 결론 내지 않았습니다.

<sub>Next.js 16 · React Native(Expo) · TypeScript · Prisma · PostgreSQL · Three.js · PostHog · Sentry · Vercel</sub>

<br>

## 다이브

**한 약속을 기억하고, 만난 날의 일기를 쓰는 AI 캐릭터와 대화하는 앱입니다.**

[웹에서 써 보기](https://dive-six-ashen.vercel.app/) · [로그인 없이 해 보는 로판 테스트](https://rofan-test.vercel.app/rofan/) · [개발일지](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=37) · [설계 이야기](https://blog.naver.com/bredy_team/224529997731)

<table>
  <tr>
    <td width="25%"><img src="assets/dive/chat.jpg" alt="다이브 대화 화면" /></td>
    <td width="25%"><img src="assets/dive/promise.jpg" alt="약속을 기억할지 물어보는 화면" /></td>
    <td width="25%"><img src="assets/dive/mind.jpg" alt="캐릭터의 마음이 달라진 과정을 보여 주는 화면" /></td>
    <td width="25%"><img src="assets/dive/diary.jpg" alt="캐릭터가 쓴 일기 화면" /></td>
  </tr>
</table>

2026년 12월 23일에 첫 커밋을 했고 사흘 만에 웹으로 열었습니다. iOS, Android, 웹이 한 코드로 돌아갑니다. 스토어 등록과 웹 결제 심사는 준비 중이고, 이용자는 아직 적습니다. 코드는 AI와 함께 썼고, 무엇을 만들지와 어디까지 믿을지는 제가 정했습니다.

### AI 채팅은 인기가 많을수록 돈이 나갑니다

- **문제:** 무료 대화 한 번마다 AI 비용이 듭니다. 몇 명이 몰아 쓰면 저녁에 처음 온 사람은 한마디도 못 할 수 있습니다.
- **판단:** 한 번에 다 막지 않고 덜 중요한 것부터 닫습니다. 답을 다시 뽑는 기능부터 멈추고, 많이 쓴 사람은 절약 모드로 바꾸고, 처음 온 사람의 몫은 따로 남깁니다.
- **결과:** AI를 부르기 전에 비용을 먼저 확인합니다. 대화가 끊기는 순간을 가장 뒤로 미뤘습니다.

<img src="assets/diagrams/dive.png" alt="다이브 구조: 한마디를 보내면 비용을 먼저 확인하고, 모델을 고른 뒤 답과 기억을 만든다" width="100%" />

### "답이 좋아졌다"를 느낌으로 정하지 않았습니다

- **문제:** 지시문을 고치면 어떤 답은 좋아지고 어떤 답은 나빠집니다. 몇 개만 읽어서는 알 수 없습니다.
- **판단:** 답 156개를 고치기 전과 뒤로 섞어 어느 쪽인지 모르게 채점했습니다. 심사자는 편집자와 작가 역할을 맡은 AI입니다.
- **결과:** 크게 잘못된 답이 편집자 기준 41개에서 5개, 작가 기준 42개에서 6개로 줄었습니다. 그래도 처음 정한 합격선에는 못 미쳐서 통과로 치지 않고 더 고쳤습니다.
- **모델 선택:** 같은 방법으로 48쌍을 비교하니 Sonnet이 7.90점, Haiku가 6.22점이었습니다. 대신 값이 20배입니다. 보통 대화는 Haiku로, 긴 답장과 비밀 일기는 Sonnet으로 나눴습니다.

### 결제는 브라우저의 말을 믿지 않습니다

- **문제:** 화면에서 "결제됐어요"라고 보내는 값은 누구나 바꿀 수 있습니다.
- **판단:** 서버가 결제사에 다시 물어 상점과 금액이 맞을 때만 지급합니다. 같은 알림이 두 번 와도 한 번만 주고, 환불하면 회수합니다.
- **결과:** 이런 경우를 포함해 자동 테스트 903개가 통과합니다. DB 규칙은 흉내 낸 가짜 대신 실제 Postgres 엔진으로 확인합니다.

<sub>Expo 58 · React Native · TypeScript · Supabase Edge Functions · PostgreSQL · Claude Haiku와 Sonnet · 포트원 V2 · Vitest</sub>

<br>

## 앨리스

**슬랙, 디스코드, 휴대폰 어디서 말을 걸어도 같은 기억으로 답하고, 코드를 고쳐 초안 PR까지 올리는 제 AI 비서입니다.**

[앨리스를 만든 이야기](https://blog.naver.com/bredy_team/224530067357)

<img src="assets/diagrams/alice.png" alt="앨리스 구조: 여러 창구에서 말을 걸면 앨리스가 작업장에서 초안 PR을 올리고 사람이 결정한다. 대화는 보관하고, 밤마다 정리해 사람이 승인한 것만 오래 기억한다" width="100%" />

제 컴퓨터에서 늘 켜져 있고, 지난 대화를 오래 기억하는 비서가 필요했습니다. 2026년 12월 23일부터 만들어 직접 쓰고 있습니다. 개인 대화가 들어 있어 저장소는 공개하지 않습니다.

### AI가 기억을 마음대로 늘리지 못하게 했습니다

- **문제:** AI가 한 번 잘못 기억하면 그다음 답이 계속 틀립니다.
- **판단:** 대화는 모두 보관하되, 오래 가는 기억은 제가 승인한 것만 남깁니다. 밤마다 겹치거나 낡은 기억을 찾아 고칠 것을 제안하고, 그것도 제가 승인해야 바뀝니다.

### 벡터 DB를 넣지 않았습니다

- **문제:** "그때 그 요금 얘기"처럼 뜻만 비슷한 말로는 지난 대화를 잘 못 찾았습니다. 60번 중 4번만 찾았습니다.
- **판단:** 보통은 벡터 DB를 붙입니다. 저는 먼저 검색어를 세 번 바꿔 찾게 해 봤고, 46번으로 늘었습니다. 관리할 시스템을 하나 더 두는 대신 SQLite 검색으로 충분하다고 봤습니다.
- **한계:** 검색어도 AI가 만든 작은 시험입니다. 대화가 많이 쌓이면 다시 잴 생각입니다.

### 코드는 맡겨도 결정은 맡기지 않습니다

- 따로 떼어 둔 작업 폴더에서 고치고 초안 PR까지만 올립니다. 머지, 배포, 결제, 삭제는 제가 합니다.
- 하다 멈춘 일이 있는지 30분마다 살핍니다. 바뀐 것이 없으면 AI를 부르지 않아 비용이 들지 않습니다.

<sub>Python 표준 라이브러리(외부 패키지 0개) · SQLite FTS5 · launchd · Claude Code</sub>

<br>

## 이렇게 일합니다

- **만들기 전에 묻습니다.** 나라면 이걸 쓸까, 이게 매출로 이어질까부터 생각합니다.
- **말로 한 약속은 자동 검사로 바꿉니다.** AI는 긴 대화에서 규칙을 잊습니다. 운영 배포는 제가 직접 말했을 때만 되고, 화면을 바꾼 PR은 캡처가 없으면 올라가지 않습니다.
- **만든 AI와 검사하는 AI를 나눕니다.** 만든 쪽이 자기 결과를 채점하지 않게 하고, 테스트와 실제 화면으로 확인합니다.
- **안 된 것도 적습니다.** 아직 모르는 결과는 모른다고 쓰고 다음에 잴 것을 정합니다.

<br>

## 회사에서 한 일

| 회사 | 기간 | 대표로 한 일 |
| :--- | :--- | :--- |
| **BHSN** | 2025.06 ~ 재직 중 | AI 계약 서비스 앨리비와 Cue. 광고 유입을 알 수 있는 가입을 0%에서 79%로 늘렸고, 계약서 비교 화면과 표준 계약서 템플릿을 만들었습니다 |
| **핀포인트** | 2023.08 ~ 2025.06 | 빌딩 관리 CMS. 화면마다 있던 모달을 3개로 합치고, 고객 문의 500건을 AI로 분석하는 기능을 만들었습니다 |
| **센슈얼모먼트** | 2022.06 ~ 2023.07 | 오디오 드라마 플링의 다국어 웹, 크리에이터 CMS, 백오피스. Next.js 버그를 찾아 [이슈로 알렸습니다](https://github.com/vercel/next.js/issues/49844) |
| **올맵** | 2021.04 ~ 2021.11 | 웹사이트와 하이브리드 앱 |

문제와 해결 과정까지 적은 전체 내용은 [상세 이력서](RESUME.md)에 있습니다.

<br>

## 연락처

`ytw418@naver.com` · [브리디 네이버 블로그](https://blog.naver.com/bredy_team) · [기술 블로그](https://ytw418.tistory.com) · [원티드](https://social.wanted.co.kr//community/profile/8xuyY3Btrdg33yd7Fbbfkt?utm_source=wanted&utm_medium=share)
