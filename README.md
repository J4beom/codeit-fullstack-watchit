# Watchit (코드잇 풀스택 Next.js 수업 실습)

영화 리뷰 사이트 Watchit을 Next.js App Router로 만듭니다. 데이터는 Watchit API(`https://learn.codeit.kr/api/watchit`)에서 받습니다.

## 시작하기

1. GitHub에서 이 저장소를 **Fork**합니다. 이때 **Copy the `1-skeleton` branch only** 체크를 **해제**해야 실습 브랜치가 모두 복사됩니다.
2. Fork한 **내 저장소**를 받아 실행합니다.

```shell
git clone https://github.com/내아이디/codeit-fullstack-watchit.git
cd codeit-fullstack-watchit
git switch -c practice-1 origin/1-skeleton
npm install
npm run dev    # http://localhost:3000
```

`origin`이 내 저장소이므로 실습 코드를 자유롭게 커밋하고 푸시할 수 있습니다.

## 브랜치

시작 브랜치에는 이전 실습의 완성 코드와 그 실습에 필요한 코드(컴포넌트, CSS)가 들어 있습니다. 시작 브랜치는 수정하지 않고 실습마다 작업 브랜치를 만들어 코드를 작성합니다.

| 시작 브랜치 (원본 유지) | 작업 브랜치 | 수업 실습 |
| --- | --- | --- |
| `1-skeleton` | `practice-1` | #1 Watchit 기본 페이지 구성 및 라우팅 |
| `2-search` | `practice-2` | #2 검색창으로 페이지 이동하기 |
| `3-api` | `practice-3` | #3 실제 영화 데이터 연동하기 |
| `4-common-ui` | `practice-4` | #4 공통 헤더와 예외 화면 만들기 |
| `5-polish` | `practice-5` | #5 이미지·메타데이터·폰트 최적화하기 |
| `6-rendering` | `practice-6` | #6 영화 상세 페이지에 최신 리뷰 표시하기 |
| `7-review` | `practice-7` | #7 리뷰 등록하기 |

`7-review`에는 심화 실습도 있습니다. 실습 #7을 마친 `practice-7` 브랜치에서 이어서 진행합니다.

## 실습 진행 방법

1. **작업 브랜치 준비**: 해당 실습의 시작 브랜치에서 작업 브랜치를 만듭니다.
2. **요구사항 확인**: VS Code에서 [REQUIREMENTS.md](REQUIREMENTS.md)를 열고 미리 보기로 확인합니다. 심화 실습은 `REQUIREMENTS-ADVANCED.md`를 봅니다.
   - Windows: `Ctrl + Shift + V`
   - macOS: `Cmd + Shift + V`
3. **기능 구현**: 요구사항을 바탕으로 직접 코드를 작성합니다. 필요하면 구현 힌트를 참고합니다.
4. **동작 검증**: 예외 상황을 테스트하고 완료 체크리스트를 확인합니다. 확인한 항목은 `[ ]`를 `[x]`로 바꿉니다.
5. **결과 저장**: 변경 사항을 커밋하고 다음 실습을 준비합니다.

요구사항 문서는 브랜치마다 다릅니다. 브랜치를 전환하면 해당 실습의 문서로 바뀝니다.

## 다음 실습으로 전환하기

지금 작업을 커밋한 뒤 다음 시작 브랜치에서 작업 브랜치를 만듭니다. 아래는 실습 #2에서 #3으로 넘어갈 때의 예시입니다.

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
