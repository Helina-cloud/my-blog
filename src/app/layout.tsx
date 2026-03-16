import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '我的个人博客',
    template: '%s | 我的博客',
  },
  description: '分享技术、生活与思考的个人博客',
  keywords: ['博客', '技术', '前端', '开发', 'Next.js', 'TypeScript'],
  authors: [{ name: '博主' }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="en">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
