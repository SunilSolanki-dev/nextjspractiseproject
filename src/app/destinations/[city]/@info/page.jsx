'use client'
import { useParams } from 'next/navigation';
import React from 'react'

function page() {
    const {city} = useParams();
  return (
    <div className='text-white font-bold mt-25'>{city} is the best city

    </div>
  )
}

export default page