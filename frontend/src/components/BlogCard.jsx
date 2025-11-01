import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import { Calendar, User, Tag, ArrowRight, Clock, Eye } from 'lucide-react'

const BlogCard = ({blog}) => {
    const navigate = useNavigate()
    const date = new Date(blog.createdAt)
    const formattedDate = date.toLocaleDateString("en-GB");
    
    return (
        <article className="group relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 border border-gray-100 dark:border-gray-700 card-hover">
            {/* Image Container */}
            <div className="relative overflow-hidden">
                <img 
                    src={blog.thumbnail} 
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-semibold rounded-full shadow-lg">
                        {blog.category}
                    </span>
                </div>
                
                {/* Read Time Badge */}
                <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-1 px-2 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full text-xs font-medium">
                        <Clock className="w-3 h-3" />
                        <span>5 min</span>
                    </div>
                </div>
            </div>
            
            {/* Content */}
            <div className="p-6">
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
                </div>
                
                {/* Title */}
                <h2 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                    {blog.title}
                </h2>
                
                {/* Subtitle */}
                <p className="text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
                    {blog.subtitle}
                </p>
                
                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {blog.tags.slice(0, 3).map((tag, index) => (
                            <span 
                                key={index} 
                                className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full hover:bg-primary/20 transition-colors duration-200"
                            >
                                #{tag}
                            </span>
                        ))}
                        {blog.tags.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 text-xs font-medium rounded-full">
                                +{blog.tags.length - 3}
                            </span>
                        )}
                    </div>
                )}
                
                {/* Read More Button */}
                <Button 
                    onClick={() => navigate(`/blogs/${blog._id}`)} 
                    className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0 shadow-lg hover:shadow-primary/25 transition-all duration-300 group/btn"
                >
                    <span>Read Article</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Button>
            </div>
            
            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary/20 transition-all duration-300 pointer-events-none"></div>
        </article>
    )
}

export default BlogCard
