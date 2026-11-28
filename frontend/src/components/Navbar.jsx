// components/Navbar.jsx

import { ClipboardList, UserRound } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="shrink-0 h-16 sm:h-18">
      <div
        className="h-full px-4 sm:px-8 flex justify-between
        items-center bg-slate-50 text-indigo-600 shadow-sm
        border-b border-indigo-200  rounded-b-2xl"
      >
        <div className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 sm:h-8 sm:w-8" />
          <h1 className="text-xl sm:text-3xl font-bold">Task Manager</h1>
        </div>

        <button
          type="button"
          aria-label="User menu"
          className="rounded-full bg-indigo-50 p-2
          hover:bg-indigo-100 active:bg-indigo-200"
        >
          <UserRound className="h-6 w-6 sm:h-8 sm:w-8" />
        </button>
      </div>
    </nav>
  );
};
