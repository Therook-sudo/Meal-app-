# 🍽️ Meal Dashboard — React + Django REST API

A **React + Django** full-stack project for managing meals through an interactive dashboard.  
The frontend, built with **Vite + React**, connects to a **Django REST API** to perform complete CRUD operations — create, view, update, and delete meals — with real-time UI updates.

---

## 🚀 Features

- **View all meals** with live API data.
- **Add new meals** dynamically (with category and availability options).
- **Edit and delete** existing meals.
- **Instant updates** without page reload using React Hooks.
- **RESTful API integration** with Axios.
- **Component-based architecture** built using JSX.

---

## 🏗️ Project Structure

meal-app--/
┣ src/
┃ ┣ components/
┃ ┃ ┣ MealForm.jsx # Form for creating meals
┃ ┃ ┣ MealList.jsx # Displays meal list
┃ ┃ ┗ MealDetail.jsx # (Optional) View or edit meal details
┃ ┣ pages/
┃ ┃ ┗ MealsPage.jsx # Main dashboard page
┃ ┣ App.jsx # Root component with routes
┃ ┗ main.jsx # Entry point
┣ public/
┗ package.json


---

## ⚙️ Tech Stack

### Frontend
- [Vite](https://vitejs.dev/) (React + JSX)
- [React Router DOM](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [JavaScript + React Compiler]

### Backend
- [Django](https://www.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)

---

## 🔌 API Endpoints

| Method | Endpoint                 | Description          |
|--------|--------------------------|----------------------|
| GET    | `/api/meals/`            | List all meals       |
| GET    | `/api/meals/{id}/`       | Retrieve one meal    |
| POST   | `/api/meals/`            | Create a new meal    |
| PUT    | `/api/meals/{id}/`       | Update a meal        |
| DELETE | `/api/meals/{id}/`       | Delete a meal        |

---

## 🧰 Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/meal-app--.git
cd meal-app--

2. Install Dependencies
npm install

3. Start the Frontend (Vite)
npm run dev


Frontend runs at:
👉 http://localhost:5173

4. Start the Backend (Django)
python manage.py runserver


Backend runs at:
👉 http://127.0.0.1:8000

🧠 Key React Concepts Used

JSX Syntax

Functional Components & Props

State Management with useState

Side Effects with useEffect

Event Handling & Forms

Routing with React Router

API Integration with Axios

🧾 Example

Adding a New Meal (POST Request)

{
  "name": "Amala and Ewedu",
  "description": "Swallow from south",
  "price": "3500.00",
  "category": "main_course",
  "is_available": true
}


Response

{
  "id": 1,
  "name": "Amala and Ewedu",
  "description": "Swallow from south",
  "price": "3500.00",
  "category": "main_course",
  "is_available": true,
  "created_at": "2025-11-13T16:42:02.329867Z"
}