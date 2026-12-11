use laravel::inertia::{self, Page, props};

use crate::support::portfolio::portfolio;

pub async fn show() -> Page {
    inertia::render("Portfolio", props! { portfolio => portfolio() })
}
