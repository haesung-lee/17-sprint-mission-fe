# 11_react_blog

03_node_backend_blog API를 사용하는 React 블로그 예제

## 프로젝트 생성

```bash
npm create vite@latest 11_react_blog -- --template react --eslint
cd 11_react_blog
npm install        # 또는 npm i
npm install react-router        # 또는 npm i react-router
npm install axios        # 또는 npm i axios
```

## 환경 변수 (.env)

`.env`는 git에 올리지 않으므로 clone 후 직접 생성

```bash
cp .env.example .env      # Mac
copy .env.example .env    # Windows
```

```
# 로컬 실행 (백엔드 npm run dev)
VITE_API_URL=http://localhost:3000

# 도커 실행 (백엔드 npm run compose)
# VITE_API_URL=http://localhost:13000
```

> VITE_ 로 시작하는 값은 빌드 결과(js)에 그대로 들어가 브라우저에서 누구나 볼 수 있다.
> 비밀번호, API 키 같은 비밀 값은 프론트 환경변수에 넣지 않는다.

## 실행 방법

```bash
# 백엔드(03_node_backend_blog) 먼저 실행

# 의존성 설치 (최초 1회)
npm install        # 또는 npm i

# 개발 서버 실행
npm run dev
```

브라우저에서 http://localhost:5173 접속

## 배포 빌드 미리 확인

```bash
npm run build      # dist 폴더 생성
npm run preview    # http://localhost:4173 에서 빌드 결과 확인
```

## 테스트 계정

test1 ~ test3 / 1234

## 화면 - API

| 화면 | API |
|---|---|
| /signup | POST /users/signup |
| /login | POST /users/login |
| /mypage | DELETE /users/:id |
| /mypage/edit | PATCH /users/:id |
| /posts | GET /posts?page&limit&orderBy&keyword&tag |
| /posts/:postId | GET /posts/:id, DELETE /posts/:id |
| /posts/new | POST /posts |
| /posts/:postId/edit | GET /posts/:id, PATCH /posts/:id |


## 배포 (Render Static Site)

Render → New → Static Site
- Build Command : `npm ci && npm run build`
- Publish Directory : `dist`
- Environment : `VITE_API_URL=https://<백엔드>.onrender.com` (끝에 `/` 없이)
- Redirects/Rewrites : Source `/*` → Destination `/index.html` → Action `Rewrite`
  - BrowserRouter 사용 시 `/posts/1` 새로고침 404 방지

> VITE_ 환경변수는 빌드 시점에 코드에 들어간다. 값 변경 후에는 재빌드(Manual Deploy) 필요.
