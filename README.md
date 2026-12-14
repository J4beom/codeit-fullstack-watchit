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
| `1-skeleton` | #1 Watchit 뼈대 만들기 |
| `2-search` | #2 검색창으로 페이지 이동하기 |
| `3-api` | #3 서버 컴포넌트로 API 연동하기 |
| `4-common-ui` | #4 공통 UI 만들기 |
| `5-polish` | #5 사이트 다듬기 |
| `6-rendering` | #6 빌드 결과로 렌더링 방식 확인하기 |
| `7-review` | #7 서버 액션으로 리뷰 남기기 |

다음 실습으로 옮길 때는 지금 작업을 커밋한 뒤 시작 브랜치에서 새 브랜치를 만듭니다.

```shell
git add -A && git commit -m "실습 2"
git status                               # working tree clean 확인
git fetch origin
git switch -c practice-3 origin/3-api
npm install
```

## 배포하기 (Vercel)

1. 실습을 마친 브랜치를 내 저장소에 푸시합니다. `git push -u origin practice-5`
2. 내 저장소의 **Settings → General → Default branch**를 `practice-5`로 바꿉니다. Vercel은 `main` 브랜치가 없으면 저장소의 기본 브랜치를 배포합니다.
3. Vercel에서 내 저장소를 Import하고 Deploy합니다.
4. 이후에는 커밋하고 `git push`하면 자동으로 다시 배포됩니다.
