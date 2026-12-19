import { Outlet, createFileRoute } from "@tanstack/react-router"

import { DocsNav } from "@/components/docs"
import { DocsSearch } from "@/components/docs-search"
import { SiteLayout } from "@/components/site"

export const Route = createFileRoute("/docs")({ ssr: true, component: DocsLayout })

function DocsLayout() {
  return (
    <SiteLayout>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <DocsNav />
        <Outlet />
      </div>
      <DocsSearch />
    </SiteLayout>
  )
}
