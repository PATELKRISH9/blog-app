import { 
  ChartColumnBig, 
  FolderPlus, 
  SquareUser, 
  Home,
  BookOpen,
  MessageSquare,
  Settings,
  BarChart3,
  TrendingUp,
  Users,
  Crown,
  Bell,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { LiaCommentSolid } from "react-icons/lia";
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FaEdit, FaRegEdit } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux'
import { setUser } from '@/redux/authSlice'
import axios from 'axios'
import { toast } from 'sonner'

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { user } = useSelector(store => store.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`/api/v1/user/logout`, { withCredentials: true });
      if (res.data.success) {
        navigate("/")
        dispatch(setUser(null))
        toast.success(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)
    }
  }

  const menuItems = [
    {
      name: 'Dashboard',
      icon: Home,
      path: '/dashboard',
      adminOnly: false
    },
    {
      name: 'Profile',
      icon: SquareUser,
      path: '/dashboard/profile',
      adminOnly: false
    },
    {
      name: 'Your Blogs',
      icon: BookOpen,
      path: '/dashboard/your-blog',
      adminOnly: false
    },
    {
      name: 'Comments',
      icon: MessageSquare,
      path: '/dashboard/comments',
      adminOnly: false
    },
    {
      name: 'Create Blog',
      icon: FaRegEdit,
      path: '/dashboard/write-blog',
      adminOnly: false
    },
    {
      name: 'Analytics',
      icon: BarChart3,
      path: '/dashboard/analytics',
      adminOnly: false
    },
    {
      name: 'Admin Panel',
      icon: Crown,
      path: '/admin',
      adminOnly: true
    }
  ]

  const filteredMenuItems = menuItems.filter(item => !item.adminOnly || user?.role === 'admin')

  return (
    <div className={`hidden md:block fixed top-0 left-0 h-screen z-50 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-80'
    }`}>
      <div className='h-full bg-gradient-to-b from-gray-900 via-gray-800 to-black border-r border-gray-700 shadow-2xl'>
        {/* Header */}
        <div className='p-6 border-b border-gray-700'>
          <div className='flex items-center justify-between'>
            {!isCollapsed && (
              <div className='flex items-center gap-3'>
                <div className='w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-xl flex items-center justify-center'>
                  <Crown className='w-6 h-6 text-white' />
                </div>
                <div>
                  <h1 className='text-xl font-bold text-white'>Dashboard</h1>
                  <p className='text-sm text-gray-400'>Control Center</p>
                </div>
              </div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className='p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors duration-200'
            >
              {isCollapsed ? <ChevronRight className='w-4 h-4 text-white' /> : <ChevronLeft className='w-4 h-4 text-white' />}
            </button>
          </div>
        </div>

        {/* User Profile */}
        {!isCollapsed && (
          <div className='p-6 border-b border-gray-700'>
            <div className='flex items-center gap-3'>
              <div className='w-12 h-12 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg'>
                {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
              </div>
              <div className='flex-1 min-w-0'>
                <div className='text-white font-semibold truncate'>
                  {user?.name || `${user?.firstName} ${user?.lastName}` || 'User'}
                </div>
                <div className='text-sm text-gray-400 truncate'>
                  {user?.email || 'user@example.com'}
                </div>
                {user?.role === 'admin' && (
                  <div className='flex items-center gap-1 mt-1'>
                    <Crown className='w-3 h-3 text-yellow-500' />
                    <span className='text-xs text-yellow-500 font-medium'>Administrator</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <div className='flex-1 p-4 space-y-2'>
          {filteredMenuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) => `
                group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`w-5 h-5 ${isCollapsed ? '' : 'flex-shrink-0'}`} />
                  {!isCollapsed && (
                    <span className='font-medium'>{item.name}</span>
                  )}
                  {isActive && !isCollapsed && (
                    <div className='ml-auto w-2 h-2 bg-white rounded-full'></div>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Quick Stats */}
        {!isCollapsed && (
          <div className='p-4 border-t border-gray-700'>
            <div className='bg-gray-700/50 rounded-xl p-4 space-y-3'>
              <div className='flex items-center justify-between'>
                <span className='text-sm text-gray-400'>Quick Stats</span>
                <TrendingUp className='w-4 h-4 text-green-500' />
              </div>
              <div className='grid grid-cols-2 gap-3'>
                <div className='text-center'>
                  <div className='text-lg font-bold text-white'>12</div>
                  <div className='text-xs text-gray-400'>Articles</div>
                </div>
                <div className='text-center'>
                  <div className='text-lg font-bold text-white'>1.2k</div>
                  <div className='text-xs text-gray-400'>Views</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className='p-4 border-t border-gray-700 space-y-2'>
          {!isCollapsed && (
            <button className='w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-xl transition-all duration-200'>
              <Settings className='w-5 h-5' />
              <span className='font-medium'>Settings</span>
            </button>
          )}
          
          {!isCollapsed && (
            <button className='w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-xl transition-all duration-200'>
              <HelpCircle className='w-5 h-5' />
              <span className='font-medium'>Help & Support</span>
            </button>
          )}

          <button 
            onClick={logoutHandler}
            className={`w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-all duration-200 ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className='w-5 h-5' />
            {!isCollapsed && <span className='font-medium'>Logout</span>}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
