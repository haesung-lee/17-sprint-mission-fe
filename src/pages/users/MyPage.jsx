import { Link, useNavigate } from "react-router";
import { deleteUser } from "../../api/userApi.js";
import { getUser, removeUser } from "../../utils/auth.js";

// 마이페이지 : /mypage
// - 서버 조회 없이 localStorage에 저장된 user를 보여준다.
// - 회원 탈퇴 : 서버에서 회원 + 작성한 게시글 삭제 -> localStorage 삭제(removeUser) -> 홈 이동
export default function MyPage() {
  const navigate = useNavigate();
  const user = getUser();

  if (!user) {
    return (
      <div>
        <h2>로그인이 필요합니다.</h2>
        <Link to="/login" className="button">로그인</Link>
      </div>
    );
  }

  const handleDelete = async () => {
    if (!confirm("탈퇴하면 작성한 게시글도 모두 삭제됩니다. 탈퇴하시겠습니까?")) return;
    try {
      await deleteUser(user.id);
      removeUser();
      navigate("/", { replace: true });
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div>
      <h1>마이페이지</h1>
      <div className="content">
        <p>아이디 : {user.username}</p>
        <p>이메일 : {user.email}</p>
        <p>이름 : {user.name}</p>
        <p>전화번호 : {user.phone ?? "-"}</p>
        <p>가입일 : {new Date(user.createdAt).toLocaleDateString()}</p>
      </div>
      <Link to="/mypage/edit" className="button">회원정보 수정</Link>
      <button onClick={handleDelete}>회원 탈퇴</button>
    </div>
  );
}
