import { useState } from "react";
import "./PopularServicesFilter.css";

const filters = ["All", "Plumbing", "Electrical", "Health"];

function PopularServicesFilter() {
  const [active, setActive] = useState("Plumbing");

  return (
    <div className="popular-services">
      <div className="popular-wrapper">
         <div className="popular-header">
        <h3>Popular Services</h3>
        <span className="see-all">SEE ALL</span>
      </div>

      
     
      <div className="popular-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-pill ${active === filter ? "active" : ""}`}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      </div>
    </div>
  );
}

export default PopularServicesFilter;
