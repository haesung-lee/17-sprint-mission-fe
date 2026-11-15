import { useEffect, useState } from "react";
import axios from "axios";
import { getPost } from "../api/postApi.js";

// usePost
// - 게시글 상세 조회 (상세, 수정 페이지에서 같이 사용)
//   ex) const { post, loading, error } = usePost(postId);
// - 없는 게시글이면 서버가 404 -> error에 "게시글을 찾을 수 없습니다." 저장

export default function usePost(postId) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPost() {
      setLoading(true);
      setError(null);
      try {
        const data = await getPost(postId, controller.signal);
        setPost(data);
      } catch (e) {
        if (axios.isCancel(e)) return;
        setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchPost();

    return () => controller.abort();
  }, [postId]);

  return { post, loading, error };
}
