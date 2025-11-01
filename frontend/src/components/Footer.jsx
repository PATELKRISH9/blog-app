import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'
import { Mail, Phone, MapPin, ArrowRight, Heart, Sparkles } from 'lucide-react'

const Footer = () => {
  return (
    <footer className='relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden'>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      <div className='relative z-10 max-w-7xl mx-auto px-4 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Brand Section */}
          <div className='lg:col-span-1'>
            <Link to='/' className='flex gap-3 items-center mb-6 group'>
              <div className="relative">
                <img src={Logo} alt="" className='invert w-12 h-12 group-hover:scale-110 transition-transform duration-300'/>
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h1 className='text-3xl font-bold text-gradient'>BlogHub</h1>
            </Link>
            <p className='text-gray-300 mb-6 leading-relaxed'>
              Sharing insights, tutorials, and ideas on web development and tech. 
              Join our community of passionate creators and learners.
            </p>
            <div className='space-y-3 text-sm text-gray-400'>
              <div className='flex items-center gap-3'>
                <MapPin className='w-4 h-4 text-primary' />
                <span>123 Blog St, Style City, NY 10001</span>
              </div>
              <div className='flex items-center gap-3'>
                <Mail className='w-4 h-4 text-primary' />
                <span>support@bloghub.com</span>
              </div>
              <div className='flex items-center gap-3'>
                <Phone className='w-4 h-4 text-primary' />
                <span>(123) 456-7890</span>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className='text-xl font-bold mb-6 text-gradient'>Quick Links</h3>
            <ul className='space-y-3'>
              {[
                { name: 'Home', href: '/' },
                { name: 'Blogs', href: '/blogs' },
                { name: 'About Us', href: '/about' },
                { name: 'Write Blog', href: '/dashboard/write-blog' },
                { name: 'Contact', href: '/contact' },
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href}
                    className='text-gray-300 hover:text-primary transition-colors duration-300 flex items-center gap-2 group'
                  >
                    <ArrowRight className='w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className='text-xl font-bold mb-6 text-gradient'>Categories</h3>
            <ul className='space-y-3'>
              {[
                'Web Development',
                'Digital Marketing',
                'UI/UX Design',
                'Programming',
                'Technology',
                'Tutorials'
              ].map((category, index) => (
                <li key={index}>
                  <span className='text-gray-300 hover:text-primary transition-colors duration-300 cursor-pointer'>
                    {category}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className='text-xl font-bold mb-6 text-gradient'>Stay Updated</h3>
            <p className='text-gray-300 mb-6 text-sm leading-relaxed'>
              Subscribe to get the latest articles, tutorials, and exclusive content delivered to your inbox.
            </p>
            <form className='space-y-4'>
              <div className='relative'>
                <input 
                  type="email" 
                  placeholder='Enter your email address'
                  className='w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 backdrop-blur-sm'
                />
                <Mail className='absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
              </div>
              <button 
                type='submit' 
                className='w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/25 group'
              >
                <span className="flex items-center justify-center gap-2">
                  Subscribe Now
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform duration-300' />
                </span>
              </button>
            </form>
          </div>
        </div>
        
        {/* Social Media & Bottom Section */}
        <div className='mt-16 pt-8 border-t border-white/10'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
            {/* Social Media */}
            <div className='flex items-center gap-6'>
              <span className='text-gray-300 font-medium'>Follow us:</span>
              <div className='flex gap-4'>
                {[
                  { icon: FaFacebook, href: '#', color: 'hover:text-blue-500' },
                  { icon: FaInstagram, href: '#', color: 'hover:text-pink-500' },
                  { icon: FaTwitterSquare, href: '#', color: 'hover:text-blue-400' },
                  { icon: FaPinterest, href: '#', color: 'hover:text-red-500' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:bg-white/20 hover:scale-110`}
                  >
                    <social.icon className='w-5 h-5' />
                  </a>
                ))}
              </div>
            </div>
            
            {/* Copyright */}
            <div className='text-center md:text-right'>
              <p className='text-gray-400 text-sm'>
                &copy; {new Date().getFullYear()} <span className='text-gradient font-semibold'>BlogHub</span>. All rights reserved
              </p>
              <p className='text-gray-500 text-xs mt-1 flex items-center justify-center md:justify-end gap-1'>
                Made with <Heart className='w-3 h-3 text-red-500' /> and <Sparkles className='w-3 h-3 text-primary' />
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer