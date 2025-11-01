import React, { useState } from 'react'
import { Button } from './ui/button'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Input } from './ui/input'
import Logo from "../assets/logo.png"
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import axios from 'axios'
import { setUser } from '@/redux/authSlice'
import userLogo from "../assets/user.jpg"
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import {
    ChartColumnBig,
    Cloud,
    CreditCard,
    Github,
    Keyboard,
    LifeBuoy,
    LogOut,
    Mail,
    MessageSquare,
    Plus,
    PlusCircle,
    Search,
    Settings,
    User,
    UserPlus,
    Users,
    Crown,
} from "lucide-react"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FaEdit, FaMoon, FaRegEdit, FaSun } from 'react-icons/fa'
import { toggleTheme } from '@/redux/themeSlice'
import { LiaCommentSolid } from 'react-icons/lia'
import ResponsiveMenu from './ResponsiveMenu'
import EnhancedAdminModal from './EnhancedAdminModal'

const Navbar = () => {
    const { user } = useSelector(store => store.auth)
    const { theme } = useSelector(store => store.theme)
    const [searchTerm, setSearchTerm] = useState('');
    const [openNav, setOpenNav] = useState(false)
    const [isAdminModalOpen, setIsAdminModalOpen] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    // const user = false;

    const logoutHandler = async (e) => {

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

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim() !== '') {
            navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
            setSearchTerm('')
        }
    };

    const toggleNav = ()=>{
        setOpenNav(!openNav)
    }
    return (
        <>
        <div className='py-3 fixed w-full glass-effect z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-white/20 dark:border-white/10 shadow-lg'>
            <div className='max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6'>
                {/* logo section */}
                <div className='flex gap-7 items-center'>
                    <Link to={'/'} className="group">
                        <div className='flex gap-3 items-center group-hover:scale-105 transition-transform duration-300'>
                            <div className="relative">
                                <img src={Logo} alt="" className='w-8 h-8 md:w-10 md:h-10 dark:invert' />
                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <h1 className='font-bold text-2xl md:text-3xl text-gradient'>BlogHub</h1>
                        </div>
                    </Link>
                    <div className='relative hidden md:block'>
                        <Input type="text"
                            placeholder="Search amazing articles..."
                            className="w-[350px] h-12 pl-4 pr-12 bg-white/50 dark:bg-gray-800/50 border-2 border-primary/20 focus:border-primary/40 focus:ring-2 focus:ring-primary/20 rounded-full transition-all duration-300 backdrop-blur-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Button 
                            className='absolute right-1 top-1 h-10 w-10 rounded-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 border-0 shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105' 
                            onClick={handleSearch}
                        >
                            <Search className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
                {/* nav section */}
                <nav className='flex md:gap-7 gap-4 items-center'>
                    <ul className='hidden md:flex gap-8 items-center text-lg font-medium'>
                        <NavLink to={'/'} className="group cursor-pointer relative">
                            <li className="px-4 py-2 rounded-lg transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary">Home</li>
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-600 group-hover:w-full transition-all duration-300"></div>
                        </NavLink>
                        <NavLink to={'/blogs'} className="group cursor-pointer relative">
                            <li className="px-4 py-2 rounded-lg transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary">Blogs</li>
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-600 group-hover:w-full transition-all duration-300"></div>
                        </NavLink>
                        <NavLink to={'/about'} className="group cursor-pointer relative">
                            <li className="px-4 py-2 rounded-lg transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary">About</li>
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-600 group-hover:w-full transition-all duration-300"></div>
                        </NavLink>
                        {user?.role === 'admin' && (
                            <button 
                                onClick={() => setIsAdminModalOpen(true)}
                                className="group cursor-pointer relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-yellow-500/10 group-hover:to-orange-500/10 group-hover:text-yellow-600"
                            >
                                <Crown className="w-4 h-4" />
                                <span>Admin</span>
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 group-hover:w-full transition-all duration-300"></div>
                            </button>
                        )}
                    </ul>
                    <div className='flex items-center gap-3'>
                        <Button 
                            onClick={() => dispatch(toggleTheme())} 
                            variant="outline"
                            size="icon"
                            className="h-10 w-10 rounded-full border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 hover:scale-105"
                        >
                            {
                                theme === 'light' ? <FaMoon className="w-4 h-4" /> : <FaSun className="w-4 h-4" />
                            }
                        </Button>
                        {
                            user ? <div className="flex gap-3 items-center">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Avatar className="cursor-pointer h-10 w-10 ring-2 ring-primary/20 hover:ring-primary/40 transition-all duration-300 hover:scale-105">
                                            <AvatarImage src={user.photoUrl || userLogo} />
                                            <AvatarFallback className="bg-gradient-to-r from-primary to-purple-600 text-white font-semibold">
                                                {user.name?.charAt(0) || 'U'}
                                            </AvatarFallback>
                                        </Avatar>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 glass-effect backdrop-blur-xl bg-white/90 dark:bg-gray-800/90 border border-white/20 dark:border-white/10 shadow-2xl">
                                        <DropdownMenuLabel className="text-primary font-semibold">My Account</DropdownMenuLabel>
                                        <DropdownMenuSeparator className="bg-primary/20" />
                                        <DropdownMenuGroup>
                                            {user?.role === 'admin' && (
                                              <DropdownMenuItem onClick={() => setIsAdminModalOpen(true)}>
                                                <Crown />
                                                <span>Admin Dashboard</span>
                                                <DropdownMenuShortcut>⌘A</DropdownMenuShortcut>
                                              </DropdownMenuItem>
                                            )}
                                            <DropdownMenuItem onClick={() => navigate('/dashboard/profile')}>
                                                <User />
                                                <span>Profile</span>
                                                <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => navigate('/dashboard/your-blog')}>
                                                <ChartColumnBig />
                                                <span>Your Blog</span>
                                                <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => navigate('/dashboard/comments')}>
                                                <LiaCommentSolid />
                                                <span>Comments</span>
                                                <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => navigate('/dashboard/write-blog')}>
                                                <FaRegEdit />
                                                <span>Write Blog</span>
                                                <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                                            </DropdownMenuItem>
                                        </DropdownMenuGroup>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={logoutHandler}>
                                            <LogOut />
                                            <span>Log out</span>
                                            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Button 
                                    className="hidden md:block bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white border-0 shadow-lg hover:shadow-red-500/25 transition-all duration-300 hover:scale-105" 
                                    onClick={logoutHandler}
                                >
                                    Logout
                                </Button>
                            </div> : <div className='flex gap-3'>
                                <Link to={'/login'}>
                                    <Button 
                                        variant="outline" 
                                        className="border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 hover:scale-105"
                                    >
                                        Login
                                    </Button>
                                </Link>
                                <Link to={'/signup'}>
                                    <Button 
                                        className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0 shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105"
                                    >
                                        Signup
                                    </Button>
                                </Link>
                            </div>
                        }
                    </div>
                    {
                        openNav ? 
                        <HiMenuAlt3 
                            onClick={toggleNav} 
                            className='w-8 h-8 md:hidden text-primary hover:text-primary/80 transition-colors duration-300 cursor-pointer' 
                        /> : 
                        <HiMenuAlt1 
                            onClick={toggleNav} 
                            className='w-8 h-8 md:hidden text-primary hover:text-primary/80 transition-colors duration-300 cursor-pointer' 
                        />
                    }

                </nav>
                <ResponsiveMenu 
                    openNav={openNav} 
                    setOpenNav={setOpenNav} 
                    logoutHandler={logoutHandler}
                    onAdminClick={() => setIsAdminModalOpen(true)}
                />
            </div>
        </div>
        
        {/* Enhanced Admin Modal */}
        <EnhancedAdminModal 
            isOpen={isAdminModalOpen} 
            onClose={() => setIsAdminModalOpen(false)} 
        />
        </>
    )
}

export default Navbar
