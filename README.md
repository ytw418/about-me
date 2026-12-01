# 윤성준 (Seongjun Yoon)

**5년차 프론트엔드 · 풀스택 프로덕트 엔지니어** · `ytw418@naver.com`  
📄 **[포트폴리오 PDF 보기 (화면 쇼케이스)](pdf-portfolio/%EC%9C%A4%EC%84%B1%EC%A4%80_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf)** · [PDF 다운로드](https://github.com/ytw418/about-me/raw/main/pdf-portfolio/%EC%9C%A4%EC%84%B1%EC%A4%80_%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4.pdf) · [원티드 이력서](https://social.wanted.co.kr//community/profile/8xuyY3Btrdg33yd7Fbbfkt?utm_source=wanted&utm_medium=share) · [운영 서비스 (bredy.app)](https://bredy.app)

---

## 소개

**TypeScript · React · Next.js · SvelteKit · React Native(Expo)** 중심으로 웹과 모바일 앱을 설계·운영하는 5년차 개발자입니다.  
모노레포 아키텍처, 다국어(i18n) 자동화, 통합 인증(SSO·OAuth)·결제, SSR/ISR 캐싱·성능·SEO 최적화, 데이터 트래킹(GTM·PostHog·Amplitude·Sentry)까지 서비스 성장에 필요한 기술 전반을 실무에서 구축해 왔습니다.

프론트엔드에 선을 긋지 않고 필요한 경우 백엔드 API·DB 스키마를 직접 다루며, 모호한 비즈니스 요구사항을 정의해 기획부터 프로덕션 배포·지표 개선까지 완주합니다.

---

## 핵심 역량

- **프론트엔드 아키텍처 · 모노레포**
  - **모노레포 · MFE 설계**: Turborepo로 멀티 앱(SvelteKit 2종)과 공통 패키지(UI·유틸·설정·API)를 통합 관리하고 React 마이크로 프론트엔드(MFE)를 결합
  - **디자인 시스템 · 공통 컴포넌트**: Figma 시멘틱 토큰(Light/Dark 65종) 기반 공유 Tailwind 테마·Storybook 운영, 전역 모달(N개 → 3종 통합)·토스트·DataGrid 설계
  - **타입 안정성 · 상태 관리**: JavaScript 레거시의 TypeScript 마이그레이션, OpenAPI·GraphQL Codegen 타입 자동 생성, TanStack Query·SWR 도입으로 중복 API 호출·Waterfall 제거
- **회원 인증·인가 · 소셜 로그인 · 결제**
  - **소셜 로그인(OAuth 2.0) 웹·앱 연동**: 카카오(Kakao SDK)·구글(Google Sign-In / Firebase Auth)·애플(Sign in with Apple, 웹·Android nonce 검증 포함) 로그인 구현
  - **통합 SSO · 세션/권한(RBAC)**: 분리된 두 서비스 로그인을 서버 간 SSO로 통합, JWT(Access/Refresh 자동 갱신)·Iron Session·구독/권한별 라우트 가드 설계
  - **결제 · 구독 · 정산**: 토스페이먼츠 기반 SaaS 정기 구독·프로모션·해외 결제·환불 플로우, 글로벌 결제 웹훅 연동, 크리에이터 매출 집계·정산 시스템 개발
- **다국어(i18n) · 캐싱 · 성능 최적화 · SEO**
  - **다국어(i18n) 파이프라인**: Google Sheets 번역본을 GitHub Actions로 `ko/en/ja` JSON에 자동 동기화(950+ 키 전환), `next-intl`·`i18next`·`svelte-i18n` 운영
  - **SSR/ISR 캐싱 · 비용 절감**: Next.js App Router에서 On-demand ISR·경로별 API/GraphQL 응답 캐싱·CDN 캐시 정책 설계로 서버 부하 및 클라우드 비용 90% 절감
  - **성능 · 앱 용량 최적화**: Core Web Vitals 개선, 번들 경량화(`moment → dayjs`), 이미지 Lazy Loading·Direct Upload, Android R8 적용으로 앱 용량 60% 절감(`62.5MB → 25.0MB`)
  - **테크니컬 SEO**: SSR 프리렌더링, 동적 메타태그·OG 이미지 자동 생성, `JSON-LD` 구조화 데이터·동적 사이트맵으로 오가닉 검색 유입 극대화(일 최대 590명)
- **데이터 트래킹 · 에러 모니터링**
  - **퍼널 분석 · 어트리뷰션**: **GTM · GA4 · PostHog · Amplitude** 이벤트 택소노미 설계, Google/Naver 광고 전환 스크립트 공용화(`sendBeacon`), 크로스도메인 UTM 추적 복구(`0% → 79%`)
  - **실시간 에러 모니터링**: 웹·모바일 앱 **Sentry** 및 Axiom 도입·운영, 프로덕션 SourceMap 노출 보안 조치, 인앱 브라우저 Hydration 오류(#418) 추적·해결
- **React Native 앱 · 백엔드/DB · CI/CD · AI/FDE**
  - **React Native(Expo) 출시·운영**: iOS·Android 양대 스토어 정식 출시, WebView 브리지 통신, FCM 푸시 알림, 딥링크, 실시간 1:1 채팅, EAS Update(코드푸시) 파이프라인 구축
  - **서버 · DB · 외부 API**: Next.js API(100+개)·PostgreSQL·Prisma(45개 모델·37회 마이그레이션) 설계, Kotlin·Spring API PR 기여, AWS S3·카카오맵/구글맵·공공데이터·LLM API 연동
  - **CI/CD · 테스트 자동화**: GitHub Actions 품질 게이트(`lint · tsc · test · i18n`), Vercel·GCP 환경별 배포 자동화, Vitest·Jest·Playwright 인증 E2E 테스트 구축
  - **AI 제품 · 고객사 딜리버리(FDE)**: 대화형 AI 에이전트 UI(`Drag & Ask`·출처 미리보기·워크플로우 실행) 개발, 삼성SDS 법무시스템 계약서 버전 비교 기능 구현 및 코어 제품 내재화

---

## AI 전환(AX) · 에이전트 운영

혼자 운영하는 브리디(앱+웹)를 **AI 에이전트를 팀처럼 설계해** 개발·배포·마케팅·운영까지 굴립니다. 에이전트에게 일을 시키는 데서 끝나지 않고, 지켜야 할 규칙(지침·훅), 반복 업무 절차(스킬), 정해진 시간에 도는 일정(예약·launchd)까지 직접 만들었습니다. (수치는 2026-12-01 기준)

- **에이전트 스킬 69개 설계·공개**: PR 루프·기능 기획·웹/앱 배포·운영 DB 수정·디자인 심사·SNS/카페 영업을 한 문장 지시로 같은 품질이 나오게 스킬화, [공개 저장소](https://github.com/ytw418/ytw418-agent-skills)에서 버전 관리(커밋 275개)
- **안전장치 하네스(훅) 10종**: 지시 없는 운영 배포·DB 삭제 명령·슬랙 발송 차단, 질문당 주간 사용량 20% 예산, 실패 루프·중복 읽기·폴링 감지. dev DB 유실 사고(2026-10) 뒤 같은 사고를 막는 DB 가드를 만들고 6종에 테스트 동반
- **멀티 에이전트 개발 루프로 PR 1,077개 머지**(웹 804 · 앱 273, 9월 이후 3개월 972개): 개발 → 독립 리뷰 → 수정 → e2e(Playwright·에뮬레이터)를 에이전트가 반복하고 사람은 기획·머지만 판단. 메인 구현·설계 판단·파일 탐색을 모델별로 나눠 비용 관리
- **배포 자동화**: 웹 운영 릴리스 144회(로컬 빌드 → prebuilt 배포), 앱 코드푸시 127회, 스토어 빌드·제출 25회를 스킬 하나가 판단해 처리. GitHub Actions 7개(이슈 → 자동 PR, 리뷰 루프 게이트, 임시 Postgres DB 안전 검사, 공공데이터 동기화, 재방문 알림)
- **예약 자동화 56개 + 맥 상시 작업 16개**: 네이버 카페 1:1 영업(카페 20곳 · 하루 35명, 계정 정지 기준을 실측해 한도 설정), 계정별 페르소나를 고정한 SNS 게시·답글, 운영 크루 글(AI 냄새 lint 후 게시), 국내외 데이터 수집, 아침 브리핑·비용 브리핑·자동화 현황판
- **디자인 심사 루프**: 새 화면을 당근·토스·네이버·인스타 실제 캡처와 나란히 놓고 별도 심사 에이전트가 블라인드 판정(최대 3회 수정), 반려인 페르소나 18명 리뷰·설문 시뮬레이션
- **운영 안정화**: 에이전트 동시 빌드로 맥이 꺼진 원인(node 19개 · 약 32GB)을 커널 패닉 로그로 찾아 힙 제한·메모리 감시·"무거운 작업은 하나씩" 규칙으로 재발 방지

---

## 기술 스택

| 구분 | 사용 기술 |
| :--- | :--- |
| **Frontend** | TypeScript, JavaScript(ES6+), React, Next.js(App Router), SvelteKit, Turborepo, HTML5/CSS3 |
| **State & Styling** | TanStack Query(React Query), SWR, Apollo Client(GraphQL), Recoil, Tailwind CSS, Styled-Components, Ant Design, Storybook |
| **Mobile** | React Native, Expo(Expo Router, EAS Build, EAS Update), WebView Bridge, FCM Push |
| **Backend & DB** | Node.js, Next.js Route Handlers/API, PostgreSQL, Prisma, Supabase, Firebase, GraphQL, Kotlin·Spring Boot(API 기여) |
| **Infra & CI/CD** | GitHub Actions, Vercel, GCP, AWS S3, Cloudflare Images, Vitest, Jest, Playwright |
| **AI · Agent** | Claude Code(스킬·훅·서브에이전트·예약 작업), Codex, Paseo, Playwright·CDP 브라우저 자동화, launchd |
| **Data & Monitoring** | Google Tag Manager(GTM), GA4, PostHog, Amplitude, Sentry, Axiom |

---

## 경력

### 주식회사 비에이치에스엔 (BHSN) · Frontend Engineer
`2025.06 – 재직 중` · 기업용 Legal AI SaaS **앨리비(Allibee)**, AI 계약 서비스 **Cue**, AI 법률 에이전트  
`SvelteKit · React · TypeScript · Turborepo · Tailwind CSS · PostHog · GTM · Sentry · Vitest · Playwright · GitHub Actions · Kotlin/Spring(기여)`

**[모노레포 아키텍처 · 디자인 시스템 · 다국어(i18n) 자동화]**
- **Turborepo 모노레포 & MFE 설계**: SvelteKit 앱 2종(CLM·Cue)과 공통 패키지(`components·service·config·utils`)를 통합 설계하고, Cue 내부에 React 기반 AI 에이전트를 마이크로 프론트엔드(MFE)로 연동
- **디자인 시스템 토큰화**: Figma 변수 65종(Light/Dark)을 추출해 공유 Tailwind 시멘틱 토큰 레이어로 구축하고, 전역 토스트·DataGrid 드래그 정렬·구독 상태별 게스트 모드 레이아웃 설계
- **다국어(i18n) 자동화 파이프라인**: 하드코딩된 한글(150개 파일, 950+ 키)을 경로 기반 키 규칙으로 마이그레이션하고, Google Sheets 번역본을 GitHub Actions로 `ko/en/ja` 로케일 파일에 자동 반영하는 워크플로우 구축

**[통합 인증(SSO) · 정기 구독 결제]**
- **서비스 간 SSO 통합 로그인**: 분리되어 있던 앨리비·Cue 회원가입과 Google SSO를 백엔드와 협의해 서버 간(Server-to-Server) 통합 인증으로 개편하고, SSO 콜백 검증·초대 회원·권한 없음·토큰 만료 재인증 상태 전이 정리
- **SaaS 구독 · 결제 플로우**: 토스페이먼츠 기반 정기 구독, 첫 달 100원 프로모션, 해외 결제, 플랜 한도(Billing Limits) 및 결제 실패·환불 UI를 구현하고 결제 플로우 Playwright E2E 테스트 작성

**[데이터 트래킹(GTM · PostHog) · CI/CD 검증 자동화]**
- **마케팅 어트리뷰션 복구**: GTM과 Google `gtag`·Naver `wcs` 전환 유틸(로드 전 큐잉·이탈 시 `sendBeacon`)을 구축하고, 크로스도메인 이동 시 유실되던 UTM을 쿼리로 이어받아 가입 유입 채널 식별률을 **0% → 79%**로 개선
- **퍼널 계측 기반 제품 개선**: 로그인·가입·결제·계약 작성 전 구간에 PostHog 이벤트를 심고 일일 이탈 분석 브리핑을 운영해 저사용 메뉴 정리 및 전환 동선 개선 주도 (해당 기간 Cue 월 가입 **3.6배** 증가)
- **CI 품질 게이트 · 프리뷰 검증**: 아키텍처 경계 위반·번역 누락을 차단하는 GitHub Actions CI 가드, 로그인 통과 브라우저 캡처 CLI, 프리뷰 배포 커밋 SHA 검증 도구 구축

**[AI 법률 에이전트 UI · 엔터프라이즈(삼성SDS) 대응 · 백엔드 기여]**
- **대화형 AI 에이전트 화면**: 계약서 문장 드래그 질문(`Drag & Ask`), 법령·판례·조항 출처 인용 미리보기, 서버 응답 스키마에 따른 워크플로우 추천·실행 UI 및 모바일 반응형 바텀시트 구현
- **삼성SDS 법무관리시스템 계약서 비교**: 고객사 프로젝트에 참여해 서버 OCR 추출 텍스트 2건을 `diff-match-patch`로 대조하는 버전 비교 뷰어(변경 하이라이트·수정/삭제/추가 태깅·장시간 OCR 타임아웃/중단 처리)를 개발하고 코어 SaaS 기능으로 내재화
- **백엔드 직접 기여**: 표준 계약서 템플릿 출시 시 일정 병목을 해소하기 위해 Kotlin·Spring 백엔드(`cue-app`)에 API·Flyway 마이그레이션·테스트 PR 4건을 직접 작성·머지하고 어드민과 프론트엔드까지 엔드투엔드 연결

---

### 핀포인트 주식회사 · Frontend Engineer
`2023.08 – 2025.06 (1년 11개월)` · B2B 빌딩 운영·상품·예약·CS·빌링 SaaS **ctrl.room**  
`React · TypeScript · TanStack Query(React Query) · Recoil · OpenAI API`

**[상태 관리 도입 · 프론트엔드 아키텍처 리팩토링]**
- **TanStack Query 점진적 도입**: 기존 API 핸들러 인터페이스를 유지한 채 권한 조회·목록 패칭 훅에 React Query를 적용해 컴포넌트마다 발생하던 중복 API 호출과 Waterfall 로딩 병목 제거
- **전역 모달 시스템 통합**: 화면마다 개별 state로 흩어져 있던 N개의 모달과 Props Drilling 문제를 토스 `useOverlay` 패턴을 응용한 **Recoil 기반 전역 모달 3종** 및 공통 선택 팝업 컴포넌트로 통합
- **타입 안정성 · 코드 구조 개선**: 대형 레거시 모듈의 전역 변수를 제거하고 데이터·계산·액션 레이어로 분리했으며, `any` 타입을 걷어내고 자동 타입 추론이 동작하도록 개선

**[B2B CMS · 빌링 · AI CS 분석 개발]**
- **핵심 도메인 신규·고도화**: 건물 기반 상품·요금·출입그룹 설정, 결제/빌링 고도화, 전 메뉴의 변경 주체·시점·전후 값을 추적하는 **공통 변경내역(Audit Log)** 기획·디자인·프론트엔드 주도 개발
- **OpenAI 연동 CS 리포트**: 웹·앱·현장 CS 데이터 최대 500건을 OpenAI API로 5가지 관점에서 분석해 화면 시각화 및 PDF 리포트로 출력하는 기능과 CS 모범 답변 초안 생성 기능 개발

---

### 주식회사 센슈얼모먼트 · Frontend Engineer
`2022.06 – 2023.07 (1년 2개월)` · 글로벌 오디오·웹소설 플랫폼 **플링(Pling)** 및 크리에이터 CMS · 백오피스  
`React · Next.js(App Router) · TypeScript · GraphQL · Apollo Client · SWR · Tailwind CSS · Ant Design · Styled-Components · AWS S3 · Amplitude · GA4 · Sentry`

**[SSR/ISR 캐싱 · 성능 최적화 · 다국어(i18n) · SEO]**
- **다국어 동적 라우팅 + ISR 캐싱 설계**: Next.js 13 App Router 다국어(`i18next` + Google Sheets) 동적 경로에서 전체 페이지가 SSR로 강제되던 문제를 API 경로별 캐싱으로 해결 (메인 배너는 어드민 갱신 시 On-demand 무효화, 하단 피드는 5분 캐시로 서버 부하 절감)
- **GraphQL 서버 캐싱 & 프레임워크 이슈 기여**: GraphQL 요청 시 `fetch` 캐시 한계를 Next 서버 단 응답 캐싱으로 우회하고, `next/link` 프리패칭 과다 요청 버그를 재현해 Next.js 공식 레포에 제보·차기 버전 수정 반영([#49844](https://github.com/vercel/next.js/issues/49844))
- **번들 최적화 · SEO**: `moment.js → day.js` 교체로 번들 용량 축소, 글로벌 콘텐츠 유입을 위한 SSR 메타태그 및 검색엔진 최적화(SEO) 적용

**[인증 개편 · 크리에이터 CMS · 정산 · 모니터링]**
- **인증 고도화 & TypeScript 전환**: 기존 인증 구조를 **JWT + Iron Session** 병행 방식으로 개편하고, JavaScript 코드베이스를 **TypeScript** 및 **GraphQL Codegen** 자동 타입 생성 환경으로 마이그레이션
- **CMS · 매출/정산 백오피스 전담**: 출판사·크리에이터 가입/로그인, 멀티 파일 업로드(AWS S3)·Drag & Drop 순서 변경·예약 업로드, 기간/작품별 매출 조회·정산 관리·Excel 다운로드, 쿠폰 발급 UI/UX 설계·개발
- **트래킹 · 보안 조치**: **Amplitude · GA4 · Sentry · Axiom** 기반 유저 이벤트 트래킹·로그 환경을 구축하고, 운영 환경에서 **Sentry SourceMap이 외부 노출되던 보안 이슈**를 발견해 빌드 설정으로 차단, 사내 Git Flow 정립

---

### 올맵 (ALL MAP) · Web Frontend Developer
`2021.04 – 2021.11 (8개월)` · 기업 반응형 웹·쇼핑몰 구축 및 모바일 하이브리드 앱 개발  
`HTML/CSS · JavaScript · React Native(WebView) · Android(WebView) · Cafe24`

- 기업 홈페이지·랜딩페이지·카페24 쇼핑몰 다수 단독 구축 및 유지보수, 고해상도 이미지 Lazy Loading 적용으로 호스팅 트래픽 초과 문제 해결
- Android 네이티브 및 React Native WebView 기반 사업자용 하이브리드 앱 제작·출시 (Google Play 정책 위반 리젝 이슈 해결)

---

## 개인 프로젝트 (1인 풀스택 개발 · 운영)

### 브리디 (Bredy) — 반려동물 커뮤니티 · 분양 · 실시간 경매 플랫폼 ([bredy.app](https://bredy.app))
기획 · 디자인 · 프론트엔드 · 백엔드 · DB · iOS/Android 앱 출시 및 운영 전 과정 1인 수행  
`Next.js(App Router) · TypeScript · React Native(Expo) · PostgreSQL · Prisma · Firebase · Cloudflare Images · PostHog · Sentry · GitHub Actions · Vercel`

- **크로스플랫폼 앱 출시 & OTA 배포**: Expo Router 기반 iOS·Android 스토어 정식 출시, **카카오·구글·애플 소셜 로그인**(서버 토큰·nonce 검증 및 자체 JWT Access/Refresh 발급), **FCM 푸시 알림**, **딥링크**, **실시간 1:1 채팅(읽음 처리)**, **AdMob** 연동. WebView 브리지 결합 및 **EAS Update(코드푸시)** 자동화, Android R8 적용으로 앱 DEX 크기 **60% 절감(`62.5MB → 25.0MB`)**
- **백엔드 API · DB · 외부 연동 · 광고 과금**: Next.js API(100+개)와 **PostgreSQL · Prisma**(45개 모델, 37회 무중단 마이그레이션, 실시간 경매 입찰 처리) 설계, Cloudflare Images Direct Upload(실패 자동 재시도), **카카오맵·구글맵**(국내·해외 분기) 및 전국 유기동물 공공데이터 API 연동, 글로벌 결제 웹훅 및 4단계 **셀프서브 광고 집행·리포트 시스템** 구축
- **캐싱 · 인프라 비용 90% 절감 · SEO · 모니터링**: 브랜치 빌드 분리·활성 페이지 ISR·CDN 캐시·악성 크롤러 WAF 차단으로 Vercel 비용 **90%+ 절감(`$128.49 → 일 평균 $0.29`, [vercel-cost-diet 오픈소스 공개](https://github.com/ytw418/vercel-cost-diet))**. 동적 OG 이미지·`JSON-LD`·동적 사이트맵 SEO로 광고비 없이 일 웹 방문 최대 **590명**(앱 DAU 최대 **145명**, 신규 코호트 D1 리텐션 **33%**) 달성, **PostHog · Sentry** 기반 인앱 Hydration 오류(#418) 등 실시간 장애 대응
- **AI 에이전트 1인 운영**: 스킬 69개·훅 10종·예약 자동화 56개로 개발(PR 1,077개 머지)·배포(웹 144회 · 코드푸시 127회)·SNS/카페 영업·데이터 수집을 자동화 (위 'AI 전환(AX)' 참고)

---

## 학력 · 기타

- **충청대학교** 항공호텔관광학부 일본어통역전공 전문학사 졸업 (`2019.03 – 2021.03`) · 일본어 일상 회화 가능
- **충북인력개발원** 메카트로닉스/IT전공 수료 (`2013.01 – 2013.11`) · C언어 / 전기·전자·PLC 기초
