
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBooking } from "../services/serviceService";

function ServiceRequest({service}) {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [fromDate,setFromDate] = useState("");
  const [fromTime,setFromTime] = useState("");
  const [endDate,setEndDate] = useState("");
  const [toTime,setToTime] = useState("");
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      url: URL.createObjectURL(file),
      name: file.name,
      type: file.type,
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

   
  const handleBooking  = async()=>{
    try{
 const data = {
      service:service._id,
      title,
      description,
      fromDate,
      fromTime,
      endDate,
      toTime,
    };

    const response = await createBooking(data);

    navigate("/Page28");

    }catch(error){
      console.error(error);

    }
     
   
  };


  return (
    <div className="min-h-screen flex flex-col px-6 py-6 gap-4">
      {/* profile */}
      <div className="flex w-full gap-3 items-center justify-start mb-1">
        <img
          src="/svgs/profile.svg"
          style={{ objectFit: "cover" }}
          className="w-12 h-12 rounded-full object-cover"
          alt="Profile"
        />
        <div className="flex flex-col justify-center items-start">
          <p className="font-semibold text-sm text-[#1E1E1E]">{service?.provider?.name}</p>
          <p className="text-xs text-[#797c7b] flex items-center gap-1">
            {service?.category} <span className="text-yellow-500">💪</span>
          </p>
        </div>
      </div>

      {/* Service Request Form */}
      <div className="flex flex-col gap-3">
        {/* Booking ID */}
        <p className="text-sm text-[#282827] font-medium mb-2 text-start">
          Booking Id : <span className="">12aa21w</span>
        </p>

        {/* Title Input */}
        <div className="flex flex-col items-start px-4 py-2 gap-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)] h-[52px] justify-center">
          <div className="flex flex-row items-center w-full gap-4">
            <div className="flex flex-col flex-grow gap-1">
              <label className="text-[12px] text-[#797C7B] font-normal text-start">
                Title
              </label>
              <input
                type="text"
                id="service_title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                className="w-full text-base text-[#1E1E1E] bg-transparent outline-none placeholder:text-[#ABAFB1] font-normal"
                placeholder="Enter title"
              />
            </div>
          </div>
        </div>

        {/* Description Textarea */}
        <div className="flex flex-col items-start px-4 py-2 gap-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          <div className="flex flex-row items-start w-full gap-4">
            <div className="flex flex-col flex-grow gap-1">
              <label className="text-[12px] text-[#797C7B] font-normal text-start">
                Description
              </label>
              <textarea
                id="service_description"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                rows={3}
                className="w-full text-base text-[#1E1E1E] bg-transparent outline-none resize-none placeholder:text-[#ABAFB1] font-normal"
                placeholder="Enter description"
              />
            </div>
          </div>
        </div>

        {/* Images & Videos uploading */}
        <label className="flex flex-row items-center justify-between px-4 py-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)] h-[52px] cursor-pointer">
          <span className="text-[16px] text-[#ABAFB1] font-normal">Images & Videos</span>
          <img src="/svgs/gallery.svg" alt="Open gallery" className="w-6 h-6 text-[#797C7B]" />
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>

        {/* Uploaded Images Preview */}
        <div className="flex flex-wrap gap-3 items-center">
          {images.length > 0 &&
            images.map((img, index) => (
              <div key={index} className="relative w-12 h-12">
                <img
                  src={img.url}
                  alt={img.name || `Upload ${index + 1}`}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <button
                  onClick={() => removeImage(index)}
                  aria-label={`Remove uploaded ${index + 1}`}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] flex items-center justify-center"
                >
                  ×
                </button>
              </div>
            ))}

          {/* Image adding button */}
          <label className="w-12 h-12 flex items-center justify-center cursor-pointer bg-white border border-dashed border-[#CFD3D5] rounded-xl">
            <input
              type="file"
              accept="image/*,video/*"
              multiple
              className="hidden"
              onChange={handleImageUpload}
            />
            <span className="text-3xl text-[#797C7B] font-light">+</span>
          </label>
        </div>

        {/* Availability Section */}
        <div className="mt-2">
          <p className="text-sm text-[#282827] font-medium mb-2 text-start">Availability</p>

          {/* From */}
          <p className="text-xs text-[#282827] mb-1 text-start">From</p>
          <div className="flex gap-2 mb-3">
            {/* Date Field */}
            <div className="flex-1 flex flex-col items-start px-4 py-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)] h-[52px] justify-center relative">
              <label className="text-[12px] text-[#797C7B]">Date</label>
              <input
                type="date"
                id="from_date"
                value={fromDate}
                onChange={(e)=>setFromDate(e.target.value)}
                className="w-full text-sm text-[#abafb1] bg-transparent outline-none"
              />
              
            </div>

            {/* Time Field */}
            <div className="flex-1 flex flex-col items-start px-4 py-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)] h-[52px] justify-center relative">
              <label className="text-[12px] text-[#5e6366]">Time</label>
              <input
                type="time"
                id="from_time"
            
                value={fromTime}
                onChange={(e)=>setFromTime(e.target.value)}
                className="w-full text-sm text-[#5e6366] text-[16px] bg-transparent outline-none"
              />
              
            </div>
          </div>

          {/* To */}
          <p className="text-xs text-[#282827] mb-1 text-start">To</p>
          <div className="flex gap-2">
            {/* Date Field */}
            <div className="flex-1 flex flex-col items-start px-4 py-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)] h-[52px] justify-center relative">
              <label className="text-[12px] text-[#797C7B]">Date</label>
              <input
                type="date"
                id="to_date"
                value={endDate}
                onChange={(e)=>setEndDate(e.target.value)}
            
                className="w-full text-sm text-[#abafb1] bg-transparent outline-none"
              />
              
            </div>

            {/* Time Field */}
            <div className="flex-1 flex flex-col items-start px-4 py-2 bg-white border border-[#CFD3D5] rounded-lg shadow-[0px_4px_4px_rgba(0,0,0,0.25)] h-[52px] justify-center relative">
              <label className="text-[12px] text-[#5e6366]">Time</label>
              <input
                type="time"
                id="to_time"
                value={toTime}
                onChange={(e)=>setToTime(e.target.value)}
              
                className="w-full text-sm text-[#5e6366] text-[16px] bg-transparent outline-none"
              />
              
            </div>
          </div>
        </div>

        {/* Completed Button */}
        <button onClick={handleBooking} className="w-full h-[52px] flex justify-center items-center px-6 bg-[#1D1F2A] hover:bg-[#2a2d3d] text-white font-medium rounded-full text-sm tracking-wide shadow-[0px_4px_4px_rgba(0,0,0,0.25)] mt-4 transition-colors">
          Completed
        </button>
      </div>
    </div>
  );
}

export default ServiceRequest;
