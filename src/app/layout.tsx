import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '化点通 | 课中教学平台',
    template: '%s | 化点通',
  },
  description:
    '化点通课中教学平台 - 氧化还原反应专题，提供情景导入、课中讲解、电子模型演示、PK游戏、虚拟实验室等互动教学功能。',
  keywords: [
    '化点通',
    '化学教学',
    '氧化还原反应',
    '互动教学',
    '虚拟实验室',
    '化学实验',
    '教学平台',
  ],
  authors: [{ name: '化点通教学团队' }],
  generator: '化点通',
  openGraph: {
    title: '化点通 | 课中教学平台',
    description:
      '化点通课中教学平台 - 氧化还原反应专题，提供情景导入、课中讲解、电子模型演示、PK游戏、虚拟实验室等互动教学功能。',
    siteName: '化点通',
    locale: 'zh_CN',
    type: 'website',
  },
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
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="en">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
