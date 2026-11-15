import { useSearchParams } from "react-router";

// usePostQuery
// - 게시판 목록의 쿼리(page, keyword, orderBy, tag)를 읽고 변경하는 로직을 hook으로 분리한다.
//   ex) const { page, keyword, orderBy, tag, setPage, setKeyword, setOrderBy, setTag } = usePostQuery();
// - 기본값(page=1, orderBy=recent, keyword/tag 없음)은 주소에 남기지 않는다.
export default function usePostQuery() {
  // url query를 조작하는 hook
  const [searchParams, setSearchParams] = useSearchParams();

  // 쿼리값은 항상 문자열, page => 숫자 변환 필요
  const page = Number(searchParams.get("page")) || 1; // null이면 1
  const keyword = searchParams.get("keyword") ?? "";
  const orderBy = searchParams.get("orderBy") ?? "recent";
  const tag = searchParams.get("tag") ?? "";

  // 페이지 변경 : 기존 쿼리를 복사한 뒤 page만 변경, -> keyword, orderBy, tag 유지!
  const setPage = (nextPage) => {
    const nextParams = new URLSearchParams(searchParams); // 초기 쿼리 유지!
    if (nextPage === 1) nextParams.delete("page");
    else nextParams.set("page", nextPage);
    setSearchParams(nextParams);
  };

  // 검색어 변경 : page를 지워서 1페이지로 이동
  const setKeyword = (nextKeyword) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextKeyword) nextParams.set("keyword", nextKeyword);
    else nextParams.delete("keyword");
    nextParams.delete("page");
    setSearchParams(nextParams);
  };

  // 정렬 변경 : page를 지워서 1페이지로 이동
  const setOrderBy = (nextOrderBy) =>{
    const nextParams = new URLSearchParams(searchParams);
    if(nextOrderBy === "recent") nextParams.delete("orderBy");
    else nextParams.set("orderBy", nextOrderBy);
    nextParams.delete("page");
    setSearchParams(nextParams);
  }

  // 태그 변경 : 빈 값이면 태그 필터 해제, page를 지워서 1페이지로 이동
  const setTag = (nextTag) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextTag) nextParams.set("tag", nextTag);
    else nextParams.delete("tag");
    nextParams.delete("page");
    setSearchParams(nextParams);
  };

  return {page, keyword, orderBy, tag, setPage, setKeyword, setOrderBy, setTag};
}
