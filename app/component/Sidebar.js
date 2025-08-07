import React from "react";

import Image from "next/image";
import { Menu } from "antd";
import { MENU_ITEMS } from "../constatnt/menu";
function SidebarComponent({ collapsed }) {
  return (
    <>
      <section>
        <nav className="flex flex-col h-screen overflow-y-auto">
          <div className="flex justify-between items-center gap-4 p-4">
            {!collapsed && <h1 className="text-2xl text-white">Dashboard</h1>}
            <Image src="/logolight.svg" width={30} height={30} alt="logo" />
          </div>
          <div>
            <Menu
              theme="light"
              mode="inline"
              defaultSelectedKeys={["1"]}
              items={MENU_ITEMS}
            />
          </div>
        </nav>
      </section>
    </>
  );
}

export default SidebarComponent;
