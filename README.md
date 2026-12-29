# Enquiry Manager (Teak & Lime Studio, a made-up studio)

HTML, CSS, JavaScript, PHP (PDO) and MySQL.

## Run
1. Need PHP 8+ (extensions: pdo_mysql, mbstring) and MySQL or MariaDB. XAMPP has all of these.
2. Load the database and sample data: `mysql -u root -p < schema.sql` (or import it in phpMyAdmin).
3. Set your database user and password in `config.php`.
4. In this folder run: `php -S localhost:8000 -t public`
5. Form: http://localhost:8000  Owner page: http://localhost:8000/admin.html

## Structure
- `public/` pages, styles, scripts and `api.php` (the only web-facing folder)
- `src/` database connection and validation
- `schema.sql` table and sample data

## Safety and errors
- Prepared statements for all user input; search wildcards are escaped.
- User text is shown with `textContent` only.
- Validation runs in the browser and again on the server.
- Writes accept JSON only; server errors are logged, not shown.

## Limitation
There is no login (not required), so anyone who can reach the owner page can see and change data. Add authentication before real use.
