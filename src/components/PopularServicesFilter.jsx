import { useState } from "react";
import "./PopularServicesFilter.css";



function PopularServicesFilter({services,setActiveCategory}) {
  const categoryNames = services.map((service)=>service.category)
  const [active, setActive] = useState("Plumbing");
  const uniqueCategories = [...new Set(categoryNames)];
  const filters = ["All",...uniqueCategories];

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
            onClick={() =>{ setActive(filter)
              setActiveCategory(filter);
            }}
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
