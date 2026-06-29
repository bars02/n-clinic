import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "N Clinic - عيادة إن كلينك التمريضية",
  description: "عناية .. أمان .. شفاء - عيادة إن كلينك التمريضية تقدم خدمات تمريضية متكاملة بأعلى معايير الجودة والتعقيم والاحترافية.",
  manifest: "/manifest.json",
  icons: {
    icon: "/n-clinic-logo.png",
    apple: "/n-clinic-logo.png",
  },
  openGraph: {
    title: "N Clinic - عيادة إن كلينك التمريضية",
    description: "عناية .. أمان .. شفاء - عيادة إن كلينك التمريضية تقدم خدمات تمريضية متكاملة بأعلى معايير الجودة والتعقيم والاحترافية.",
    url: "https://nclinic.example.com",
    siteName: "N Clinic",
    locale: "ar_IQ",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a365d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} scroll-smooth`}>
      <head>
        {/* iOS Web App Meta Tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="N Clinic" />
      </head>
      <body className="font-sans bg-white antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
