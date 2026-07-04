const issues = [
  {
    number: '001',
    title: '大学生搞钱野路子观察',
    description: '小生意、时间单价、失败样本，以及普通人的第一笔校园收入。',
    status: 'READ NOW',
    href: '#issue',
  },
  {
    number: '002',
    title: '校园信息差地图',
    description: '那些藏在群聊、通知、官网角落和学长嘴里的机会。',
    status: 'COMING SOON',
    previewArticles: [
      '学校里哪些资源被大多数人浪费了',
      '大学生找兼职为什么容易被割',
      '选修课、竞赛、实习信息到底藏在哪里',
      '二手群、跑腿群、资料群的真实价值',
      '本期失败样本：一个只会问“有没有资源”的人',
    ],
  },
  {
    number: '003',
    title: '普通本科生第一份实习',
    description: '没有名校光环和漂亮履历，第一份像样的经历到底从哪里开始。',
    status: 'COMING SOON',
  },
]

export function IssueArchiveSection() {
  return (
    <section id="archive" className="border-b-2 border-ink bg-[#d8d5ce] py-20 sm:py-24">
      <div className="page-shell">
        <div className="flex flex-col gap-5 border-b-2 border-ink pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">ISSUE ARCHIVE / 期刊档案</p>
            <h2 className="mt-3 text-5xl font-black tracking-[-0.06em] sm:text-7xl">已出土 / 待出土</h2>
          </div>
          <p className="max-w-sm text-sm font-bold leading-7">每期只处理一个值得普通学生认真讨论的问题。</p>
        </div>

        <div className="mt-8 border-y-2 border-ink">
          {issues.map((issue, index) => {
            const issueSummary = (
              <>
                <span className={`text-5xl font-black sm:text-6xl ${index === 0 ? 'text-ink' : 'text-ink/20'}`}>{issue.number}</span>
                <div>
                  <h3 className="text-2xl font-black tracking-tight sm:text-3xl">{issue.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm font-medium leading-7 text-ink/65">{issue.description}</p>
                </div>
                <span className={`w-fit border-2 px-3 py-2 text-[11px] font-black uppercase tracking-[0.12em] ${index === 0 ? 'border-ink bg-ink text-paper' : 'rotate-[-2deg] border-ink/40 text-ink/50'}`}>
                  {issue.status}
                </span>
              </>
            )

            return (
              <article key={issue.number} className="border-b-2 border-ink last:border-b-0">
                {issue.href ? (
                  <a href={issue.href} className="archive-issue-row group hover:bg-paper/70">{issueSummary}</a>
                ) : (
                  <div className="archive-issue-row">{issueSummary}</div>
                )}

                {issue.previewArticles && (
                  <div className="border-t border-dashed border-ink bg-paper/45 px-5 py-7 sm:px-8 lg:grid lg:grid-cols-[9rem_1fr] lg:gap-8">
                    <p className="mb-5 text-[11px] font-black uppercase tracking-[0.15em] text-ink/50 lg:mb-0">
                      Preview Files / 05
                    </p>
                    <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {issue.previewArticles.map((title, articleIndex) => (
                        <li key={title} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-ink/25 pb-3 text-sm font-bold leading-6">
                          <span className="text-ink/35">0{articleIndex + 1}</span>
                          <span>{title}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
