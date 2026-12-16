# Watchit (코드잇 풀스택 Next.js 수업 실습)

영화 리뷰 사이트 Watchit을 Next.js App Router로 만듭니다. 데이터는 Watchit API(`https://learn.codeit.kr/api/watchit`)에서 받습니다.

## 시작하기

1. GitHub에서 이 저장소를 **Fork**합니다. 이때 **Copy the `1-skeleton` branch only** 체크를 **해제**해야 실습 브랜치가 모두 복사됩니다.
2. Fork한 **내 저장소**를 받아 실행합니다.

```shell
git clone https://github.com/내아이디/codeit-fullstack-watchit.git
cd codeit-fullstack-watchit
npm install
npm run dev    # http://localhost:3000
```

`origin`이 내 저장소이므로 실습 코드를 자유롭게 커밋하고 푸시할 수 있습니다.

## 브랜치

브랜치는 각 수업 실습의 **시작 상태**입니다. 앞 실습의 정답과 그 실습에 필요한 코드(컴포넌트, CSS)가 들어 있습니다.

| 브랜치 | 수업 실습 |
| --- | --- |
| `1-skeleton` | #1 Watchit 기본 페이지 구성 및 라우팅 |
| `2-search` | #2 검색창으로 페이지 이동하기 |
| `3-api` | #3 실제 영화 데이터 연동하기 |
| `4-common-ui` | #4 공통 헤더와 예외 화면 만들기 |
| `5-polish` | #5 사이트 다듬기 |
| `6-rendering` | #6 영화 상세 페이지에 최신 리뷰 표시하기 |
| `7-review` | #7 리뷰 등록하기 |

## 실습 요구사항

브랜치마다 그 실습의 요구사항 문서 [REQUIREMENTS.md](REQUIREMENTS.md)가 들어 있습니다. 브랜치를 옮기면 문서도 함께 바뀝니다.

1. VS Code에서 `REQUIREMENTS.md`를 열고 미리 보기(`Ctrl+Shift+V`, macOS는 `Cmd+Shift+V`)로 봅니다.
2. 기능 요구사항과 구현 범위를 먼저 읽고 코드를 작성합니다.
3. 완료 체크리스트를 하나씩 확인합니다. 확인한 항목은 `[ ]`를 `[x]`로 바꿉니다.

`7-review` 브랜치에는 심화 실습 문서 `REQUIREMENTS-ADVANCED.md`도 있습니다.

## 다음 실습으로 옮기기

다음 실습으로 옮길 때는 지금 작업을 커밋한 뒤 시작 브랜치에서 새 브랜치를 만듭니다.

```shell
git add -A && git commit -m "실습 2"
git status                               # working tree clean 확인
git fetch origin
git switch -c practice-3 origin/3-api
npm install
```

## 프로덕션 모드로 확인하기

개발 서버를 `Ctrl+C`로 끄고 빌드한 뒤 실행합니다. 코드를 고치면 다시 빌드해야 반영됩니다.

```shell
npm run build
npm run start  # http://localhost:3000
```
