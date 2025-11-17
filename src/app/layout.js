import 'antd/dist/reset.css';
import './globals.css';

export const metadata = {
  title: 'Assignment 15',
  description: 'Ant Design Layout with Next.js App Router',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
