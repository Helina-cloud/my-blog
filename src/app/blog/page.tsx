import Link from 'next/link';
import { getAllPosts, getAllTags } from '@/lib/posts';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';

export const metadata = {
  title: '博客文章',
  description: '所有博客文章列表',
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            MySpace
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/blog" className="text-sm text-violet-600 dark:text-violet-400">
              博客
            </Link>
            <Link href="/about" className="text-sm text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              关于
            </Link>
          </div>
        </div>
      </nav>

      {/* 主内容 */}
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* 页面头部 */}
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
              博客文章
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              共 {posts.length} 篇文章
            </p>
          </div>

          {/* 标签筛选 */}
          <div className="mb-10 flex flex-wrap gap-2">
            <button className="px-4 py-2 rounded-full text-sm font-medium bg-violet-600 text-white">
              全部
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                className="px-4 py-2 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* 文章列表 */}
          <div className="grid gap-6">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="group relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Link href={`/blog/${post.slug}`} className="flex flex-col md:flex-row">
                  {/* 封面图 */}
                  <div className="relative w-full md:w-64 h-48 md:h-auto bg-gradient-to-br from-violet-400 via-pink-400 to-orange-400 overflow-hidden flex-shrink-0">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/30">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* 文章信息 */}
                  <div className="flex-1 p-6">
                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* 标题 */}
                    <h2 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {post.title}
                    </h2>

                    {/* 摘要 */}
                    <p className="text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>

                    {/* 元信息 */}
                    <div className="flex items-center gap-4 text-sm text-slate-400 dark:text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <time>
                          {format(new Date(post.date), 'yyyy/MM/dd', { locale: zhCN })}
                        </time>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readingTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>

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
