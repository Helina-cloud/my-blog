import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Github, Twitter, Mail, Instagram, Sparkles } from 'lucide-react';

export const metadata = {
  title: '我的个人空间',
  description: '记录生活、分享技术',
};

export default function Home() {
  const posts = getAllPosts();
  const latestPosts = posts.slice(0, 6);

  // 获取当前时间段的问候语
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return 'Good Morning';
    if (hour >= 12 && hour < 18) return 'Good Afternoon';
    if (hour >= 18 && hour < 22) return 'Good Evening';
    return 'Good Night';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* 导航栏 - 极简风格 */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            MySpace
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/blog" className="text-sm text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              博客
            </Link>
            <Link href="/about" className="text-sm text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              关于
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero 区域 - 个人介绍 */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* 头像 */}
          <div className="relative inline-block mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl animate-float">
              <div className="w-full h-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center">
                <span className="text-5xl text-white font-bold">M</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center animate-pulse">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* 欢迎语 */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            {getGreeting()}
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 mb-2">
            I'm <span className="font-bold">Your Name</span>, Nice to meet you!
          </p>
          <p className="text-base text-slate-500 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            一个热爱技术、热爱生活的开发者。在这里记录我的思考与探索。
          </p>

          {/* 社交链接 */}
          <div className="flex justify-center gap-4 mb-12">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110"
            >
              <Github className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110"
            >
              <Twitter className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110"
            >
              <Instagram className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </a>
            <a
              href="mailto:your@email.com"
              className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110"
            >
              <Mail className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </a>
          </div>
        </div>
      </section>

      {/* 最新文章 */}
      <section className="py-16 px-6 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              最新文章
            </h2>
            <Link
              href="/blog"
              className="text-sm text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
            >
              查看全部 →
            </Link>
          </div>

          {/* 文章网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.map((post, index) => (
              <article
                key={post.slug}
                className="group relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* 封面图 */}
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative h-48 bg-gradient-to-br from-violet-400 via-pink-400 to-orange-400 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/30">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all" />
                  </div>

                  {/* 文章信息 */}
                  <div className="p-5">
                    {/* 状态标签 */}
                    <div className="flex items-center gap-2 mb-3">
                      {index === 0 && (
                        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white">
                          New
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                        {post.tags[0]}
                      </span>
                    </div>

                    {/* 标题 */}
                    <h3 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* 摘要 */}
                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>

                    {/* 元信息 */}
                    <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                      <time>
                        {format(new Date(post.date), 'yyyy/MM/dd', { locale: zhCN })}
                      </time>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="py-8 px-6 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-sm text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ using Next.js</p>
        </div>
      </footer>
    </div>
  );
}
