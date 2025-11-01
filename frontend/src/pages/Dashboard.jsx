import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
    return (
        <>
            <Navbar />
            <div className='flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-20'>
                <Sidebar />
                <div className='flex-1 md:ml-80 transition-all duration-300'>
                    <div className='min-h-screen'>
                        <Outlet />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard
