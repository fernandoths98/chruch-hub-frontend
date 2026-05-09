import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Church Management System',
  description: 'Multi-tenant Church Management Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
