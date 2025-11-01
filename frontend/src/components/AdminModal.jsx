import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  UserCheck, 
  UserX, 
  Trash2, 
  Search, 
  Eye, 
  Shield, 
  ShieldCheck, 
  AlertTriangle,
  TrendingUp,
  Calendar,
  BookOpen,
  BarChart3,
  Activity,
  Crown,
  Clock,
  Mail,
  RefreshCw,
  X,
  Filter,
  Download
} from 'lucide-react'
import axios from 'axios'

const AdminModal = ({ isOpen, onClose }) => {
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
          publishedBlogs: Math.floor(totalBlogs * 0.8),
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

  useEffect(() => {
    if (isOpen) {
      fetchUsers()
    }
  }, [isOpen])

  const filteredUsers = users.filter(u => {
    const q = query.trim().toLowerCase();
    if(!q) return true;
    return (
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(q) ||
      (u.email||'').toLowerCase().includes(q)
    )
  })

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-primary" />
              <div>
                <DialogTitle className="text-2xl font-bold text-gradient">Admin Dashboard</DialogTitle>
                <p className="text-muted-foreground text-sm">Manage users, blogs, and platform analytics</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                onClick={fetchUsers}
                disabled={isLoading}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button 
                onClick={onClose}
                variant="ghost"
                size="sm"
                className="gap-2"
              >
                <X className="w-4 h-4" />
                Close
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          <div className="h-full flex flex-col">
            {/* Stats Cards */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Total Users</p>
                      <p className="text-2xl font-bold text-primary">{stats.totalUsers}</p>
                    </div>
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Active Users</p>
                      <p className="text-2xl font-bold text-green-600">{stats.activeUsers}</p>
                    </div>
                    <UserCheck className="w-5 h-5 text-green-600" />
                  </div>
                </div>

                <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Total Blogs</p>
                      <p className="text-2xl font-bold text-blue-600">{stats.totalBlogs}</p>
                    </div>
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                </div>

                <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Blocked Users</p>
                      <p className="text-2xl font-bold text-red-600">{stats.blockedUsers}</p>
                    </div>
                    <UserX className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Search and Content */}
            <div className="flex-1 flex overflow-hidden">
              {/* Users Table */}
              <div className="flex-1 p-6 overflow-hidden">
                <div className="h-full flex flex-col">
                  {/* Search */}
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search users by name or email..." 
                        value={query} 
                        onChange={e=>setQuery(e.target.value)}
                        className="pl-10 h-10 bg-white/50 dark:bg-gray-700/50 border-2 border-primary/20 focus:border-primary/40 focus:ring-2 focus:ring-primary/20 rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Table */}
                  <div className="flex-1 overflow-auto">
                    <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg border border-white/20 dark:border-white/10 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-gradient-to-r from-primary to-purple-600">
                            <tr>
                              <th className="text-left p-3 text-white font-semibold text-sm">User</th>
                              <th className="text-left p-3 text-white font-semibold text-sm">Email</th>
                              <th className="text-left p-3 text-white font-semibold text-sm">Blogs</th>
                              <th className="text-left p-3 text-white font-semibold text-sm">Status</th>
                              <th className="text-left p-3 text-white font-semibold text-sm">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredUsers.map((u, index) => (
                              <tr key={u._id} className={`border-b border-white/10 hover:bg-primary/5 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white/30' : 'bg-transparent'}`}>
                                <td className="p-3">
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                      {u.firstName?.charAt(0)}{u.lastName?.charAt(0)}
                                    </div>
                                    <div>
                                      <div className="font-semibold text-sm">{u.firstName} {u.lastName}</div>
                                      <div className="text-xs text-muted-foreground">
                                        {u.role === 'admin' && <Crown className="inline w-3 h-3 mr-1 text-yellow-500" />}
                                        {u.role === 'admin' ? 'Administrator' : 'User'}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-3">
                                  <div className="flex items-center gap-1">
                                    <Mail className="w-3 h-3 text-muted-foreground" />
                                    <span className="text-xs">{u.email}</span>
                                  </div>
                                </td>
                                <td className="p-3">
                                  <div className="flex items-center gap-1">
                                    <BookOpen className="w-3 h-3 text-muted-foreground" />
                                    <span className="font-semibold text-sm">{u.blogCount || 0}</span>
                                  </div>
                                </td>
                                <td className="p-3">
                                  {u.role === 'admin' ? (
                                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 text-xs">
                                      <Crown className="w-2 h-2 mr-1" />
                                      Admin
                                    </Badge>
                                  ) : (
                                    <Badge variant={u.isBlocked ? 'destructive' : 'secondary'} className={`text-xs ${u.isBlocked ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
                                      {u.isBlocked ? (
                                        <>
                                          <UserX className="w-2 h-2 mr-1" />
                                          Blocked
                                        </>
                                      ) : (
                                        <>
                                          <UserCheck className="w-2 h-2 mr-1" />
                                          Active
                                        </>
                                      )}
                                    </Badge>
                                  )}
                                </td>
                                <td className="p-3">
                                  <div className="flex gap-1">
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      onClick={()=>fetchUserBlogs(u._id)}
                                      className="text-xs px-2 py-1 h-7"
                                    >
                                      <Eye className="w-3 h-3 mr-1" />
                                      View
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      disabled={u.role==='admin'} 
                                      onClick={()=>toggleBlock(u._id, u.isBlocked)}
                                      className="text-xs px-2 py-1 h-7"
                                    >
                                      {u.isBlocked ? (
                                        <>
                                          <ShieldCheck className="w-3 h-3 mr-1" />
                                          Unblock
                                        </>
                                      ) : (
                                        <>
                                          <Shield className="w-3 h-3 mr-1" />
                                          Block
                                        </>
                                      )}
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="destructive" 
                                      disabled={u.role==='admin'} 
                                      onClick={()=>deleteUser(u._id)}
                                      className="text-xs px-2 py-1 h-7"
                                    >
                                      <Trash2 className="w-3 h-3 mr-1" />
                                      Delete
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                            {filteredUsers.length===0 && (
                              <tr>
                                <td className="p-8 text-center text-muted-foreground" colSpan={5}>
                                  <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                  <div className="text-sm font-medium">No users found</div>
                                  <div className="text-xs">Try adjusting your search criteria</div>
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* User Blogs Sidebar */}
              <div className="w-80 border-l border-gray-200 dark:border-gray-700 p-6">
                <div className="h-full flex flex-col">
                  <h3 className="text-lg font-bold text-gradient mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    User's Blogs
                  </h3>
                  {selectedUser && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {selectedUser.firstName} {selectedUser.lastName}'s articles
                    </p>
                  )}
                  
                  <div className="flex-1 overflow-auto">
                    {selectedUserBlogs.length > 0 ? (
                      <div className="space-y-3">
                        {selectedUserBlogs.map(b => (
                          <div key={b._id} className="group p-3 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="font-semibold text-xs group-hover:text-primary transition-colors duration-300 line-clamp-2">
                                  {b.title || 'Untitled'}
                                </div>
                                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                                  <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">
                                    {b.category || 'Uncategorized'}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-2 h-2" />
                                    {new Date(b.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                              <Badge 
                                variant={b.isPublished ? 'secondary' : 'destructive'} 
                                className={`text-xs ${b.isPublished ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}
                              >
                                {b.isPublished ? 'Published' : 'Draft'}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <BookOpen className="w-8 h-8 mx-auto mb-2 text-muted-foreground opacity-50" />
                        <div className="text-sm font-medium text-muted-foreground">No user selected</div>
                        <div className="text-xs text-muted-foreground mt-1">Click "View" on a user to see their blogs</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AdminModal

