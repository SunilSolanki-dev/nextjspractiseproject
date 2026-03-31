'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import parisImage from '@/assets/paris.jpg'
import germanyImage from '@/assets/germany.webp'
import newyorkImage from '@/assets/newyork.jpg'
import Image from 'next/image'

function page({ params }) {
    const { city } = useParams()
    return (
        <div className='text-white mt-25'>{city} is the beautiful city
            <Image
                src={city == "Paris" ? parisImage : city == "germany" ? germanyImage : newyorkImage}
                width={400}
                height={400}
                alt='city image'
            >

            </Image>
        </div>
    )
}

export default page