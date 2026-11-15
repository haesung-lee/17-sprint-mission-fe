import { useState } from "react";
import { useNavigate } from "react-router";
import { createPost } from "../../api/postApi.js";
import { getUser } from "../../utils/auth.js";
import PostForm from "../../components/PostForm.jsx";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 게시글 등록 : /posts/new
// - 작성자 userId는 localStorage에 저장된 로그인 user에서 꺼낸다.
//   -> 로그인하지 않으면 userId가 없어서 서버에서 400
// - 등록 후 navigate로 상세 페이지 이동
// - replace: true : 등록 폼 기록을 덮어쓴다. -> 상세에서 뒤로가기 시 폼이 아닌 목록으로 이동
export default function PostCreatePage(){
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSubmit = async (form)=> {
    try {
      const newPost = await createPost({ ...form, userId: getUser()?.id });
      navigate(`/posts/${newPost.id}`, {replace:true});
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div>
      <h1>글쓰기</h1>
      <PostForm submitLabel="등록" onSubmit={handleSubmit}/>
      <ErrorMessage message={error} />
    </div>
  );
}
