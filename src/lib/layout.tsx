import type { ReactNode } from "react";
import Navbar from "../components/navbar";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full">
      <div className="">
        <Navbar />
      </div>
      <main className="w-full pt-20 lg:pt-25">{children}</main>
      <footer className=" flex flex-col text-lg lg:text-xl pb-3 px-4 lg:px-0">
        <span className="font-medium">Designed and Coded By Data Go Platform</span>
        <span className="font-medium">©CopyRight 2025</span>
      </footer>
    </div>
  );
}
