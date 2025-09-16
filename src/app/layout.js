import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { headers } from "next/headers";
import { Header } from "@radix-ui/react-accordion";
import { CardHeader } from "@/components/ui/card";
import Headers from "@/components/ui/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import { dark, shadesOfPurple } from "@clerk/themes";
  const inter= Inter({ sunbsets : ["latin"]});

export const metadata = {
  title: "ELEVATE",
  description: "Personalized Career and Skill Advisor"};

export default function RootLayout({ children }) {
  return (
  <ClerkProvider appearance={{
        baseTheme:shadesOfPurple,
      }}>
    <html lang="en" suppressHydrationWarning>
      <head>
          <link rel="icon" href="/logo.png" sizes="any" />
        </head>
      <body className={`${inter.className}`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/*header*/}
            <Headers/>
            <main className="min-h-screen">{children}</main>
            {/*footer*/}
            <Toaster richColors />
            <footer className="bg-muted/50 py-12">
              <div className="container mx-auto px-4 text-center text-gray-200">
                <p>Made with love</p>
              </div>
            </footer>
          </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>);
}