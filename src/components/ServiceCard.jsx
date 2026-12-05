import { useNavigate } from "react-router-dom";
import "./ServiceCard.css";

function ServiceCard({service}) {

  const navigate = useNavigate();
  return ( <>

  
    
 <div className="service-card"
  onClick={()=>navigate(`/service-details/${service._id}`)}
 >
    
      <div className="service-image"></div>


      <div className="service-content">
        <div className="service-top">
          <span className="category">{service.category}</span>
          <span className="bookmark">🔖</span>
        </div>

        <h3 className="service-title">
          {service.name}
        </h3>

        <div className="service-info">
          <span className="price">₹{service.priceMin}-{service.priceMax}</span>
          <span className="divider">|</span>
          <span className="rating">⭐{service.rating}</span>
          <span className="divider">|</span>
          <span className="reviews">{service.reviews}</span>
        </div>
      </div>
    </div>
    
   
  


  </>
    
    
  );
}

export default ServiceCard;
