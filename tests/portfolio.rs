use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_renders_the_portfolio(app: Application) {
    app.get("/")
        .await
        .assert_inertia()
        .component("Portfolio")
        .has("portfolio.name")
        .has("portfolio.facts")
        .has("portfolio.skills")
        .equals("portfolio.projects.0.visual.type", "forecast")
        .equals("portfolio.projects.2.visual.type", "steps");
}
