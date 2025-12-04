import type { Metadata } from 'next';
import { QueryProvider } from '@/shared/api/query-client';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Yokai Monitoring System',
  description: 'Real-time yokai tracking and capture dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}