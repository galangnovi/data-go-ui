import type { ReactNode } from "react";
import Navbar from "../components/navbar";
import SideBar from "../components/sideBar";

export default function SettingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full">
      <div className="">
        <Navbar />
      </div>
      <SideBar/>
      <main className="w-full pl-0 lg:pl-60 pt-20 lg:pt-25 relative">{children}</main>
      <footer className=" flex flex-col pl-0 lg:pl-60 mt-4 text-lg lg:text-xl pb-3 px-4 lg:px-0">
        <span className="font-medium">Designed and Coded By Data Go Platform</span>
        <span className="font-medium">©CopyRight 2025</span>
      </footer>
    </div>
  );
}
