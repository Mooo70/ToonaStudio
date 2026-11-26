import { Fragment } from 'react'

interface RichTextProps {
  text: string
}

/**
 * Lightweight inline renderer for **bold** and `code` tokens inside structured data strings.
 */
export function RichText({ text }: RichTextProps) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <>
      {tokens.map((tok, i) => {
        if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
          return (
            <strong key={i} className="font-semibold text-white">
              {tok.slice(2, -2)}
            </strong>
          )
        }
        if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
          return (
            <code
              key={i}
              className="mx-0.5 rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[11px] text-amber-200"
            >
              {tok.slice(1, -1)}
            </code>
          )
        }
        return <Fragment key={i}>{tok}</Fragment>
      })}
    </>
  )
}
