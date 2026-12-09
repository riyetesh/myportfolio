import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ritesh Yadav · Software, Data Analytics & Automation Engineer",
    template: "%s · Ritesh Yadav",
  },
  description:
    "Portfolio of Ritesh Yadav: Software Engineer and M.Sc. Tech ICT student (Data Analytics, minor in Automation Engineering) at the University of Turku, Finland.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbfbfd",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
