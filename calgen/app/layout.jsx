import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'
import './globals.css'
import '../components/HeaderView.css'
import '../components/QuickBarView.css'
import '../components/QuestionTitleView.css'
import '../components/QuestionView.css'

export const metadata = {
  title: '小学数学计算题生成器 by Jack Yin',
  description: '小学数学计算题生成器',
  manifest: '/calc/manifest.json',
  icons: {
    icon: '/calc/favicon.ico',
    apple: '/calc/logo192.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <AppRouterCacheProvider>{children}</AppRouterCacheProvider>
      </body>
    </html>
  )
}