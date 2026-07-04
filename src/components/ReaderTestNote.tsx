export function ReaderTestNote() {
  return (
    <aside className="border-b-2 border-ink bg-ink py-4 text-paper" aria-label="第一批读者测试提示">
      <div className="page-shell flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <p className="shrink-0 text-[11px] font-black uppercase tracking-[0.16em] text-gold">
          First Readers / 小范围测试
        </p>
        <p className="max-w-3xl text-sm font-medium leading-6 text-paper/75 sm:text-right">
          这是第一批读者测试。随便点开一篇；如果哪里看不懂、没兴趣或不想投稿，直接告诉我们。无需夸奖。
        </p>
      </div>
    </aside>
  )
}
