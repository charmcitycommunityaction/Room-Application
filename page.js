import './globals.css';

export const metadata = {
  title: 'Douglas Holt Management, LLC - Tenant Application',
  description: 'Online rental application for Douglas Holt Management, LLC',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
