import React, { useEffect, useMemo, useState } from 'react'
import ProtectedRoute from '@/components/ProtectedRoute'
import axios from 'axios'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Users, 
  UserCheck, 
  UserX, 
  Trash2, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Shield, 
  ShieldCheck, 
  AlertTriangle,
  TrendingUp,
  Calendar,
  BookOpen,
  MessageSquare,
  BarChart3,
  Activity,
  Crown,
  Star,
  Clock,
  Mail,
  Phone,
  MapPin,
  Settings,
  Download,
  RefreshCw
} from 'lucide-react'

const AdminBlogs = () => {
  const [users, setUsers] = useState([])
  const [selectedUserBlogs, setSelectedUserBlogs] = useState([])
  const [query, setQuery] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    blockedUsers: 0,
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0
  })

  const fetchUsers = async()=>{
    setIsLoading(true)
    try {
      const res = await axios.get('/api/v1/user/admin/users', { withCredentials:true })
      if(res.data.success) {
        setUsers(res.data.users)
        // Calculate stats
        const totalUsers = res.data.users.length
        const activeUsers = res.data.users.filter(u => !u.isBlocked && u.role !== 'admin').length
        const blockedUsers = res.data.users.filter(u => u.isBlocked).length
        const totalBlogs = res.data.users.reduce((sum, u) => sum + (u.blogCount || 0), 0)
        
        setStats({
          totalUsers,
          activeUsers,
          blockedUsers,
          totalBlogs,
          publishedBlogs: Math.floor(totalBlogs * 0.8), // Mock data
          draftBlogs: Math.floor(totalBlogs * 0.2)
        })
      }
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserBlogs = async(userId)=>{
    try {
      const res = await axios.get(`/api/v1/user/admin/users/${userId}/blogs`, { withCredentials:true })
      if(res.data.success) {
        setSelectedUserBlogs(res.data.blogs)
        setSelectedUser(users.find(u => u._id === userId))
      }
    } catch (error) {
      console.error('Error fetching user blogs:', error)
    }
  }

  const deleteUser = async(userId)=>{
    if(confirm('Are you sure you want to delete this user and all their blogs? This action cannot be undone.')) {
      try {
        await axios.delete(`/api/v1/user/admin/users/${userId}`, { withCredentials:true })
        fetchUsers();
        setSelectedUserBlogs([])
        setSelectedUser(null)
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  }

  const toggleBlock = async(userId, current)=>{
    try {
      await axios.patch(`/api/v1/user/admin/users/${userId}/block?block=${!current}`, {}, { withCredentials:true })
      fetchUsers();
    } catch (error) {
      console.error('Error toggling user block status:', error)
    }
  }

  useEffect(()=>{ fetchUsers() },[])

  const filteredUsers = useMemo(()=>{
    const q = query.trim().toLowerCase();
    if(!q) return users;
    return users.filter(u => (
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(q) ||
      (u.email||'').toLowerCase().includes(q)
    ))
  },[query, users])

  return (
    <ProtectedRoute role="admin">
      <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800'>
        {/* Header Section */}
        <div className='bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700'>
          <div className='max-w-7xl mx-auto px-6 py-6'>
            <div className='flex items-center justify-between'>
              <div>
                <h1 className='text-3xl font-bold text-gradient flex items-center gap-3'>
                  <Crown className='w-8 h-8 text-primary' />
                  Admin Dashboard
                </h1>
                <p className='text-muted-foreground mt-1'>Manage users, blogs, and platform analytics</p>
              </div>
              <div className='flex items-center gap-4'>
                <Button 
                  onClick={fetchUsers}
                  disabled={isLoading}
                  variant="outline"
                  className="gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <Button className="gap-2 bg-gradient-to-r from-primary to-purple-600">
                  <Download className="w-4 h-4" />
                  Export Data
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className='max-w-7xl mx-auto px-6 py-8'>
          {/* Stats Cards */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
            <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>Total Users</p>
                  <p className='text-3xl font-bold text-primary'>{stats.totalUsers}</p>
                </div>
                <div className='p-3 bg-primary/10 rounded-full'>
                  <Users className='w-6 h-6 text-primary' />
                </div>
              </div>
              <div className='mt-4 flex items-center text-sm text-green-600'>
                <TrendingUp className='w-4 h-4 mr-1' />
                +12% from last month
              </div>
            </div>

            <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>Active Users</p>
                  <p className='text-3xl font-bold text-green-600'>{stats.activeUsers}</p>
                </div>
                <div className='p-3 bg-green-500/10 rounded-full'>
                  <UserCheck className='w-6 h-6 text-green-600' />
                </div>
              </div>
              <div className='mt-4 flex items-center text-sm text-green-600'>
                <Activity className='w-4 h-4 mr-1' />
                {Math.round((stats.activeUsers / stats.totalUsers) * 100)}% of total
              </div>
            </div>

            <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>Total Blogs</p>
                  <p className='text-3xl font-bold text-blue-600'>{stats.totalBlogs}</p>
                </div>
                <div className='p-3 bg-blue-500/10 rounded-full'>
                  <BookOpen className='w-6 h-6 text-blue-600' />
                </div>
              </div>
              <div className='mt-4 flex items-center text-sm text-blue-600'>
                <BarChart3 className='w-4 h-4 mr-1' />
                {stats.publishedBlogs} published
              </div>
            </div>

            <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>Blocked Users</p>
                  <p className='text-3xl font-bold text-red-600'>{stats.blockedUsers}</p>
                </div>
                <div className='p-3 bg-red-500/10 rounded-full'>
                  <UserX className='w-6 h-6 text-red-600' />
                </div>
              </div>
              <div className='mt-4 flex items-center text-sm text-red-600'>
                <AlertTriangle className='w-4 h-4 mr-1' />
                {Math.round((stats.blockedUsers / stats.totalUsers) * 100)}% of total
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10 mb-8'>
            <div className='flex flex-col md:flex-row gap-4 items-center justify-between'>
              <div className='flex items-center gap-4 flex-1'>
                <div className='relative flex-1 max-w-md'>
                  <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground' />
                  <Input 
                    placeholder='Search users by name or email...' 
                    value={query} 
                    onChange={e=>setQuery(e.target.value)}
                    className='pl-10 h-12 bg-white/50 dark:bg-gray-700/50 border-2 border-primary/20 focus:border-primary/40 focus:ring-2 focus:ring-primary/20 rounded-xl'
                  />
                </div>
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </Button>
              </div>
              <div className='text-sm text-muted-foreground'>
                Showing {filteredUsers.length} of {users.length} users
              </div>
            </div>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Users Table */}
            <div className='lg:col-span-2'>
              <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl border border-white/20 dark:border-white/10 overflow-hidden'>
                <div className='p-6 border-b border-white/20 dark:border-white/10'>
                  <h2 className='text-xl font-bold text-gradient flex items-center gap-2'>
                    <Users className='w-5 h-5' />
                    User Management
                  </h2>
                </div>
                <div className='overflow-x-auto'>
                  <table className='w-full'>
                    <thead className='bg-gradient-to-r from-primary to-purple-600'>
                      <tr>
                        <th className='text-left p-4 text-white font-semibold'>User</th>
                        <th className='text-left p-4 text-white font-semibold'>Email</th>
                        <th className='text-left p-4 text-white font-semibold'>Blogs</th>
                        <th className='text-left p-4 text-white font-semibold'>Status</th>
                        <th className='text-left p-4 text-white font-semibold'>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u, index) => (
                        <tr key={u._id} className={`border-b border-white/10 hover:bg-primary/5 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white/30' : 'bg-transparent'}`}>
                          <td className='p-4'>
                            <div className='flex items-center gap-3'>
                              <div className='w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-semibold'>
                                {u.firstName?.charAt(0)}{u.lastName?.charAt(0)}
                              </div>
                              <div>
                                <div className='font-semibold'>{u.firstName} {u.lastName}</div>
                                <div className='text-sm text-muted-foreground'>
                                  {u.role === 'admin' && <Crown className='inline w-3 h-3 mr-1 text-yellow-500' />}
                                  {u.role === 'admin' ? 'Administrator' : 'User'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className='p-4'>
                            <div className='flex items-center gap-2'>
                              <Mail className='w-4 h-4 text-muted-foreground' />
                              <span className='text-sm'>{u.email}</span>
                            </div>
                          </td>
                          <td className='p-4'>
                            <div className='flex items-center gap-2'>
                              <BookOpen className='w-4 h-4 text-muted-foreground' />
                              <span className='font-semibold'>{u.blogCount || 0}</span>
                            </div>
                          </td>
                          <td className='p-4'>
                            {u.role === 'admin' ? (
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                                <Crown className='w-3 h-3 mr-1' />
                                Admin
                              </Badge>
                            ) : (
                              <Badge variant={u.isBlocked ? 'destructive' : 'secondary'} className={u.isBlocked ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}>
                                {u.isBlocked ? (
                                  <>
                                    <UserX className='w-3 h-3 mr-1' />
                                    Blocked
                                  </>
                                ) : (
                                  <>
                                    <UserCheck className='w-3 h-3 mr-1' />
                                    Active
                                  </>
                                )}
                              </Badge>
                            )}
                          </td>
                          <td className='p-4'>
                            <div className='flex gap-2'>
                              <Button 
                                size='sm' 
                                variant='outline' 
                                onClick={()=>fetchUserBlogs(u._id)}
                                className="hover:bg-primary/10 hover:border-primary/40"
                              >
                                <Eye className='w-3 h-3 mr-1' />
                                View
                              </Button>
                              <Button 
                                size='sm' 
                                variant='outline' 
                                disabled={u.role==='admin'} 
                                onClick={()=>toggleBlock(u._id, u.isBlocked)}
                                className="hover:bg-yellow-500/10 hover:border-yellow-500/40"
                              >
                                {u.isBlocked ? (
                                  <>
                                    <ShieldCheck className='w-3 h-3 mr-1' />
                                    Unblock
                                  </>
                                ) : (
                                  <>
                                    <Shield className='w-3 h-3 mr-1' />
                                    Block
                                  </>
                                )}
                              </Button>
                              <Button 
                                size='sm' 
                                variant='destructive' 
                                disabled={u.role==='admin'} 
                                onClick={()=>deleteUser(u._id)}
                                className="hover:bg-red-600"
                              >
                                <Trash2 className='w-3 h-3 mr-1' />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredUsers.length===0 && (
                        <tr>
                          <td className='p-8 text-center text-muted-foreground' colSpan={5}>
                            <Users className='w-12 h-12 mx-auto mb-4 opacity-50' />
                            <div className='text-lg font-medium'>No users found</div>
                            <div className='text-sm'>Try adjusting your search criteria</div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* User Blogs Sidebar */}
            <div className='lg:col-span-1'>
              <div className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl border border-white/20 dark:border-white/10 h-fit'>
                <div className='p-6 border-b border-white/20 dark:border-white/10'>
                  <h2 className='text-xl font-bold text-gradient flex items-center gap-2'>
                    <BookOpen className='w-5 h-5' />
                    User's Blogs
                  </h2>
                  {selectedUser && (
                    <p className='text-sm text-muted-foreground mt-1'>
                      {selectedUser.firstName} {selectedUser.lastName}'s articles
                    </p>
                  )}
                </div>
                <div className='p-6'>
                  {selectedUserBlogs.length > 0 ? (
                    <div className='space-y-4 max-h-96 overflow-y-auto'>
                      {selectedUserBlogs.map(b => (
                        <div key={b._id} className='group p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20'>
                          <div className='flex items-start justify-between gap-3'>
                            <div className='min-w-0 flex-1'>
                              <div className='font-semibold text-sm group-hover:text-primary transition-colors duration-300 line-clamp-2'>
                                {b.title || 'Untitled'}
                              </div>
                              <div className='text-xs text-muted-foreground mt-2 flex items-center gap-2'>
                                <span className='px-2 py-1 bg-primary/10 text-primary rounded-full'>
                                  {b.category || 'Uncategorized'}
                                </span>
                                <span className='flex items-center gap-1'>
                                  <Calendar className='w-3 h-3' />
                                  {new Date(b.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            <Badge 
                              variant={b.isPublished ? 'secondary' : 'destructive'} 
                              className={b.isPublished ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}
                            >
                              {b.isPublished ? 'Published' : 'Draft'}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className='text-center py-12'>
                      <BookOpen className='w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50' />
                      <div className='text-lg font-medium text-muted-foreground'>No user selected</div>
                      <div className='text-sm text-muted-foreground mt-1'>Click "View" on a user to see their blogs</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}

export default AdminBlogs
