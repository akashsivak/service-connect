import React,{useEffect,useState} from 'react'
 import { getServices } from '../services/serviceService'
import AppHeader1 from '../components/AppHeader1'
import Search from '../components/Search'
import Banner from '../components/Banner'
import ServicesCategory from '../components/ServicesCategory'
import PopularServicesFilter from '../components/PopularServicesFilter'
import ServiceCard from '../components/ServiceCard'
import TopServiceProviders from '../components/TopServiceProviders'
import BottomNavBar from '../components/BottomNavBar'
import { useNavigate } from 'react-router-dom'

const Page10 = () => {

  const [services,setServices] = useState([]);
  const [activeCategory,setActiveCategory] = useState("All")

  const filteredServices = activeCategory ==="All" ? services :
  services.filter((service)=>service.category === activeCategory);

  useEffect(()=>{
    
    const fetchServices = async()=>{

      const response = await getServices();
      setServices(response.data.services);
      console.log(response.data.services);

    }

    fetchServices();
    
  },[])
 
  return (
    <>
    <div className='page'>
      <div className='page-container'>
   
   <AppHeader1/>
   <Search/>
   <Banner/>
    <ServicesCategory services={services}/>
    <PopularServicesFilter 
    services={services}
    setActiveCategory={setActiveCategory}
    />
    <div className='services-grid'>
     {filteredServices.map((service)=>(
      <ServiceCard key={service._id} service={service}></ServiceCard>
     ))}
    </div>
     <div className='providers-grid'>
          <TopServiceProviders/>
     </div>

    <BottomNavBar/>
    
    </div>
     </div>
    </>

  )
}

export default Page10