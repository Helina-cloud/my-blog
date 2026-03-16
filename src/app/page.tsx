import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const metadata = {
  title: '我的个人博客',
  description: '分享技术、生活与思考',
};

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* 导航栏 */}
      <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold hover:text-primary transition-colors">
            我的博客
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-foreground hover:text-primary transition-colors">
              首页
            </Link>
            <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              关于
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero 区域 */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          欢迎来到我的博客
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          在这里分享我的技术探索、学习心得和生活感悟
        </p>
      </section>

      {/* 文章列表 */}
      <main className="max-w-4xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">最新文章</h2>
          <span className="text-sm text-muted-foreground">
            共 {posts.length} 篇文章
          </span>
        </div>

        <div className="grid gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group relative rounded-lg border bg-card p-6 hover:shadow-lg transition-all hover:border-primary/50"
            >
              <Link href={`/blog/${post.slug}`}>
                {/* 文章标题 */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                {/* 元信息 */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <time>
                    {format(new Date(post.date), 'PPP', { locale: zhCN })}
                  </time>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                  <span>·</span>
                  <span>{post.author}</span>
                </div>

                {/* 摘要 */}
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* 标签 */}
                <div className="flex gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>
      </main>

      {/* 页脚 */}
      <footer className="border-t bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 我的博客. All rights reserved.</p>
          <p className="mt-2">使用 Next.js 和 TypeScript 构建</p>
        </div>
      </footer>
    </div>
  );
}
