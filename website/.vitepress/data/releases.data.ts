import { defineLoader } from 'vitepress'
import MarkdownIt from 'markdown-it'
import { fetchReleases } from './fetch-releases'
import { normalizeRelease, type OxyfinRelease } from './github'

export interface ReleaseNotes extends OxyfinRelease {
  summaryHtml: string
  highlightsHtml: string
}

const md = new MarkdownIt({ linkify: true })

// Release notes hold a summary, a screenshot, the download table, then the highlights. The
// download page already covers the packages, so only the summary and the highlights are kept.
function splitNotes(body: string): { summary: string; highlights: string } {
  const [intro = '', ...sections] = body.replace(/\r\n/g, '\n').split(/^## /m)
  const summary = intro.replace(/^!\[.*$/gm, '').trim()
  const highlights = sections.find((s) => /^highlights/i.test(s)) ?? ''
  return {
    summary,
    highlights: highlights
      .replace(/^.*\n/, '')
      .replace(/^Known limits are listed in[\s\S]*$/m, '')
      .trim(),
  }
}

declare const data: ReleaseNotes[]
export { data }

export default defineLoader({
  async load(): Promise<ReleaseNotes[]> {
    return (await fetchReleases()).map((raw) => {
      const { summary, highlights } = splitNotes(raw.body ?? '')
      return {
        ...normalizeRelease(raw),
        summaryHtml: md.render(summary),
        highlightsHtml: md.render(highlights),
      }
    })
  },
})
