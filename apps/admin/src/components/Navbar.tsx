// "use client";

// import { SearchIcon, User } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import React, { useState } from "react";

// export default function Navbar() {
//   const [search, setSearch] = useState("");

//   const handleSearch = () => {
//     console.log(handleSearch);
//     setSearch(""); //clear input
//   };
//   return (
//     <div className="w-full h-20 bg-gray-900 text-white flex items-center justify-between mx-auto p-4">
//       {/* LOGO */}
//       <div className="flex items-center gap-2">
//         <Link href="/">
//           <Image
//             src="/growtika-mlpsHpUUCHY-unsplash.jpg"
//             alt="Logo"
//             width={90}
//             height={60}
//             className="object-cover rounded-l-md rounded-r-sm "
//           />
//         </Link>
//       </div>
//       <div className="flex items-center w-96 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2">
//         <SearchIcon
//           onClick={handleSearch}
//           className="text-gray-400 w-4 h-4 mr-2"
//         />

//         <input
//           onChange={(e) => setSearch(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter") {
//               handleSearch();
//             }
//           }}
//           type="text"
//           value={search}
//           placeholder="Search..."
//           className="bg-transparent outline-none w-full text-white"
//         />

//         <User className="w-5 h-5 text-gray-300" />
//       </div>
//     </div>
//   );
// }
// ===============================

"use client";

import { SearchIcon, User, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    console.log(search);
    setSearch("");
  };

  return (
    <header className="w-full h-20 bg-gray-900 text-white flex items-center justify-between p-4 gap-3">
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="md:hidden p-2 rounded-lg hover:bg-gray-800"
        >
          <Menu className="w-7 h-7" />
        </button>

        {/* Logo */}
        <Link href="/">
          <Image
            src="/growtika-mlpsHpUUCHY-unsplash.jpg"
            alt="Logo"
            width={90}
            height={60}
            className="object-cover rounded-md"
          />
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center w-full max-w-96 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2">
        <SearchIcon
          onClick={handleSearch}
          className="text-gray-400 w-4 h-4 mr-2 shrink-0 cursor-pointer"
        />

        <input
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          type="text"
          value={search}
          placeholder="Search..."
          className="bg-transparent outline-none w-full min-w-0 text-white"
        />

        <User className="w-5 h-5 text-gray-300 shrink-0" />
      </div>
    </header>
  );
}
