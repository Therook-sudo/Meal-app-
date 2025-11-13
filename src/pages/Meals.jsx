import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../api";
import MealCard from "../components/MealCard";
import MealForm from "../components/MealForm";

function Meals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const fetchMeals = () => {
    axios
      .get(BASE_URL)
      .then((res) => {
        setMeals(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching meals:", err);
        setLoading(false);
      });
  };

  const handleDelete = (id) => {
    axios
      .delete(`${BASE_URL}${id}/`)
      .then(fetchMeals)
      .catch((err) => console.error("Error deleting meal:", err));
  };

  const handleEdit = (meal) => setSelectedMeal(meal);
  const handleSave = () => {
    fetchMeals();
    setSelectedMeal(null);
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  if (loading) return <p>Loading meals...</p>;

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <MealForm selectedMeal={selectedMeal} onSave={handleSave} />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {meals.map((meal) => (
          <div key={meal.id}>
            <MealCard meal={meal} onDelete={handleDelete} />
            <button
              onClick={() => handleEdit(meal)}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "5px 10px",
                marginTop: "5px",
              }}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Meals;
