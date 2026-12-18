# 약속 길잡이

친구들과 약속 날짜를 투표로 정하는 웹앱입니다. 약속마다 고유 링크(`/p/xxxx`)가 생기고, 친구들은 로그인 없이 이름만 입력해서 투표해요.

## 구조
- `public/index.html` : 화면 전체
- `api/poll.js` : 약속 만들기·불러오기
- `api/vote.js` : 투표 저장
- `lib/redis.js` : Upstash Redis 연결 (추가 설치할 패키지 없음)

## 배포 (Vercel)
1. 이 폴더 내용을 GitHub 저장소에 올려요. (`public`, `api`, `lib` 폴더와 파일이 저장소 맨 위에 보여야 해요)
2. vercel.com → Add New → Project → 저장소 Import → Deploy
3. 배포한 프로젝트의 Storage 탭 → Upstash Redis(Marketplace)를 만들고 Connect Project
   (환경변수 `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` 또는 `KV_REST_API_URL`, `KV_REST_API_TOKEN` 이 자동으로 들어가요)
4. Deployments → 가장 최근 배포의 ⋯ → Redeploy
5. 나온 주소로 접속해서 약속을 만들고 링크를 공유해요.

## 수정 후 업데이트
GitHub에서 파일을 수정하고 Commit하면 Vercel이 자동으로 다시 배포해요.

## 참고
- 약속과 투표는 180일 뒤 자동 삭제돼요.
- 약속 하나에 최대 100명까지 투표할 수 있어요.
