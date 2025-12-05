// src/components/demo/SidebarDemo.tsx
'use client'
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar'
import { Home, Settings, Users } from 'lucide-react'
import { Section } from '@/components/Section'
export function SidebarDemo() {
  return (
    <Section title="Sidebar (App Layout)">
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>Acme Inc</SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="mr-2 h-4 w-4" />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Users className="mr-2 h-4 w-4" />
                  Users
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="p-8">Nội dung chính ở đây (bên phải sidebar)</div>
      </SidebarProvider>
    </Section>
  )
}