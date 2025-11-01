import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCard from './BlogCard';
import BlogCardList from './BlogCardList';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useNavigate } from 'react-router-dom';
import { setBlog } from '@/redux/blogSlice';
import axios from 'axios';
import { TrendingUp, Mail, Star, ArrowRight, Sparkles, BookOpen, Users, Clock } from 'lucide-react';

const tags = [
    {
        category: "Blogging"
    },
    {
        category: "Web Development"
    },
    {
        category: "Digital Marketing"
    },
    {
        category: "Cooking"
    },
    {
        category: "Photography"
    },
    {
        category: "Sports"
    },
]



const RecentBlog = () => {
    const { blog } = useSelector(store => store.blog)
    const [category, setCategory] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()
    console.log(blog);

    useEffect(() => {
        const getAllPublsihedBlogs = async () => {
            try {
                const res = await axios.get(`/api/v1/blog/get-published-blogs`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setBlog(res.data.blogs))
                }
            } catch (error) {
                console.log(error);

            }
        }
        getAllPublsihedBlogs()
    }, [])

    return (
        <div className='relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-20'>
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
            </div>
            
            <div className='max-w-7xl mx-auto px-4 relative z-10'>
                {/* Header Section */}
                <div className='text-center mb-16'>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6 animate-pulse-slow">
                        <Sparkles className="w-4 h-4" />
                        <span>Latest Articles</span>
                    </div>
                    <h1 className='text-5xl md:text-6xl font-bold mb-6'>
                        <span className="text-gradient">Recent</span>
                        <span className="text-foreground"> Blogs</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Discover the latest insights, tutorials, and stories from our amazing community of writers
                    </p>
                </div>
                
                <div className='flex flex-col lg:flex-row gap-8'>
                    {/* Main Content */}
                    <div className="flex-1">
                        <div className='space-y-8'>
                            {
                                blog?.slice(0, 4)?.map((blog, index) => {
                                    return (
                                        <div 
                                            key={index} 
                                            className="opacity-0 animate-fade-in-up"
                                            style={{animationDelay: `${index * 0.2}s`}}
                                        >
                                            <BlogCardList blog={blog} />
                                        </div>
                                    )
                                })
                            }
                        </div>
                        
                        {/* View All Button */}
                        <div className="text-center mt-12">
                            <Button 
                                onClick={() => navigate('/blogs')}
                                size="lg"
                                className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0 shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:scale-105 group px-8 py-4"
                            >
                                <BookOpen className="mr-2 w-5 h-5" />
                                View All Articles
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                            </Button>
                        </div>
                    </div>
                    
                    {/* Sidebar */}
                    <div className='lg:w-80 space-y-6'>
                        {/* Popular Categories */}
                        <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
                            <div className="flex items-center gap-2 mb-6">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                <h2 className='text-2xl font-bold text-gradient'>Popular Categories</h2>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                {
                                    tags.map((item, index) => {
                                        return (
                                            <Badge 
                                                key={index} 
                                                onClick={() => navigate(`/search?q=${item.category}`)} 
                                                className="cursor-pointer px-4 py-2 bg-gradient-to-r from-primary/10 to-purple-600/10 text-primary hover:from-primary/20 hover:to-purple-600/20 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105"
                                            >
                                                {item.category}
                                            </Badge>
                                        )
                                    })
                                }
                            </div>
                        </div>
                        
                        {/* Newsletter Subscription */}
                        <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
                            <div className="flex items-center gap-2 mb-4">
                                <Mail className="w-5 h-5 text-primary" />
                                <h2 className='text-xl font-bold text-gradient'>Newsletter</h2>
                            </div>
                            <p className='text-sm text-muted-foreground mb-6 leading-relaxed'>
                                Get the latest posts and updates delivered straight to your inbox. Join 10,000+ readers!
                            </p>
                            <div className="space-y-3">
                                <Input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full h-12 bg-white/50 dark:bg-gray-700/50 border-2 border-primary/20 focus:border-primary/40 focus:ring-2 focus:ring-primary/20 rounded-xl transition-all duration-300"
                                />
                                <Button className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0 shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105">
                                    <Mail className="mr-2 w-4 h-4" />
                                    Subscribe Now
                                </Button>
                            </div>
                        </div>
                        
                        {/* Suggested Blogs */}
                        <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
                            <div className="flex items-center gap-2 mb-6">
                                <Star className="w-5 h-5 text-primary" />
                                <h2 className="text-xl font-bold text-gradient">Trending Now</h2>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { title: '10 Tips to Master React', views: '2.1k', time: '5 min' },
                                    { title: 'Understanding Tailwind CSS', views: '1.8k', time: '7 min' },
                                    { title: 'Improve SEO in 2024', views: '3.2k', time: '6 min' },
                                    { title: 'Next.js Best Practices', views: '1.5k', time: '8 min' },
                                ].map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="group p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
                                    >
                                        <h3 className="font-semibold text-sm group-hover:text-primary transition-colors duration-300 mb-2 line-clamp-2">
                                            {item.title}
                                        </h3>
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <Users className="w-3 h-3" />
                                                <span>{item.views}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                <span>{item.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RecentBlog
