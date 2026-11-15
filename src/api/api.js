import axios from "axios";

// axios 인스턴스 : baseURL 등 공통 설정
// - api.get("/posts") = axios.get("http://localhost:3000/posts")
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// 응답 인터셉터 : 모든 응답이 컴포넌트에 도착하기 전에 실행
// - 백엔드 에러 응답 형식 : { name, message }
// - error.message를 서버 메시지로 바꿔두면 컴포넌트에서는 e.message만 사용하면 된다.
//   ex) "Request failed with status code 404" -> "게시글을 찾을 수 없습니다."
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.message) {
      error.message = error.response.data.message;
    }
    return Promise.reject(error);
  }
);

export default api;
