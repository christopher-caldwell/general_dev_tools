import type { FC, PropsWithChildren } from 'react'
import {
  Box,
  Container,
  type BoxProps,
  type ContainerProps,
} from '@mantine/core'

export const Content: FC<ContentProps> = ({
  children,
  bg,
  py = 'xl',
  size = 'xl',
  noDoublePadding = false,
  className,
  isFooter = false,
  ...restProps
}) => {
  const component = isFooter ? 'footer' : 'section'
  return (
    <Box
      component={component}
      bg={bg}
      pt={py}
      pb={noDoublePadding ? undefined : py}
      {...restProps}
    >
      <Container className={className} size={size}>
        {children}
      </Container>
    </Box>
  )
}

type ContentProps = PropsWithChildren<
  BoxProps & {
    id?: string
    noDoublePadding?: boolean
    size?: ContainerProps['size']
    isFooter?: boolean
  }
>
