import { BarChart3, Users, Calendar, TrendingUp, Activity, DollarSign } from 'lucide-react';

const DashboardAnalytics = () => {
  // Mock data for dashboard analytics
  const stats = [
    { title: 'Total Users', value: '2,543', change: '+12%', icon: Users, color: 'bg-blue-500' },
    { title: 'Appointments', value: '1,873', change: '+8%', icon: Calendar, color: 'bg-green-500' },
    { title: 'Revenue', value: '₹1.2M', change: '+15%', icon: DollarSign, color: 'bg-purple-500' },
    { title: 'Active Sessions', value: '342', change: '+5%', icon: Activity, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
        <div className="flex space-x-2">
          <select className="border border-slate-300 rounded-lg px-3 py-2 bg-white text-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-slate-800">{stat.value}</h3>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-xs font-medium text-green-500">{stat.change} from last period</span>
                </div>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800">User Growth</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-indigo-500 rounded-full mr-1"></div>
                <span className="text-xs text-slate-500">New Users</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-300 rounded-full mr-1"></div>
                <span className="text-xs text-slate-500">Returning</span>
              </div>
            </div>
          </div>
          
          {/* Placeholder for chart - in a real app, use a charting library */}
          <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-10 w-10 text-slate-400 mx-auto" />
              <p className="mt-2 text-sm text-slate-500">User growth visualization</p>
              <p className="text-xs text-slate-400">(Chart would render here with actual data)</p>
            </div>
          </div>
        </div>

        {/* Appointment Analytics */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Appointment Analytics</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
                <span className="text-xs text-slate-500">Completed</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-amber-500 rounded-full mr-1"></div>
                <span className="text-xs text-slate-500">Scheduled</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                <span className="text-xs text-slate-500">Cancelled</span>
              </div>
            </div>
          </div>
          
          {/* Placeholder for chart */}
          <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-10 w-10 text-slate-400 mx-auto" />
              <p className="mt-2 text-sm text-slate-500">Appointment analytics visualization</p>
              <p className="text-xs text-slate-400">(Chart would render here with actual data)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Activity</h3>
        
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <div className="bg-blue-100 p-2 rounded-lg mr-4">
                <Activity className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-slate-800">
                    {item % 2 === 0 ? 'New user registered' : 'Appointment completed'}
                  </h4>
                  <span className="text-xs text-slate-500">2 hours ago</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {item % 2 === 0 
                    ? 'A new patient has registered on the platform.' 
                    : 'Dr. Sharma completed an appointment with Patient #1089.'}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <button className="mt-4 text-sm text-indigo-600 hover:text-indigo-800 font-medium">
          View all activity
        </button>
      </div>
    </div>
  );
};

export default DashboardAnalytics;