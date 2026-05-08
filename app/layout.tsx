import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Timezone Coordinator – Schedule Interviews Without Confusion",
  description: "Generate shareable interview links with automatic timezone conversion and calendar blocking for all participants."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="70ce20f0-43f0-4160-ac8d-3034871dc83a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
