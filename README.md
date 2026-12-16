# ES.ID

ES.ID is a web application for managing the day-to-day operations of an ice-selling business. It brings product and category management, point-of-sale transactions, expense tracking, and business reports together in one workspace.

## Features

- **Operations dashboard** — review today's completed transaction count, revenue, and recorded expenses.
- **Product catalog** — organize products by category, update prices, and enable or disable products for sale.
- **Point of sale** — create transactions with product line items and accept cash or QRIS payments.
- **Transaction history** — browse transactions by month, review line items, void transactions, and export transaction data.
- **Expense tracking** — record and remove business expenses with a description, amount, and date.
- **Business reports** — view daily, weekly, and monthly revenue, expenses, net profit, transaction totals, and product breakdowns; export report data.
- **Account settings** — manage profile and password settings. The application uses phone-number-based accounts and includes passkey support.

## Technology

- [Laravel 13](https://laravel.com/) and PHP 8.3+
- [Vue 3](https://vuejs.org/) with [Inertia.js 3](https://inertiajs.com/)
- [Tailwind CSS 4](https://tailwindcss.com/) and Reka UI
- [Laravel Fortify](https://laravel.com/docs/fortify) and Laravel Passkeys
- [Laravel Wayfinder](https://github.com/laravel/wayfinder) for typed route helpers
- [FastExcel](https://github.com/rap2hpoutre/fast-excel) for spreadsheet exports
- Pest for automated tests

## Requirements

- PHP 8.3 or later with the extensions required by Laravel
- Composer 2
- Node.js and npm
- A database connection supported by Laravel

> **Database note:** SQLite is the default connection in `.env.example`. The report aggregation query uses PostgreSQL's `DATE_TRUNC` function, so the reports page requires PostgreSQL unless that query is adapted for another database driver.

## Getting Started

1. Clone the repository and enter the project directory:

    ```bash
    git clone <repository-url>
    cd es-id
    ```

2. Install PHP and JavaScript dependencies:

    ```bash
    composer install
    npm install
    ```

3. Create your local environment file and application key:

    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

4. Configure the database in `.env`. To use PostgreSQL, set the connection and credentials, for example:

    ```dotenv
    DB_CONNECTION=pgsql
    DB_HOST=127.0.0.1
    DB_PORT=5432
    DB_DATABASE=es_id
    DB_USERNAME=postgres
    DB_PASSWORD=your-password
    ```

    Create the database before continuing, then run the migrations:

    ```bash
    php artisan migrate
    ```

5. Start the application and frontend development server:

    ```bash
    npm run serve
    ```

    Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser. Alternatively, run `php artisan serve` and `npm run dev` in separate terminals.

## Useful Commands

```bash
# Run the test suite
php artisan test

# Build frontend assets for production
npm run build

# Run frontend checks
npm run check
npm run types:check

# Format PHP code
composer run lint
```

## Project Structure

```text
app/Http/Controllers/   Application controllers
app/Models/             Eloquent models
database/migrations/    Database schema
resources/js/pages/     Inertia Vue pages
routes/                 Web and settings routes
```

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) if a license file is present in the repository.
