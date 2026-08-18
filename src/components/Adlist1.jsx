import React from 'react'

const Adlist1 = () => {

   const ads = [
  { type: "Card Ad", title: "Title", adId: "Ad ID", views: 420, hits: 50 },
  { type: "Banner Ad", title: "Title", adId: "Ad ID", views: 420, hits: 50 },
  { type: "Banner Ad", title: "Title", adId: "Ad ID", views: 420, hits: 50 },
  { type: "Card Ad", title: "Title", adId: "Ad ID", views: 420, hits: 50 },
  { type: "Banner Ad", title: "Title", adId: "Ad ID", views: 420, hits: 50 },
  { type: "Card Ad", title: "Title", adId: "Ad ID", views: 420, hits: 50 }
];

  return (
    <>
    
    <div className='bg-white rounded-xl sm:w-auto md:w-[60%] lg:w-[60%] mx-auto p-7'>

     <div className='flex flex-col sm:flex-row sm:justify-end gap-4 p-6 '>


      <button className='px-9 py-1 rounded-full border-indigo-700 border-2 outline-none'>Sort <select name="" id=""></select></button>
      <button className='px-8 py-1  rounded-full border-indigo-700 bg-indigo-600 text-white border-2 outline-none'>Add new <select name="" id=""></select></button>

     </div>


     <div className='grid grid-cols-1 md:grid-cols-2 gap-8 '>

     {ads.map((ad)=>(
       <div key={ad.id}
       className='flex b-gray rounded-2xl shadow-md overflow-hidden'
       >

        <div className='w-32 bg-black'></div>


        <div className='flex-1 p-4'>
         <div className='flex justify-between items-center'>
          
          <div>
             
             <p className='text-orange-500 font-medium text-nowrap'>{ad.type}</p>

             <h3 className='font-medium text-lg'>{ad.title}</h3>

             <p className='text-gray-500 text-sm'>{ad.adId}</p>

          </div>

          <div className='mt-4 flex items center gap-3 text-sm text-gray-400'>
          <span>{ad.views} Views</span>
          <span>|</span>
          <span>{ad.hits} Hits</span>

          </div>


         </div>

        </div>
        
        
         </div>

     ))}

     </div>


    </div>
    
    </>
  )
}

export default Adlist1