import type { Metadata } from 'next';
import './globals.css';
import { MarketplaceProvider } from '@/lib/store';
import ToastContainer from '@/components/ToastContainer';
import ClientShell from '@/components/ClientShell';

export const metadata: Metadata = {
  title: 'CampusMart — College Exclusive Student Marketplace',
  description: 'Buy and sell hostel furniture, semester books, laptops, monitors, and cycles safely inside your college campus with verified students.',
  openGraph: {
    title: 'CampusMart — College Exclusive Marketplace',
    description: 'Buy. Sell. Stay on Campus. Verified peer-to-peer student marketplace.',
    type: 'website',
    images: ['https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CampusMart — Student Marketplace',
    description: 'Buy and sell within your university campus community.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col font-sans selection:bg-indigo-500 selection:text-white" suppressHydrationWarning>
        <MarketplaceProvider>
          <ClientShell>
            {children}
          </ClientShell>
          <ToastContainer />
        </MarketplaceProvider>
      </body>
    </html>
  );
}
