import './globals.css';

export const metadata = {
  title: 'Restaurant Management System',
  description: 'Modern restaurant management with multi-branch support',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
