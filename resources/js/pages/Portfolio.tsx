import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface Fact {
    label: string;
    value: string;
}

type Visual =
    | { type: 'forecast'; title: string; caption: string; actual: number[]; forecast: number[] }
    | { type: 'summary'; title: string; highlight: string; rows: Fact[] }
    | { type: 'steps'; title: string; steps: string[]; active: number }
    | { type: 'files'; title: string; status: string; files: string[] };

interface Project {
    category: string;
    title: string;
    summary: string;
    tags: string[];
    metrics: Fact[];
    visual: Visual;
}

interface Portfolio {
    name: string;
    role: string;
    headline: string;
    summary: string;
    availability: string;
    facts: Fact[];
    note: string;
    location: string;
    email: string;
    cvUrl: string | null;
    links: { label: string; url: string }[];
    projects: Project[];
    skills: { title: string; items: string[] }[];
}

interface Props {
    portfolio: Portfolio;
}

const sections = [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
];

const focusRing = 'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pf-accent';
const transition = 'transition-colors duration-[120ms] ease-pf';
const card = 'rounded-md border border-pf-line bg-pf-container';

export default function PortfolioPage({ portfolio }: Props) {
    return (
        <div className="portfolio flex min-h-dvh flex-col bg-pf-bg font-pf-body text-pf-fg antialiased selection:bg-pf-accent selection:text-pf-bg">
            <Head title={`${portfolio.name} — ${portfolio.role}`} />

            <Header portfolio={portfolio} />

            <main id="top" className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 py-8 md:px-8 md:py-20">
                <Hero portfolio={portfolio} />
                <Projects projects={portfolio.projects} />
                <Skills skills={portfolio.skills} />
            </main>

            <Footer portfolio={portfolio} />
        </div>
    );
}

function Header({ portfolio }: { portfolio: Portfolio }) {
    return (
        <header className="sticky top-0 z-30 border-b border-pf-line bg-pf-bg">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6 md:px-8">
                <a href="#top" className={`font-pf-headline text-pf-title whitespace-nowrap ${focusRing}`}>
                    {portfolio.name}
                </a>

                <nav aria-label="Primary navigation" className="flex items-center gap-6">
                    <div className="hidden items-center gap-6 md:flex">
                        {sections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className={`text-pf-body-md whitespace-nowrap text-pf-muted hover:text-pf-fg ${transition} ${focusRing}`}
                            >
                                {section.label}
                            </a>
                        ))}
                    </div>

                    {portfolio.cvUrl && (
                        <a
                            href={portfolio.cvUrl}
                            download
                            className={`inline-flex items-center gap-2 rounded-md border border-pf-line bg-pf-container px-4 py-2 whitespace-nowrap hover:border-pf-fg hover:bg-pf-container-high ${transition} ${focusRing}`}
                        >
                            <Icon className="text-pf-muted">
                                <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
                            </Icon>
                            <span className="text-pf-body-sm">Download CV (PDF)</span>
                        </a>
                    )}
                </nav>
            </div>
        </header>
    );
}

