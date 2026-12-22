'use client';

// 손님이 메뉴판을 연 시각
export default function OpenedAt() {
  const now = new Date();
  const openedAt = now.toLocaleTimeString("ko-KR") + "." + String(now.getMilliseconds()).padStart(3, "0");

  return <p className="note">메뉴판을 연 시각 {openedAt}</p>;
}
