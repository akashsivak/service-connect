import React, { useState, useRef } from 'react'
import CourseItem from './CourseItem28'
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import {createReview} from "../services/reviewService"
import { useQuery } from '@tanstack/react-query';
import {getServiceById} from "../services/serviceService"

function ReviewForm({serviceId}) {
  console.log("Service id in reviewform",serviceId);
  const [review, setReview] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const fileInputRef = useRef(null);
  const maxCharacters = 250;
  const remainingCharacters = maxCharacters - review.length;
 const navigate = useNavigate();

 const{
  data:serviceData,
  isLoading:serviceLoading,
  isError:serviceError,
 }=useQuery({
  queryKey:["service",serviceId],
  queryFn:()=>getServiceById(serviceId),
  enabled:!serviceId,
 })

 console.log("Fetched service details",serviceData?.data)

 const service = serviceData?.data?.service;

 
 const reviewMutation = useMutation({
  mutationFn: (data) =>  createReview(serviceId, data),
 
  onSuccess:(response)=>{
    console.log("Review submitted successfully",response.data);
    navigate(`/page27/${serviceId}`)
  },
  onError:(error)=>{
    console.error("Review Submission Failed",
      error.response?.data?.message || error.message
    )
  }
 });



  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setFilePreview(previewUrl);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setFilePreview(null);
    fileInputRef.current.value = '';
  };

  const handleReviewChange = (e) => {
    if (e.target.value.length <= maxCharacters) {
      setReview(e.target.value);
    }
  };

  const handleSubmit = () => {
    
    if(!review.trim()){
      alert("Please Write a review Before Submiting");
      return;
    }


    reviewMutation.mutate({
      rating:5,
      comment:review,
    })
  };

  return (
    <div className="flex flex-col gap-6 px-4 py-8">
      {/* Course Item */}
      <CourseItem 
        category={service?.category ?? "Service"} 
        title={service?.name ?? "Loading Service"} 
      />

      {/* Add Photo or Video Section */}
      <div className="flex flex-col gap-2">
        <h3 className="text-[#1d1f2a] text-base font-semibold">
          Add Photo (or) Video
        </h3>
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*,video/*"
          className="hidden"
        />
        
        {uploadedFile ? (
          // Show preview of uploaded file
          <div className="bg-white rounded-[16px] p-4 relative">
            {uploadedFile.type.startsWith('image/') ? (
              <img 
                src={filePreview} 
                alt="Preview" 
                className="w-full h-40 object-cover rounded-[12px]"
              />
            ) : (
              <video 
                src={filePreview} 
                className="w-full h-40 object-cover rounded-[12px]" 
                controls
              />
            )}
            {/* Remove button */}
            <button
              onClick={removeFile}
              className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              ✕
            </button>
            <p className="text-gray-500 text-sm text-center mt-2">{uploadedFile.name}</p>
          </div>
        ) : (
          // Show upload placeholder
          <div 
            onClick={handleUploadClick}
            className="bg-white rounded-[16px] p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors border-2 border-dashed border-gray-200"
          >
            <img src="../svgs/upload.svg" alt="Upload" className="mb-2" /> 
            <span className="text-gray-500 text-sm">Click here to Upload</span>
          </div>
        )}
      </div>

      {/* Write your Review Section */}
      <div className="flex flex-col gap-2">
        <h3 className="text-[#1d1f2a] text-base font-semibold">
          Write you Review
        </h3>
        <div className="bg-white rounded-[16px] p-4">
          <textarea
            value={review}
            onChange={handleReviewChange}
            placeholder="Would you like to write anything about this Product?"
            className="w-full h-32 resize-none outline-none text-gray-600 text-sm placeholder-gray-400"
          />
          <p className="text-right text-gray-400 text-xs">
            *{remainingCharacters} Characters Remaining
          </p>
        </div>
      </div>

      {/* Submit Review Button */}
      <button
        onClick={handleSubmit}
        disabled={reviewMutation.isPending}
        className="w-full py-4 bg-[#1d1f2a] text-white text-base font-semibold rounded-full hover:bg-[#2a2d3a] transition-colors"
      >
        {reviewMutation.isPending ? "Submitting..." : "Submit"}
      </button>
 
     {reviewMutation.isError && (
      <p className='text-sm text-red-500 mt-2'>

       {reviewMutation.error.response?.data?.message} || "Failed to Submit Review.Try Again"

      </p>
     )}

    </div>
  )
}

export default ReviewForm