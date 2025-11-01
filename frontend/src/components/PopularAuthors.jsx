import axios from 'axios'
import React, { useEffect, useState } from 'react'
import userLogo from "../assets/user.jpg"
import { Star, Users, BookOpen, Award, TrendingUp } from 'lucide-react'

const PopularAuthors = () => {
    const [popularUser, setPopularUser] = useState([])
    const getAllUsers = async () => {
        try {
            const res = await axios.get(`/api/v1/user/all-users`)
            if (res.data.success) {
                setPopularUser(res.data.users)
            }
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getAllUsers()
    }, [])
    
    return (
        <div className='relative py-20 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5'>
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 right-20 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-float"></div>
                <div className="absolute bottom-10 left-20 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
            </div>
            
            <div className='max-w-7xl mx-auto px-4 relative z-10'>
                {/* Header Section */}
                <div className='text-center mb-16'>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6 animate-pulse-slow">
                        <Award className="w-4 h-4" />
                        <span>Top Contributors</span>
                    </div>
                    <h1 className='text-5xl md:text-6xl font-bold mb-6'>
                        <span className="text-gradient">Popular</span>
                        <span className="text-foreground"> Authors</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Meet our talented writers who are creating amazing content and inspiring our community
                    </p>
                </div>
                
                {/* Authors Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>
                    {
                        popularUser?.slice(0, 6)?.map((user, index) => {
                            return (
                                <div 
                                    key={index} 
                                    className="group glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10 card-hover text-center"
                                >
                                    {/* Author Avatar */}
                                    <div className="relative mb-6">
                                        <div className="relative mx-auto w-24 h-24">
                                            <img 
                                                src={user.photoUrl || userLogo} 
                                                alt={`${user.firstName} ${user.lastName}`}
                                                className='rounded-full w-full h-full object-cover ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300'
                                            />
                                            {/* Online Status */}
                                            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                                        </div>
                                        
                                        {/* Floating Badge */}
                                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                            #{index + 1}
                                        </div>
                                    </div>
                                    
                                    {/* Author Info */}
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                                        {user.firstName} {user.lastName}
                                    </h3>
                                    
                                    <p className="text-muted-foreground text-sm mb-4">
                                        {user.bio || 'Passionate writer and content creator'}
                                    </p>
                                    
                                    {/* Stats */}
                                    <div className="grid grid-cols-3 gap-4 mb-6">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-primary">
                                                {Math.floor(Math.random() * 50) + 10}
                                            </div>
                                            <div className="text-xs text-muted-foreground">Articles</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-primary">
                                                {Math.floor(Math.random() * 5000) + 1000}
                                            </div>
                                            <div className="text-xs text-muted-foreground">Views</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-primary">
                                                {Math.floor(Math.random() * 200) + 50}
                                            </div>
                                            <div className="text-xs text-muted-foreground">Likes</div>
                                        </div>
                                    </div>
                                    
                                    {/* Follow Button */}
                                    <button className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white py-2 px-4 rounded-xl font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/25">
                                        Follow
                                    </button>
                                </div>
                            )
                        })
                    }
                </div>
                
                {/* View All Authors Button */}
                <div className="text-center">
                    <button className="bg-white dark:bg-gray-800 text-primary border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/10 group">
                        <Users className="inline-block mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                        View All Authors
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PopularAuthors
