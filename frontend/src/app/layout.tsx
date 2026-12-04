
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyFlow — Study Smarter",
  description:
    "StudyFlow helps students organize tasks, manage time and achieve academic goals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f8faf9] text-slate-900">
        {children}
      </body>
    </html>
  );
}
