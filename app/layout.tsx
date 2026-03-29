import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FormHook — Form Backend for Developers',
  description: 'Accept form submissions without a backend. Just point your HTML form to our endpoint. Spam protection, email notifications, webhooks. Free for 50 submissions/month.',
  keywords: ['form backend', 'form endpoint', 'form API', 'HTML form submission', 'form to email', 'formspree alternative'],
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}')` }} />
          </>
        )}
      </head>
      <body className="antialiased bg-white text-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
