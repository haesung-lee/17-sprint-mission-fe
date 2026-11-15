// 페이지네이션 
// - props : page(현재 페이지), totalPages(전체 페이지 수), onChange(페이지 변경 함수)
// - 페이지 번호를 state가 아닌 쿼리에 저장하므로 onChange에 usePostQuery의 setPage를 넘긴다.

const GROUP_SIZE = 5;

export default function Pagination({ page, totalPages, onChange }) {
  const startPage = Math.floor((page - 1) / GROUP_SIZE) * GROUP_SIZE + 1;
  const endPage = Math.min(startPage + GROUP_SIZE - 1, totalPages);
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>&lt;</button>
      {pageNumbers.map(number => (
        <button key={number} className={number === page ? "active" : ""} onClick={() => onChange(number)}>
          {number}
        </button>
      ))}
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>&gt;</button>
    </div>
  );
}
