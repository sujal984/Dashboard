"use client";
import { Result, Button } from "antd";
import Link from "next/link";
import HeaderComponent from "./component/Header";
import FooterComponent from "./component/Footer";
import ThemeToggle from "./helper/ThemeToggler";

export default function NotFound() {
  return (
    <>
      <section>
        <div className="min-h-screen flex flex-col ">
          <HeaderComponent />
          <div className="flex-grow flex items-center justify-center">
            <Result
              status={404}
              title="404"
              subTitle="Page Not Found"
              extra={
                <Link href="/admin/login">
                  <Button type="primary">Back Home</Button>
                </Link>
              }
              className="!m-0"
            />
          </div>
          <FooterComponent />
        </div>
      </section>
    </>
  );
}
