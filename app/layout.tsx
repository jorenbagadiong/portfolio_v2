import type { Metadata } from "next"
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google"

import IntroLoader from "@/components/IntroLoader"
import Header from "@/components/Header"
import StairTransition from "@/components/StairTransition"
import PageTransition from "@/components/PageTransition"
import ThemeProvider from "@/components/ThemeProvider"
import StaticBackground from "@/components/StaticBackground"
import { ScrollProgress } from "@/components/site/ScrollProgress"
import { Footer } from "@/components/site/Footer"

import { INTRO_FLAG } from "@/lib/intro"
import { SITE_NAME, SITE_URL } from "@/lib/metadata"

import "./globals.css"

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
})
const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] })
const mono = JetBrains_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
})

// Adds `js`, and `intro` when the intro should play, before first paint.
const INTRO_HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('${INTRO_FLAG}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro')}catch(e){}})()`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description:
    "Portfolio of Joren D. Bagadiong, a frontend developer focused on creating fast and accessible websites with React, Next.js, and Tailwind CSS.",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  keywords: [
    "Joren D. Bagadiong",
    "Frontend Developer",
    "Web Developer",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Portfolio",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.jpg" sizes="any" />
        <script
          dangerouslySetInnerHTML={{
            __html: INTRO_HEAD_SCRIPT,
          }}
        />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <ThemeProvider>
          <StaticBackground />
          <IntroLoader />
          <StairTransition />
          <ScrollProgress />
          <Header />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
