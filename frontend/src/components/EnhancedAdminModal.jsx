import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
  Download,
  MessageSquare,
  Heart,
  Share2,
  Edit,
  MoreVertical,
  Ban,
  CheckCircle,
  XCircle,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flag,
  Settings,
  Database,
  FileText,
  UserCog,
  AlertCircle
} from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'

const EnhancedAdminModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('users')
  const [users, setUsers] = useState([])
  const [blogs, setBlogs] = useState([])
  const [comments, setComments] = useState([])
  const [selectedUserBlogs, setSelectedUserBlogs] = useState([])
  const [selectedBlogComments, setSelectedBlogComments] = useState([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    blockedUsers: 0,
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    totalComments: 0,
    recentComments: 0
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
        
        setStats(prev => ({
          ...prev,
          totalUsers,
          activeUsers,
          blockedUsers
        }))
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      toast.error('Failed to fetch users')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchBlogs = async()=>{
    setIsLoading(true)
    try {
      const res = await axios.get('/api/v1/blog/get-all-blogs', { withCredentials:true })
      if(res.data.success) {
        setBlogs(res.data.blogs)
        const totalBlogs = res.data.blogs.length
        const publishedBlogs = res.data.blogs.filter(b => b.isPublished).length
        const draftBlogs = totalBlogs - publishedBlogs
        
        setStats(prev => ({
          ...prev,
          totalBlogs,
          publishedBlogs,
          draftBlogs
        }))
      }
    } catch (error) {
      console.error('Error fetching blogs:', error)
      toast.error('Failed to fetch blogs')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchComments = async()=>{
    setIsLoading(true)
    try {
      // This would need to be implemented in the backend
      // For now, we'll simulate with mock data
      const mockComments = [
        {
          _id: '1',
          content: 'Great article! Very informative.',
          userId: { firstName: 'John', lastName: 'Doe', photoUrl: '' },
          postId: 'blog1',
          createdAt: new Date().toISOString(),
          likes: 5
        },
        {
          _id: '2',
          content: 'Thanks for sharing this knowledge.',
          userId: { firstName: 'Jane', lastName: 'Smith', photoUrl: '' },
          postId: 'blog2',
          createdAt: new Date().toISOString(),
          likes: 3
        }
      ]
      setComments(mockComments)
      setStats(prev => ({
        ...prev,
        totalComments: mockComments.length,
        recentComments: mockComments.filter(c => new Date(c.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length
      }))
    } catch (error) {
      console.error('Error fetching comments:', error)
      toast.error('Failed to fetch comments')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserBlogs = async(userId)=>{
    try {
      const res = await axios.get(`/api/v1/user/admin/users/${userId}/blogs`, { withCredentials:true })
      if(res.data.success) {
        setSelectedUserBlogs(res.data.blogs)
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
        toast.success('User deleted successfully')
      } catch (error) {
        console.error('Error deleting user:', error)
        toast.error('Failed to delete user')
      }
    }
  }

  const deleteBlog = async(blogId)=>{
    if(confirm('Are you sure you want to delete this blog? This action cannot be undone.')) {
      try {
        await axios.delete(`/api/v1/blog/delete/${blogId}`, { withCredentials:true })
        fetchBlogs();
        toast.success('Blog deleted successfully')
      } catch (error) {
        console.error('Error deleting blog:', error)
        toast.error('Failed to delete blog')
      }
    }
  }

  const deleteComment = async(commentId)=>{
    if(confirm('Are you sure you want to delete this comment? This action cannot be undone.')) {
      try {
        await axios.delete(`/api/v1/comment/${commentId}/delete`, { withCredentials:true })
        fetchComments();
        toast.success('Comment deleted successfully')
      } catch (error) {
        console.error('Error deleting comment:', error)
        toast.error('Failed to delete comment')
      }
    }
  }

  const toggleBlock = async(userId, current)=>{
    try {
      await axios.patch(`/api/v1/user/admin/users/${userId}/block?block=${!current}`, {}, { withCredentials:true })
      fetchUsers();
      toast.success(current ? 'User unblocked' : 'User blocked')
    } catch (error) {
      console.error('Error toggling user block status:', error)
      toast.error('Failed to update user status')
    }
  }

  const togglePublishBlog = async(blogId, currentStatus)=>{
    try {
      await axios.patch(`/api/v1/blog/${blogId}`, {}, { withCredentials:true })
      fetchBlogs();
      toast.success(currentStatus ? 'Blog unpublished' : 'Blog published')
    } catch (error) {
      console.error('Error toggling blog publish status:', error)
      toast.error('Failed to update blog status')
    }
  }

  useEffect(() => {
    if (isOpen) {
      fetchUsers()
      fetchBlogs()
      fetchComments()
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

  const filteredBlogs = blogs.filter(b => {
    const q = query.trim().toLowerCase();
    if(!q) return true;
    return (
      b.title?.toLowerCase().includes(q) ||
      b.category?.toLowerCase().includes(q) ||
      b.subtitle?.toLowerCase().includes(q)
    )
  })

  const filteredComments = comments.filter(c => {
    const q = query.trim().toLowerCase();
    if(!q) return true;
    return (
      c.content?.toLowerCase().includes(q) ||
      `${c.userId?.firstName} ${c.userId?.lastName}`.toLowerCase().includes(q)
    )
  })

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[95vh] p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-primary" />
              <div>
                <DialogTitle className="text-2xl font-bold text-gradient">Enhanced Admin Dashboard</DialogTitle>
                <p className="text-muted-foreground text-sm">Complete platform management and analytics</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                onClick={() => {
                  fetchUsers()
                  fetchBlogs()
                  fetchComments()
                }}
                disabled={isLoading}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh All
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
                      <p className="text-xs font-medium text-muted-foreground">Total Blogs</p>
                      <p className="text-2xl font-bold text-blue-600">{stats.totalBlogs}</p>
                    </div>
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                </div>

                <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Comments</p>
                      <p className="text-2xl font-bold text-green-600">{stats.totalComments}</p>
                    </div>
                    <MessageSquare className="w-5 h-5 text-green-600" />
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
              </div>
            </div>

            {/* Tabs */}
            <div className="flex-1 overflow-hidden">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
                <div className="px-6 pt-4">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="users" className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Users
                    </TabsTrigger>
                    <TabsTrigger value="blogs" className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      Blogs
                    </TabsTrigger>
                    <TabsTrigger value="comments" className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Comments
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Analytics
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Search */}
                <div className="px-6 py-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder={`Search ${activeTab}...`} 
                      value={query} 
                      onChange={e=>setQuery(e.target.value)}
                      className="pl-10 h-10 bg-white/50 dark:bg-gray-700/50 border-2 border-primary/20 focus:border-primary/40 focus:ring-2 focus:ring-primary/20 rounded-xl"
                    />
                  </div>
                </div>

                {/* Tab Contents */}
                <div className="flex-1 overflow-hidden px-6 pb-6">
                  <TabsContent value="users" className="h-full">
                    <div className="h-full flex gap-6">
                      <div className="flex-1 overflow-auto">
                        <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg border border-white/20 dark:border-white/10 overflow-hidden">
                          <div className="p-4 border-b border-white/20 dark:border-white/10">
                            <h3 className="text-lg font-bold text-gradient">User Management</h3>
                          </div>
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
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* User Blogs Sidebar */}
                      <div className="w-80 border-l border-gray-200 dark:border-gray-700">
                        <div className="h-full flex flex-col">
                          <h3 className="text-lg font-bold text-gradient mb-4 flex items-center gap-2 p-4">
                            <BookOpen className="w-4 h-4" />
                            User's Blogs
                          </h3>
                          <div className="flex-1 overflow-auto px-4">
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
                  </TabsContent>

                  <TabsContent value="blogs" className="h-full">
                    <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg border border-white/20 dark:border-white/10 overflow-hidden h-full">
                      <div className="p-4 border-b border-white/20 dark:border-white/10">
                        <h3 className="text-lg font-bold text-gradient">Blog Management</h3>
                      </div>
                      <div className="overflow-auto h-full">
                        <div className="p-4 space-y-4">
                          {filteredBlogs.map(blog => (
                            <div key={blog._id} className="group p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                      {blog.author?.firstName?.charAt(0)}{blog.author?.lastName?.charAt(0)}
                                    </div>
                                    <div>
                                      <div className="font-semibold text-sm">{blog.author?.firstName} {blog.author?.lastName}</div>
                                      <div className="text-xs text-muted-foreground">{blog.author?.email}</div>
                                    </div>
                                  </div>
                                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors duration-300 line-clamp-2 mb-2">
                                    {blog.title || 'Untitled'}
                                  </h3>
                                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                                    {blog.subtitle || 'No description available'}
                                  </p>
                                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">
                                      {blog.category || 'Uncategorized'}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-3 h-3" />
                                      {new Date(blog.createdAt).toLocaleDateString()}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Eye className="w-3 h-3" />
                                      {blog.views || 0} views
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Heart className="w-3 h-3" />
                                      {blog.likes || 0} likes
                                    </span>
                                  </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                  <Badge 
                                    variant={blog.isPublished ? 'secondary' : 'destructive'} 
                                    className={`text-xs ${blog.isPublished ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}
                                  >
                                    {blog.isPublished ? 'Published' : 'Draft'}
                                  </Badge>
                                  <div className="flex gap-1">
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      onClick={()=>togglePublishBlog(blog._id, blog.isPublished)}
                                      className="text-xs px-2 py-1 h-7"
                                    >
                                      {blog.isPublished ? <XCircle className="w-3 h-3 mr-1" /> : <CheckCircle className="w-3 h-3 mr-1" />}
                                      {blog.isPublished ? 'Unpublish' : 'Publish'}
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="destructive" 
                                      onClick={()=>deleteBlog(blog._id)}
                                      className="text-xs px-2 py-1 h-7"
                                    >
                                      <Trash2 className="w-3 h-3 mr-1" />
                                      Delete
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="comments" className="h-full">
                    <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg border border-white/20 dark:border-white/10 overflow-hidden h-full">
                      <div className="p-4 border-b border-white/20 dark:border-white/10">
                        <h3 className="text-lg font-bold text-gradient">Comment Management</h3>
                      </div>
                      <div className="overflow-auto h-full">
                        <div className="p-4 space-y-4">
                          {filteredComments.map(comment => (
                            <div key={comment._id} className="group p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                      {comment.userId?.firstName?.charAt(0)}{comment.userId?.lastName?.charAt(0)}
                                    </div>
                                    <div>
                                      <div className="font-semibold text-sm">{comment.userId?.firstName} {comment.userId?.lastName}</div>
                                      <div className="text-xs text-muted-foreground">{new Date(comment.createdAt).toLocaleDateString()}</div>
                                    </div>
                                  </div>
                                  <p className="text-sm text-foreground mb-3 line-clamp-3">
                                    {comment.content}
                                  </p>
                                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <ThumbsUp className="w-3 h-3" />
                                      {comment.likes || 0} likes
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <MessageSquare className="w-3 h-3" />
                                      Blog ID: {comment.postId}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex gap-1">
                                  <Button 
                                    size="sm" 
                                    variant="destructive" 
                                    onClick={()=>deleteComment(comment._id)}
                                    className="text-xs px-2 py-1 h-7"
                                  >
                                    <Trash2 className="w-3 h-3 mr-1" />
                                    Delete
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="analytics" className="h-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                      <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg border border-white/20 dark:border-white/10 p-6">
                        <h3 className="text-lg font-bold text-gradient mb-4">Platform Statistics</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Total Users</span>
                            <span className="text-2xl font-bold text-primary">{stats.totalUsers}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Active Users</span>
                            <span className="text-2xl font-bold text-green-600">{stats.activeUsers}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Total Blogs</span>
                            <span className="text-2xl font-bold text-blue-600">{stats.totalBlogs}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Published Blogs</span>
                            <span className="text-2xl font-bold text-green-600">{stats.publishedBlogs}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Total Comments</span>
                            <span className="text-2xl font-bold text-purple-600">{stats.totalComments}</span>
                          </div>
                        </div>
                      </div>

                      <div className="glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg border border-white/20 dark:border-white/10 p-6">
                        <h3 className="text-lg font-bold text-gradient mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                          <Button 
                            onClick={() => {
                              fetchUsers()
                              fetchBlogs()
                              fetchComments()
                            }}
                            className="w-full justify-start gap-2"
                            variant="outline"
                          >
                            <RefreshCw className="w-4 h-4" />
                            Refresh All Data
                          </Button>
                          <Button 
                            onClick={() => {
                              // Export functionality would go here
                              toast.info('Export feature coming soon!')
                            }}
                            className="w-full justify-start gap-2"
                            variant="outline"
                          >
                            <Download className="w-4 h-4" />
                            Export Data
                          </Button>
                          <Button 
                            onClick={() => {
                              // System settings would go here
                              toast.info('System settings coming soon!')
                            }}
                            className="w-full justify-start gap-2"
                            variant="outline"
                          >
                            <Settings className="w-4 h-4" />
                            System Settings
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default EnhancedAdminModal

