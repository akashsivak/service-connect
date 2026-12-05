import HeaderB from "../components/HeaderB";
import ServiceRequest from "../components/ServiceRequest24";
import ServiceRecipt from "../components/ServiceRecipt";
import { useParams } from "react-router-dom";
import { getServiceById } from "../services/serviceService";
import { useState,useEffect} from "react";
import { useQuery,useMutation,useQueryClient } from "@tanstack/react-query";
import { getReviews,createReview } from "../services/reviewService";

const Page29 = () => {
    const [service,setService] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const {id} = useParams();
    const [rating,setRating] = useState(5);
    const [comment,setComment] = useState("");
 
    const queryClient = useQueryClient();

    const{
        mutate:submitReview,
        isPending:isSubmittingReview,
        error:submitReviewError
    }=useMutation({
        mutationFn:()=>
            createReview(id,{
                rating,
                comment,
            }),


            onSuccess:()=>{
                queryClient.invalidateQueries({
                    queryKey:["reviews",id],
                });

                setRating(5);
                setComment("");

            }
    })

    const{
        data:reviewsResponse,
        isLoading:reviewsLoading,
        error:reviewsError,
    }=useQuery({
        queryKey:["reviews",id],
        queryFn:()=>getReviews(id),
        enabled:!!id,
    })


    const reviews = reviewsResponse?.data?.reviews ??[];




 
    useEffect(()=>{
       
        const fetchService = async()=>{
            try{
 const response = await getServiceById(id);
         setService(response.data.service);
         setLoading(false);
            }catch(error){
            console.error(error);
             setError("Unable to find service");
             setLoading(false);
            }
        
        };
    
        fetchService();

    },[id])
  
    if(loading){
        return <div>...Loading</div>
    }
    if(error){
        return <div>{error}</div>
    }
    

    return (  
        <>  
           <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4"> 

            <HeaderB title="SERVICE DETAILS" />

            <ServiceRequest service={service} />          

            <ServiceRecipt service={service} />
        </div>


<section className="p-40">

    <h2 className="text-xl font-black">User Reviews</h2>




     {reviewsLoading && <p>loading reviews.....</p>}
     {reviewsError && <p>Unable to load reviews....</p>}
     {!reviewsLoading && !reviewsError && reviews.length ===0 &&(
        <p>No reviews yet.Be the first to review this service</p>
     )}

 
 {reviews.map((review)=>(
    <div
    key={review._id}
    className="mb-4 rounded-lg bg-white shadow-sm"
    >
    <h3 className="font-semibold">
      {review.customer?.name || "Customer"}
    </h3>

    <p className="text-yellow-600">
      {"★".repeat(review.rating)}
      {"☆".repeat(5-review.rating)}
    </p>
      
      <p className="mt-2 text-gray-700">{review.comment}</p>

      <p className="mt-2 text-sm text-gray-500">

       {new Date(review.createdAt).toDateString()}

      </p>
    
    </div>
 ))}
</section>


        </>         
    );
};

export default Page29;
