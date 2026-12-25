// import Navbar from "@/components/Navbar";
// import "./globals.css";
// import Providers from "./providers";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" data-arp="">
//       <body className="" cz-shortcut-listen="true">
//         <Navbar />
//         <Providers>
//           <div className="flex min-h-screen">
//             {/* Main Content RIGHT */}
//             <main className="flex-1 bg-gray-100">{children}</main>
//           </div>
//         </Providers>
//       </body>
//     </html>
//   );
// }
// ==================

import "./globals.css";
import Providers from "./providers";
import AppShell from "@/components/AppShell";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
