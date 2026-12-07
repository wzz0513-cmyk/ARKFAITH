/**
 * 站点核心配置文件
 * 以后想改网站名字、作者名、域名、简介、备案号，只需要修改这一个文件即可！
 */
export const SITE_CONFIG = {
  /** 你的网站域名 */
  siteUrl: 'https://arkfaith.com',

  /** 网站名称（显示在左上角 Logo 和浏览器标签页） */
  title: '交换不是恩典',

  /** 网站副标题（显示在首页和搜索引擎摘要） */
  description: '交换不是恩典 — 记录思考、阅读笔记、生活随笔与个人作品的简约空间。',

  /** 作者昵称 */
  author: 'ArkFaith',

  /** 首页欢迎语（简短的一两句话） */
  heroTitle: '交换不是恩典',
  heroSubtitle:
    '欢迎来到 arkfaith.com。这是一个简约、安静的个人空间，用来整理阅读与信仰思考、记录生活随笔，也分享后续的小工具与作品。',

  /** 顶部导航栏 */
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/blog' },
    { label: '分类', href: '/categories' },
    { label: '标签', href: '/tags' },
    { label: '搜索', href: '/search' },
    // 以后想加「小工具/小程序」板块时，取消下面这行的注释即可：
    // { label: '小工具', href: '/tools' },
  ],

  /** 每页显示的文章数量 */
  postsPerPage: 10,

  /** 首页精选/最新文章数量 */
  recentPostsCount: 6,

  /** 页脚信息 */
  footer: {
    since: 2026,
    /** 如有备案号可填在下面；没有则留空 '' */
    icp: '',
  },

  /** 社交/联系方式（留空则不显示） */
  links: {
    email: '',
    github: '',
    rss: '/rss.xml',
  },
} as const;
