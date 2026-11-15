import api from "./api.js";

// 게시글 API
// - 각 함수는 response.data(서버가 보낸 JSON)만 반환한다.

// 목록 조회 : GET /posts?page=1&limit=10&orderBy=recent&keyword=&tag=
// - signal : 요청 취소용 (usePosts의 AbortController)
export async function getPosts(params, signal) {
  const response = await api.get("/posts", { params, signal });
  return response.data; // { pagination, posts }
}

// 상세 조회 : GET /posts/:id
export async function getPost(id, signal) {
  const response = await api.get(`/posts/${id}`, { signal });
  return response.data;
}

// 등록 : POST /posts  { title, content, tags, userId }
export async function createPost(data) {
  const response = await api.post("/posts", data);
  return response.data;
}

// 수정 : PATCH /posts/:id  { title, content, tags }
export async function updatePost(id, data) {
  const response = await api.patch(`/posts/${id}`, data);
  return response.data;
}

// 삭제 : DELETE /posts/:id -> 204 (응답 body 없음)
export async function deletePost(id) {
  await api.delete(`/posts/${id}`);
}
