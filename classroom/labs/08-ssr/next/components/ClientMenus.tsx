'use client';

import { useEffect, useState } from "react";
import MenuCard from "@/components/MenuCard";
import type { ApiMenu } from "@/shared/api";

export default function ClientMenus({ storeId }: { storeId: string }) {
  const [menus, setMenus] = useState<ApiMenu[]>([]);

  useEffect(() => {
    fetch(`/api/stores/${storeId}/menus`)
      .then((response) => response.json())
      .then(setMenus);
  }, [storeId]);

  return menus.map((menu) => <MenuCard key={menu.id} menu={menu} />);
}
