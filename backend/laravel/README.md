# SAFECORE — Laravel API drop-in

These files add the contact / quotation endpoint used by the website forms to a
standard Laravel 11+ application (MySQL). They are not a complete Laravel app.

## Install

```bash
composer create-project laravel/laravel safecore-api
cd safecore-api
php artisan install:api            # creates routes/api.php and enables the /api prefix
```

Copy the folders from this directory into the Laravel project (same paths):

```
app/Models/Inquiry.php
app/Http/Requests/StoreInquiryRequest.php
app/Http/Controllers/Api/InquiryController.php
database/migrations/2026_12_08_000000_create_inquiries_table.php
routes/api.php   (merge with the generated file)
```

Configure MySQL in `.env` (`DB_CONNECTION=mysql`, `DB_DATABASE=…`), then:

```bash
php artisan migrate
```

## CORS

Allow the website origin in `config/cors.php`:

```php
'paths' => ['api/*'],
'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:5173')],
```

## Connect the frontend

In the website project, create `.env.local`:

```
VITE_API_BASE_URL=https://your-api-domain/api
```

## Contract

`POST /api/inquiries` — JSON body:

| field          | type                                         |
| -------------- | -------------------------------------------- |
| full_name      | string, required                             |
| company        | string, required                             |
| email          | email, required                              |
| phone          | string, nullable                             |
| country        | string, required                             |
| solution       | `fire` \| `microwave` \| `leak` \| `other`   |
| project_type   | `new` \| `upgrade` \| `replacement` \| `study` \| `quotation` \| null |
| description    | string, min 20                               |
| consent        | boolean, must be true                        |
| source         | `contact` \| `fire` \| `microwave` \| `leak` |
| locale         | `en` \| `fr`                                 |
| website        | honeypot, must be empty                      |

Responses: `201 {"id": …}` · `422` Laravel validation errors (mapped to form fields by the frontend) · `429` throttled.

Next steps you may want: a mail notification to the team (hook in the controller), an admin
view of inquiries, and the CMS resources (`/products`, `/industries`, `/faqs`, `/documents`).
