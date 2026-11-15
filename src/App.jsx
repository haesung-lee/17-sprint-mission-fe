import { BrowserRouter, Route, Routes } from "react-router";

// 레이아웃
import Layout from "./layouts/Layout.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import SignupPage from "./pages/auth/SignupPage.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import MyPage from "./pages/users/MyPage.jsx";
import UserEditPage from "./pages/users/UserEditPage.jsx";
import PostListPage from "./pages/posts/PostListPage.jsx";
import PostDetailPage from "./pages/posts/PostDetailPage.jsx";
import PostCreatePage from "./pages/posts/PostCreatePage.jsx";
import PostEditPage from "./pages/posts/PostEditPage.jsx";
import NotFoundPage from "./pages/not-found/NotFoundPage.jsx";

// 라우팅 구성
// - 화면 주소(React Router)와 서버 API 주소(axios)는 별개
//   ex) 화면 /posts/new -> API POST /posts
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout(Header + Footer) 안에서 Outlet 자리에 렌더링 되는 페이지들 */}
        <Route path="/" element={<Layout/>}>
          <Route index element={<HomePage/>} />

          {/* Users */}
          <Route path="signup" element={<SignupPage/>} />
          <Route path="login" element={<LoginPage/>} />
          <Route path="mypage" element={<MyPage/>} />
          <Route path="mypage/edit" element={<UserEditPage/>} />

          {/* Posts - posts/new를 :postId보다 먼저 */}
          <Route path="posts" element={<PostListPage/>} />
          <Route path="posts/new" element={<PostCreatePage/>} />
          <Route path="posts/:postId" element={<PostDetailPage/>} />
          <Route path="posts/:postId/edit" element={<PostEditPage/>} />
        </Route>

        {/* 상위 라우팅 패턴 이외의 모든 패턴은 NotFound 처리! */}
        <Route path="*" element={<NotFoundPage/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
