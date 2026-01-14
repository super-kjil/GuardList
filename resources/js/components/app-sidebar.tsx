import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, KeyRound, LayoutGrid, List, Shield, Users } from 'lucide-react';
import AppLogo from './app-logo';
import users from '@/routes/users';
import roles from '@/routes/roles';
import permissions from '@/routes/permissions';
import tasks from '@/routes/tasks';
import { useCan } from '@/hooks/use-can';

export function AppSidebar() {

    const can = useCan();
    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
            icon: LayoutGrid,
            show: true,
        },
        {
            title: 'Users',
            href: users.index(),
            icon: Users,
            show: true,
        },
        {
            title: 'Roles',
            href: roles.index(),
            icon: Shield,
            show: true,
        },
        {
            title: 'Permissions',
            href: permissions.index(),
            icon: KeyRound,
            show: can('view_permissions'),
        },
        {
            title: 'Tasks',
            href: tasks.index(),
            icon: Folder,
            show: can('view_tasks'),
        },
        {
            title: 'Lists',
            href: 'app-list',
            icon: List,
            show: can('view_lists'),
        }

    ];
    const footerNavItems: NavItem[] = [
        {
            title: 'Repository',
            href: 'https://github.com/laravel/react-starter-kit',
            icon: Folder,
            show: true,
        },
        {
            title: 'Documentation',
            href: 'https://laravel.com/docs/starter-kits#react',
            icon: BookOpen,
            show: true,
        },
    ];
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard().url} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
