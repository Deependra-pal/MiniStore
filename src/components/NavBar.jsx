import "../components/navbar.scss"
import {Link} from "react-router-dom"
import "../components/navbar.scss"

function NavBar() {
  return (
    <nav>
      <h2>MyStore</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </nav>
  );
}

export default NavBar;