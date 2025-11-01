import React, { useState, useEffect } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  BookOpen, 
  MessageSquare, 
  Eye, 
  Heart, 
  Share2, 
  Calendar,
  Clock,
  Star,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const DashboardHome = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [stats, setStats] = useState({
    totalViews: 0,
    totalLikes: 0,
    totalShares: 0,
    totalComments: 0,
    monthlyViews: 0,
    monthlyLikes: 0,
    weeklyGrowth: 0,
    monthlyGrowth: 0
  })

  const [recentBlogs] = useState([
    {
      id: 1,
      title: "Getting Started with React Hooks",
      views: 1250,
      likes: 45,
      comments: 12,
      publishedAt: "2024-01-15",
      status: "published"
    },
    {
      id: 2,
      title: "Advanced TypeScript Patterns",
      views: 890,
      likes: 32,
      comments: 8,
      publishedAt: "2024-01-12",
      status: "published"
    },
    {
      id: 3,
      title: "Building Scalable APIs with Node.js",
      views: 0,
      likes: 0,
      comments: 0,
      publishedAt: "2024-01-20",
      status: "draft"
    }
  ])

  const [analyticsData] = useState({
    viewsOverTime: [
      { month: 'Jan', views: 1200 },
      { month: 'Feb', views: 1900 },
      { month: 'Mar', views: 3000 },
      { month: 'Apr', views: 2800 },
      { month: 'May', views: 1890 },
      { month: 'Jun', views: 2390 }
    ],
    topCategories: [
      { name: 'Web Development', count: 12, percentage: 40 },
      { name: 'JavaScript', count: 8, percentage: 27 },
      { name: 'React', count: 6, percentage: 20 },
      { name: 'Node.js', count: 4, percentage: 13 }
    ]
  })

  useEffect(() => {
    // Simulate loading data
    setIsLoading(true)
    setTimeout(() => {
      setStats({
        totalViews: 15420,
        totalLikes: 456,
        totalShares: 89,
        totalComments: 234,
        monthlyViews: 3200,
        monthlyLikes: 98,
        weeklyGrowth: 12.5,
        monthlyGrowth: 8.3
      })
      setIsLoading(false)
    }, 1000)
  }, [])

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k'
    }
    return num.toString()
  }

  return (
    <div className='p-8 space-y-8'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-gradient'>Dashboard Overview</h1>
          <p className='text-muted-foreground mt-1'>Welcome back! Here's what's happening with your content.</p>
        </div>
        <div className='flex items-center gap-3'>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button 
            onClick={() => setIsLoading(true)}
            disabled={isLoading}
            className="gap-2 bg-gradient-to-r from-primary to-purple-600"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>Total Views</CardTitle>
            <Eye className='h-4 w-4 text-primary' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold text-primary'>{formatNumber(stats.totalViews)}</div>
            <div className='flex items-center text-xs text-green-600 mt-1'>
              <ArrowUpRight className='h-3 w-3 mr-1' />
              +{stats.weeklyGrowth}% from last week
            </div>
          </CardContent>
        </Card>

        <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>Total Likes</CardTitle>
            <Heart className='h-4 w-4 text-red-500' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold text-red-500'>{formatNumber(stats.totalLikes)}</div>
            <div className='flex items-center text-xs text-green-600 mt-1'>
              <ArrowUpRight className='h-3 w-3 mr-1' />
              +{stats.monthlyGrowth}% from last month
            </div>
          </CardContent>
        </Card>

        <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>Total Shares</CardTitle>
            <Share2 className='h-4 w-4 text-blue-500' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold text-blue-500'>{formatNumber(stats.totalShares)}</div>
            <div className='flex items-center text-xs text-green-600 mt-1'>
              <ArrowUpRight className='h-3 w-3 mr-1' />
              +5.2% from last week
            </div>
          </CardContent>
        </Card>

        <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>Comments</CardTitle>
            <MessageSquare className='h-4 w-4 text-green-500' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold text-green-500'>{formatNumber(stats.totalComments)}</div>
            <div className='flex items-center text-xs text-green-600 mt-1'>
              <ArrowUpRight className='h-3 w-3 mr-1' />
              +8.1% from last week
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Analytics */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        {/* Views Chart */}
        <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <BarChart3 className='w-5 h-5 text-primary' />
              Views Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='h-64 flex items-end justify-between gap-2'>
              {analyticsData.viewsOverTime.map((data, index) => (
                <div key={index} className='flex flex-col items-center gap-2 flex-1'>
                  <div 
                    className='w-full bg-gradient-to-t from-primary to-purple-600 rounded-t-lg transition-all duration-500 hover:from-primary/80 hover:to-purple-600/80'
                    style={{ height: `${(data.views / 3000) * 200}px` }}
                  ></div>
                  <span className='text-xs text-muted-foreground'>{data.month}</span>
                  <span className='text-xs font-medium'>{formatNumber(data.views)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Categories Chart */}
        <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <Activity className='w-5 h-5 text-primary' />
              Top Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {analyticsData.topCategories.map((category, index) => (
                <div key={index} className='space-y-2'>
                  <div className='flex items-center justify-between'>
                    <span className='text-sm font-medium'>{category.name}</span>
                    <span className='text-sm text-muted-foreground'>{category.count} articles</span>
                  </div>
                  <div className='w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2'>
                    <div 
                      className='bg-gradient-to-r from-primary to-purple-600 h-2 rounded-full transition-all duration-500'
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Blogs */}
      <Card className='glass-effect backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 dark:border-white/10 shadow-xl'>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <BookOpen className='w-5 h-5 text-primary' />
            Recent Articles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {recentBlogs.map((blog) => (
              <div key={blog.id} className='group p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20'>
                <div className='flex items-center justify-between'>
                  <div className='flex-1 min-w-0'>
                    <h3 className='font-semibold text-sm group-hover:text-primary transition-colors duration-300 line-clamp-1'>
                      {blog.title}
                    </h3>
                    <div className='flex items-center gap-4 mt-2 text-xs text-muted-foreground'>
                      <div className='flex items-center gap-1'>
                        <Eye className='w-3 h-3' />
                        <span>{formatNumber(blog.views)}</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <Heart className='w-3 h-3' />
                        <span>{blog.likes}</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <MessageSquare className='w-3 h-3' />
                        <span>{blog.comments}</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <Calendar className='w-3 h-3' />
                        <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className='flex items-center gap-2'>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      blog.status === 'published' 
                        ? 'bg-green-500/10 text-green-600' 
                        : 'bg-orange-500/10 text-orange-600'
                    }`}>
                      {blog.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                    <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <MoreHorizontal className='w-4 h-4' />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DashboardHome

