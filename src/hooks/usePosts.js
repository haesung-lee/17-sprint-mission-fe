import { useEffect, useState } from "react";
import axios from "axios";
import { getPosts } from "../api/postApi.js";

// usePosts
// - 게시글 목록 조회 로직(state 4개 + useEffect)을 hook으로 분리한다.
//   ex) const { posts, pagination, loading, error } = usePosts({ page, limit: 10, orderBy, keyword, tag });
// - AbortController : 조건이 바뀌면 이전 요청을 취소한다.
//   -> 늦게 도착한 이전 응답이 화면을 덮어쓰는 문제 해결

export default function usePosts({ page = 1, limit = 10, orderBy = "recent", keyword = "", tag = "" }) {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ totalCount: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setLoading(true);
      setError(null);
      try {
        // 빈 문자열("")은 서버 검증(nonempty)에 걸림 -> undefined로 보내면 axios가 쿼리에서 제외
        const data = await getPosts(
          { page, limit, orderBy, keyword: keyword || undefined, tag: tag || undefined },
          controller.signal
        );
        setPosts(data.posts);
        setPagination(data.pagination);
      } catch (e) {
        if (axios.isCancel(e)) return; // 취소된 요청은 무시
        setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchPosts();

    // cleanup : 다음 요청 전에 이전 요청 취소
    return () => controller.abort();
  }, [page, limit, orderBy, keyword, tag]);

  return { posts, pagination, loading, error };
}
