import '../src/styles.css'

export const metadata = {
  title: '罗鑫 · AI训练师作品集',
  description: '罗鑫，AI训练师个人作品集。专注视频训练数据质检、大模型文本评测、Bad Case 分析与质量闭环。',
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
