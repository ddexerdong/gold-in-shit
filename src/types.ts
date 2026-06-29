export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  tag: string
  author: string
  publishedAt: string
  readTime: string
  deck: string
  pullQuote: string
  sections: ArticleSection[]
}

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  note?: string
}

export interface MagazineColumn {
  id: string
  title: string
  description: string
  mark: string
}

export interface Quote {
  text: string
  label: string
  source: string
}
