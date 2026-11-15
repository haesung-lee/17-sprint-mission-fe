import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { getUser, removeUser } from "../utils/auth.js";

// 공통 Header
// - 로그인 O : 이름, 마이페이지, 로그아웃 / 로그인 X : 로그인, 회원가입
// - NavLink : 현재 경로와 일치하면 isActive가 true
//   -> /posts는 end가 없으므로 /posts/new, /posts/:postId 에서도 활성화

const navClass = ({ isActive }) => (isActive ? "navLink active" : "navLink");

export default function Header() {
  const navigate = useNavigate();
  useLocation(); // 페이지 이동 시 Header를 다시 렌더링 -> 로그인 상태 갱신
  const user = getUser();

  // 로그아웃 : 서버 호출 없이 localStorage만 삭제
  const handleLogout = () => {
    removeUser();
    navigate("/");
  };

  return (
    <header className="header">
      <h2>
        <Link to="/">Blog</Link>
      </h2>
      <nav>
        <NavLink to="/" end className={navClass}>Home</NavLink>
        <NavLink to="/posts" className={navClass}>게시판</NavLink>
      </nav>
      <div className="headerUser">
        {user ? (
          <>
            <span>{user.name}님</span>
            <NavLink to="/mypage" className={navClass}>마이페이지</NavLink>
            <button onClick={handleLogout}>로그아웃</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={navClass}>로그인</NavLink>
            <NavLink to="/signup" className={navClass}>회원가입</NavLink>
          </>
        )}
      </div>
    </header>
  );
}
