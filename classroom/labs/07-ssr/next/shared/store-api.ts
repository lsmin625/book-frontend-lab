import { cacheLife } from "next/cache";
import { API, type ApiStore } from "@/shared/api";

// 가게 정보(이름 · 설명)를 OnTables API에서 가져옴 - 한 시간 동안 받아 둔 값을 다시 씀
export async function getStore(storeId: string): Promise<ApiStore | null> {
  "use cache";
  cacheLife("hours");
  const response = await fetch(`${API}/api/stores/${storeId}`);
  return response.ok ? response.json() : null;
}
