import { useEffect } from 'react'
import { pages, type PageKey } from '../content/pages'
import { site } from '../content/site'

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** Keep the tab title, description and link-preview tags in step with the page being shown. */
export function usePageMeta(key: PageKey) {
  useEffect(() => {
    const p = pages[key]
    document.title = p.title
    setMeta('meta[name="description"]', 'content', p.description)
    setMeta('meta[property="og:title"]', 'content', p.title)
    setMeta('meta[property="og:description"]', 'content', p.description)
    setMeta('meta[property="og:url"]', 'content', site.url + p.path)
    setMeta('meta[name="twitter:title"]', 'content', p.title)
    setMeta('meta[name="twitter:description"]', 'content', p.description)
    setMeta('link[rel="canonical"]', 'href', site.url + p.path)
  }, [key])
}
