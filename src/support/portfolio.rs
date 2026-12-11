use serde::Serialize;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Portfolio {
    pub name: &'static str,
    pub role: &'static str,
    pub headline: &'static str,
    pub summary: &'static str,
    pub availability: &'static str,
    pub facts: Vec<Fact>,
    pub note: &'static str,
    pub location: &'static str,
    pub email: &'static str,
    pub cv_url: Option<&'static str>,
    pub links: Vec<Link>,
    pub projects: Vec<Project>,
    pub skills: Vec<SkillGroup>,
}

#[derive(Debug, Serialize)]
pub struct Fact {
    pub label: &'static str,
    pub value: &'static str,
}

#[derive(Debug, Serialize)]
pub struct Link {
    pub label: &'static str,
    pub url: &'static str,
}

#[derive(Debug, Serialize)]
pub struct Project {
    pub category: &'static str,
    pub title: &'static str,
    pub summary: &'static str,
    pub tags: Vec<&'static str>,
    pub metrics: Vec<Fact>,
    pub visual: Visual,
}

#[derive(Debug, Serialize)]
#[serde(tag = "type", rename_all = "camelCase")]
pub enum Visual {
    Forecast {
        title: &'static str,
        caption: &'static str,
        actual: Vec<u16>,
        forecast: Vec<u16>,
    },
    Summary {
        title: &'static str,
        highlight: &'static str,
        rows: Vec<Fact>,
    },
    Steps {
        title: &'static str,
        steps: Vec<&'static str>,
        active: usize,
    },
    Files {
        title: &'static str,
        status: &'static str,
        files: Vec<&'static str>,
    },
}

#[derive(Debug, Serialize)]
pub struct SkillGroup {
    pub title: &'static str,
    pub items: Vec<&'static str>,
}

pub fn portfolio() -> Portfolio {
    Portfolio {
        name: "M. Amrullah",
        role: "Fullstack Developer & Data Analyst",
        headline: "I build reliable web apps and turn everyday data into clear answers.",
        summary: "Whether it is a fast Laravel backend, a clean reporting dashboard, or an AI workflow that saves hours of manual work, I focus on making complex tools simple for teams to use.",
        availability: "Available for new projects",
        facts: vec![
            Fact {
                label: "Based in",
                value: "Bandung, Indonesia",
            },
            Fact {
                label: "Certification",
                value: "BNSP Certified Data Analyst",
            },
            Fact {
                label: "Currently exploring",
                value: "Fullstack Web & AI Workflows",
            },
        ],
        note: "Open for freelance consulting and product engineering roles.",
        location: "Bandung, Indonesia",
        email: "hello@mamrullah.dev",
        cv_url: None,
        links: vec![
            Link {
                label: "GitHub",
                url: "https://github.com/mamrullah",
            },
            Link {
                label: "Instagram (@_iniyukaaja_)",
                url: "https://instagram.com/_iniyukaaja_",
            },
        ],
        projects: projects(),
        skills: vec![
            SkillGroup {
                title: "Backend & APIs",
                items: vec!["PHP", "Laravel", "RESTful API", "JSON-RPC"],
            },
            SkillGroup {
                title: "Data & Analytics",
                items: vec!["Python", "MySQL", "SQLite", "Forecasting Models"],
            },
            SkillGroup {
                title: "Workflow & Tools",
                items: vec!["Git", "React.js", "Linux / Windows Server", "AI Agent Orchestration"],
            },
        ],
    }
}

fn projects() -> Vec<Project> {
    vec![
        Project {
            category: "Data Forecasting",
            title: "Fertilizer Distribution Forecasting",
            summary: "Helps regional teams predict how much fertilizer each area will need next planting season—so warehouses avoid running out of stock or over-ordering.",
            tags: vec!["Python", "Forecasting", "MySQL"],
            metrics: vec![
                Fact {
                    label: "Forecast accuracy",
                    value: "95.8%",
                },
                Fact {
                    label: "Regions covered",
                    value: "14 Distribution Hubs",
                },
            ],
            visual: Visual::Forecast {
                title: "Seasonal Demand Overview",
                caption: "Actual vs. Forecast",
                actual: vec![14, 28, 22, 54, 66],
                forecast: vec![76, 70, 86],
            },
        },
        Project {
            category: "Business Analytics",
            title: "SalesInsight Analytics Platform",
            summary: "A fast, lightweight dashboard built with Laravel and SQLite that lets business owners check daily sales, profit margins, and best-selling items in seconds.",
            tags: vec!["Laravel", "SQLite"],
            metrics: vec![
                Fact {
                    label: "Page load speed",
                    value: "Under 20 ms",
                },
                Fact {
                    label: "Setup & maintenance",
                    value: "Single-file database",
                },
            ],
            visual: Visual::Summary {
                title: "Daily Sales Summary",
                highlight: "+14.8% this month",
                rows: vec![
                    Fact {
                        label: "Wholesale Orders",
                        value: "18,420 items",
                    },
                    Fact {
                        label: "Retail Storefront",
                        value: "9,104 items",
                    },
                    Fact {
                        label: "Direct B2B",
                        value: "4,890 items",
                    },
                ],
            },
        },
        Project {
            category: "AI & API Integration",
            title: "Bus & Travel Ticketing MCP Server",
            summary: "Connects AI assistants directly to a travel booking API using the Model Context Protocol (MCP), so passengers can check routes, compare seats, and book tickets through natural conversation.",
            tags: vec!["MCP", "JSON-RPC", "REST API"],
            metrics: vec![
                Fact {
                    label: "Capabilities",
                    value: "6 Booking Tools",
                },
                Fact {
                    label: "Response time",
                    value: "Instant (< 120 ms)",
                },
            ],
            visual: Visual::Steps {
                title: "How the booking flow works",
                steps: vec!["User asks AI for a route", "MCP checks live seats", "Ticket confirmed"],
                active: 1,
            },
        },
        Project {
            category: "Web App & Automation",
            title: "PWA Service Recording & Reporting Suite",
            summary: "Lets field teams log service jobs even when they are offline, then automatically syncs and exports clean PDF and Excel reports for management.",
            tags: vec!["Laravel", "Offline PWA", "PDF & Excel Export"],
            metrics: vec![
                Fact {
                    label: "Field reliability",
                    value: "Works offline",
                },
                Fact {
                    label: "One-click output",
                    value: "PDF & Excel ready",
                },
            ],
            visual: Visual::Files {
                title: "Automated Reports",
                status: "All synced",
                files: vec!["Monthly Service Summary.pdf", "Parts & Audit Sheet.xlsx"],
            },
        },
    ]
}
