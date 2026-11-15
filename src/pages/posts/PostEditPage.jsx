import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import usePost from "../../hooks/usePost.js";
import { updatePost } from "../../api/postApi.js";
import PostForm from "../../components/PostForm.jsx";
import Loading from "../../components/Loading.jsx";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 게시글 수정 : /posts/:postId/edit
// - 기존 게시글을 조회해서 폼에 채운다.
//   -> PostForm은 처음 렌더링될 때만 initialValues를 사용하므로 조회가 끝난 뒤에 렌더링
// - 수정 후 상세 페이지로 이동 (replace: true -> 상세에서 뒤로가기 시 수정 폼으로 돌아가지 않는다.)
export default function PostEditPage(){
  const {postId} = useParams();
  const navigate = useNavigate(); // 페이지 이동
  const {post, loading, error} = usePost(postId);
  const [submitError, setSubmitError] = useState(null);

  if (loading) return <Loading />;
  if (error) {
    return (
      <div>
        <ErrorMessage message={error} />
        <Link to="/posts" className="button">목록으로</Link>
      </div>
    );
  }

  const handleSubmit = async (form) =>{
    try {
      await updatePost(postId, form);
      navigate(`/posts/${postId}`, {replace:true} );
    } catch (e) {
      setSubmitError(e.message);
    }
  }

  return (
    <div>
      <h1>글 수정</h1>
      <PostForm
        initialValues={{title:post.title, content:post.content, tags:post.tags}}
        submitLabel="수정"
        onSubmit={handleSubmit}
      />
      <ErrorMessage message={submitError} />
      <button onClick={()=>navigate(-1)} >취소</button>
    </div>
  );
}
