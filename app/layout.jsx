import '../src/styles.css'

export const metadata = {
  title: '罗鑫 · AI训练师作品集',
  description: '罗鑫，AI训练师个人作品集。关注数据质量、模型评测与安全对齐。',
}

export const viewport = {
  themeColor: '#080a0a',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
