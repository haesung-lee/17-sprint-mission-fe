import { Link } from "react-router";
import usePostQuery from "../../hooks/usePostQuery.js";
import usePosts from "../../hooks/usePosts.js";
import PostItem from "../../components/PostItem.jsx";
import Pagination from "../../components/Pagination.jsx";
import Loading from "../../components/Loading.jsx";
import ErrorMessage from "../../components/ErrorMessage.jsx";

// 게시판 목록 : /posts?page=2&keyword=node&orderBy=oldest&tag=react
// - 검색어, 정렬, 페이지, 태그를 state가 아닌 주소(쿼리)에 저장 -> 새로고침, 뒤로가기, 링크 공유 시에도 유지
// - 쿼리 읽기/변경 : usePostQuery, 서버 조회 : usePosts
// - 페이지 수(totalPages)는 서버가 계산해서 보내준다.

const LIMIT = 10;

export default function PostListPage(){
  const {page, keyword, orderBy, tag, setPage, setKeyword, setOrderBy, setTag} = usePostQuery();
  const {posts, pagination, loading, error} = usePosts({page, limit: LIMIT, orderBy, keyword, tag});

  const handleSearch = (e)=>{
    e.preventDefault();
    const value = new FormData(e.currentTarget).get("keyword").trim();
    setKeyword(value);
  };

  const handleOrderChange = (e)=>{
    setOrderBy(e.target.value);
  }

  return (
    <div>
      <div className="titleBar">
        <h1>게시판</h1>
        <Link to="/posts/new" className="button" >글쓰기</Link>
      </div>
      <div className="toolbar">
        <form onSubmit={handleSearch} key={keyword}>
          <input type="text" name="keyword" defaultValue={keyword} placeholder="제목, 내용 검색" />
          <button type="submit">검색</button>
        </form>
        <select value={orderBy} onChange={handleOrderChange}>
          <option value="recent">최신순</option>
          <option value="oldest">오래된순</option>
        </select>
        {/* 태그 필터가 있을 때만 표시, X 클릭 시 해제 */}
        {tag && (
          <span className="chip">
            #{tag}
            <button type="button" onClick={() => setTag("")}>×</button>
          </span>
        )}
        <span>총 {pagination.totalCount}개</span>
      </div>

      {loading && <Loading />}
      <ErrorMessage message={error} />

      {!loading && !error && (
        <>
          <ul className="postList">
            {posts.map(post => (<PostItem key={post.id} post={post}></PostItem>))}
          </ul>
          {posts.length === 0 && <p>검색 결과가 없습니다.</p>}
          <Pagination page={page} totalPages={pagination.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
