import React from "react";
import LeftAside from "./LeftAside";
import RightAside from "./RightAside";
import HomePage from "../../pages/HomePage";

export default function AppShell() {
  return (
    <div>
      <div className="mx-auto flex w-full max-w-7xl">
        <LeftAside />

        <main className="min-h-dvh w-full max-w-2xl flex-1 border-slate-200 pb-16 lg:border-r lg:pb-0">
       <HomePage/>
        </main>

        <RightAside />
      </div>
    </div>
  );
}