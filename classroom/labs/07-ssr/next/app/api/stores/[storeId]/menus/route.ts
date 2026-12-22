import { API } from "@/shared/api";

// 서버 코드 - 가게의 메뉴를 OnTables API에서 받아 돌려줌 (브라우저에게는 같은 출처라 CORS에 걸리지 않음)
export async function GET(_request: Request, { params }: RouteContext<"/api/stores/[storeId]/menus">) {
  const { storeId } = await params;

  const response = await fetch(`${API}/api/stores/${storeId}/menus`);
  return Response.json(await response.json(), { status: response.status });
}
