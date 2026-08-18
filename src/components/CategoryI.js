import React from 'react';
import image from '../assets/img1.jpg';

const CategoryI = () => {
  return (
 <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-3 rounded-xl shadow-md w-20 h-30 max-w-sm flex flex-col items-center">
               
                <img src={image} alt="he" className="w-full  h-full object-cover rounded-lg" />
                 <p className='text-xs'>business services</p></div>
               
                
                </div>
  )
}

export default CategoryI