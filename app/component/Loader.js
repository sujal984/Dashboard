"use client";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const antIcon = (
  <LoadingOutlined
    style={{ fontSize: 48 }}
    spin
    className="text-blue-500 animate-spin"
  />
);

export default function FullPageLoader() {
  return (
    <div className="fixed inset-0 z-50 bg-[#1b1c2d] flex flex-col items-center justify-center gap-4 text-white">
      <Spin indicator={antIcon} />
      <p className="text-lg tracking-wide font-semibold animate-pulse">
        Loading, please wait...
      </p>
    </div>
  );
}