function Hero({ portfolio }: { portfolio: Portfolio }) {
    return (
        <section aria-labelledby="hero-heading" className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <article className={`${card} flex h-full flex-col justify-between gap-8 p-8 lg:col-span-8`}>
                <div className="flex flex-col gap-4">
                    <span className="text-pf-body-sm text-pf-muted">{portfolio.role}</span>
                    <h1
                        id="hero-heading"
                        className="font-pf-headline text-pf-display-mobile text-balance md:text-pf-display"
                    >
                        {portfolio.headline}
                    </h1>
                    <p className="max-w-prose text-pf-body-lg text-pretty text-pf-muted">{portfolio.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-pf-line pt-4">
                    <a
                        href="#projects"
                        className={`inline-flex items-center gap-2 rounded-md border border-pf-fg bg-pf-fg px-5 py-2.5 text-pf-body-md whitespace-nowrap text-pf-bg hover:border-pf-outline hover:bg-pf-container-high hover:text-pf-fg ${transition} ${focusRing}`}
                    >
                        See my work
                        <Icon>
                            <path d="M12 5v14m0 0-6-6m6 6 6-6" />
                        </Icon>
                    </a>
                    <a
                        href="#contact"
                        className={`inline-flex items-center rounded-md border border-pf-line bg-pf-bg px-5 py-2.5 text-pf-body-md whitespace-nowrap hover:border-pf-fg hover:bg-pf-container-high ${transition} ${focusRing}`}
                    >
                        Say hello
                    </a>
                </div>
            </article>

            <aside
                aria-label="Quick profile info"
                className={`${card} flex h-full flex-col justify-between gap-6 p-8 lg:col-span-4`}
            >
                <div className="flex items-center gap-2.5">
                    <span className="inline-block size-2.5 shrink-0 rounded-full bg-pf-accent" aria-hidden="true" />
                    <span className="text-pf-body-sm">{portfolio.availability}</span>
                </div>

                <dl className="flex flex-col gap-6">
                    {portfolio.facts.map((fact) => (
                        <div key={fact.label} className="flex flex-col gap-1">
                            <dt className="text-pf-body-sm text-pf-muted">{fact.label}</dt>
                            <dd className="font-pf-headline text-pf-title">{fact.value}</dd>
                        </div>
                    ))}
                </dl>

                <p className="border-t border-pf-line pt-4 text-pf-body-sm text-pf-muted">{portfolio.note}</p>
            </aside>
        </section>
    );
}

function Projects({ projects }: { projects: Project[] }) {
    return (
        <section id="projects" aria-labelledby="projects-heading" className="flex scroll-mt-20 flex-col gap-8">
            <SectionHeading id="projects-heading" title="Selected Projects">
                A few real-world systems I designed and built—focused on saving time, preventing errors, and making data
                easy to act on.
            </SectionHeading>

            <div className="flex flex-col gap-6">
                {projects.map((project, index) => (
                    <article
                        key={project.title}
                        className={`${card} grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12`}
                    >
                        <div className="flex flex-col gap-4 lg:col-span-6">
                            <span
                                className={`font-pf-mono text-pf-mono-sm ${index === 0 ? 'text-pf-accent' : 'text-pf-muted'}`}
                            >
                                {String(index + 1).padStart(2, '0')} · {project.category}
                            </span>
                            <h3 className="font-pf-headline text-pf-headline-md text-balance">{project.title}</h3>
                            <p className="text-pf-body-md text-pretty text-pf-muted">{project.summary}</p>

                            <ul className="flex flex-wrap items-center gap-2 pt-1">
                                {project.tags.map((tag) => (
                                    <li
                                        key={tag}
                                        className="rounded border border-pf-line bg-pf-container-high px-2.5 py-1 text-pf-body-sm"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>

                            <dl className="mt-1 grid grid-cols-2 gap-4 border-t border-pf-line pt-4">
                                {project.metrics.map((metric) => (
                                    <div key={metric.label}>
                                        <dt className="text-pf-body-sm text-pf-muted">{metric.label}</dt>
                                        <dd className="font-pf-headline text-pf-title tabular-nums">{metric.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="flex flex-col gap-4 rounded-md border border-pf-line bg-pf-bg p-6 lg:col-span-6">
                            <ProjectVisual visual={project.visual} />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

function ProjectVisual({ visual }: { visual: Visual }) {
    switch (visual.type) {
        case 'forecast':
            return (
                <>
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-pf-body-sm">{visual.title}</span>
                        <span className="text-pf-body-sm text-pf-muted">{visual.caption}</span>
                    </div>
                    <ForecastChart actual={visual.actual} forecast={visual.forecast} />
                </>
            );
        case 'summary':
            return (
                <>
                    <VisualHeader title={visual.title}>
                        <span className="text-pf-body-sm text-pf-accent">{visual.highlight}</span>
                    </VisualHeader>
                    <dl className="flex flex-col gap-3">
                        {visual.rows.map((row, index) => (
                            <div
                                key={row.label}
                                className={`flex items-center justify-between gap-4 ${index > 0 ? 'border-t border-pf-line pt-3' : ''}`}
                            >
                                <dt className="text-pf-body-md">{row.label}</dt>
                                <dd className="font-pf-mono text-pf-mono-md tabular-nums">{row.value}</dd>
                            </div>
                        ))}
                    </dl>
                </>
            );
        case 'steps':
            return (
                <>
                    <VisualHeader title={visual.title}>
                        <span className="size-2 rounded-full bg-pf-accent" aria-hidden="true" />
                    </VisualHeader>
                    <ol className="grid grid-cols-3 items-stretch gap-3 py-2">
                        {visual.steps.map((step, index) => {
                            const isActive = index === visual.active;

                            return (
                                <li
                                    key={step}
                                    className={`flex flex-col gap-1 rounded border p-3 ${isActive ? 'border-pf-fg bg-pf-container-high' : 'border-pf-line bg-pf-container'}`}
                                >
                                    <span
                                        className={`font-pf-mono text-pf-mono-sm ${isActive ? 'text-pf-accent' : 'text-pf-muted'}`}
                                    >
                                        Step {index + 1}
                                    </span>
                                    <span className="text-pf-body-sm">{step}</span>
                                </li>
                            );
                        })}
                    </ol>
                </>
            );
        case 'files':
            return (
                <>
                    <VisualHeader title={visual.title}>
                        <span className="text-pf-body-sm text-pf-muted">{visual.status}</span>
                    </VisualHeader>
                    <ul className="flex flex-col gap-2.5">
                        {visual.files.map((file, index) => (
                            <li
                                key={file}
                                className="flex items-center justify-between gap-4 rounded border border-pf-line bg-pf-container px-3.5 py-2.5"
                            >
                                <span className="text-pf-body-sm">{file}</span>
                                <span
                                    className={`font-pf-mono text-pf-mono-sm ${index === 0 ? 'text-pf-accent' : 'text-pf-muted'}`}
                                >
                                    Ready
                                </span>
                            </li>
                        ))}
                    </ul>
                </>
            );
    }
}

function VisualHeader({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-pf-line pb-2">
            <span className="text-pf-body-sm">{title}</span>
            {children}
        </div>
    );
}

function ForecastChart({ actual, forecast }: { actual: number[]; forecast: number[] }) {
    const values = [...actual, ...forecast];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const left = 36;
    const right = 424;
    const top = 20;
    const bottom = 110;
    const step = (right - left) / (values.length - 1);
    const todayIndex = actual.length - 1;

    const point = (value: number, index: number) => ({
        x: left + index * step,
        y: bottom - ((value - min) / (max - min || 1)) * (bottom - top),
    });
    const toPoints = (points: { x: number; y: number }[]) => points.map(({ x, y }) => `${x},${y}`).join(' ');

    const past = actual.map(point);
    const today = past[todayIndex];
    const future = [today, ...forecast.map((value, index) => point(value, todayIndex + 1 + index))];

    return (
        <svg
            viewBox="0 0 440 150"
            className="h-auto w-full"
            role="img"
            aria-label="Chart showing past demand and predicted future demand"
        >
            {[top, (top + bottom) / 2, bottom].map((y) => (
                <line key={y} x1={left} y1={y} x2={right} y2={y} stroke="var(--color-pf-line)" />
            ))}
            <line
                x1={today.x}
                y1={top - 4}
                x2={today.x}
                y2={bottom + 8}
                stroke="var(--color-pf-outline)"
                strokeDasharray="3 3"
            />
            <polyline
                points={toPoints(past)}
                fill="none"
                stroke="var(--color-pf-fg)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <polyline
                points={toPoints(future)}
                fill="none"
                stroke="var(--color-pf-outline)"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx={today.x} cy={today.y} r="4" fill="var(--color-pf-accent)" />
            <g fontFamily="Geist, sans-serif" fontSize="11">
                <text x={left} y="138" fill="var(--color-pf-outline)">
                    Past Months
                </text>
                <text x={today.x} y="138" fill="var(--color-pf-accent)" textAnchor="middle">
                    Today
                </text>
                <text x={right} y="138" fill="var(--color-pf-outline)" textAnchor="end">
                    Next Season
                </text>
            </g>
        </svg>
    );
}

function Skills({ skills }: { skills: Portfolio['skills'] }) {
    return (
        <section id="skills" aria-labelledby="skills-heading" className="flex scroll-mt-20 flex-col gap-8">
            <SectionHeading id="skills-heading" title="Tools & Skills">
                The core technologies I rely on to ship stable web products and data pipelines.
            </SectionHeading>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
                {skills.map((group) => (
                    <div key={group.title} className={`${card} flex h-full flex-col gap-4 p-6`}>
                        <h3 className="border-b border-pf-line pb-3 font-pf-headline text-pf-title">{group.title}</h3>
                        <ul className="flex flex-col gap-2.5">
                            {group.items.map((item) => (
                                <li key={item} className="text-pf-body-md text-pf-muted">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

function SectionHeading({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return (
        <div className="flex flex-col gap-2">
            <h2 id={id} className="font-pf-headline text-pf-headline-mobile md:text-pf-headline">
                {title}
            </h2>
            <p className="max-w-prose text-pf-body-lg text-pf-muted">{children}</p>
        </div>
    );
}

function Footer({ portfolio }: { portfolio: Portfolio }) {
    return (
        <footer id="contact" className="border-t border-pf-line bg-pf-bg">
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center md:px-8">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                        href={`mailto:${portfolio.email}`}
                        className={`text-pf-body-md hover:text-pf-accent ${transition} ${focusRing}`}
                    >
                        {portfolio.email}
                    </a>
                    {portfolio.links.map((link) => (
                        <span key={link.url} className="contents">
                            <span className="text-pf-line" aria-hidden="true">
                                /
                            </span>
                            <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-pf-body-md text-pf-muted hover:text-pf-fg ${transition} ${focusRing}`}
                            >
                                {link.label}
                            </a>
                        </span>
                    ))}
                </div>

                <p className="text-pf-body-sm text-pf-muted">
                    © {new Date().getFullYear()} {portfolio.name}. {portfolio.location}.
                </p>
            </div>
        </footer>
    );
}

function Icon({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={`size-[1em] text-pf-body-md ${className}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}
