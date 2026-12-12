const { posix } = require('node:path');

hexo.extend.generator.register('empty-blog-pages', function (locals) {
  if (locals.posts.length) return;

  return [
    {
      path: posix.join(this.config.index_generator.path || '', 'index.html'),
      layout: 'index',
      data: { __index: true, current: 1, posts: locals.posts }
    },
    {
      path: posix.join(this.config.archive_dir, 'index.html'),
      layout: 'archive',
      data: { archive: true, posts: locals.posts }
    }
  ];
});
