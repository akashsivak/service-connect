import api from "./api"

const getReviews=(serviceId)=>{
    return api.get(`/reviews/${serviceId}`);
};


const createReview=(serviceId,data)=>{
     console.log("Service ID inside reviewService:", serviceId);
 return api.post(`/reviews/${serviceId}`,data);
};



export {getReviews,createReview};



