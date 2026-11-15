import useForm from "../hooks/useForm.js";

// 게시글 폼 (등록, 수정 페이지에서 같이 사용)
// - props : initialValues(초기 값), submitLabel(버튼 이름), onSubmit(제출 함수)
// - tag : 입력 중인 태그 글자, tags : 엔터로 추가된 태그 목록(칩)
// - 서버로는 title, content, tags만 보낸다.

// 유효성 검사 : 백엔드 CreatePostRequestStruct와 같은 기준 + 태그 5글자 이내
const validate = ({ title, content, tag }) => {
  const errors = {};
  if (title.trim().length < 1 || title.trim().length > 50) errors.title = "제목은 1~50자로 입력하세요.";
  if (!content.trim()) errors.content = "내용을 입력하세요.";
  if (tag.trim().length > 5) errors.tag = "태그는 5글자 이내로 입력하세요.";
  return errors;
};

export default function PostForm({ initialValues = { title: "", content: "", tags: [] }, submitLabel, onSubmit }) {
  const { values, setValues, isValid, handleChange, getError } = useForm({ ...initialValues, tag: "" }, validate);

  // 엔터 -> 태그 칩 추가
  const handleTagKeyDown = (e) => {
    // 한글 입력 중(조합 중) 엔터는 무시 -> 마지막 글자가 한 번 더 추가되는 문제 방지
    if (e.nativeEvent.isComposing) return;
    if (e.key !== "Enter") return;

    e.preventDefault(); // 엔터로 form이 제출되지 않도록
    const tag = values.tag.trim();
    if (!tag || getError("tag") || values.tags.includes(tag)) return;

    setValues(prev => ({ ...prev, tags: [...prev.tags, tag], tag: "" }));
  };

  // 칩의 X 클릭 -> 태그 삭제
  const handleTagRemove = (target) => {
    setValues(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== target) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { title, content, tags } = values;
    onSubmit({ title, content, tags });
  };

  return(
    <form className="postForm" onSubmit={handleSubmit}>
      <input
        name="title"
        value={values.title}
        onChange={handleChange}
        placeholder="제목"
        className={getError("title") ? "invalid" : ""}
      />
      {getError("title") && <p className="errorText">{getError("title")}</p>}

      <textarea
        name="content"
        value={values.content}
        onChange={handleChange}
        placeholder="내용"
        rows={5}
        className={getError("content") ? "invalid" : ""}
      />
      {getError("content") && <p className="errorText">{getError("content")}</p>}

      <input
        name="tag"
        value={values.tag}
        onChange={handleChange}
        onKeyDown={handleTagKeyDown}
        placeholder="태그 입력 후 Enter"
        className={getError("tag") ? "invalid" : ""}
      />
      {getError("tag") && <p className="errorText">{getError("tag")}</p>}

      <div className="tags">
        {values.tags.map(tag => (
          <span key={tag} className="chip">
            #{tag}
            <button type="button" onClick={() => handleTagRemove(tag)}>×</button>
          </span>
        ))}
      </div>

      {/* 유효성 검사를 통과하지 않으면 버튼 비활성화 */}
      <button type="submit" disabled={!isValid}>{submitLabel}</button>
    </form>
  )
}
