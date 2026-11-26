import './globals.css';
import SiteNav from '../components/SiteNav';

export const metadata = {
  icons: { icon: '/foxllm-icon.svg', apple: '/foxllm-touch.png' },
  title: 'Home \\ FoxLLM',
  description:
    'FoxLLM is an AI company building reliable, useful, and safe AI systems.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh' }}>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
