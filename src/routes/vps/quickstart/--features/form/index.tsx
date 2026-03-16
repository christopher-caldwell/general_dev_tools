import type { Dispatch, FC, SetStateAction } from 'react'
import { Button, Group, TextInput } from '@mantine/core'
import { useInputState } from '@mantine/hooks'

import type { TemplateRenderParams } from '../template_render'

export const PostgresQuickStartForm: FC<TemplateRenderProps> = ({
  setRenderParams,
}) => {
  const [databaseName, handleDatabaseNameChange] = useInputState('')
  const [schemaName, handleSchemaNameChange] = useInputState('')
  const handleSubmit = () => {
    setRenderParams({ databaseName, schemaName })
  }
  return (
    <Group w="100%" align="flex-end">
      <TextInput
        flex={1}
        value={databaseName}
        onChange={handleDatabaseNameChange}
        label="Database Name"
      />
      <TextInput
        flex={1}
        value={schemaName}
        onChange={handleSchemaNameChange}
        label="Schema Name"
      />
      <Button onClick={handleSubmit}>Generate</Button>
    </Group>
  )
}

type TemplateRenderProps = {
  setRenderParams: Dispatch<SetStateAction<TemplateRenderParams>>
}
