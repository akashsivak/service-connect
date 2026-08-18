import React from "react";

import { LayoutGrid, Bookmark, History, NotebookPen, Plus, HelpCircle } from "lucide-react";

export default function BottomNavBar() {
  return (
     <div className="w-[92%] max-w-[420px] mx-auto mt-6 mb-6 bg-[#6C625C] rounded-full px-6 py-3 shadow-2xl flex items-center justify-between">
      <button className="text-white"><LayoutGrid size={22} /></button>
      <button className="text-white"><Bookmark size={22} /></button>
      <button className="text-white"><History size={22} /></button>
      <button className="text-white"><NotebookPen size={22} /></button>
      <button className="text-white"><Plus size={26} /></button>
      <button className="text-white"><HelpCircle size={22} /></button>
    </div>
  );
}