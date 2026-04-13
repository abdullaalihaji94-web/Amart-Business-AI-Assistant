# AmartBusiness AI Assistant

A lightweight PHP + JavaScript dashboard for small business owners to track sales, expenses, and daily profit, with simple AI-style business recommendations.

## Features

- Business overview cards for sales, expenses, profit, and weekly revenue
- Quick forms to add sales and expense records
- Recent sales and expense history panels
- Recommendation panel based on entered data
- Built-in assistant chat UI for asking business questions

## Project Structure

- `index.php` - Main app page and dashboard layout
- `assets/styles.css` - Application styling
- `assets/app.js` - Frontend dashboard logic and interactions

## Requirements

- PHP 7.4+ (or newer)
- A local web server (XAMPP, WAMP, Laragon, or PHP built-in server)

## Run Locally

### Option 1: XAMPP

1. Put this project inside your `htdocs` folder.
2. Start Apache from XAMPP Control Panel.
3. Open:
   - `http://localhost/amartbusiness/`

### Option 2: PHP built-in server

From the project root:

```bash
php -S localhost:8000
```

Then open:

- `http://localhost:8000`

## Notes

- This app is frontend-driven and intended for quick local usage/demo flow.
- You can extend it by connecting the forms and chat to a real backend API or database.
