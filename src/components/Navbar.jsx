'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

function Navbar() {
    const pathname = usePathname();
    console.log('pathname', pathname)
    return (
        <div className='w-full h-20 bg-white flex justify-between items-center [px-20] '>
            <div className='text-black font-bold text-2xl p-5'>
                ✈️ Travel guide
            </div>
            <div>
                <ul className='flex font-bold justify-center items-center gap-5 text-black p-5'>
                    <Link href={'/'}><li className={pathname == "/" ? "text-blue-500" : ""}>Home</li></Link>
                    <Link href={'/destinations'}><li className={pathname == "/destinations" ? "text-blue-500" : ""}>Destinations</li></Link>
                    <Link href={'/contact'}><li className={pathname == "/contact" ? "text-blue-500" : ""}>Contact</li></Link>
                </ul>
            </div>
        </div>
    )
}

export default Navbar