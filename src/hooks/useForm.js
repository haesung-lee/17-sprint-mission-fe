import { useState } from "react";

// useForm
// - form 값 제어 + 유효성 검사를 hook으로 분리한다. (회원가입, 회원정보 수정, 게시글 폼에서 같이 사용)
//   ex) const { values, isValid, handleChange, getError } = useForm({ title: "" }, validate);
// - validate(values) : 필드별 에러 메시지 객체를 반환하는 함수 ex) { title: "제목을 입력하세요." }
// - 에러는 state가 아니라 렌더링마다 values로 계산한다.
// - touched : 한 번이라도 입력한 필드 -> 처음부터 에러가 보이지 않도록

export default function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0; // 에러가 하나도 없으면 true

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  // 입력한 적 있는 필드의 에러만 반환
  const getError = (name) => (touched[name] ? errors[name] : undefined);

  return { values, setValues, isValid, handleChange, getError };
}
