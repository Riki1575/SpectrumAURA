import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  getUserAssessments, 
  getUserActivities, 
  getUserOverviewStats,
  Assessment,
  Activity as FirestoreActivity,
  OverviewStats
} from '../services/firestoreService';
import { 
  Brain, LogOut, User, BarChart3, Calendar, 
  Users, BookOpen, Activity as ActivityIcon, Settings, Bell,
  TrendingUp, Clock, Heart, Smile
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [activities, setActivities] = useState<FirestoreActivity[]>([]);
  const [overviewStats, setOverviewStats] = useState<OverviewStats | null>(null);
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  useEffect(() => {
    if (!currentUser) return;

    const today = new Date().toISOString().split('T')[0];
    
    // Set up real-time listeners
    const unsubscribeAssessments = getUserAssessments(currentUser.uid, (data) => {
      setAssessments(data);
    });

    const unsubscribeActivities = getUserActivities(currentUser.uid, today, (data) => {
      setActivities(data);
    });

    const unsubscribeStats = getUserOverviewStats(currentUser.uid, (data) => {
      setOverviewStats(data);
      setLoading(false);
    });

    // Cleanup listeners on unmount
    return () => {
      unsubscribeAssessments();
      unsubscribeActivities();
      unsubscribeStats();
    };
  }, [currentUser]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'assessments', label: 'Assessments', icon: Brain },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="w-8 h-8 text-indigo-600" />
                <span className="text-2xl font-bold text-gray-800">SpectrumAURA</span>
              </div>
              <div className="hidden md:flex items-center space-x-2 ml-8">
                <User className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">Welcome back, {currentUser?.email}</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="bg-white rounded-xl shadow-sm p-4">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Total Sessions</p>
                        <p className="text-3xl font-bold text-gray-800">{overviewStats?.totalSessions || 0}</p>
                      </div>
                      <ActivityIcon className="w-8 h-8 text-blue-500" />
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Weekly Goals</p>
                        <p className="text-3xl font-bold text-gray-800">{overviewStats?.weeklyGoals || 0}</p>
                      </div>
                      <Calendar className="w-8 h-8 text-green-500" />
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Completed Goals</p>
                        <p className="text-3xl font-bold text-gray-800">{overviewStats?.completedGoals || 0}</p>
                      </div>
                      <Heart className="w-8 h-8 text-pink-500" />
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Progress Score</p>
                        <p className="text-3xl font-bold text-gray-800">{overviewStats?.progressScore || 0}%</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-purple-500" />
                    </div>
                  </div>
                </div>

                {/* Today's Schedule */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-indigo-600" />
                    Today's Schedule
                  </h3>
                  <div className="space-y-4">
                    {activities.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="text-sm font-medium text-gray-600 w-20">{activity.time}</div>
                        <div className="flex-1">{activity.activity}</div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          activity.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {activity.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'assessments' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Assessment Results</h2>
                <div className="grid gap-6">
                  {assessments.map((assessment, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">{assessment.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          assessment.color === 'green' ? 'bg-green-100 text-green-800' :
                          assessment.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {assessment.status}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full transition-all ${
                              assessment.color === 'green' ? 'bg-green-500' :
                              assessment.color === 'blue' ? 'bg-blue-500' :
                              'bg-yellow-500'
                            }`}
                            style={{ width: `${assessment.score}%` }}
                          ></div>
                        </div>
                        <span className="text-lg font-bold text-gray-800">{assessment.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Progress Tracking</h2>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-center py-12">
                    <TrendingUp className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Progress Analytics</h3>
                    <p className="text-gray-600">Detailed progress charts and insights would be displayed here.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'community' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Community Support</h2>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Connect with Families</h3>
                    <p className="text-gray-600">Join support groups and connect with other families in your area.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Learning Resources</h2>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-center py-12">
                    <BookOpen className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Educational Materials</h3>
                    <p className="text-gray-600">Access curated resources, guides, and educational content.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;