import { Badge, Button, Card, Heading, Link, Text } from '@fluxui-dev/react';
import { ArrowUpRightIcon } from '@fluxui-dev/react/icons';
import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import laravel from '../../images/laravel.svg';

interface Props {
    laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
    const { auth } = usePage().props;

    return (
        <div className="flex min-h-dvh flex-col bg-zinc-50 p-6 dark:bg-zinc-900">
            <Head title="Welcome" />

            <header className="flex w-full justify-end gap-2">
                {auth.user ? (
                    <Button href="/dashboard" size="sm">
                        Dashboard
                    </Button>
                ) : (
                    <>
                        <Button href="/login" size="sm" variant="ghost">
                            Log in
                        </Button>
                        <Button href="/register" size="sm" variant="primary">
                            Register
                        </Button>
                    </>
                )}
            </header>

            <main className="flex flex-1 items-center justify-center py-10">
                <Card size="lg" className="w-full max-w-lg">
                    <img src={laravel} alt="Laravel" className="h-8 w-auto dark:invert" />

                    <Heading size="lg" level={1} className="mt-8">
                        Let's get started
                    </Heading>
                    <Text className="mt-2">
                        Laravel is built for crafting applications alongside AI agents. Teach yours the framework, then
                        build:
                    </Text>

                    <ol className="mt-6 flex flex-col gap-3">
                        <Step number={1}>
                            Run <code className="font-mono text-[13px]">cargo run -- skills:install</code>
                        </Step>
                        <Step number={2}>Ask your agent to build your first page</Step>
                        <Step number={3}>
                            Read the{' '}
                            <Link href="https://laravel.com/rust/docs" external>
                                documentation
                            </Link>
                        </Step>
                    </ol>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <Button
                            href="https://cloud.laravel.com"
                            target="_blank"
                            variant="primary"
                            iconTrailing={ArrowUpRightIcon}
                        >
                            Deploy on Laravel Cloud
                        </Button>

                        <Text size="sm" variant="subtle">
                            Laravel for Rust v{laravelVersion}
                        </Text>
                    </div>
                </Card>
            </main>
        </div>
    );
}

function Step({ number, children }: { number: number; children: ReactNode }) {
    return (
        <li className="flex items-center gap-3">
            <Badge size="sm" className="justify-center tabular-nums">
                {number}
            </Badge>
            <Text>{children}</Text>
        </li>
    );
}
