import CategoryItem from "./CategoryItem";
import "./ServicesCategory.css";


const categoryStyles = {
 
  Plumbing:{
    bg:"#fde7e7",
    icon: "🔧"
  },
  Electrical:{
     bg: "#e6f4ff",
    icon: "🔧",
  },
  Delivery:{
     bg: "#fff4d6",
    icon: "🚚",
  },
  Beauty:{
     bg: "#ffe6f0",
    icon: "💇‍♀️",
  }

};

function ServicesCategory({services}) {
 
  const categoryNames = services.map((service)=>service.category)
  const uniqueCategories = [...new Set(categoryNames)];
  const dynamicCategories = uniqueCategories.map((name,index)=>({
    id:index+1,
    name:name,
    bg:categoryStyles[name]?.bg,
    icon:categoryStyles[name]?.icon
  }))

  return (
    <div className="services-container">
      <div className="services-wrapper">
<div className="services-header">
        <h3>Services Category</h3>
        <span className="see-all">SEE ALL</span>
      </div>
      
      

      <div className="category-row">
        {dynamicCategories.map((item) => (
          <CategoryItem key={item.id} item={item} />
        ))}

        <div className="arrow">{">"}</div>
      </div>
    </div>
    </div>
  );
}

export default ServicesCategory;
