import type { Metadata } from "next";
import ClientMenus from "@/components/ClientMenus";
import OpenedAt from "@/components/OpenedAt";

export const instant = false;

export const metadata: Metadata = {
  title: "골목분식 메뉴판",
  description: "골목 어귀의 분식집 - 테이블에서 바로 주문",
  openGraph: { title: "골목분식 메뉴판", description: "골목 어귀의 분식집 - 테이블에서 바로 주문" },
};

export default async function MenuPage({ params }: PageProps<"/stores/[storeId]/menu">) {
  const { storeId } = await params;

  return (
    <section>
      <h2 className="section-title">메뉴</h2>
      <ClientMenus storeId={storeId} />
      <OpenedAt />
    </section>
  );
}
