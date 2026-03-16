import Link from 'next/link';
import { Code, Coffee, Heart, Sparkles, MapPin, Calendar } from 'lucide-react';

export const metadata = {
  title: '关于我',
  description: '了解更多关于我的信息',
};

export default function AboutPage() {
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
            <Link href="/about" className="text-sm text-violet-600 dark:text-violet-400">
              关于
            </Link>
          </div>
        </div>
      </nav>

      {/* 主内容 */}
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* 个人介绍区域 */}
          <div className="text-center mb-12">
            {/* 头像 */}
            <div className="relative inline-block mb-6">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center">
                  <span className="text-6xl text-white font-bold">M</span>
                </div>
              </div>
            </div>

            {/* 名字和简介 */}
            <h1 className="text-3xl font-bold mb-2 text-slate-800 dark:text-slate-200">
              Your Name
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-4">
              Full Stack Developer & Designer
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-slate-400 dark:text-slate-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>Beijing, China</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Joined 2024</span>
              </div>
            </div>
          </div>

          {/* 个人信息卡片 */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* 关于我 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-violet-100 dark:bg-violet-900/30">
                  <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">关于我</h2>
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                我是一名热爱技术的开发者，专注于前端开发和用户体验设计。
                在这个博客里，我会分享技术学习的心得、开发过程中的思考，
                以及一些有趣的项目经验。
              </p>
            </div>

            {/* 兴趣爱好 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30">
                  <Heart className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">兴趣爱好</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Code className="w-4 h-4" />
                  <span>探索新技术</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Coffee className="w-4 h-4" />
                  <span>写代码 + 喝咖啡</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Sparkles className="w-4 h-4" />
                  <span>分享知识</span>
                </div>
              </div>
            </div>
          </div>

          {/* 技术栈 */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 mb-12">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-6 text-center">
              技术栈
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'React', color: 'from-blue-400 to-blue-500' },
                { name: 'Next.js', color: 'from-slate-600 to-slate-700' },
                { name: 'TypeScript', color: 'from-blue-500 to-blue-600' },
                { name: 'Node.js', color: 'from-green-500 to-green-600' },
                { name: 'Tailwind CSS', color: 'from-cyan-400 to-cyan-500' },
                { name: 'PostgreSQL', color: 'from-blue-400 to-indigo-500' },
                { name: 'Git', color: 'from-orange-400 to-orange-500' },
                { name: 'Docker', color: 'from-blue-400 to-blue-500' },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className={`text-center py-3 px-4 rounded-lg bg-gradient-to-r ${tech.color} text-white font-medium shadow-sm`}
                >
                  {tech.name}
                </div>
              ))}
            </div>
          </div>

          {/* 联系方式 */}
          <div className="bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">联系我</h2>
            <p className="text-white/90 mb-6">
              如果你对我的文章感兴趣，或者想和我交流技术问题，欢迎联系我！
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="mailto:your@email.com"
                className="px-6 py-3 rounded-full bg-white text-violet-600 font-medium hover:bg-white/90 transition-colors"
              >
                发送邮件
              </Link>
              <Link
                href="/blog"
                className="px-6 py-3 rounded-full border-2 border-white text-white font-medium hover:bg-white/10 transition-colors"
              >
                查看博客
              </Link>
            </div>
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
