import Link from 'next/link';
import { Code, Coffee, Heart, Sparkles } from 'lucide-react';

export const metadata = {
  title: '关于我',
  description: '了解更多关于这个博客和博主的信息',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* 导航栏 */}
      <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold hover:text-primary transition-colors">
            我的博客
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              首页
            </Link>
            <Link href="/about" className="text-sm text-foreground hover:text-primary transition-colors">
              关于
            </Link>
          </div>
        </div>
      </nav>

      {/* 主内容 */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">关于我</h1>
          <p className="text-lg text-muted-foreground">
            你好，欢迎来到我的博客！
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-12">
          {/* 个人介绍卡片 */}
          <div className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">我是谁</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              我是一名热爱技术的开发者，专注于前端开发和用户体验设计。
              在这个博客里，我会分享技术学习的心得、开发过程中的思考，
              以及一些有趣的项目经验。
            </p>
          </div>

          {/* 兴趣爱好卡片 */}
          <div className="rounded-lg border bg-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">我的兴趣</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">探索新技术</span>
              </div>
              <div className="flex items-center gap-2">
                <Coffee className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">写代码 + 喝咖啡</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">分享知识</span>
              </div>
            </div>
          </div>
        </div>

        {/* 技术栈 */}
        <div className="rounded-lg border bg-card p-6 mb-12">
          <h2 className="text-xl font-semibold mb-6 text-center">技术栈</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'React', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
              { name: 'Next.js', color: 'bg-gray-500/10 text-gray-700 dark:text-gray-300' },
              { name: 'TypeScript', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
              { name: 'Node.js', color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
              { name: 'Tailwind CSS', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' },
              { name: 'PostgreSQL', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
              { name: 'Git', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
              { name: 'Docker', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
            ].map((tech) => (
              <div
                key={tech.name}
                className={`text-center py-3 px-4 rounded-lg ${tech.color}`}
              >
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 联系方式 */}
        <div className="rounded-lg border bg-card p-6 text-center">
          <h2 className="text-xl font-semibold mb-4">联系我</h2>
          <p className="text-muted-foreground mb-6">
            如果你对我的文章感兴趣，或者想和我交流技术问题，欢迎通过以下方式联系我：
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="mailto:your-email@example.com"
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              发送邮件
            </Link>
            <Link
              href="/"
              className="px-6 py-2 rounded-lg border hover:bg-secondary transition-colors"
            >
              查看博客
            </Link>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="border-t bg-background mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 我的博客. All rights reserved.</p>
          <p className="mt-2">使用 Next.js 和 TypeScript 构建</p>
        </div>
      </footer>
    </div>
  );
}
