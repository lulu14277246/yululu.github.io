import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xiaoyu.vercel.app"),
  title: {
    template: "%s | Xiao Yu — AI Product Designer",
    default: "Xiao Yu — AI Product Designer",
  },
  description:
    "AI 产品经理 Xiao Yu — AI 驱动产品设计落地。作品集、产品思考与博客。AI Product Manager driving AI-powered product design.",
  keywords: [
    "AI product designer",
    "AIGC",
    "UX design",
    "portfolio",
    "AI产品设计",
    "作品集",
  ],
  authors: [{ name: "Xiao Yu" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    alternateLocale: "en_US",
    siteName: "Xiao Yu — AI Product Designer",
    title: "Xiao Yu — AI Product Designer",
    description:
      "AI 产品经理 Xiao Yu — AI 驱动产品设计落地。作品集、产品思考与博客。",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xiao Yu — AI Product Designer",
    description:
      "AI 产品经理 Xiao Yu — AI 驱动产品设计落地。作品集、产品思考与博客。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
