import { Link, useLocation, useNavigate, useParams } from "react-router";
import usePost from "../../hooks/usePost.js";
import { deletePost } from "../../api/postApi.js";
import { getUser } from "../../utils/auth.js";
import Loading from "../../components/Loading.jsx";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 게시글 상세 : /posts/:postId
// - useParams로 postId를 꺼내서 서버에 조회한다.
// - location.state.search : 목록에서 넘겨준 쿼리 -> "목록으로" 이동 시 보던 페이지로 돌아간다.
// - 작성자 본인일 때만 수정, 삭제 버튼 표시 (서버 인증은 다음 단원에서)
// - 태그 클릭 -> 해당 태그로 목록 필터
export default function PostDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { post, loading, error } = usePost(postId);
  const user = getUser();

  if (loading) return <Loading />;
  if (error) {
    return (
      <div>
        <ErrorMessage message={error} />
        <Link to="/posts" className="button">목록으로</Link>
      </div>
    );
  }

  // 로그인 user와 작성자 id 비교
  const isOwner = user?.id === post.user?.id;

  const handleDelete = async () => {
    if (!confirm("이 게시글을 삭제하시겠습니까?")) return;
    try {
      await deletePost(post.id);
      // replace: true : 삭제된 상세 페이지 기록을 덮어쓴다.
      navigate("/posts", { replace: true });
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div>
      <h1>{post.title}</h1>
      <p className="postMeta">
        작성자 : {post.user?.name ?? "알 수 없음"}, {new Date(post.createdAt).toLocaleString()}
      </p>
      <div className="tags">
        {post.tags.map(tag => (
          <Link key={tag} to={`/posts?tag=${tag}`} className="tag">#{tag}</Link>
        ))}
      </div>
      <p className="content">{post.content}</p>

      <button onClick={()=>navigate(-1)} >뒤로가기</button>
      {/* ?.(옵셔널연산) : state.search가 없었을때 ?.를 사용시 프로그램이 죽지 않음! */}
      <Link to={`/posts${location.state?.search ?? ""}`} className="button" >목록으로</Link>
      {isOwner && (
        <>
          <Link to={`/posts/${post.id}/edit`} className="button">수정</Link>
          <button onClick={handleDelete}>삭제</button>
        </>
      )}
    </div>
  );
}
