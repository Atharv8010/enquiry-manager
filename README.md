# Enquiry Manager

A simple enquiry management system for **Teak & Lime Studio**, a fictional interior design studio. The application allows potential clients to submit project enquiries and provides an owner dashboard to manage and track them.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** PHP 8+ (PDO)
- **Database:** MySQL
- **Local Environment:** XAMPP

## Features

### Client Enquiry Form
- Submit enquiries with name, phone number, email, service type and message.
- Client-side and server-side validation.
- Clear success and error messages.
- Responsive design for desktop and mobile devices.

### Owner Dashboard
- View all submitted enquiries, newest first.
- Search enquiries by client name or phone number.
- Filter enquiries by status.
- Update enquiry status:
  - New
  - Contacted
  - Closed
- Delete enquiries with a confirmation prompt.

## Project Structure

```text
enquiry-manager/
│
├── config.php
├── .env.example
├── .gitignore
├── schema.sql
├── README.md
│
├── src/
│   ├── db.php
│   └── validate.php
│
└── public/
    ├── index.html
    ├── admin.html
    ├── api.php
    ├── form.js
    ├── admin.js
    ├── style.css
    └── image/
        └── Interior.jpg
```

## Installation and Setup

### Prerequisites

- PHP 8.0 or later
- MySQL or MariaDB
- PHP extensions: `pdo_mysql` and `mbstring`
- XAMPP or an equivalent local development environment

### 1. Clone the Repository

```bash
git clone https://github.com/Atharv8010/enquiry-manager.git
```

Place the project inside your XAMPP `htdocs` directory.

### 2. Start XAMPP

Start the following services from the XAMPP Control Panel:

- Apache
- MySQL

### 3. Create the Database

Open phpMyAdmin:

```text
http://localhost:8080/phpmyadmin/
```

Import the `schema.sql` file to create the database, tables and sample data.

### 4. Configure Database Credentials

Create a `.env` file in the project root using `.env.example` as a reference.

Update the values according to your local MySQL configuration:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=enquiry_db
DB_USER=root
DB_PASS=
```

Keep `.env` private. It is excluded from Git using `.gitignore`.

### 5. Run the Application

Open the application in your browser:

**Client Enquiry Form**

http://localhost:8080/enquiry-manager/enquiry-manager/public/index.html

**Owner Dashboard**

http://localhost:8080/enquiry-manager/enquiry-manager/public/admin.html

## Security and Validation

- Uses PDO prepared statements for database operations.
- Escapes search input to handle wildcard characters safely.
- Validates form data on both the client and server sides.
- Uses `textContent` to display user-submitted text safely.
- Accepts JSON for write operations.
- Keeps database configuration outside the public directory.
- Logs server errors instead of exposing internal error details.

## Important Limitation

The application does not include authentication because login functionality was not part of the assignment requirements.

Anyone who can access the owner dashboard can view, update and delete enquiries. Authentication should be implemented before using this application with real customer data.

## Future Improvements

- Owner authentication and role-based access.
- Enquiry attachment and reference image uploads.
- Email notifications for new enquiries.
- Dashboard analytics and enquiry reports.

## Author

**Atharv Divekar**

GitHub: https://github.com/Atharv8010