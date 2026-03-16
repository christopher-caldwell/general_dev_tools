import { type FC } from 'react'
import { createLazyFileRoute } from '@tanstack/react-router'
import { Stack, Title } from '@mantine/core'

import { Content } from '@/components/content'
// import { SyntaxHighlighting } from './--features/syntax_highlighting'

export const VpsQuickStartPage: FC = () => {
  return (
    <Content>
      <Stack>
        <Title order={1}>VPS Quickstart</Title>
        {/* <SyntaxHighlighting>
          <TemplateRender {...renderParams} />
        </SyntaxHighlighting> */}
      </Stack>
    </Content>
  )
}

export const Route = createLazyFileRoute('/vps/quickstart/')({
  component: VpsQuickStartPage,
})

/**
 * #bin/bash
sudo apt update

sudo apt install vim -y
sudo apt install zsh -y
sudo apt install tmux -y

sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# nvm install 22

# npm install -g pnpm


 */