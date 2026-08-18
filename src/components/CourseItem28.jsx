import React from 'react'
function CourseItem(
  { category = "Graphic Design", 
    title = "Setup your Graphic Desig..", 
    image =""}) 
    {
  return (
    <div className='bg-white rounded-[16px] shadow-[0px_4px_12px_rgba(0,0,0,0.08)] p-3 cursor-pointer hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] transition-shadow flex items-center gap-4 w-full'>
      {/* Black rounded square image placeholder */}
      <div className='w-[60px] h-[60px] bg-black rounded-[12px] flex-shrink-0'>
        {image && <img src={image} alt={title} className='w-full h-full object-cover rounded-[12px]' />}
      </div>
      
      {/* Text content */}
      <div className='flex flex-col gap-1'>
        <span className='text-[#FF6B00] text-sm font-medium'>{category}</span>
        <span className='text-gray-800 text-base font-semibold'>{title}</span>
      </div>
    </div>
  )
}

export default CourseItem