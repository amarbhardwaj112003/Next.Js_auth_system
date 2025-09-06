import './globals.css';

export const metadata = {
  title: 'Auth System',
  description: 'Next.js + Tailwind',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
