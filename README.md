# Hank 的笔记

用 Hexo 编写的个人博客，部署在 [GitHub Pages](https://hank-tku.github.io)。

## 本地预览

使用 Node.js 22。

```sh
npm ci
npm run dev
```

在浏览器打开 [http://localhost:4000](http://localhost:4000)。运行 `npm run build` 会将静态站点生成到 `public/`。

## 写文章

```sh
npx hexo new post "文章标题" --slug my-post
```

在 `source/_posts/my-post.md` 编写正文。填写 `description` 可在文章列表显示摘要。文章标签使用 `tags`。站名和介绍在 `_config.yml`，关于页在 `source/about/index.md`，主题在 `themes/fieldnotes/`。

独立的 [个人项目页](https://hank-tku.github.io/projects/) 从 `source/_data/projects.yml` 读取项目名称、介绍和链接。项目页的标题与介绍在 `source/projects/index.md`。

## 发布

仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。将修改提交到 `main` 后，Pages 工作流会重新构建并发布。也可在 Actions 中手动运行工作流。

自定义主题参考 [Cactus Dark](https://probberechts.github.io/hexo-theme-cactus/cactus-dark/public/) 的深色、文字优先布局。
