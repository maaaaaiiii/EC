import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/design-system/Header";
import { NewsletterForm } from "@/components/design-system/NewsletterForm";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ATELIER — Clothing Store",
  description: "タイムレスなエッセンシャル、丁寧に仕上げたコレクション。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <Header cartCount={0} />

        {children}

        <footer className="border-t border-gray-200 bg-gray-900 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <h3 className="font-medium text-white mb-4">カスタマーサービス</h3>
                <ul className="space-y-2 text-gray-400">
                  {["お問い合わせ", "よくあるご質問", "配送について", "返品・交換"].map(
                    (t) => (
                      <li key={t}>
                        <a href="#" className="hover:text-white transition-colors">
                          {t}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-white mb-4">ブランドについて</h3>
                <ul className="space-y-2 text-gray-400">
                  {["私たちのストーリー", "サステナビリティ", "採用情報", "プレス"].map(
                    (t) => (
                      <li key={t}>
                        <a href="#" className="hover:text-white transition-colors">
                          {t}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-white mb-4">メールマガジン</h3>
                <p className="text-gray-400 text-xs mb-3">
                  最新情報やお得なセール情報をお届けします。
                </p>
                <NewsletterForm />
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
              © 2026 ATELIER. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
