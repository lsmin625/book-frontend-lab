// OnTables API의 주소와 응답의 모양 - 실습 서버(shared/api-server.ts)가 4000번에서 이 API를 대신함
export const API = "http://localhost:4000";

export type ApiMenu = { id: number; name: string; price: number; soldOut: boolean };
export type ApiStore = { id: number; name: string; description: string };

// 금액 표시
const formatter = new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" });

export function formatPrice(price: number) {
  return formatter.format(price);
}
