# Meal Service API

A Django REST Framework application for managing meals with full CRUD operations and interactive Swagger documentation.

## Features

- **Complete CRUD Operations** for Meals
- **Swagger/OpenAPI Documentation** (drf-spectacular)
- **Search & Filtering** by name, description, and category
- **Ordering** by name, price, and creation date
- **Admin Interface** for easy data management

## Setup

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run migrations:**
   ```bash
   python manage.py migrate
   ```

3. **Create a superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

4. **Start the development server:**
   ```bash
   python manage.py runserver
   ```

## API Endpoints

### Meal Endpoints

- **List all meals:** `GET /api/meals/`
- **Create a meal:** `POST /api/meals/`
- **Retrieve a meal:** `GET /api/meals/{id}/`
- **Update a meal:** `PUT /api/meals/{id}/`
- **Partial update:** `PATCH /api/meals/{id}/`
- **Delete a meal:** `DELETE /api/meals/{id}/`

### Documentation

- **Swagger UI:** http://localhost:8000/api/docs/
- **OpenAPI Schema:** http://localhost:8000/api/schema/
- **Admin Panel:** http://localhost:8000/admin/

## Meal Model

Each meal has the following fields:

- `id` (auto-generated)
- `name` (string, max 200 characters)
- `description` (text)
- `price` (decimal, max 6 digits, 2 decimal places)
- `category` (choice: appetizer, main_course, dessert, beverage)
- `is_available` (boolean, default: True)
- `created_at` (auto-generated timestamp)
- `updated_at` (auto-updated timestamp)

## Testing with Swagger

1. Navigate to http://localhost:8000/api/docs/
2. Try out the API endpoints directly from the browser:
   - Click on an endpoint to expand it
   - Click "Try it out"
   - Fill in the required parameters
   - Click "Execute"
   - View the response

## Example Meal Creation

```json
{
  "name": "Margherita Pizza",
  "description": "Classic pizza with tomato sauce, mozzarella, and basil",
  "price": "12.99",
  "category": "main_course",
  "is_available": true
}
```

## Search & Filter

- **Search:** `/api/meals/?search=pizza`
- **Order by price:** `/api/meals/?ordering=price`
- **Order by name (descending):** `/api/meals/?ordering=-name`
