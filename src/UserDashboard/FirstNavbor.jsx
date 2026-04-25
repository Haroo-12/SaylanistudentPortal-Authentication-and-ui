import { Search, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export default function FirstNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">

      {/* Top Row */}
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">

        {/* LEFT: Logo + Menu */}
        <div className="flex items-center gap-3">
          <div className="lg:hidden cursor-pointer" onClick={() => setOpen(!open)}>
            <Menu />
          </div>

          <img
            src="https://lms.saylanimit.com/logo.png"
            alt="logo"
            className="w-[100px] h-[60px]"
          />
        </div>

        {/* RIGHT (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 w-full max-w-2xl">

          {/* Search */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search Course"
              className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg"
            />
            <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
          </div>

          {/* Dropdown */}
          <select className="px-3 py-2 rounded border border-gray-200 bg-white font-bold">
            <option>Enrolled</option>
          </select>

          {/* Buttons */}
          <button className="px-4 py-2 bg-black text-white rounded-lg">
            Feedback
          </button>

          <button className="p-2 bg-black text-white rounded-lg">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`${open ? "flex" : "hidden"} flex-col gap-4 px-4 pb-4 lg:hidden`}>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search Course"
            className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg"
          />
          <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
        </div>

        {/* Dropdown */}
        <select className="px-3 py-2 rounded border border-gray-200 bg-white font-bold">
          <option>Enrolled</option>
        </select>

        {/* Buttons */}
        <button className="px-4 py-2 bg-black text-white rounded-lg">
          Feedback
        </button>

        <button className="p-2 bg-black text-white rounded-lg flex justify-center">
          <LogOut className="w-5 h-5" />
        </button>
      </div>

    </nav>
  );
}