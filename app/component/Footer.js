"use client";
import Image from "next/image";

function FooterComponent() {
  return (
    <>
      <footer className=" flex flex-col sm:flex-row justify-between items-center gap-4 ">
        <Image src="/logodark.svg" width={40} height={40} alt="logo" />
        <span className="font-16">
          &copy; 2025 Dashboard. All rights reserved.
        </span>
      </footer>
    </>
  );
}

export default FooterComponent;
