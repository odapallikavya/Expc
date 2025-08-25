import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, Settings, TrendingUp, LogOut, Plus, Eye, Edit, Trash, UserPlus, ArrowLeft, List, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userDetails } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [leaveLoading, setLeaveLoading] = useState(false);


  const [dashboardLoading, setDashboardLoading] = useState(true);

  // Dashboard stats - will be populated from API
  const [stats, setStats] = useState({
    totalTasks: 0,
    activeUsers: 0,
    pendingApprovals: 0,
    reviewCounts: 0,
    cancelledCounts: 0,
    completedCounts: 0
  });

  const users = [
    {
      id: 'user-001',
      name: 'John Smith',
      role: 'Manager',
      status: 'Active'
    },
    {
      id: 'user-002',
      name: 'Alice Johnson',
      role: 'Employee',
      status: 'Inactive'
    },
    {
      id: 'user-003',
      name: 'Bob Wilson',
      role: 'Employee',
      status: 'Active'
    }
  ];

  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);

  // Fetch dashboard data and tasks from APIs
  useEffect(() => {
    fetchDashboardData();
    if (activeTab === 'tasks') {
      fetchTasks();
    }
    if (activeTab === 'leave') {
      fetchLeaveRequests();
    }
    if (activeTab === 'reports') {
      fetchReports();
    }
  }, [activeTab]);

  const fetchDashboardData = async () => {
    setDashboardLoading(true);
    try {
      // Get session details for headers
      const sessionStr = localStorage.getItem('expertclaims_session');
      let sessionId = '';
      let jwtToken = '';

      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        sessionId = session.sessionId || '';
        jwtToken = session.jwtToken || '';
      }

      console.log('Fetching admin dashboard data...');
      
      const response = await fetch('https://n8n.srv952553.hstgr.cloud/webhook/admindashboard', {
        method: 'GET',
        headers: {
          'Content-Profile': 'expc',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o',
          'Accept-Profile': 'expc',
          'session_id': sessionId || '17e7ab32-86ad-411e-8ee3-c4a09e6780f7',
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        const result = await response.json();
        console.log('Admin dashboard data:', result);
        
        if (Array.isArray(result) && result.length > 0) {
          setStats(result[0]);
        }
      } else {
        console.error('Failed to fetch dashboard data:', response.status);
        toast({
          title: "Error",
          description: "Failed to fetch dashboard data",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch dashboard data",
        variant: "destructive",
      });
    } finally {
      setDashboardLoading(false);
    }
  };

  const fetchReports = async () => {
    setReportsLoading(true);
    try {
      // Get session details for headers
      const sessionStr = localStorage.getItem('expertclaims_session');
      let sessionId = '';
      let jwtToken = '';

      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        sessionId = session.sessionId || '';
        jwtToken = session.jwtToken || '';
      }

      console.log('Fetching reports data...');
      
      const response = await fetch('https://n8n.srv952553.hstgr.cloud/webhook/reportgeneration', {
        method: 'GET',
        headers: {
          'Content-Profile': 'expc',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o',
          'Accept-Profile': 'expc',
          'session_id': sessionId || '17e7ab32-86ad-411e-8ee3-c4a09e6780f7',
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        const result = await response.json();
        console.log('Reports data:', result);
        
        if (Array.isArray(result)) {
          setReports(result);
        }
      } else {
        console.error('Failed to fetch reports:', response.status);
        toast({
          title: "Error",
          description: "Failed to fetch reports",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
      toast({
        title: "Error",
        description: "Failed to fetch reports",
        variant: "destructive",
      });
    } finally {
      setReportsLoading(false);
    }
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select(`
          *,
          assigned_to_profile:profiles!tasks_assigned_to_fkey(full_name),
          customer_profile:profiles!tasks_customer_id_fkey(full_name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast({
        title: "Error",
        description: "Failed to fetch tasks",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Task deleted successfully",
      });

      // Refresh tasks list
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    }
  };

  // Mock leave requests data - in a real app, this would come from Supabase
  const mockLeaveRequests = [
    {
      id: 'leave-001',
      employeeId: 'emp-001',
      employeeName: 'John Smith',
      leaveType: 'Annual Leave',
      startDate: '2024-07-15',
      endDate: '2024-07-19',
      reason: 'Family vacation',
      status: 'pending',
      submittedDate: '2024-06-20',
      days: 5
    },
    {
      id: 'leave-002',
      employeeId: 'emp-002',
      employeeName: 'Alice Johnson',
      leaveType: 'Sick Leave',
      startDate: '2024-07-10',
      endDate: '2024-07-12',
      reason: 'Medical appointment',
      status: 'pending',
      submittedDate: '2024-06-18',
      days: 3
    },
    {
      id: 'leave-003',
      employeeId: 'emp-003',
      employeeName: 'Bob Wilson',
      leaveType: 'Personal Leave',
      startDate: '2024-07-25',
      endDate: '2024-07-26',
      reason: 'Personal matters',
      status: 'approved',
      submittedDate: '2024-06-15',
      days: 2
    },
    {
      id: 'leave-004',
      employeeId: 'emp-001',
      employeeName: 'John Smith',
      leaveType: 'Maternity Leave',
      startDate: '2024-08-01',
      endDate: '2024-11-01',
      reason: 'Maternity leave',
      status: 'rejected',
      submittedDate: '2024-06-10',
      days: 90
    }
  ];

  const fetchLeaveRequests = async () => {
    setLeaveLoading(true);
    try {
      // Get session details for headers
      const sessionStr = localStorage.getItem('expertclaims_session');
      let sessionId = '';
      let jwtToken = '';

      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        sessionId = session.sessionId || '';
        jwtToken = session.jwtToken || '';
      }

      console.log('Fetching leave requests data...');
      
      const response = await fetch('https://n8n.srv952553.hstgr.cloud/webhook/getleaves', {
        method: 'GET',
        headers: {
          'Content-Profile': 'expc',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o',
          'Accept-Profile': 'expc',
          'session_id': sessionId || '17e7ab32-86ad-411e-8ee3-c4a09e6780f7',
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        const result = await response.json();
        console.log('Leave requests data:', result);
        
        // Handle array response structure
        if (Array.isArray(result) && result.length > 0) {
          const firstResult = result[0];
          console.log('First result:', firstResult);
          console.log('Data array length:', firstResult.data?.length);
          if (firstResult.status === 'success' && firstResult.data) {
            setLeaveRequests(firstResult.data);
            console.log('Setting leave requests:', firstResult.data);
          } else {
            console.error('API returned error:', firstResult);
            toast({
              title: "Error",
              description: firstResult.message || "Failed to fetch leave requests",
              variant: "destructive",
            });
          }
        } else if (result.status === 'success' && result.data) {
          // Handle direct object response
          setLeaveRequests(result.data);
        } else {
          console.error('API returned unexpected format:', result);
          toast({
            title: "Error",
            description: "Unexpected response format from API",
            variant: "destructive",
          });
        }
      } else {
        console.error('Failed to fetch leave requests:', response.status);
        toast({
          title: "Error",
          description: "Failed to fetch leave requests",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error fetching leave requests:', error);
      toast({
        title: "Error",
        description: "Failed to fetch leave requests",
        variant: "destructive",
      });
    } finally {
      setLeaveLoading(false);
    }
  };

  const handleDownloadReport = async (report: any) => {
    try {
      // Create a formatted report content
      const reportContent = `
Case Report - ID: ${report.case_id}
Update Date: ${report.update_date}
User ID: ${report.user_id}

Progress Description:
${report.progress_description}

Challenges Faced:
${report.challenges_faced}

Next Steps:
${report.next_steps}

Created Time: ${report.created_time}
      `;

      // Create and download the file
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `case-report-${report.case_id}-${report.update_date}.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Success",
        description: "Report downloaded successfully",
      });
    } catch (error) {
      console.error('Error downloading report:', error);
      toast({
        title: "Error",
        description: "Failed to download report",
        variant: "destructive",
      });
    }
  };

  const handleLeaveAction = async (leaveId: string, action: 'approved' | 'rejected') => {
    try {
      const userDetailsStr = localStorage.getItem('expertclaims_user_details');
      let sessionId = '';
      let jwtToken = '';
      let userId: number | string = '';
  
      if (userDetailsStr) {
        const details = JSON.parse(userDetailsStr);
        sessionId = details.sessionid || ''; 
        jwtToken  = details.jwt || '';      
        userId    = details.userid ?? '';   
      }
  
      // Current date as YYYY-MM-DD
      const approvedDate = new Date().toISOString().slice(0, 10);
  
      // Build query params
      const params = new URLSearchParams({
        approved_id: leaveId,
        status: action,
        approved_by: String(userId),
        approved_date: approvedDate,
      });
  
      console.log(`Updating leave request ${leaveId} to ${action} by user ${userId} on ${approvedDate}...`);
  
      const response = await fetch(
        `https://n8n.srv952553.hstgr.cloud/webhook/getstatusleave?${params.toString()}`,
        {
          method: 'POST',
          headers: {
            'Content-Profile': 'expc',
            'Accept-Profile': 'expc',
            'session_id': sessionId || '0276776c-99fa-4b79-a5a2-70f3a428a0c7',
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o',
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o',
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
        }
      );
  
      if (response.ok) {
        const result = await response.json();
  
        // Reflect the change locally
        const updatedRequests = leaveRequests.map(req =>
          req.application_id === leaveId ? { ...req, status: action } : req
        );
        setLeaveRequests(updatedRequests);
  
        toast({
          title: 'Success',
          description: `Leave request ${action} successfully`,
        });
      } else {
        console.error('Failed to update leave request:', response.status);
        toast({
          title: 'Error',
          description: `Failed to ${action} leave request`,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error updating leave request:', error);
      toast({
        title: 'Error',
        description: `Failed to ${action} leave request`,
        variant: 'destructive',
      });
    }
  };
  

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-orange-100 text-orange-800';
      case 'in_progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
              <header className="bg-primary-500 shadow-sm border-b border-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-white/80 mt-1">
                Welcome, {userDetails?.full_name || 'Admin'} • Manage tasks, users, and system settings
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                onClick={() => navigate('/register')}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700"
              >
                <UserPlus className="h-4 w-4" />
                <span>Create New User</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/login')}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Dashboard Overview</h2>
          <Button
            variant="outline"
            onClick={fetchDashboardData}
            disabled={dashboardLoading}
            className="flex items-center space-x-2"
          >
            <TrendingUp className="h-4 w-4" />
            <span>{dashboardLoading ? 'Loading...' : 'Refresh Data'}</span>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-gray-600 mb-2">Total Tasks</div>
              <div className="text-3xl font-bold text-blue-600">
                {dashboardLoading ? '...' : stats.totalTasks}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-gray-600 mb-2">Active Users</div>
              <div className="text-3xl font-bold text-green-600">
                {dashboardLoading ? '...' : stats.activeUsers}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-gray-600 mb-2">Pending Approvals</div>
              <div className="text-3xl font-bold text-orange-600">
                {dashboardLoading ? '...' : stats.pendingApprovals}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-gray-600 mb-2">Completed Tasks</div>
              <div className="text-3xl font-bold text-green-600">
                {dashboardLoading ? '...' : stats.completedCounts}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-gray-600 mb-2">Review Tasks</div>
              <div className="text-3xl font-bold text-purple-600">
                {dashboardLoading ? '...' : stats.reviewCounts}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-gray-600 mb-2">Cancelled Tasks</div>
              <div className="text-3xl font-bold text-red-600">
                {dashboardLoading ? '...' : stats.cancelledCounts}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">Task Management</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="leave">Leave Management</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Admin Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                <Card 
                  className="cursor-pointer hover:shadow-md transition-shadow bg-gray-900 text-white"
                  onClick={() => navigate('/new-task')}
                >
                  <CardContent className="p-6 text-center">
                    <Plus className="h-8 w-8 mx-auto mb-3" />
                    <h3 className="font-semibold">Create New Task</h3>
                  </CardContent>
                </Card>
                <Card 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setActiveTab('tasks')}
                >
                  <CardContent className="p-6 text-center">
                    <List className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">View All Tasks</h3>
                  </CardContent>
                </Card>
                <Card 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setActiveTab('users')}
                >
                  <CardContent className="p-6 text-center">
                    <Users className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">Manage Users</h3>
                  </CardContent>
                </Card>
                <Card 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setActiveTab('reports')}
                >
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">View Reports</h3>
                  </CardContent>
                </Card>
                <Card 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => navigate('/leave-management')}
                >
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">Leave Management</h3>
                  </CardContent>
                </Card>
                <Card 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setActiveTab('settings')}
                >
                  <CardContent className="p-6 text-center">
                    <Settings className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">System Settings</h3>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tasks" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">All Tasks</h2>
              <Button
                variant="outline"
                onClick={() => setActiveTab('overview')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Overview</span>
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-0">
                {loading ? (
                  <div className="p-6 text-center">Loading tasks...</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task ID</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {tasks.map((task: any) => (
                          <tr key={task.id} className="hover:bg-gray-50">
                            <td 
                              className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 cursor-pointer hover:underline"
                              onClick={() => navigate(`/task/${task.id}`)}
                            >
                              {task.task_id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{task.title}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {task.assigned_to_profile?.full_name || 'Unassigned'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {task.customer_profile?.full_name || 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge className={getStatusColor(task.current_status)}>
                                {task.current_status}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'N/A'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 space-x-2">
                              <button 
                                className="text-gray-400 hover:text-gray-600"
                                onClick={() => navigate(`/task/${task.id}`)}
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button 
                                className="text-gray-400 hover:text-gray-600"
                                onClick={() => navigate(`/task/${task.id}?edit=true`)}
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button 
                                className="text-gray-400 hover:text-red-600"
                                onClick={() => {
                                  if (window.confirm('Are you sure you want to delete this task?')) {
                                    handleDeleteTask(task.id);
                                  }
                                }}
                              >
                                <Trash className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {tasks.length === 0 && (
                          <tr>
                            <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                              No tasks found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
              <Button
                variant="outline"
                onClick={() => setActiveTab('overview')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Overview</span>
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map(user => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.id}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.role}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={getStatusColor(user.status)}>
                              {user.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 space-x-2">
                            <button className="text-gray-400 hover:text-gray-600">
                              <Eye className="h-4 w-4" />
                            </button>
                            <button className="text-gray-400 hover:text-gray-600">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-gray-400 hover:text-gray-600">
                              <Trash className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leave" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Leave Management</h2>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={fetchLeaveRequests}
                  disabled={leaveLoading}
                  className="flex items-center space-x-2"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>{leaveLoading ? 'Loading...' : 'Refresh'}</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveTab('overview')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Overview</span>
                </Button>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-0">
                {leaveLoading ? (
                  <div className="p-6 text-center">Loading leave requests...</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Application ID</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee ID</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Leave Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {leaveRequests.map((request: any) => (
                          <tr key={request.application_id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{request.application_id}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.employee_id}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.leave_types?.type_name || 'N/A'}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.start_date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.end_date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.total_days}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 max-w-xs truncate" title={request.reason}>{request.reason}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge className={getStatusColor(request.status)}>
                                <span className="capitalize">{request.status}</span>
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {new Date(request.applied_date).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 space-x-2">
                              {request.status === 'pending' && (
                                <>
                                  <button 
                                    className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-50"
                                    onClick={() => handleLeaveAction(request.application_id, 'approved')}
                                    title="Approve"
                                  >
                                    <CheckCircle className="h-4 w-4" />
                                  </button>
                                  <button 
                                    className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50"
                                    onClick={() => handleLeaveAction(request.application_id, 'rejected')}
                                    title="Reject"
                                  >
                                    <XCircle className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                              {request.status !== 'pending' && (
                                <span className="text-gray-400 text-xs">
                                  {request.status === 'approved' ? 'Approved' : 'Rejected'}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                        {leaveRequests.length === 0 && (
                          <tr>
                            <td colSpan={10} className="px-6 py-4 text-center text-gray-500">
                              No leave requests found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Case Reports</h2>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={fetchReports}
                  disabled={reportsLoading}
                  className="flex items-center space-x-2"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>{reportsLoading ? 'Loading...' : 'Refresh Reports'}</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveTab('overview')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Overview</span>
                </Button>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-0">
                {reportsLoading ? (
                  <div className="p-6 text-center">Loading reports...</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report ID</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {reports.map((report: any, index: number) => (
                          <tr key={report.update_id || index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                              {report.case_id}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate" title={report.progress_description}>
                              {report.progress_description}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {report.update_date}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDownloadReport(report)}
                                className="flex items-center space-x-2"
                              >
                                <FileText className="h-4 w-4" />
                                <span>Download</span>
                              </Button>
                            </td>
                          </tr>
                        ))}
                        {reports.length === 0 && (
                          <tr>
                            <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                              No reports found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">System Settings</h2>
              <Button
                variant="outline"
                onClick={() => setActiveTab('overview')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Overview</span>
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">System Name</label>
                  <Input defaultValue="Claim Recovery System" className="max-w-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Admin Email</label>
                  <Input defaultValue="admin@example.com" className="max-w-md" />
                </div>
                <Button className="bg-gray-900 hover:bg-gray-800">Update Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
