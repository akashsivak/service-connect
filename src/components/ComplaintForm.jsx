import React from "react";
import { useNavigate } from "react-router-dom";


export default function ComplaintForm() {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = React.useState(null);
  const [filePreview, setFilePreview] = React.useState(null);
  const fileInputRef = React.useRef(null);  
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
  
    
  return (
    <div className=" w-full min-h-screen flex flex-col px-6 py-6 gap-4">
      
      {/* Form Container */}
      <div className="w-full min-h-screen bg-transparent flex flex-col gap-2 px-6 py-6">
        
        {/* Title Input */}
        <div className="mb-4">
          <p className="text-md text-gray-600 mb-1">Title</p>
          <input
            type="text"
            placeholder="Miss Behave"
            className="w-full bg-white border-2 border-gray-400 rounded-lg px-4 py-3 sm:py-4 shadow-xl focus:outline-none"
          />
        </div>

        {/* Description Input */}
        <div className="mb-4">
          <p className="text-md text-gray-600 mb-1">Description</p>
          <textarea
            rows={4}
            placeholder="Describe your complaint..."
            className="w-full bg-white border-2 border-gray-400 rounded-lg px-4 py-2 sm:py-3 shadow-sm resize-none focus:outline-none"
          />
        </div>

       {/* Add Photo or Video Section */}
      <div className="mb-4">
        <p className="text-md text-gray-600 mb-1">Image & Video
        </p>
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
        {/* Submit Button */}
        <button onClick={()=>navigate("/Page31")} className="w-full bg-red-900 text-white py-3 sm:py-4 rounded-full shadow font-medium hover:bg-red-600 transition">
          Confirm Complaint
        </button>
      </div>
    </div>
  );
}