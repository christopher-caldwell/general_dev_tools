import { type FC } from 'react'
import { createLazyFileRoute } from '@tanstack/react-router'
import { Space, Stack, Title } from '@mantine/core'
import { useLocalStorage } from '@mantine/hooks'

import { Content } from '@/components/content'
import {
  TemplateRender,
  type TemplateRenderParams,
} from './--features/template_render'
import { PostgresQuickStartForm } from './--features/form'
import { SyntaxHighlighting } from './--features/syntax_highlighting'

export const PostgresQuickStartPage: FC = () => {
  const [renderParams, setRenderParams] = useLocalStorage<TemplateRenderParams>(
    {
      key: 'postgres-quickstart-params',
      defaultValue: {
        databaseName: '',
        schemaName: '',
      },
    },
  )
  return (
    <Content>
      <Stack>
        <Title order={1}>Postgres New Database Quickstart</Title>
        <PostgresQuickStartForm setRenderParams={setRenderParams} />
        <Space />
        <Title order={2}>Results</Title>
        <SyntaxHighlighting>
          <TemplateRender {...renderParams} />
        </SyntaxHighlighting>
      </Stack>
    </Content>
  )
}

export const Route = createLazyFileRoute('/postgres/quickstart/')({
  component: PostgresQuickStartPage,
})
