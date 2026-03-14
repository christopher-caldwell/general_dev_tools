import type { FC, PropsWithChildren } from 'react'
import {
  CodeHighlightAdapterProvider,
  createHighlightJsAdapter,
} from '@mantine/code-highlight'
import hljs from 'highlight.js/lib/core'
import sqlLang from 'highlight.js/lib/languages/sql'

hljs.registerLanguage('sql', sqlLang)

const highlightJsAdapter = createHighlightJsAdapter(hljs)

export const SyntaxHighlighting: FC<PropsWithChildren> = ({ children }) => {
  return (
    <CodeHighlightAdapterProvider adapter={highlightJsAdapter}>
      {children}
    </CodeHighlightAdapterProvider>
  )
}
