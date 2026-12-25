# 윤성준

원래는 프론트엔드 개발자인데(5년차), 요즘은 그냥 프로덕트 개발자라고 소개합니다.

회사에서는 AI 계약 서비스를 만들고, 퇴근하면 제 서비스를 만듭니다. 기획부터 화면, 서버, 앱 출시, 운영까지 혼자 하다 보니 별일을 다 겪습니다. 그중에 이야기할 만한 것만 짧게 적었습니다. 자세한 과정은 접어 두었으니 궁금한 것만 펼쳐 보세요.

[포트폴리오 PDF](pdf-portfolio/%EC%9C%A4%EC%84%B1%EC%A4%80_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf) · [상세 이력서](RESUME.md) · [브리디 네이버 블로그](https://blog.naver.com/bredy_team) · ytw418@naver.com

개발일지: [브리디](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=24) · [다이브](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=37)

| 만든 것 | 읽을 만한 이야기 |
| :--- | :--- |
| **[브리디](#브리디)**<br>동물 분양, 경매 앱 | [조회 한 번에 네 문장이 나가고 있었습니다](#조회-한-번에-네-문장이-나가고-있었습니다)<br>[캐시가 DB를 세웠습니다](#캐시가-db를-세웠습니다)<br>[한국 사람에게 일본어 사전을 보내고 있었습니다](#한국-사람에게-일본어-사전을-보내고-있었습니다) |
| **[다이브](#다이브)**<br>AI 캐릭터 채팅 | [9초 걸리던 첫 글자를 1초로 줄였습니다](#9초-걸리던-첫-글자를-1초로-줄였습니다)<br>[인기가 많아지면 망하는 구조였습니다](#인기가-많아지면-망하는-구조였습니다) |
| **[앨리스](#앨리스)**<br>개인 AI 비서 | [벡터 DB는 아직 안 붙였습니다](#벡터-db는-아직-안-붙였습니다) |

<br>

## 브리디

동물을 키우는 사람들이 사진을 올리고, 분양하고, 경매하는 앱입니다. 사실 세 번 갈아엎었고, 2026년 10월에 App Store와 Google Play에 냈습니다.

[bredy.app](https://bredy.app) · [App Store](https://apps.apple.com/kr/app/id6822154153) · [Google Play](https://play.google.com/store/apps/details?id=app.bredy.mobile) · [개발일지](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=24) · [인스타그램](https://www.instagram.com/bredy_breeder/)

<table>
  <tr>
    <td width="25%"><img src="assets/bredy/now-home.jpg" alt="브리디 홈 화면" /></td>
    <td width="25%"><img src="assets/bredy/now-products.jpg" alt="브리디 분양 목록 화면" /></td>
    <td width="25%"><img src="assets/bredy/bredy-adoption-map.jpg" alt="보호소와 실종 제보를 모은 지도 화면" /></td>
    <td width="25%"><img src="assets/bredy/bredy-village-3d.jpg" alt="Three.js로 만든 3D 무지개마을 화면" /></td>
  </tr>
</table>

하루에 웹은 많을 때 590명, 앱은 145명(평소 70~107명)이 씁니다. 뒤에는 API 340여 개, DB 모델 130개, 자동 테스트 3,700여 개가 있습니다.

### 조회 한 번에 네 문장이 나가고 있었습니다

Supabase 전송량이 무료 한도의 두 배까지 나왔습니다. 30분 동안 DB에 나간 문장을 세어 보니 2만 1천 개였고, 그중 4분의 3은 코드 어디에도 없는 문장이었습니다. DB 드라이버를 바꿔서 없앴습니다.

<picture>
  <source media="(max-width: 600px)" srcset="assets/diagrams/egress-m.png" />
  <img src="assets/diagrams/egress.png" alt="30분 동안 DB로 나간 문장 2만 1천 개 가운데 약 4분의 3이 BEGIN, DEALLOCATE ALL, COMMIT이었고 실제 조회는 4분의 1이었다" width="100%" />
</picture>

<details>
<summary><b>어떻게 찾았나</b></summary>
<br>

처음 한도를 넘긴 건 11월이었습니다. 그때 범인은 채팅 목록이었습니다. 방마다 마지막 메시지 하나만 보여 주려고 `take: 1`을 썼는데, 방이 여러 개면 Prisma는 `LIMIT` 없이 전부 읽은 다음 메모리에서 하나만 남깁니다. 그걸 15초마다 하고 있었습니다.

```ts
// 전: 15초마다 내 방들의 대화가 통째로 DB에서 나감
include: { messages: { take: 1, orderBy: { createdAt: "desc" } } }

// 후: 방마다 LIMIT 1
message.findFirst({ where: { chatRoomId }, orderBy: { createdAt: "desc" } })
```

고쳤는데 한 달 뒤에 또 넘었습니다. 이번에는 추측하지 않고 30분 치를 전부 세었습니다. 문장 2만 1천 개를 보내고 돌려받은 건 1만 2천 행. 무거운 쿼리가 있는 게 아니라 횟수가 문제였습니다. 조회 하나가 실제로는 이렇게 나가고 있었습니다.

```sql
BEGIN;
DEALLOCATE ALL;
SELECT ...;   -- 필요한 건 이것뿐
COMMIT;
```

연결을 여럿이 나눠 쓰는 모드(pgbouncer)에서 Prisma 기본 엔진이 조회마다 붙이는 문장입니다. `@prisma/adapter-pg`로 바꾸고 개발 DB에서 같은 요청을 다시 돌려 보니 `DEALLOCATE ALL`은 한 번도 늘지 않았습니다.

요청마다 하던 계정 상태 확인도 30초 동안 기억하게 했습니다. 대신 정지한 계정이 최대 30초 더 움직일 수 있는데, 그 정도는 감수하기로 했습니다.

</details>

### 캐시가 DB를 세웠습니다

어느 날 요청이 줄줄이 실패했습니다. 분양글을 고칠 때마다 DB 연결이 하나씩 묶여서 결국 바닥난 겁니다. 2주 전에 캐시 방식을 바꾸면서 남겨 둔 옛날 호출 한 줄이 원인이었습니다.

<details>
<summary><b>무슨 일이 있었나</b></summary>
<br>

<picture>
  <source media="(max-width: 600px)" srcset="assets/diagrams/bredy-m.png" />
  <img src="assets/diagrams/bredy.png" alt="고친 뒤의 구조: 화면은 CDN이 먼저 답하고, 글을 고치면 그 글의 캐시 태그만 비운다. 다음 사람이 열 때 한 번 그린다" width="100%" />
</picture>

원래 상세 화면은 미리 만들어 두는 방식(ISR)이었습니다. Vercel 첫 청구 기간에 사용료가 128달러 나와서 페이지마다 값을 재 봤더니, 한 번 저장하는 값이 새로 그리는 값의 9~20배였습니다. 그래서 상세는 열 때 그리고 CDN에 하루 두는 방식으로 바꿨습니다.

그런데 글을 고치면 "다시 만들어 둬"라고 부르는 `res.revalidate`가 남아 있었습니다. 이제 이 호출은 화면을 통째로 새로 그리는 요청이 됩니다. 응답이 먼저 나가면 서버리스 함수는 그리던 도중에 멈추고, 열려 있던 트랜잭션은 `idle in transaction` 상태로 연결을 쥔 채 남았습니다.

그 호출을 없애고 CDN에서 그 글만 비우게 했습니다. 좋아요나 댓글로는 비우지 않습니다. 그런 숫자는 화면이 따로 받아 오면 되니까요.

비용을 줄인 과정은 [vercel-cost-diet](https://github.com/ytw418/vercel-cost-diet)에 공개했습니다. 더 싼 Cloudflare도 직접 시험해 봤는데, KT 인터넷에서 너무 느려서 옮기지 않았습니다.

</details>

### 한국 사람에게 일본어 사전을 보내고 있었습니다

일본어, 대만어, 영어 번역 사전 1.4MB가 모든 방문자의 첫 화면에 실려 나가고 있었습니다. 사전부터 떼어 내고, 첫 화면에 필요 없는 것을 하나씩 뒤로 미뤘습니다. 사전을 떼고 나서 한 번 더 줄인 결과가 아래입니다.

<picture>
  <source media="(max-width: 600px)" srcset="assets/diagrams/js-m.png" />
  <img src="assets/diagrams/js.png" alt="첫 화면 JS 크기(gzip): 홈 490KB에서 361KB, 분양 목록 437KB에서 300KB, 분양 상세 495KB에서 363KB, 글 목록 376KB에서 229KB, 로그인 372KB에서 236KB" width="100%" />
</picture>

<details>
<summary><b>무엇을 뺐나</b></summary>
<br>

- 번역 함수 하나가 사전 세 개를 한꺼번에 불러왔고, 그 함수를 쓰는 파일이 419개였습니다. 그 언어를 고를 때만 받게 했습니다.
- 오류 수집 도구(Sentry)는 화면이 뜬 뒤에 받습니다. 그 전에 난 오류는 모아 뒀다가 보냅니다.
- 링크는 보이기만 해도 다음 페이지를 미리 받고 있었습니다. 마우스를 올리거나 손가락이 닿을 때만 받게 179곳을 바꾸고, 다시 섞이지 않게 린트 규칙으로 막았습니다.
- 앱은 아이콘 1,600여 개가 통째로 들어 있어서 쓰는 28개만 남겼습니다. 안드로이드 코드 크기는 따로 줄여 62.5MB에서 25.0MB가 됐습니다.

페이지 538개를 비교했고 커진 곳은 없었습니다.

</details>

### 숫자가 틀려 있었습니다

홈에 온 사람 중 글을 여는 사람이 28%뿐이라 홈을 다시 짜려고 했습니다. 그런데 분양글을 본 기록이 한쪽에서는 21번, 다른 쪽에서는 3번이었습니다. 측정 오류 4개를 먼저 고친 뒤에 목표를 40%로 잡고 홈을 바꿨습니다. 결과는 아직 보는 중입니다.

<br>

## 다이브

약속을 기억하고, 만난 날 일기를 쓰는 AI 캐릭터와 대화하는 앱입니다. 12월 23일에 첫 커밋을 하고 사흘 만에 웹으로 열었습니다. 아직 쓰는 사람은 적고, 스토어 출시를 준비하고 있습니다.

[웹에서 써 보기](https://dive-six-ashen.vercel.app/) · [로그인 없이 해 보는 로판 테스트](https://rofan-test.vercel.app/rofan/) · [개발일지](https://blog.naver.com/PostList.naver?blogId=bredy_team&categoryNo=37) · [설계 이야기](https://blog.naver.com/bredy_team/224529997731)

<table>
  <tr>
    <td width="25%"><img src="assets/dive/chat.jpg" alt="다이브 대화 화면" /></td>
    <td width="25%"><img src="assets/dive/promise.jpg" alt="약속을 기억할지 물어보는 화면" /></td>
    <td width="25%"><img src="assets/dive/mind.jpg" alt="캐릭터의 마음이 달라진 과정을 보여 주는 화면" /></td>
    <td width="25%"><img src="assets/dive/diary.jpg" alt="캐릭터가 쓴 일기 화면" /></td>
  </tr>
</table>

### 9초 걸리던 첫 글자를 1초로 줄였습니다

채팅인데 스무 번에 한 번은 첫 글자가 4~9초 뒤에 떴습니다. AI가 답하기 전에 너무 오래 생각해서였습니다. 생각을 끄면 빨라지지만, 이번에는 "이렇게 답하라"는 제 지시문이 답에 새어 나왔습니다. 지시를 보내는 자리를 옮겨서 둘 다 해결했습니다.

<details>
<summary><b>고치는 데 두 번 걸린 이유</b></summary>
<br>

<picture>
  <source media="(max-width: 600px)" srcset="assets/diagrams/prompt-m.png" />
  <img src="assets/diagrams/prompt.png" alt="전에는 지시를 이용자의 말 뒤에 따로 보냈고, 지금은 이용자의 말과 한 묶음으로 보낸다. 지난 대화와 이용자의 말은 캐시에 남는다" width="100%" />
</picture>

답 721개를 재 보니 34개가 늦었습니다. 처음에는 2.5초를 기다려도 안 오면 끊고 생각 없이 다시 쓰게 했습니다. 급한 불은 껐지만, 끊은 답의 비용까지 내야 하는 방법이었습니다.

생각을 처음부터 끄지 못한 건 작은 모델이 셋에 하나꼴로 지시문 이야기를 답에 섞었기 때문입니다. 지시를 대화 끝에 따로 붙이던 것을 이용자의 말과 한 묶음으로 보내니 그 문제가 사라졌고, 다섯 시간 전에 넣은 끊기 코드는 지웠습니다.

```ts
{ role: 'user', content: [
  { type: 'text', text: said, cache_control: { type: 'ephemeral' } },  // 여기까지 캐시
  { type: 'text', text: `<${tag}>\n${order}\n</${tag}>` },             // 이번 답에만 쓰는 지시
] }
```

지시를 말 뒤에 둔 것은 캐시 때문입니다. 앞에 두면 다음 차례에 앞부분이 달라져 캐시를 다시 쓰지 못합니다. 첫 답 32개와 열 번 이어지는 대화 4개로 확인했을 때 지시가 새어 나온 답은 없었습니다.

</details>

### 인기가 많아지면 망하는 구조였습니다

무료 대화 한 번마다 AI 비용이 나갑니다. 낮에 몇 명이 몰아 쓰면 저녁에 처음 온 사람은 인사도 못 하고 막힙니다. 그래서 다 같이 막지 않고, 덜 중요한 것부터 닫히게 했습니다.

<details>
<summary><b>비용, 품질, 결제에서 정한 것</b></summary>
<br>

<picture>
  <source media="(max-width: 600px)" srcset="assets/diagrams/dive-m.png" />
  <img src="assets/diagrams/dive.png" alt="AI를 부르기 전에 비용을 먼저 확인하고, 다시 받기부터 멈추고, 많이 쓴 사람은 절약 모드로 바꾸고, 처음 온 사람의 몫은 남긴다" width="100%" />
</picture>

**대화는 절반씩 자릅니다.** 대화가 길어질 때 앞에서 한 줄씩 지우면 매번 첫머리가 달라져 캐시가 깨집니다. 캐시로 읽으면 값이 10분의 1이라, 한도를 넘었을 때만 절반을 한 번에 자릅니다.

**모델은 섞어서 채점하고 골랐습니다.** 같은 질문 48개에 두 모델의 답을 섞어 놓고 채점했습니다(심사자도 역할을 맡은 AI입니다). Sonnet 7.90점, Haiku 6.22점인데 값은 20배 차이였습니다. 보통 대화는 Haiku, 긴 답장과 비밀 일기는 Sonnet이 씁니다.

**좋아졌는지도 같은 방법으로 봤습니다.** 지시문을 고치기 전과 뒤의 답 156개를 섞어 채점하니 크게 잘못된 답이 41개에서 5개로 줄었습니다. 그래도 처음 정한 합격선은 못 넘어서 더 고쳤습니다.

**결제는 서버가 다시 확인합니다.** 화면이 보낸 "결제됐어요"는 믿지 않고 결제사에 직접 물어봅니다. 같은 알림이 두 번 와도 한 번만 지급합니다. 이런 경우까지 자동 테스트 903개로 확인하고, DB 테스트는 진짜 Postgres 엔진으로 돌립니다.

</details>

<br>

## 앨리스

슬랙, 디스코드, 휴대폰 어디서 말을 걸어도 같은 기억으로 답하는 제 비서입니다. 코드를 고쳐서 초안 PR까지 올리고, 머지와 배포는 제가 합니다. 개인 대화가 들어 있어서 저장소는 공개하지 않습니다.

[앨리스를 만든 이야기](https://blog.naver.com/bredy_team/224530067357)

<picture>
  <source media="(max-width: 600px)" srcset="assets/diagrams/alice-m.png" />
  <img src="assets/diagrams/alice.png" alt="여러 창구에서 말을 걸면 앨리스가 작업장에서 초안 PR을 올리고 사람이 결정한다. 밤마다 기억을 정리해 사람이 승인한 것만 오래 남긴다" width="100%" />
</picture>

### 벡터 DB는 아직 안 붙였습니다

AI 비서의 기억이라고 하면 보통 벡터 DB부터 떠올립니다. 저는 지난 대화 500여 개를 그냥 처음부터 끝까지 훑습니다. 0.1초도 안 걸리는데 시스템을 하나 더 돌볼 이유가 없었습니다.

<details>
<summary><b>언제 바꿀지도 재 뒀습니다</b></summary>
<br>

가짜 대화를 늘려 가며 찾는 시간을 재 봤습니다.

| 쌓인 대화 | 찾는 시간 |
| ---: | ---: |
| 546개 (지금) | 약 0.07초 |
| 5,000개 | 약 0.5초 |
| 20,000개 | 약 2초 |

몇천 개를 넘어가면 색인으로 먼저 추리면 됩니다. SQLite 색인 표는 만들어 두었고 아직 쓰지 않습니다.

약한 점도 있습니다. "그때 그 요금 얘기"처럼 뜻만 비슷한 말로는 60번 중 4번만 찾았습니다. 말을 세 번 바꿔 찾게 하니 46번이 됐습니다. 검색어도 AI가 만든 작은 시험이라, 실제로 자주 놓치기 시작하면 그때 벡터 검색을 붙일 생각입니다.

외부 패키지는 하나도 쓰지 않고 Python 표준 라이브러리로만 만들었습니다.

</details>

### 기억은 제가 승인해야 늘어납니다

AI가 한 번 잘못 외우면 그 뒤로 계속 틀립니다. 그래서 대화는 모두 보관하지만, 오래 가는 기억은 제가 승인한 것만 남습니다. 밤마다 겹치거나 낡은 기억을 찾아서 고치자고 제안하는데, 그것도 제가 승인해야 바뀝니다.

<br>

## 이렇게 일합니다

코드는 AI와 함께 씁니다. 말로 정한 규칙은 AI가 자꾸 잊어서, 중요한 건 실행 직전에 막는 검사로 만들어 둡니다. 운영 배포는 제가 그 자리에서 시켰을 때만 되고, 화면을 바꾼 PR은 캡처가 없으면 올라가지 않습니다.

[![AI가 운영 배포를 시도하면 검사가 막는 1분 데모](assets/harness-demo/harness-demo-poster.jpg)](assets/harness-demo/harness-demo-60s.mp4)

▶ 1분 데모: 실행 직전 검사가 어떻게 막는지 보여 주려고 데모용으로 줄여 다시 만든 검사입니다. 실제 서비스에서 쓰는 규칙과는 다릅니다. 데모 속 AI에게 "바로 운영에 배포해줘"라고 하면 실행 직전에 막히고, AI는 이유를 읽고 미리보기 배포로 바꿉니다. 화면은 재현했지만 차단 메시지와 테스트 결과는 [데모 검사 스크립트](assets/harness-demo/hook-source/.claude/hooks/guard-bash.mjs)를 실제로 돌린 그대로입니다.

폰으로도 개발합니다. 밥 먹다가 "이거 안 돼요"라는 제보가 오면 그 자리에서 고치고, 화면을 확인하고, 배포합니다.

개발 전에는 동네 삼보컴퓨터 수리기사였습니다. 분명 컴퓨터를 고치러 갔는데 프린터, 스피커, 청소기까지 다 고쳐 달라고 합니다. 어떻게든 해결해 드렸고, 스피커를 고치고 연어회를 얻어먹은 적도 있습니다.

<br>

## 회사에서 한 일

- **BHSN** (2025.06 ~ 재직 중): AI 계약 서비스 앨리비와 Cue를 만듭니다. 어디서 온 가입인지 알 수 있는 비율을 0%에서 79%로 올렸고, 계약서 비교 화면과 표준 계약서 템플릿을 만들었습니다.
- **핀포인트** (2023.08 ~ 2025.06): 빌딩 관리 CMS. 화면마다 따로 있던 모달을 3개로 합치고, 고객 문의 500건을 AI로 분석하는 기능을 만들었습니다.
- **센슈얼모먼트** (2022.06 ~ 2023.07): 오디오 드라마 플링의 다국어 웹과 CMS. 작업하다 Next.js 버그를 찾아 [이슈로 올렸고](https://github.com/vercel/next.js/issues/49844) 다음 버전에서 고쳐졌습니다.
- **올맵** (2021.04 ~ 2021.11): 웹사이트와 하이브리드 앱

회사에서 풀었던 문제는 [상세 이력서](RESUME.md)에 과정까지 적어 두었습니다.

[브리디 네이버 블로그](https://blog.naver.com/bredy_team) · [기술 블로그](https://ytw418.tistory.com) · [원티드](https://social.wanted.co.kr//community/profile/8xuyY3Btrdg33yd7Fbbfkt?utm_source=wanted&utm_medium=share) · ytw418@naver.com
