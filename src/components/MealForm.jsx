import React, { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../api";

function MealForm({ selectedMeal, onSave }) {
  const [formData, setFormData] = useState({ name: "", description: "", price: "", category:"main_course", is_available:true, });

  useEffect(() => {
    if (selectedMeal) setFormData(selectedMeal);
  }, [selectedMeal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post("http://127.0.0.1:8000/api/meals/", formData);
    console.log("Meal added:", response.data);
    alert("Meal added successfully!");
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "main_course",
      is_available: true,
    });
    } catch (error) {
    console.error("Error saving meal:", error);
    alert("Error saving meal. Check console for details.");
    }
    };
  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#3012d6ff",
        padding: "15px",
        borderRadius: "8px",
        width: "300px",
        margin: "20px auto",
      }}
    >
      <h3>{selectedMeal ? "Edit Meal" : "Add Meal"}</h3>
      <input
        type="text"
        name="name"
        placeholder="Meal name"
        value={formData.name}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
      />
      <input
        type="number"
        step="0.01"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
        style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
      />
    <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
    >
        <option value="main_course">Main Course</option>
        <option value="dessert">Dessert</option>
        <option value="appetizer">Appetizer</option>
    </select>

    <label>
    <input
      type="checkbox"
      name="is_available"
      checked={formData.is_available}
      onChange={(e) =>
        setFormData({ ...formData, is_available: e.target.checked })
      }
    />
    Available
    </label>

      <button type="submit" style={{ width: "100%", padding: "8px" }}>
        {selectedMeal ? "Update Meal" : "Add Meal"}
      </button>
    </form>
  );
}

export default MealForm;
