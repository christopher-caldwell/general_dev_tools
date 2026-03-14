import type { FC, PropsWithChildren } from 'react'
import { createTheme, MantineProvider } from '@mantine/core'

const theme = createTheme({
  /** Put your mantine theme override here */
})

export const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  return <MantineProvider defaultColorScheme="dark" theme={theme}>{children}</MantineProvider>
}
