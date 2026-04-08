import type {Metadata} from 'next';
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { BottomNav } from "@/components/BottomNav";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SocketProvider } from "@/components/SocketProvider";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Genesis | Prediction Market',
  description: 'AI-powered prediction market platform',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("bg-background text-foreground antialiased min-h-screen flex flex-col font-sans", geist.variable)} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <SocketProvider>
            <div className="flex-1 w-full max-w-md mx-auto bg-background relative pb-16 shadow-2xl overflow-x-hidden">
              {children}
              <BottomNav />
            </div>
          </SocketProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
