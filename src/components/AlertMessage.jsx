import React from 'react'
const AlertMessage = () => {
  return (
    <div className='min-h-screen w-full flex flex-col justify-center items-center bg-zinc-700 text-white '>
      <img className='w-80 mb-4' src="https://res.cloudinary.com/dlhgbo0ji/image/upload/v1768236770/Screenshot_2026-01-12_221329_mhygaa.png" alt="Registation successful" />
      <p>Service Registration Successful</p>
       <div className="flex flex-col items-center space-y-8 mt-5">
         <a href="#" >Go to email</a>
         <a href="#">Back to Home</a>
       </div>

    </div>
  )
}

export default AlertMessage
