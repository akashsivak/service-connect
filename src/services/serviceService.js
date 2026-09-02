  
import api from "./api";

  const getServices =()=>{
    return api.get("/services")
  };

  export {getServices}