'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { AppLogo } from '@/components/app-logo';
import { BookOpen, LayoutDashboard, MessageSquare, Smile } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import placeholder from '@/lib/placeholder-images.json'

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <AppLogo className="size-8 text-primary" />
          <span className="text-lg font-semibold font-headline">MAITRI</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/'}
              tooltip="Dashboard"
            >
              <Link href="/">
                <LayoutDashboard />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/mission-control'}
              tooltip="Mission Control"
            >
              <Link href="/mission-control">
                <MessageSquare />
                Mission Control
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/resources'}
              tooltip="Resources"
            >
              <Link href="/resources">
                <BookOpen />
                Resources
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/emotion-simulation'}
              tooltip="Emotion Simulation"
            >
              <Link href="/emotion-simulation">
                <Smile />
                Emotion Simulation
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <div className="flex items-center gap-3 p-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={placeholder.placeholderImages.find(p => p.id === 'astronaut-avatar')?.imageUrl} alt="Astronaut" data-ai-hint="astronaut portrait" />
              <AvatarFallback>AZ</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-sidebar-foreground">Alex Zephyr</span>
              <span className="text-xs text-muted-foreground">Lead Astronaut</span>
            </div>
          </div>
      </SidebarFooter>
    </Sidebar>
  );
}
