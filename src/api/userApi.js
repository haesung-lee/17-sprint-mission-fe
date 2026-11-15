import api from "./api.js";

// 사용자 API
// - 로그인 정보 저장(saveUser, removeUser)은 각 페이지에서 처리

// 회원가입 : POST /users/signup  { username, email, password, name, phone }
export async function signup(data) {
  const response = await api.post("/users/signup", data);
  return response.data;
}

// 로그인 : POST /users/login  { username, password }
export async function login(data) {
  const response = await api.post("/users/login", data);
  return response.data;
}

// 회원정보 수정 : PATCH /users/:id  { email, password, name, phone }
export async function updateUser(id, data) {
  const response = await api.patch(`/users/${id}`, data);
  return response.data;
}

// 회원 탈퇴 : DELETE /users/:id -> 204
export async function deleteUser(id) {
  await api.delete(`/users/${id}`);
}
