export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  author: string;
  readingTime: string;
}

// 示例文章数据
export const posts: Post[] = [
  {
    slug: 'welcome-to-my-blog',
    title: '欢迎来到我的博客',
    date: '2024-01-15',
    excerpt: '这是我的第一篇博客文章，记录了搭建这个博客的心路历程和技术选择。',
    content: `
# 欢迎来到我的博客

这是我使用 Next.js 和 TypeScript 搭建的个人博客。

## 为什么选择这个技术栈？

- **Next.js**: 提供 SSR 和 SSG 支持，对 SEO 友好
- **TypeScript**: 类型安全，开发体验更好
- **Tailwind CSS**: 快速构建现代化界面
- **shadcn/ui**: 精美的 React 组件库

## 博客功能

这个博客支持：

1. 文章列表展示
2. 文章详情页
3. 标签分类
4. 响应式设计
5. 深色模式支持

## 未来计划

- [ ] 添加评论系统
- [ ] 支持 Markdown 编辑
- [ ] 添加搜索功能
- [ ] 集成 CMS

感谢你的访问！
    `,
    tags: ['技术', 'Next.js', '博客'],
    author: '博主',
    readingTime: '3 分钟',
  },
  {
    slug: 'react-hooks-best-practices',
    title: 'React Hooks 最佳实践',
    date: '2024-01-10',
    excerpt: '深入探讨 React Hooks 的使用技巧和最佳实践，帮助你写出更优雅的代码。',
    content: `
# React Hooks 最佳实践

React Hooks 改变了我们编写 React 组件的方式。本文将分享一些实用的最佳实践。

## 1. 使用自定义 Hook 复用逻辑

自定义 Hook 是复用组件逻辑的最佳方式：

\`\`\`typescript
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return size;
}
\`\`\`

## 2. 依赖数组管理

- 始终确保依赖数组完整
- 使用 eslint-plugin-react-hooks

## 3. 性能优化

- 使用 \`useMemo\` 缓存计算结果
- 使用 \`useCallback\` 缓存回调函数
- 避免在渲染期间创建新的对象或数组

## 总结

Hooks 让函数组件拥有了状态和生命周期管理能力，掌握这些最佳实践能帮助你写出更好的代码。
    `,
    tags: ['React', '前端', '技术'],
    author: '博主',
    readingTime: '5 分钟',
  },
  {
    slug: 'typescript-tips',
    title: 'TypeScript 实用技巧分享',
    date: '2024-01-05',
    excerpt: '分享一些 TypeScript 开发中的实用技巧，提升你的开发效率和代码质量。',
    content: `
# TypeScript 实用技巧分享

TypeScript 为 JavaScript 添加了类型系统，让代码更加健壮。这里分享一些实用技巧。

## 1. 使用工具类型

TypeScript 提供了许多内置的工具类型：

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

// Partial - 所有属性变为可选
type PartialUser = Partial<User>;

// Pick - 选择部分属性
type UserPreview = Pick<User, 'id' | 'name'>;

// Omit - 排除部分属性
type UserWithoutEmail = Omit<User, 'email'>;
\`\`\`

## 2. 类型守卫

使用类型守卫进行类型收窄：

\`\`\`typescript
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function process(value: unknown) {
  if (isString(value)) {
    console.log(value.toUpperCase()); // TypeScript 知道这里 value 是 string
  }
}
\`\`\`

## 3. 泛型约束

使用泛型约束提高代码复用性：

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
\`\`\`

## 总结

掌握这些 TypeScript 技巧，能让你的代码更加优雅和安全。
    `,
    tags: ['TypeScript', '前端', '技术'],
    author: '博主',
    readingTime: '4 分钟',
  },
  {
    slug: 'tailwind-css-guide',
    title: 'Tailwind CSS 实战指南',
    date: '2024-01-01',
    excerpt: '从零开始学习 Tailwind CSS，掌握现代 CSS 框架的使用方法。',
    content: `
# Tailwind CSS 实战指南

Tailwind CSS 是一个功能类优先的 CSS 框架，让你快速构建现代化界面。

## 为什么选择 Tailwind？

- **快速开发**: 无需编写自定义 CSS
- **一致性**: 使用设计系统约束
- **响应式**: 内置响应式工具
- **可定制**: 完全可配置

## 基础用法

### 布局

\`\`\`html
<div class="flex items-center justify-between p-4 bg-white shadow-md rounded-lg">
  <h1 class="text-2xl font-bold text-gray-900">标题</h1>
  <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    按钮
  </button>
</div>
\`\`\`

### 响应式设计

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div>卡片 1</div>
  <div>卡片 2</div>
  <div>卡片 3</div>
</div>
\`\`\`

### 深色模式

\`\`\`html
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  自适应深色模式
</div>
\`\`\`

## 最佳实践

1. 使用组件提取重复的模式
2. 利用 @apply 指令
3. 遵循移动优先原则
4. 合理使用响应式断点

## 总结

Tailwind CSS 让样式开发变得高效而有趣，是现代前端开发的利器。
    `,
    tags: ['CSS', '前端', '技术'],
    author: '博主',
    readingTime: '6 分钟',
  },
];

export function getAllPosts(): Post[] {
  return posts.sort((a, b) => (new Date(b.date) > new Date(a.date) ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByTag(tag: string): Post[] {
  return posts.filter((post) => post.tags.includes(tag));
}

export function getAllTags(): string[] {
  const tagsSet = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });
  return Array.from(tagsSet);
}
