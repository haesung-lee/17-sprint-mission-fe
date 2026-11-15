import { Link } from "react-router";

export default function HomePage() {
  return (
    <div>
      <h1>Home 입니다.</h1>
      <p>03_node_backend_blog API를 사용하는 블로그 예제입니다.</p>
      <Link to="/posts">게시판</Link><br/>
      <Link to="/posts?keyword=node&orderBy=oldest">게시판 - node 검색, 오래된순</Link><br/>
      <Link to="/posts?tag=react">게시판 - react 태그</Link><br/>
      <Link to="/login">로그인 (test1 / 1234)</Link><br/>
      <Link to="/signup">회원가입</Link><br/>
    </div>
  );
}
