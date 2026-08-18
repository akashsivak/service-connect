import "./ServiceCard.css";

function ServiceCard() {
  return ( <>

  
    
 <div className="service-card">
    
      <div className="service-image"></div>


      <div className="service-content">
        <div className="service-top">
          <span className="category">Plumbing</span>
          <span className="bookmark">🔖</span>
        </div>

        <h3 className="service-title">
          Complete Residential Plumbing
        </h3>

        <div className="service-info">
          <span className="price">₹100-200</span>
          <span className="divider">|</span>
          <span className="rating">⭐ 4.2</span>
          <span className="divider">|</span>
          <span className="reviews">7830 Reviews</span>
        </div>
      </div>
    </div>
    
   
  


  </>
    
    
  );
}

export default ServiceCard;
