import {
  Link,
  Outlet
} from "react-router-dom";

function Services() {
  return (
    <div className="page">

      <h1>Our Services</h1>

      <div className="service-links">

        <Link to="restaurant">
          Restaurant
        </Link>

        <Link to="spa">
          Spa
        </Link>

        <Link to="pool">
          Swimming Pool
        </Link>

      </div>

      <Outlet />

    </div>
  );
}

export default Services;