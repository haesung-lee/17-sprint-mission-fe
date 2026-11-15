import { useState } from "react";
import { useNavigate } from "react-router";
import { signup } from "../../api/userApi.js";
import useForm from "../../hooks/useForm.js";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 회원가입 : /signup
// - useForm으로 값 제어 + 유효성 검사
// - 중복 username, email은 서버에서 400 -> 서버 메시지 표시 ex) 이미 사용 중인 username입니다.

// 유효성 검사 : 백엔드 SignupRequestStruct와 같은 기준
const validate = ({ username, email, password, name, phone }) => {
  const errors = {};
  if (!/^[a-zA-Z0-9_]{4,20}$/.test(username)) errors.username = "아이디는 영문, 숫자, _ 4~20자로 입력하세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "이메일 형식이 올바르지 않습니다.";
  if (password.length < 4 || password.length > 20) errors.password = "비밀번호는 4~20자로 입력하세요.";
  if (!name.trim()) errors.name = "이름을 입력하세요.";
  // phone은 선택 -> 입력했을 때만 검사
  if (phone && !/^01[016789]-\d{3,4}-\d{4}$/.test(phone)) errors.phone = "ex) 010-1234-5678";
  return errors;
};

const initialValues = { username: "", email: "", password: "", name: "", phone: "" };

export default function SignupPage() {
  const navigate = useNavigate();
  const { values, isValid, handleChange, getError } = useForm(initialValues, validate);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // phone이 빈 문자열이면 서버 검증(pattern)에 걸림 -> undefined로 보내면 JSON에서 제외
      await signup({ ...values, phone: values.phone || undefined });
      alert("회원가입이 완료되었습니다.");
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>회원가입</h1>
      <form className="postForm" onSubmit={handleSubmit}>
        <input name="username" value={values.username} onChange={handleChange} placeholder="아이디"
          className={getError("username") ? "invalid" : ""} />
        {getError("username") && <p className="errorText">{getError("username")}</p>}

        <input name="email" value={values.email} onChange={handleChange} placeholder="이메일"
          className={getError("email") ? "invalid" : ""} />
        {getError("email") && <p className="errorText">{getError("email")}</p>}

        <input name="password" type="password" value={values.password} onChange={handleChange} placeholder="비밀번호"
          className={getError("password") ? "invalid" : ""} />
        {getError("password") && <p className="errorText">{getError("password")}</p>}

        <input name="name" value={values.name} onChange={handleChange} placeholder="이름"
          className={getError("name") ? "invalid" : ""} />
        {getError("name") && <p className="errorText">{getError("name")}</p>}

        <input name="phone" value={values.phone} onChange={handleChange} placeholder="전화번호 (선택)"
          className={getError("phone") ? "invalid" : ""} />
        {getError("phone") && <p className="errorText">{getError("phone")}</p>}

        <ErrorMessage message={error} />
        <button type="submit" disabled={!isValid}>회원가입</button>
      </form>
    </div>
  );
}
