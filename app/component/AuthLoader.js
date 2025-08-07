"use client";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const antIcon = (
  <LoadingOutlined
    style={{ fontSize: 40 }}
    spin
    className="text-blue-500 animate-spin"
  />
);

export default function AuthLoader({ message = "Authenticating..." }) {
  return (
    <div className="fixed inset-0 z-50 bg-white/80 dark:bg-[#1b1c2d]/80 backdrop-blur-md flex flex-col items-center justify-center">
      <Spin indicator={antIcon} />
      <p className="mt-4 text-gray-600 dark:text-gray-300 text-base animate-pulse">
        {message}
      </p>
    </div>
  );
}
