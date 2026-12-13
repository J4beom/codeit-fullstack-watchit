# Watchit (코드잇 풀스택 Next.js 수업 실습)

영화 리뷰 사이트 Watchit을 Next.js App Router로 만듭니다. 데이터는 Watchit API(`https://learn.codeit.kr/api/watchit`)에서 받습니다.

## 실행 방법

```shell
npm install
npm run dev    # http://localhost:3000
```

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

다른 브랜치로 옮길 때는 아래처럼 합니다. 작업 중인 변경 사항은 사라집니다.

```shell
git checkout -b 3-api
git reset --hard origin/3-api
npm install
```
