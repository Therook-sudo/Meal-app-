import { Link } from "react-router-dom";

function MealCard({ meal, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        width: "250px",
        textAlign: "center",
      }}
    >
      <h3>{meal.name}</h3>
      <p>{meal.description}</p>
      <p><strong>Price:</strong> ${meal.price}</p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Link to={`/meals/${meal.id}`}>View</Link>
        <button
          onClick={() => onDelete(meal.id)}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default MealCard;
