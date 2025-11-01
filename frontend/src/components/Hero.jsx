import React from 'react'
import heroImg from "../assets/blog2.png"
import { Button } from './ui/button'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Zap, Star } from 'lucide-react'

const Hero = () => {
  return (
    <div className='relative overflow-hidden'>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-pink-500/5"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-pink-500/10 rounded-full blur-xl animate-float" style={{animationDelay: '4s'}}></div>
      
      <div className='px-4 md:px-0 relative z-10'>
        <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center min-h-[80vh] py-20'>
          {/* text section */}
          <div className="max-w-2xl lg:max-w-3xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6 animate-pulse-slow">
              <Sparkles className="w-4 h-4" />
              <span>Welcome to the Future of Blogging</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="text-gradient">Explore</span>
              <br />
              <span className="text-foreground">Amazing</span>
              <br />
              <span className="text-gradient">Stories</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Dive into a world of cutting-edge technology, creative insights, and 
              <span className="text-primary font-semibold"> inspiring stories</span> that shape our digital future.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to={"/dashboard/write-blog"}>
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0 shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:scale-105 group"
                >
                  Start Writing
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to={"/about"}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="text-lg px-8 py-6 border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group"
                >
                  Discover More
                  <Zap className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                </Button>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Articles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Readers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100+</div>
                <div className="text-sm text-muted-foreground">Authors</div>
              </div>
            </div>
          </div>
          
          {/* image section */}
          <div className='flex items-center justify-center mt-12 lg:mt-0 lg:ml-12'>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600 rounded-full blur-3xl opacity-20 scale-110"></div>
              
              {/* Main image */}
              <div className="relative z-10">
                <img 
                  src={heroImg} 
                  alt="Blog Hero" 
                  className='w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] object-contain animate-float'
                />
                
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-3 shadow-xl animate-bounce-slow">
                  <Star className="w-6 h-6 text-yellow-500" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-full p-3 shadow-xl animate-bounce-slow" style={{animationDelay: '1s'}}>
                  <Zap className="w-6 h-6 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
