import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{ padding: "15px", background: "#282c34", color: "white" }}>
      <nav>
        <Link to="/" style={{ marginRight: "15px", color: "white" }}>Home</Link>
        <Link to="/meals" style={{ color: "white" }}>Meals</Link>
      </nav>
    </header>
  );
}

export default Header;
