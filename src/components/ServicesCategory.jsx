import CategoryItem from "./CategoryItem";
import "./ServicesCategory.css";

const categories = [
  {
    id: 1,
    name: "Cleaning",
    bg: "#fde7e7",
    icon: "🧹",
  },
  {
    id: 2,
    name: "Electrical",
    bg: "#e6f4ff",
    icon: "🔧",
  },
  {
    id: 3,
    name: "Delivery",
    bg: "#fff4d6",
    icon: "🚚",
  },
  {
    id: 4,
    name: "Beauty",
    bg: "#ffe6f0",
    icon: "💇‍♀️",
  },
];

function ServicesCategory() {
  return (
    <div className="services-container">
      <div className="services-wrapper">
<div className="services-header">
        <h3>Services Category</h3>
        <span className="see-all">SEE ALL</span>
      </div>
      
      

      <div className="category-row">
        {categories.map((item) => (
          <CategoryItem key={item.id} item={item} />
        ))}

        <div className="arrow">{">"}</div>
      </div>
    </div>
    </div>
  );
}

export default ServicesCategory;
