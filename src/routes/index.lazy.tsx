import type { FC } from 'react'
import { createLazyFileRoute } from '@tanstack/react-router'
import { Stack, Text, Title } from '@mantine/core'
import { Content } from '@/components/content'

const HomePage: FC = () => {
  return (
    <Content>
      <Stack>
        <Title>Generalized Dev Tools</Title>
        <Text>Quick and simple tools for repetitive tasks</Text>
      </Stack>
    </Content>
  )
}
export const Route = createLazyFileRoute('/')({
  component: HomePage,
})
