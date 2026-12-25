// "use client";
// import React from "react";
// import Link from "next/link";

// function Sidebar() {
//   return (
//     <div className="flex flex-col">
//       <aside className="w-72 min-h-screen bg-gray-900 text-white p-6">
//         <h2 className="text-2xl font-bold text-purple-400 mb-8">Admin Panel</h2>

//         <nav className="flex flex-col gap-3 text-sm font-medium">
//           <Link
//             href="/dashboard"
//             className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
//           >
//             🏠 Dashboard
//           </Link>

//           <Link
//             href="/orders"
//             className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
//           >
//             📦 Orders
//           </Link>

//           <Link
//             href="/users"
//             className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
//           >
//             👥 Users
//           </Link>

//           <Link
//             href="/products"
//             className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
//           >
//             🛍️ Products
//           </Link>

//           <Link
//             href="/settings"
//             className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
//           >
//             ⚙️ Settings
//           </Link>

//           <Link
//             href="/login"
//             className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
//           >
//             🚪 Login
//           </Link>

//           {/* <button
//             onClick={() => signOut({ callbackUrl: "/login" })}
//             className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
//           >
//             🚪 Logout
//           </button> */}

//           <button
//             onClick={() => {
//               // Clear any stored authentication data
//               localStorage.removeItem("authToken");
//               sessionStorage.clear(); // if used, clear session data

//               // Redirect to login page
//               window.location.href = "/login"; // adjust route as needed
//             }}
//             className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
//           >
//             🚪 Logout
//           </button>
//         </nav>
//       </aside>
//     </div>
//   );
// }

// export default Sidebar;
// ===================================

"use client";

import React from "react";
import Link from "next/link";
import { X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`
        fixed top-20 left-0 z-50
        w-72 h-[calc(100vh-5rem)]
        bg-gray-900 text-white p-6
        overflow-y-auto
        transition-transform duration-300 ease-in-out
        md:sticky md:top-0 md:translate-x-0
        md:h-[calc(100vh-5rem)] md:shrink-0
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-purple-400">Admin Panel</h2>

        {/* Close button: mobile only */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="md:hidden p-2 rounded-lg hover:bg-gray-800"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col gap-3 text-sm font-medium">
        <Link
          href="/dashboard"
          onClick={onClose}
          className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          🏠 Dashboard
        </Link>

        <Link
          href="/orders"
          onClick={onClose}
          className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          📦 Orders
        </Link>

        <Link
          href="/users"
          onClick={onClose}
          className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          👥 Users
        </Link>

        <Link
          href="/products"
          onClick={onClose}
          className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          🛍️ Products
        </Link>

        <Link
          href="/settings"
          onClick={onClose}
          className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          ⚙️ Settings
        </Link>

        <Link
          href="/login"
          onClick={onClose}
          className="px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          🚪 Login
        </Link>

        <button
          onClick={() => {
            localStorage.removeItem("authToken");
            sessionStorage.clear();
            window.location.href = "/login";
          }}
          className="w-full text-left px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
        >
          🚪 Logout
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
