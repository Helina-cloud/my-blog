import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { ArrowLeft, Clock, User, Calendar, Tag } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* 导航栏 */}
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

      {/* 文章内容 */}
      <article className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* 返回链接 */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            返回博客列表
          </Link>

          {/* 封面图 */}
          <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden mb-8 bg-gradient-to-br from-violet-400 via-pink-400 to-orange-400">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 px-8">{post.title}</h1>
                <div className="flex items-center justify-center gap-4 text-white/80">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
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
            </div>
          </div>

          {/* 文章内容 */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 md:p-12">
            {/* 标签 */}
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Markdown 内容渲染 */}
            <div 
              className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-slate-800 dark:prose-headings:text-slate-200 prose-a:text-violet-600 dark:prose-a:text-violet-400"
              dangerouslySetInnerHTML={{ 
                __html: post.content
                  .replace(/\n/g, '<br />')
                  .replace(/`([^`]+)`/g, '<code class="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-sm">$1</code>')
                  .replace(/### (.+)/g, '<h3 class="text-xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-200">$1</h3>')
                  .replace(/## (.+)/g, '<h2 class="text-2xl font-semibold mt-10 mb-4 text-slate-800 dark:text-slate-200">$1</h2>')
                  .replace(/# (.+)/g, '<h1 class="text-3xl font-bold mt-12 mb-6 text-slate-800 dark:text-slate-200">$1</h1>')
                  .replace(/- \[ \] (.+)/g, '<div class="flex items-center gap-2 my-2"><input type="checkbox" disabled class="w-4 h-4" /><span>$1</span></div>')
                  .replace(/- (.+)/g, '<li class="ml-6 my-1">$1</li>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
              }} 
            />
          </div>

          {/* 文章底部 */}
          <footer className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              查看更多文章
            </Link>
          </footer>
        </div>
      </article>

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
