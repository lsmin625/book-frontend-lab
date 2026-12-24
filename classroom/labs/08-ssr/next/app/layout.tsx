import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import "./menu.css";

// 모든 화면에 공통인 값 - 화면은 제목만 적고 사이트 이름은 여기서 한 번 붙임
export const metadata: Metadata = {
  title: { template: "%s · OnTables", default: "OnTables" },
};

// 루트 레이아웃 - 모든 화면을 감싸는 맨 바깥의 틀
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
