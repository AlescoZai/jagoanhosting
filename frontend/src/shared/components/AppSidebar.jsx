import { NavLink, useLocation } from 'react-router-dom'
import { CreditCard, House, LayoutDashboard, LogOut, Receipt, Tag, Users } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import { useLogout, useMe } from '@/features/auth/hooks/useAuth'

const navItems = [
  { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
  { title: 'Penghuni', icon: Users, url: '/residents' },
  { title: 'Rumah', icon: House, url: '/houses' },
  { title: 'Kategori Pengeluaran', icon: Tag, url: '/expense-categories' },
  { title: 'Pengeluaran', icon: Receipt, url: '/expenses' },
  { title: 'Pembayaran', icon: CreditCard, url: '/payments' },
]

export default function AppSidebar() {
  const location = useLocation()
  const { data: user } = useMe()
  const { mutate: logout, isPending } = useLogout()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b px-4">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-foreground text-background text-sm font-bold">
            RT
          </div>
          <span className="truncate font-semibold group-data-[collapsible=icon]:hidden">
            Sistem RT
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    tooltip={item.title}
                  >
                    <NavLink to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3 px-1 group-data-[collapsible=icon]:hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user?.name ?? '—'}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email ?? '—'}</p>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              onClick={() => logout()}
              disabled={isPending}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
