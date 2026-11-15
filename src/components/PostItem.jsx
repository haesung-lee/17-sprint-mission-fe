import { Link, useLocation } from "react-router";

// 게시글 목록의 한 줄
// - post.user : 서버에서 populate로 채워진 작성자 정보 { id, username, name }
// - Link의 state로 현재 쿼리(?page=2&keyword=node)를 전달 -> 상세에서 "목록으로" 이동 시 사용

export default function PostItem({ post }) {
  const location = useLocation();
  const { id, title, user, tags, createdAt } = post;

  return (
    <li>
      <Link to={`/posts/${id}`} state={{ search: location.search }} className="postItem">
        <p className="postTitle">{title}</p>
        <p className="postMeta">
          {/* 탈퇴한 회원의 글이면 user가 null */}
          {user?.name ?? "알 수 없음"} · {new Date(createdAt).toLocaleDateString()}
          {tags.map(tag => (<span key={tag} className="tag">#{tag}</span>))}
        </p>
      </Link>
    </li>
  );
}
