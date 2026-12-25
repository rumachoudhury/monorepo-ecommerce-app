"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen">
      <Navbar onMenuClick={openSidebar} />

      <div className="flex min-h-[calc(100vh-5rem)]">
        {/* Mobile overlay */}
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
            className="fixed inset-x-0 top-20 bottom-0 z-40 bg-black/60 md:hidden"
          />
        )}

        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

        {/* Main content */}
        <main className="flex-1 min-w-0 bg-gray-100">{children}</main>
      </div>
    </div>
  );
}
