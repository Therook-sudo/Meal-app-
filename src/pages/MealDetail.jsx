import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../api";

function MealDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    axios
      .get(`${BASE_URL}${id}/`)
      .then((res) => setMeal(res.data))
      .catch((err) => console.error("Error fetching meal:", err));
  }, [id]);

  if (!meal) return <p>Loading meal details...</p>;

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>{meal.name}</h2>
      <p>{meal.description}</p>
      <p><strong>Price:</strong> ${meal.price}</p>
    </div>
  );
}

export default MealDetail;
