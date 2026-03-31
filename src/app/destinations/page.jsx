'use client'
import { useRouter } from 'next/navigation';
import React from 'react'

function page() {
  const router = useRouter();
  const destinations = ['Paris', 'Newyork', 'Germany']
  return (
    <div className="flex justify-center flex-col gap-4 items-center h-[calc(100vh-64px)] text-white font-bold text-[50px] fixed">
      <div>
        Choose your destinations
      </div>
      <div className='flex flex-col gap-2'>
        {destinations.map((d, i) => {
          return(
            <div key={i} className='text-black font-bold text-2xl flex justify-center items-center rounded-2xl w-50 h-25 bg-white hover:opacity-[0.5] transition-opacity cursor-pointer' onClick={()=>{router.push(`/destinations/${d}`)}} >
            {d}
          </div>
          )
        })}
      </div>


    </div>
  )
}

export default page