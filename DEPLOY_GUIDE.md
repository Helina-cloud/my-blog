# 如何将博客代码上传到 GitHub 并部署

## 📦 代码已经保存好了

你的博客代码已经自动保存在项目目录中，并且已经提交到本地 Git 仓库。现在你只需要推送到 GitHub 即可！

---

## 🚀 步骤一：在 GitHub 创建仓库

### 1. 登录 GitHub
访问 [https://github.com](https://github.com) 并登录你的账号

### 2. 创建新仓库
- 点击右上角的 **"+"** 号
- 选择 **"New repository"**

### 3. 填写仓库信息
- **Repository name**: `my-blog`（或你喜欢的名字）
- **Description**: 我的个人博客
- **Visibility**: 选择 **Public**（公开）或 **Private**（私有）
- ⚠️ **不要勾选** "Add a README file"、"Add .gitignore"、"Choose a license"
  - 因为我们的项目已经有这些文件了

### 4. 点击 **"Create repository"**

---

## 📤 步骤二：推送代码到 GitHub

创建好仓库后，GitHub 会显示一些命令。你需要做的是：

### 方式一：如果你在本地电脑上操作

在你的本地项目目录打开终端，执行以下命令：

```bash
# 1. 配置 Git 用户信息（如果还没配置）
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub邮箱"

# 2. 添加远程仓库
git remote add origin https://github.com/你的用户名/my-blog.git

# 3. 推送代码到 GitHub
git push -u origin main

# 如果提示输入密码，使用 GitHub Personal Access Token
# 生成方法：GitHub -> Settings -> Developer settings -> Personal access tokens -> Tokens (classic)
```

### 方式二：使用 SSH（推荐）

```bash
# 1. 生成 SSH 密钥（如果还没有）
ssh-keygen -t ed25519 -C "你的GitHub邮箱"

# 2. 查看公钥并复制
cat ~/.ssh/id_ed25519.pub

# 3. 添加到 GitHub
# GitHub -> Settings -> SSH and GPG keys -> New SSH key
# 粘贴刚才复制的公钥

# 4. 添加远程仓库（使用 SSH 地址）
git remote add origin git@github.com:你的用户名/my-blog.git

# 5. 推送代码
git push -u origin main
```

---

## 🎯 步骤三：部署到 Vercel

代码推送到 GitHub 后，就可以部署了！

### 1. 注册 Vercel
访问 [https://vercel.com](https://vercel.com)，使用 GitHub 账号登录

### 2. 导入项目
- 点击 **"Add New Project"**
- 选择你刚才创建的 `my-blog` 仓库
- Vercel 会自动识别 Next.js 项目
- 点击 **"Deploy"**

### 3. 等待部署
- 通常 1-2 分钟完成
- 部署成功后会获得一个域名：`你的项目名.vercel.app`

### 4. 访问你的博客
点击域名即可访问你的博客！

---

## 🔄 后续更新博客

以后如果你想修改博客内容，只需要：

### 1. 修改代码
编辑项目文件（如 `src/lib/posts.ts` 添加新文章）

### 2. 提交更改
```bash
git add .
git commit -m "feat: 添加新文章"
git push
```

### 3. 自动部署
Vercel 会自动检测到更新并重新部署，通常 1 分钟内完成！

---

## 🆘 常见问题

### Q: 推送时提示 "Permission denied"
**A:** 使用 Personal Access Token 代替密码：
1. GitHub -> Settings -> Developer settings -> Personal access tokens -> Tokens (classic)
2. Generate new token (classic)
3. 勾选 `repo` 权限
4. 复制生成的 token，在推送时作为密码使用

### Q: 推送时提示 "remote origin already exists"
**A:** 先移除再添加：
```bash
git remote remove origin
git remote add origin https://github.com/你的用户名/my-blog.git
git push -u origin main
```

### Q: 如何绑定自定义域名？
**A:** 在 Vercel 项目设置中：
1. 进入项目 -> Settings -> Domains
2. 添加你的域名
3. 在域名服务商处配置 DNS 解析

---

## 📚 项目文件说明

```
my-blog/
├── src/
│   ├── app/              # 页面文件
│   │   ├── page.tsx      # 首页
│   │   ├── blog/         # 博客列表和详情页
│   │   ├── about/        # 关于页面
│   │   └── api/          # API 接口
│   ├── lib/              # 工具库
│   │   └── posts.ts      # 文章数据（在这里添加文章）
│   └── components/       # 组件
├── public/               # 静态资源
├── package.json          # 项目配置
└── README.md             # 项目说明
```

---

## ✅ 检查清单

在推送前，请确认：

- [ ] 已修改个人信息（名字、社交链接等）
- [ ] 已添加你的文章内容
- [ ] 项目能正常构建（`pnpm run build`）
- [ ] 已创建 GitHub 仓库
- [ ] 已配置 Git 用户信息

---

## 🎉 恭喜！

完成以上步骤后，你就拥有了一个：
- ✅ 托管在 GitHub 的代码仓库
- ✅ 部署在 Vercel 的在线博客
- ✅ 支持自动部署和更新的现代化网站

祝你写博愉快！📝
