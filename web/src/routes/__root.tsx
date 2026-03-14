import { Link, createRootRoute } from '@tanstack/react-router'
import { Shell } from '@/components/shell'

export const Route = createRootRoute({
  component: Shell,
  notFoundComponent: () => {
    return (
      <div>
        <p>This is the notFoundComponent configured on root route</p>
        <Link to="/">Start Over</Link>
      </div>
    )
  },
})
