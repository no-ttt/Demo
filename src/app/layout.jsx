import '../styles.css';
import '../app.css';

export const metadata = {
  title: 'Cirrus — Subscription infrastructure for B2B',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <head>
        <link rel="stylesheet" href="https://unpkg.com/lucide-static@latest/font/lucide.css" />
        <script src="https://unpkg.com/lucide@latest" />
      </head>
      <body>{children}</body>
    </html>
  );
}
