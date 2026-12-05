import { ArrowRight, Star } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';


const Page32 = () => {
    const location = useLocation();
    const booking = location.state?.booking;
console.log("FULL BOOKING:", booking);
console.log("SERvice id:", booking?.service?._id);
    const navigate = useNavigate();

    console.log("Selected Booking",booking);

    return (
         <div className=' min-h-screen flex justify-center items-center bg-[#1e1f2a] p-6'>
         
         <div className='bg-[#f4f7ff] max-w-xs rounded-[28px] w-full px-6 py-10 shadow-lg flex flex-col items-center text-center'>


           <div className='text-6xl mb-6'>🎓</div>


            <h1 className='text-xl font-bold p-4'>

         Service Completed
       </h1>

       <p className='text-gray-700 mt-2 text-xs font-semibold'>Complete your Course.Please write a review</p>

         <div className='flex items-center gap-1 mt-4'>
          {[1,2,3,4,5].map((star)=>(

          <Star
          key={star}
          size={20}
          className={
            star<=4 
            ? "fill-orange-400 text--orange-400"
            : "fill-gray-400 text-gray-500"
          }
          />
          ))}
         </div>
  
   
  
         <button
         onClick={()=>{
            console.log("Sending service ID:", booking?.service?._id);

          navigate("/page26",{
            state:{
              serviceId:booking?.service?._id},
            
          });
         }}

         className='mt-4 flex justify-between items-center gap-4 rounded-full text-white bg-[#1e1f2a] px-5 py-2 shadow-md'
         >

          <span className='text-smm font-semibold'>Write a Review</span>
          <span className='flex h-8 w-8 text-black bg-white rounded-2xl items-center justify-center'><ArrowRight size={20}/></span>



         </button>

           
         </div>

     
            
        </div>
    )
}
export default Page32