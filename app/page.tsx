const posts = [
  {
    date: "2026.07.12",
    category: "生活随笔",
    title: "在缓慢的清晨，重新找回自己的节奏",
    excerpt:
      "把手机留在房间里，带一杯咖啡坐到窗边。那些曾被忽略的细小声音，正在提醒我：生活从来不只在远方。",
    readTime: "6 分钟阅读",
    featured: true,
  },
  {
    date: "2026.06.28",
    category: "旅行见闻",
    title: "雨落青石巷：我在苏州住了三天",
    excerpt: "没有打卡清单，只沿着河走。一次漫无目的的旅行，反而留下了最清晰的记忆。",
    readTime: "8 分钟阅读",
  },
  {
    date: "2026.06.10",
    category: "阅读札记",
    title: "书页之间，我们为什么需要独处",
    excerpt: "独处不是关上世界，而是重新听见内心。分享三本让我安静下来的书。",
    readTime: "5 分钟阅读",
  },
];

const notes = [
  { date: "05.26", text: "傍晚绕着小区走了两圈，遇见今年第一朵栀子花。" },
  { date: "05.17", text: "给阳台的薄荷换了盆。植物会把耐心变成看得见的东西。" },
  { date: "05.03", text: "重读《山茶文具店》，依然喜欢那些认真写信的人。" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到首页">
          <span>未晚</span>
          <small>个人手记</small>
        </a>
        <nav aria-label="主导航">
          <a href="#articles">文章</a>
          <a href="#notes">片刻</a>
          <a href="#about">关于</a>
        </nav>
        <a className="header-cta" href="#subscribe">订阅来信</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">你好，我是未晚</p>
          <h1>
            记录日常的微光，
            <br />也记录<span>正在成为的自己</span>。
          </h1>
          <p className="hero-intro">
            这里写生活、阅读与远行，也收藏那些让我停下脚步的瞬间。愿文字成为一扇窗，我们偶尔在此相遇。
          </p>
          <a className="text-link" href="#articles">开始阅读 <span>↗</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun" />
          <div className="leaf leaf-one" />
          <div className="leaf leaf-two" />
          <div className="paper">
            <span>“</span>
            <p>不要赶路，<br />去感受路。</p>
          </div>
          <div className="stamp">二〇二六<br />夏</div>
        </div>
      </section>

      <section className="section articles" id="articles">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Latest writings</p>
            <h2>最近写下的</h2>
          </div>
          <a className="subtle-link" href="#all">查看全部文章 →</a>
        </div>

        <div className="post-grid">
          {posts.map((post, index) => (
            <article className={`post-card ${post.featured ? "featured" : ""}`} key={post.title}>
              <div className={`post-visual visual-${index + 1}`}>
                <span className="visual-number">0{index + 1}</span>
                {index === 0 && <div className="window-shape"><i /><i /></div>}
                {index === 1 && <div className="bridge-shape"><i /><i /><i /></div>}
                {index === 2 && <div className="book-shape"><i /></div>}
              </div>
              <div className="post-content">
                <p className="post-meta"><span>{post.category}</span>{post.date}</p>
                <h3>{post.title}</h3>
                <p className="post-excerpt">{post.excerpt}</p>
                <p className="read-time">{post.readTime} <span>→</span></p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="notes-section" id="notes">
        <div className="notes-intro">
          <p className="eyebrow">Small moments</p>
          <h2>生活的片刻</h2>
          <p>一些还没有长成文章的念头，<br />和日子里转瞬即逝的小事。</p>
        </div>
        <div className="notes-list">
          {notes.map((note) => (
            <div className="note" key={note.date}>
              <time>{note.date}</time>
              <p>{note.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="portrait" aria-label="抽象的个人头像"><span>未</span></div>
        <div className="about-copy">
          <p className="eyebrow">About me</p>
          <h2>嗨，很高兴认识你。</h2>
          <p>我是未晚，一名生活在杭州的产品设计师，也是一个长期写作者。喜欢旧书店、手冲咖啡和不太拥挤的火车。</p>
          <p>这个博客从 2022 年开始，记录我对生活的观察与理解。如果我的文字恰好给你带来一点共鸣，那就是一件很幸运的事。</p>
          <div className="socials"><a href="mailto:hello@example.com">邮件</a><a href="#">即刻</a><a href="#">小红书</a></div>
        </div>
      </section>

      <section className="subscribe" id="subscribe">
        <div>
          <p className="eyebrow">A letter, sometimes</p>
          <h2>偶尔，写一封信给你。</h2>
          <p>每月一至两封，分享新文章、近况和最近喜欢的事物。没有广告，随时可以离开。</p>
        </div>
        <form className="subscribe-form">
          <label className="sr-only" htmlFor="email">邮箱地址</label>
          <input id="email" type="email" placeholder="你的邮箱地址" required />
          <button type="submit">订阅</button>
        </form>
      </section>

      <footer>
        <div className="brand"><span>未晚</span><small>个人手记</small></div>
        <p>愿我们都有漫长的好时光。</p>
        <p>© 2026 未晚</p>
      </footer>
    </main>
  );
}
