import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Buzzly - Video Platform',
  description: 'A modern video sharing platform built with Next.js and NestJS',
  keywords: ['video', 'streaming', 'platform', 'buzzly'],
  authors: [{ name: 'Buzzly Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-primary">Buzzly</h1>
              </div>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="/" className="text-sm font-medium transition-colors hover:text-primary">
                  Home
                </a>
                <a href="/videos" className="text-sm font-medium transition-colors hover:text-primary">
                  Videos
                </a>
                <a href="/upload" className="text-sm font-medium transition-colors hover:text-primary">
                  Upload
                </a>
                <a href="/profile" className="text-sm font-medium transition-colors hover:text-primary">
                  Profile
                </a>
              </nav>
              <div className="flex items-center space-x-4">
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                  Sign In
                </button>
              </div>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t bg-background/95 backdrop-blur">
            <div className="container mx-auto py-8 px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold">Buzzly</h3>
                  <p className="text-sm text-muted-foreground">
                    The modern video platform for creators and audiences.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold">Product</h3>
                  <ul className="space-y-1">
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Features</a></li>
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Pricing</a></li>
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">API</a></li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold">Company</h3>
                  <ul className="space-y-1">
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">About</a></li>
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Blog</a></li>
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Careers</a></li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold">Support</h3>
                  <ul className="space-y-1">
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Help Center</a></li>
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</a></li>
                    <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</a></li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 border-t pt-8 text-center">
                <p className="text-sm text-muted-foreground">
                  © 2024 Buzzly. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
