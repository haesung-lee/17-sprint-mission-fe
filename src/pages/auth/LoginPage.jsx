import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../../api/userApi.js";
import { saveUser } from "../../utils/auth.js";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 로그인 : /login
// - 로그인 성공 -> 응답 user를 localStorage에 저장(saveUser) -> 게시판 이동
// - 실패 -> 서버 메시지 표시 ex) 사용자를 찾을 수 없습니다. / 비밀번호가 맞지 않습니다.
export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(form);
      saveUser(user);
      navigate("/posts", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>로그인</h1>
      <form className="postForm" onSubmit={handleSubmit}>
        <input name="username" value={form.username} onChange={handleChange} placeholder="아이디" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="비밀번호" />
        <ErrorMessage message={error} />
        <button type="submit" disabled={!form.username || !form.password}>로그인</button>
      </form>
    </div>
  );
}
