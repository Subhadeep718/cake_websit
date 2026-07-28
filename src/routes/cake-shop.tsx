import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cake-shop')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/cake-shop"!</div>
}
