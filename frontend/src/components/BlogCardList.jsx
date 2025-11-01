import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import { Calendar, User, Tag, ArrowRight, Clock, TrendingUp } from 'lucide-react'

const BlogCardList = ({ blog }) => {
    const navigate = useNavigate()
    const date = new Date(blog.createdAt)
    const formattedDate = date.toLocaleDateString("en-GB");
    
    return (
        <article className="group bg-white dark:bg-gray-800 flex flex-col lg:flex-row gap-6 p-6 rounded-3xl shadow-lg hover:shadow-2xl hover:shadow-primary/10 border border-gray-100 dark:border-gray-700 card-hover overflow-hidden">
            {/* Image Container */}
            <div className="relative flex-shrink-0">
                <div className="relative overflow-hidden rounded-2xl">
                    <img 
                        src={blog.thumbnail} 
                        alt={blog.title}
                        className='w-full lg:w-[350px] h-48 lg:h-64 object-cover group-hover:scale-110 transition-transform duration-500'
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-semibold rounded-full shadow-lg">
                            {blog.category}
                        </span>
                    </div>
                    
                    {/* Trending Badge */}
                    <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-1 px-2 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full text-xs font-medium">
                            <TrendingUp className="w-3 h-3 text-primary" />
                            <span>Trending</span>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    {/* Meta Information */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{blog.author.firstName}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formattedDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>5 min read</span>
                        </div>
                    </div>
                    
                    {/* Title */}
                    <h2 className="text-2xl lg:text-3xl font-bold mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                        {blog.title}
                    </h2>
                    
                    {/* Subtitle */}
                    <p className="text-muted-foreground mb-4 text-lg leading-relaxed line-clamp-3">
                        {blog.subtitle}
                    </p>
                    
                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {blog.tags.slice(0, 4).map((tag, index) => (
                                <span 
                                    key={index} 
                                    className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full hover:bg-primary/20 transition-colors duration-200"
                                >
                                    #{tag}
                                </span>
                            ))}
                            {blog.tags.length > 4 && (
                                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 text-sm font-medium rounded-full">
                                    +{blog.tags.length - 4}
                                </span>
                            )}
                        </div>
                    )}
                </div>
                
                {/* Read More Button */}
                <div className="flex justify-between items-center">
                    <Button 
                        onClick={() => navigate(`/blogs/${blog._id}`)} 
                        className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0 shadow-lg hover:shadow-primary/25 transition-all duration-300 group/btn px-6 py-3"
                    >
                        <span>Read Full Article</span>
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </Button>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <span className="font-semibold text-primary">1.2k</span>
                            <span>views</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="font-semibold text-primary">45</span>
                            <span>likes</span>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary/20 transition-all duration-300 pointer-events-none"></div>
        </article>
    )
}

export default BlogCardList
