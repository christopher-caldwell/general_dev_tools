import type { FC } from 'react'
import {
  Anchor,
  AppShell,
  Box,
  Button,
  Center,
  Flex,
  Group,
  Menu,
  MenuDivider,
  MenuDropdown,
  MenuItem,
  MenuLabel,
  MenuTarget,
  Text,
  ThemeIcon,
} from '@mantine/core'
import { Link, Outlet } from '@tanstack/react-router'
import { IconChevronDown, IconHome } from '@tabler/icons-react'

export const Shell: FC = () => {
  return (
    <AppShell header={{ height: 60 }}>
      <AppShell.Header>
        <Flex justify="space-between" h="100%" px="md">
          <Center>
            <Anchor component={Link} to="/">
              127.0.0.1
            </Anchor>
          </Center>
          <Group>
            <Menu shadow="md" width={200} withArrow>
              <MenuTarget>
                <Group gap="xs" style={{ cursor: 'pointer' }}>
                  <Text>Postgres</Text>
                  <ThemeIcon variant="transparent" size="sm">
                    <IconChevronDown stroke={1} />
                  </ThemeIcon>
                </Group>
              </MenuTarget>
              <MenuDropdown>
                <MenuItem to={'/postgres/quickstart'} component={Link}>
                  Quickstart
                </MenuItem>
              </MenuDropdown>
            </Menu>
          </Group>
        </Flex>
      </AppShell.Header>

      <AppShell.Main mih="100vh" bg="gray.9">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  )
}
