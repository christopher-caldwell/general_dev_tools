import type { FC } from 'react'
import mustache from 'mustache'
import { Alert, Text } from '@mantine/core'
import { CodeHighlightTabs } from '@mantine/code-highlight'

import {
  POSTGRES_QUICKSTART_TEMPLATE,
  ADMIN_USER_QUICKSTART_TEMPLATE,
  POSTGRES_TEARDOWN_TEMPLATE,
  MIGRATE_USER_QUICKSTART_TEMPLATE,
} from './sqlSetupTemplate'

export const TemplateRender: FC<TemplateRenderProps> = ({
  databaseName,
  schemaName,
}) => {
  const renderResult = renderTemplate({ databaseName, schemaName })
  if (databaseName.length === 0) {
    return <Text>Provide a database name to see the output</Text>
  }

  if (!renderResult.ok) {
    return (
      <Alert title="Error rendering template" color="red">
        {renderResult.error}
      </Alert>
    )
  }
  return (
    <CodeHighlightTabs
      code={[
        {
          fileName: 'run_as_postgres_user.sql',
          code: renderResult.postgresUserQuickStartScript,
          language: 'sql',
        },
        {
          fileName: 'run_as_admin.sql',
          code: renderResult.adminUserQuickStartScript,
          language: 'sql',
        },
        {
          fileName: 'run_as_migrate_user.sql',
          code: renderResult.migrateUserQuickStartScript,
          language: 'sql',
        },
        {
          fileName: 'teardown.sql',
          code: renderResult.teardownScript,
          language: 'sql',
        },
      ]}
    />
  )
}

type TemplateRenderProps = TemplateRenderParams

export type TemplateRenderParams = {
  databaseName: string
  schemaName: string
}

type RenderResult =
  | {
      ok: true
      postgresUserQuickStartScript: string
      adminUserQuickStartScript: string
      teardownScript: string
      migrateUserQuickStartScript: string
    }
  | {
      ok: false
      error: string
    }

const renderTemplate = (params: TemplateRenderParams): RenderResult => {
  try {
    const postgresUserQuickStartScript = mustache.render(
      POSTGRES_QUICKSTART_TEMPLATE,
      params,
    )
    const adminUserQuickStartScript = mustache.render(
      ADMIN_USER_QUICKSTART_TEMPLATE,
      params,
    )
    const teardownScript = mustache.render(POSTGRES_TEARDOWN_TEMPLATE, params)
    const migrateUserQuickStartScript = mustache.render(
      MIGRATE_USER_QUICKSTART_TEMPLATE,
      params,
    )
    return {
      ok: true,
      postgresUserQuickStartScript,
      adminUserQuickStartScript,
      teardownScript,
      migrateUserQuickStartScript,
    }
  } catch (error) {
    console.error(error)
    return {
      ok: false,
      error: `Error rendering template: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}
