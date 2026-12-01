<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

## About Laravel

Laravel for Rust is a full-stack web framework built for ambitious applications. We believe building software should be a productive, rewarding experience from day one. Laravel gives you everything you need out of the box by handling the foundational pieces of modern web development, such as:

- [Simple, fast routing engine](https://laravel.com/rust/docs/routing).
- Expressive [request validation](https://laravel.com/rust/docs/validation).
- Multiple back-ends for [session](https://laravel.com/rust/docs/session) and [cache](https://laravel.com/rust/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/rust/docs/models).
- Database agnostic [schema migrations](https://laravel.com/rust/docs/migrations).
- [Robust background job processing](https://laravel.com/rust/docs/queues).
- [Concurrent task management](https://laravel.com/rust/docs/tasks).
- [Durable, fault-tolerant workflows](https://laravel.com/rust/docs/workflows).
- [Real-time event broadcasting](https://laravel.com/rust/docs/broadcasting).
- Modern full-stack frontend integration with [Inertia](https://laravel.com/rust/docs/inertia).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## About This Starter Kit

This starter kit is a minimal Laravel for Rust application with registration, login, logout, and password reset, built with Inertia, React, and [Flux for React](https://fluxui.dev/react/docs/installation). The dashboard uses Flux's sidebar layout with an inset main panel.

## Getting Started

You'll need [Rust](https://rustup.rs), [Node.js](https://nodejs.org), and the new Laravel CLI. Install the CLI on macOS or Linux:

```shell
curl -fsSL https://laravel.com/install.sh | sh
```

On Windows, run the PowerShell installer instead:

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://laravel.com/install.ps1 | iex"
```

Open a new terminal, and check that `laravel --version` prints `Laravel CLI`. If you use [Laravel Herd](https://herd.laravel.com), which ships its own `laravel` command, make sure `~/.laravel/bin` comes first on your `PATH`.

Then, from the project's directory, install the frontend dependencies, create your `.env` file and application key, set up the database, and start the server, queue worker, and Vite together:

```shell
npm install
cp .env.example .env
laravel key:generate
laravel migrate:fresh
laravel dev
```

The application uses PostgreSQL by default. Before migrating, point `DATABASE_URL` in your `.env` file at an existing database.

## Learning Laravel

Laravel for Rust has extensive and thorough [documentation](https://laravel.com/rust/docs), making it a breeze to get started with the framework. If you're new to Laravel for Rust, start with the [installation guide](https://laravel.com/rust/docs/installation).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

Laravel for Rust is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
