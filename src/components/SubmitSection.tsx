import { useEffect, useState, type FormEvent } from 'react'
import { submitFormUrl } from '../data/config'

const submissionTypes = [
  '校园离谱经历',
  '搞钱 / 兼职经验',
  '避坑经验',
  '冷门资源',
  '失败复盘',
  '二手交易故事',
  '实习 / 考证 / 竞赛信息差',
  '一句垃圾桶金句',
]

export function SubmitSection() {
  const [showNotice, setShowNotice] = useState(false)

  // 外链为空时仅显示本地反馈；配置外链后由链接直接交给第三方表单。
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setShowNotice(true)
  }

  useEffect(() => {
    if (!showNotice) return
    const timer = window.setTimeout(() => setShowNotice(false), 4500)
    return () => window.clearTimeout(timer)
  }, [showNotice])

  return (
    <section id="submit" className="relative overflow-hidden border-y-2 border-ink bg-[#d8d5ce] py-20 sm:py-28">
      <div className="newsprint absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="page-shell relative grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-gold" />
            <p className="kicker">ANONYMOUS DROP / 匿名投递箱</p>
          </div>
          <h2 className="mt-5 max-w-xl text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-7xl">
            你负责提供屎，<br />我们负责淘金。
          </h2>
          <p className="mt-7 max-w-xl text-base font-bold leading-8">
            校园离谱经历、搞钱经验、避坑记录、冷门资源、失败复盘、二手交易故事，以及那些不方便实名说出口的信息差。
          </p>

          <div className="mt-6 border-y border-ink/40 py-4">
            <p className="text-[11px] font-black uppercase tracking-[0.15em] text-ink/50">You can drop / 可以投这些</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="投稿类型提示">
              {submissionTypes.map((type) => (
                <li key={type} className="border border-ink/45 bg-paper/35 px-2 py-1 text-xs font-bold leading-5">
                  {type}
                </li>
              ))}
            </ul>
          </div>

          <div className="drop-box mt-8">
            <div className="drop-slot">
              <span>把真话塞进来</span>
              <span aria-hidden="true">↓</span>
            </div>
            <div className="mt-9 flex items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-black tracking-tight text-paper">匿名投递箱</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.13em] text-paper/55">Box No. GS-001 / Campus Only</p>
              </div>
              <span className="confidential-stamp">CONFIDENTIAL</span>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 text-sm font-bold leading-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <li className="border-l-2 border-ink pl-3">默认匿名处理</li>
            <li className="border-l-2 border-ink pl-3">未经允许不公开联系方式</li>
            <li className="border-l-2 border-ink pl-3">可以只投稿一句话</li>
            <li className="border-l-2 border-ink pl-3">不用正确，不用完整，不用体面，真实就行</li>
          </ul>
        </div>

        <div className="relative lg:pt-8">
          <span className="absolute -left-4 top-1 z-10 hidden -rotate-6 bg-ink px-3 py-2 text-[11px] font-black uppercase tracking-[0.15em] text-paper sm:block">
            Received ?
          </span>
          <form onSubmit={handleSubmit} className="submission-paper">
            <div className="mb-8 flex items-start justify-between gap-5 border-b-4 border-double border-ink pb-5">
              <div>
                <p className="text-3xl font-black tracking-[-0.04em]">校园地下档案 · 投稿单</p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink/50">Handwritten copy accepted / 纸质副本</p>
              </div>
              <div className="shrink-0 border-2 border-ink p-2 text-center">
                <p className="text-[11px] font-black">FILE</p>
                <p className="text-xl font-black">001</p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="archive-label">
                <span>01 / 署名或代号（可留空）</span>
                <input className="archive-field" name="nickname" placeholder="默认按匿名处理" />
              </label>
              <label className="archive-label">
                <span>02 / 档案分类（可留空）</span>
                <select className="archive-field" name="type" defaultValue="">
                  <option value="">暂不分类</option>
                  {submissionTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </label>
            </div>

            <label className="archive-label mt-7">
              <span>03 / 档案标题（可留空）</span>
              <input className="archive-field" name="title" placeholder="不知道怎么起就空着" />
            </label>

            <label className="archive-label mt-7">
              <span>04 / 口述记录</span>
              <textarea className="archive-field min-h-40 resize-y leading-7" name="content" placeholder="一句话也可以。不用正确，不用完整，真实就行。" required />
            </label>

            <label className="archive-label mt-7">
              <span>05 / 回访暗号（可留空）</span>
              <input className="archive-field" name="contact" placeholder="未经允许不会公开" />
            </label>

            <div className="mt-8 flex flex-col gap-4 border-t border-dashed border-ink pt-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xs text-[11px] font-bold uppercase leading-5 tracking-[0.11em] text-ink/50">
                {submitFormUrl ? 'External form enabled.' : 'Local prototype record only.'}<br />
                {submitFormUrl ? '将跳转到外部安全表单。' : '当前不向服务器上传数据。'}
              </p>
              {submitFormUrl ? (
                <a href={submitFormUrl} target="_blank" rel="noreferrer" className="archive-submit">
                  Submit Your Shit <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <button type="submit" className="archive-submit">
                  投进匿名箱 <span aria-hidden="true">↘</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {showNotice && (
        <div className="fixed bottom-5 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between border-2 border-gold bg-ink p-4 text-paper shadow-brutal-gold" role="status" aria-live="polite">
          <div>
            <p className="text-sm font-black text-gold">档案已放入临时保管箱。</p>
            <p className="mt-1 text-xs leading-5 text-paper/70">原型阶段仅保存在当前页面，未上传任何数据。</p>
          </div>
          <button type="button" className="ml-4 text-xl hover:text-gold" onClick={() => setShowNotice(false)} aria-label="关闭提示">×</button>
        </div>
      )}
    </section>
  )
}
