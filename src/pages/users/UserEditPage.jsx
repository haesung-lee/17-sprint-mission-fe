import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { updateUser } from "../../api/userApi.js";
import { getUser, saveUser } from "../../utils/auth.js";
import useForm from "../../hooks/useForm.js";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 회원정보 수정 : /mypage/edit
// - 아이디(username)는 수정 불가
// - 비밀번호는 입력했을 때만 변경
// - 수정 성공 -> 응답 user로 localStorage 갱신(saveUser) -> 마이페이지 이동

const validate = ({ email, password, name, phone }) => {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "이메일 형식이 올바르지 않습니다.";
  if (password && (password.length < 4 || password.length > 20)) errors.password = "비밀번호는 4~20자로 입력하세요.";
  if (!name.trim()) errors.name = "이름을 입력하세요.";
  if (phone && !/^01[016789]-\d{3,4}-\d{4}$/.test(phone)) errors.phone = "ex) 010-1234-5678";
  return errors;
};

export default function UserEditPage() {
  const navigate = useNavigate();
  const user = getUser();
  // hook은 조건문(return) 위에서 호출해야 한다. -> user가 없을 때도 빈 값으로 호출
  const { values, isValid, handleChange, getError } = useForm(
    { email: user?.email ?? "", password: "", name: user?.name ?? "", phone: user?.phone ?? "" },
    validate
  );
  const [error, setError] = useState(null);

  if (!user) {
    return (
      <div>
        <h2>로그인이 필요합니다.</h2>
        <Link to="/login" className="button">로그인</Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 빈 값(password, phone)은 undefined -> 보내지 않음(수정하지 않음)
      const updated = await updateUser(user.id, {
        ...values,
        password: values.password || undefined,
        phone: values.phone || undefined,
      });
      saveUser(updated);
      navigate("/mypage", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>회원정보 수정</h1>
      <form className="postForm" onSubmit={handleSubmit}>
        <input value={user.username} disabled />

        <input name="email" value={values.email} onChange={handleChange} placeholder="이메일"
          className={getError("email") ? "invalid" : ""} />
        {getError("email") && <p className="errorText">{getError("email")}</p>}

        <input name="password" type="password" value={values.password} onChange={handleChange} placeholder="새 비밀번호 (변경 시에만 입력)"
          className={getError("password") ? "invalid" : ""} />
        {getError("password") && <p className="errorText">{getError("password")}</p>}

        <input name="name" value={values.name} onChange={handleChange} placeholder="이름"
          className={getError("name") ? "invalid" : ""} />
        {getError("name") && <p className="errorText">{getError("name")}</p>}

        <input name="phone" value={values.phone} onChange={handleChange} placeholder="전화번호 (선택)"
          className={getError("phone") ? "invalid" : ""} />
        {getError("phone") && <p className="errorText">{getError("phone")}</p>}

        <ErrorMessage message={error} />
        <button type="submit" disabled={!isValid}>수정</button>
      </form>
      <button onClick={() => navigate(-1)}>취소</button>
    </div>
  );
}
