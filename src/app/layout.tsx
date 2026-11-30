import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { AuthSessionProvider } from '@/components/providers/session-provider'
import { ToastProvider } from '@/components/providers/toast-provider'
import { WishlistProvider } from '@/features/wishlist/wishlist-provider'
import { RegisterServiceWorker } from '@/components/pwa/register-sw'
import { MotionProvider } from '@/experience/motion/motion-provider'
import { MotionTuningPanel } from '@/experience/motion/motion-tuning-panel'
import { LocaleProvider } from '@/i18n/locale-provider'
import { env } from '@/lib/env'

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: { default: 'Elite Royal Homes — আপনার পছন্দের বাড়ি, ফ্ল্যাট ও জমি', template: '%s · Elite Royal Homes' },
  description:
    'ঢাকায় যাচাই করা জমি, বাড়ি ও ফ্ল্যাট। সঠিক তথ্য ও স্বচ্ছ দাম।',
  applicationName: 'Elite Royal Homes',
  keywords: ['ঢাকার রিয়েল এস্টেট', 'ঢাকায় ফ্ল্যাট', 'জমি বিক্রি', 'বাংলাদেশে বাড়ি'],
  openGraph: {
    type: 'website',
    siteName: 'Elite Royal Homes',
    title: 'আপনার পছন্দের বাড়ি, ফ্ল্যাট ও জমি',
    description: 'যত্ন নিয়ে নির্বাচিত জমি, বাড়ি এবং ফ্ল্যাট।',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <MotionProvider>
            <LocaleProvider>
              <AuthSessionProvider>
                <ToastProvider>
                  <WishlistProvider>
                    <RegisterServiceWorker />
                    {children}
                    {process.env.NODE_ENV === 'development' &&
                      process.env.NEXT_PUBLIC_ENABLE_MOTION_TUNING === 'true' && <MotionTuningPanel />}
                  </WishlistProvider>
                </ToastProvider>
              </AuthSessionProvider>
            </LocaleProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

