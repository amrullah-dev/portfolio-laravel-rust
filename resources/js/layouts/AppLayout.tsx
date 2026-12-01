import { Dropdown, Header, Main, Profile, Sidebar, Spacer, useAppearance } from '@fluxui-dev/react';
import type { Appearance } from '@fluxui-dev/react';
import {
    ArrowRightStartOnRectangleIcon,
    Bars2Icon,
    BookOpenIcon,
    CodeBracketIcon,
    HomeIcon,
    SwatchIcon,
} from '@fluxui-dev/react/icons';
import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import type { User } from '@/types/inertia';

export default function AppLayout({ children }: { children: ReactNode }) {
    const { name, auth } = usePage().props;
    const user = auth.user!;

    return (
        <div className="min-h-dvh bg-zinc-50 dark:bg-zinc-900">
            <Sidebar sticky collapsible className="bg-zinc-50 dark:bg-zinc-900">
                <Sidebar.Header>
                    <Sidebar.Brand
                        href="/dashboard"
                        name={name}
                        logo={<span className="font-semibold">{name.charAt(0)}</span>}
                        logoClassName="bg-accent text-accent-foreground"
                    />
                    <Sidebar.Collapse className="in-data-flux-sidebar-on-desktop:not-in-data-flux-sidebar-collapsed-desktop:-mr-2" />
                </Sidebar.Header>

                <Sidebar.Nav>
                    <Sidebar.Item icon={HomeIcon} href="/dashboard">
                        Dashboard
                    </Sidebar.Item>
                </Sidebar.Nav>

                <Sidebar.Spacer />

                <Sidebar.Nav>
                    <Sidebar.Item
                        icon={CodeBracketIcon}
                        href="https://github.com/laravel/laravel-rust-flux-react"
                        target="_blank"
                    >
                        Repository
                    </Sidebar.Item>
                    <Sidebar.Item icon={BookOpenIcon} href="https://laravel.com/rust/docs" target="_blank">
                        Documentation
                    </Sidebar.Item>
                </Sidebar.Nav>

                <Dropdown position="top" align="start" className="max-lg:hidden">
                    <Dropdown.Trigger>
                        <Sidebar.Profile name={user.name} />
                    </Dropdown.Trigger>
                    <UserMenu user={user} />
                </Dropdown>
            </Sidebar>

            <Header className="bg-white lg:hidden dark:bg-zinc-800">
                <Sidebar.Toggle className="lg:hidden" icon={Bars2Icon} inset="left" />
                <Spacer />
                <Dropdown position="top" align="end">
                    <Dropdown.Trigger>
                        <Profile name={user.name} />
                    </Dropdown.Trigger>
                    <UserMenu user={user} />
                </Dropdown>
            </Header>

            <Main inset className="lg:ms-0">
                {children}
            </Main>
        </div>
    );
}

function UserMenu({ user }: { user: User }) {
    const { appearance, setAppearance } = useAppearance();

    return (
        <Dropdown.Menu>
            <Dropdown.Group heading={user.email}>
                <Dropdown.Submenu heading="Appearance" icon={SwatchIcon}>
                    <Dropdown.RadioGroup value={appearance} onValueChange={(value: Appearance) => setAppearance(value)}>
                        <Dropdown.Radio value="light">Light</Dropdown.Radio>
                        <Dropdown.Radio value="dark">Dark</Dropdown.Radio>
                        <Dropdown.Radio value="system">System</Dropdown.Radio>
                    </Dropdown.RadioGroup>
                </Dropdown.Submenu>
            </Dropdown.Group>
            <Dropdown.Separator />
            <Dropdown.Item href="/logout" method="post" icon={ArrowRightStartOnRectangleIcon}>
                Log out
            </Dropdown.Item>
        </Dropdown.Menu>
    );
}
