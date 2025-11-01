import Login from '@/pages/Login'
import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children, role}) => {
    const {user} = useSelector(store=>store.auth)
    if(!user) return <Navigate to={'/login'}/>
    if(role && user.role !== role) return <Navigate to={'/'}/>
    return children
}

export default ProtectedRoute
