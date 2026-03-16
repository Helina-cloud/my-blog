import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { ArrowLeft, Clock, User } from 'lucide-react';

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
            <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              关于
            </Link>
          </div>
        </div>
      </nav>

      {/* 文章内容 */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* 返回链接 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>

        {/* 文章头部 */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <span>·</span>
            <time>
              {format(new Date(post.date), 'PPP', { locale: zhCN })}
            </time>
            <span>·</span>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{post.readingTime}</span>
            </div>
          </div>

          {/* 标签 */}
          <div className="flex gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* 文章内容 */}
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <div 
            className="leading-relaxed"
            dangerouslySetInnerHTML={{ 
              __html: post.content
                .replace(/\n/g, '<br />')
                .replace(/`([^`]+)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm">$1</code>')
                .replace(/### (.+)/g, '<h3 class="text-xl font-semibold mt-8 mb-4">$1</h3>')
                .replace(/## (.+)/g, '<h2 class="text-2xl font-semibold mt-10 mb-4">$1</h2>')
                .replace(/# (.+)/g, '<h1 class="text-3xl font-bold mt-12 mb-6">$1</h1>')
                .replace(/- \[ \] (.+)/g, '<div class="flex items-center gap-2 my-2"><input type="checkbox" disabled class="w-4 h-4" /><span>$1</span></div>')
                .replace(/- (.+)/g, '<li class="ml-6 my-1">$1</li>')
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            }} 
          />
        </div>

        {/* 文章底部 */}
        <footer className="mt-12 pt-8 border-t">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            查看更多文章
          </Link>
        </footer>
      </article>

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
