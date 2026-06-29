const principles = [
  ['01', '非官方', '不替学校发言，也不替任何成功学背书。'],
  ['02', '匿名友好', '保护愿意说真话的人，比制造热闹更重要。'],
  ['03', '反鸡汤', '不承诺逆袭，只拆解真实成本、路径和后果。'],
  ['04', '普通学生', '关注没有光环的人，如何用有限资源把日子过明白。'],
]

export function AboutSection() {
  return (
    <section id="about" className="border-b-2 border-ink bg-paper py-20 sm:py-24">
      <div className="page-shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <p className="kicker">ABOUT THE ZINE / 编辑部说明</p>
          <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            这不是低俗，这是校园废墟里的信息回收。
          </h2>
          <div className="mt-8 max-w-3xl space-y-5 text-base font-bold leading-8 text-ink/80 sm:text-lg sm:leading-9">
            <p>
              Gold in Shit 记录那些没被写进招生简章、优秀学生采访和经验分享会的东西：被忽略的小生意、迟到的信息、失败后的复盘，以及普通学生摸索出来的生存智慧。
            </p>
            <p>
              我们不美化混乱，也不消费狼狈。我们只相信真实经验比正确口号更有用，能说明代价的信息比一句“你要努力”更值得被转发。
            </p>
          </div>
        </div>

        <div className="border-t-4 border-ink lg:border-l-2 lg:border-t-0 lg:pl-8">
          {principles.map(([id, title, description]) => (
            <article key={id} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-ink py-5">
              <span className="text-sm font-black text-gold">{id}</span>
              <div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-2 text-sm font-medium leading-7 text-ink/65">{description}</p>
              </div>
            </article>
          ))}
          <p className="mt-7 -rotate-1 border-2 border-ink bg-ink px-4 py-3 text-center text-xs font-black uppercase tracking-[0.14em] text-paper">
            Real experience only / 只收真实样本
          </p>
        </div>
      </div>
    </section>
  )
}
