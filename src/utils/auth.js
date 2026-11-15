// 로그인 사용자 정보를 localStorage에 저장 / 복원
// - Header는 useLocation을 사용 -> 페이지 이동 시 다시 렌더링되면서 getUser()로 다시 읽음

const KEY = "user";

export function getUser() {
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : null;
}

export function saveUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function removeUser() {
  localStorage.removeItem(KEY);
}
