import CartBar from "@/components/CartBar";
import StoreHeader from "@/components/StoreHeader";
import { getStore } from "@/shared/store-api";

// 가게 번호는 요청이 와야 알 수 있는 값 - 이 화면은 서버의 응답을 기다렸다가 바뀌어도 된다는 표시
export const instant = false;

// 손님 화면이 함께 쓰는 틀 - 머리줄과 하단 바
export default async function GuestLayout({ children, params }: LayoutProps<"/stores/[storeId]">) {
  const { storeId } = await params;
  const store = await getStore(storeId);

  return (
    <>
      <StoreHeader name={store?.name ?? "OnTables"} />
      <main>{children}</main>
      <CartBar base={`/stores/${storeId}`} />
    </>
  );
}
