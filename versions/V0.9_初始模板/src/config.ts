/**
 * 站点核心配置文件
 * 以后想改网站名字、作者名、域名、简介、备案号，只需要修改这一个文件即可！
 */
export const SITE_CONFIG = {
  /** 你的网站域名（部署上线前改成你自己的域名，例如 https://yourdomain.com） */
  siteUrl: 'https://example.com',

  /** 网站名称（显示在左上角 Logo 和浏览器标签页） */
  title: '清简笔记',

  /** 网站副标题（显示在首页和搜索引擎摘要） */
  description: '记录思考、技术探索与生活随笔的简约个人博客。',

  /** 作者昵称 */
  author: '你的名字',

  /** 首页欢迎语（简短的一两句话） */
  heroTitle: '你好，欢迎来到我的个人空间',
  heroSubtitle:
    '这里是一个简约、安静的角落，用来整理阅读笔记、记录生活灵感，也分享折腾过程中的实用经验。',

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
    /** 如果部署在国内服务器并有 ICP 备案号，填在下面；没有则留空 '' */
    icp: '',
  },

  /** 社交/联系方式（留空则不显示） */
  links: {
    email: '',
    github: '',
    rss: '/rss.xml',
  },
} as const;
