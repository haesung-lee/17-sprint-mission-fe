// 에러 메시지 표시
// - message : 인터셉터에서 서버 메시지로 바꿔둔 e.message
export default function ErrorMessage({ message }) {
  if (!message) return null;
  return <p className="errorText">{message}</p>;
}
