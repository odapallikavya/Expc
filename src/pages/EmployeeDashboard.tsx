import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, User, FileText, LogOut, CheckCircle, Clock, AlertCircle, Shield, Edit } from 'lucide-react';

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [dashboardStats, setDashboardStats] = useState({
    totalTasks: 0,
    Newtask: 0,
    reviewCounts: 0,
    awaitingCounts: 0,
    completedCounts: 0,
    cancelledCounts: 0
  });
  const [loading, setLoading] = useState(true);

  // Mock current employee ID - in a real app, this would come from auth context
  const currentEmployeeId = 'emp-001';

  // Fetch dashboard data from API
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Get user ID from localStorage or use default
      const userDetailsStr = localStorage.getItem('expertclaims_user_details');
      let userId = 1; // Default fallback

      if (userDetailsStr) {
        const userDetails = JSON.parse(userDetailsStr);
        userId = userDetails.userid || userDetails.id || 1;
      }

      console.log('Fetching employee dashboard data for user:', userId);
      
      const response = await fetch(`https://n8n.srv952553.hstgr.cloud/webhook/getemployedashboard?user_id=${userId}`, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
          'content-type': 'application/json',
          'session_id': '0276776c-99fa-4b79-a5a2-70f3a428a0c7',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o',
          'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o'
        }
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Employee dashboard data:', result);
        
        if (Array.isArray(result) && result.length > 0) {
          setDashboardStats(result[0]);
        } else if (result.totalTasks !== undefined) {
          setDashboardStats(result);
        } else {
          console.error('API returned unexpected format:', result);
        }
      } else {
        console.error('Failed to fetch dashboard data:', response.status);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch dashboard data on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Mock data - filtered by current employee
  const allMockTasks = [
    {
      id: 'CLM-001',
      name: 'Health Insurance Claim Review',
      customer: 'John Doe',
      mobile: '+91 9876543210',
      status: 'pending',
      assignedDate: '2024-06-15',
      lastUpdated: '2024-06-18',
      assignedTo: 'emp-001'
    },
    {
      id: 'CLM-002',
      name: 'Car Insurance Claim Appeal',
      customer: 'Jane Smith',
      mobile: '+91 9876543211',
      status: 'review',
      assignedDate: '2024-06-14',
      lastUpdated: '2024-06-17',
      assignedTo: 'emp-001'
    },
    {
      id: 'CLM-003',
      name: 'Life Insurance Benefit Claim',
      customer: 'Bob Johnson',
      mobile: '+91 9876543212',
      status: 'new',
      assignedDate: '2024-06-19',
      lastUpdated: '2024-06-19',
      assignedTo: 'emp-001'
    },
    {
      id: 'CLM-004',
      name: 'Property Insurance Assessment',
      customer: 'Alice Brown',
      mobile: '+91 9876543213',
      status: 'approval',
      assignedDate: '2024-06-13',
      lastUpdated: '2024-06-16',
      assignedTo: 'emp-002'
    },
    {
      id: 'CLM-005',
      name: 'Travel Insurance Claim',
      customer: 'Charlie Wilson',
      mobile: '+91 9876543214',
      status: 'completed',
      assignedDate: '2024-06-10',
      lastUpdated: '2024-06-15',
      assignedTo: 'emp-001'
    },
    {
      id: 'CLM-006',
      name: 'Home Insurance Claim',
      customer: 'David Lee',
      mobile: '+91 9876543215',
      status: 'completed',
      assignedDate: '2024-06-08',
      lastUpdated: '2024-06-12',
      assignedTo: 'emp-001'
    }
  ];

  // Filter tasks for current employee only
  const mockTasks = allMockTasks.filter(task => task.assignedTo === currentEmployeeId);

  // Use API data for task stats
  const taskStats = {
    new: dashboardStats.Newtask,
    pending: dashboardStats.awaitingCounts,
    review: dashboardStats.reviewCounts,
    approval: dashboardStats.cancelledCounts,
    completed: dashboardStats.completedCounts
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'review': return 'bg-orange-100 text-orange-800';
      case 'approval': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredTasks = mockTasks.filter(task =>
    task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mock data
  const hrPolicies = [
    {
      title: "Code of Conduct",
      content: "All employees are expected to maintain the highest standards of professional conduct, including respect for colleagues, clients, and company property."
    },
    {
      title: "Work from Home Policy",
      content: "Employees may work from home up to 3 days per week with prior approval from their manager. All remote work must maintain productivity standards."
    },
    {
      title: "Leave Policy",
      content: "Annual leave: 21 days per year. Sick leave: 10 days per year. Maternity/Paternity leave as per local regulations. All leave requires advance approval."
    },
    {
      title: "Expense Reimbursement Policy",
      content: "Business expenses will be reimbursed upon submission of valid receipts within 30 days. Pre-approval required for expenses over $500."
    },
    {
      title: "Performance Review Process",
      content: "Annual performance reviews conducted in Q4. Mid-year check-ins in Q2. Goals set at beginning of each year with quarterly progress reviews."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Modern Header */}
      <header className="bg-primary-500 backdrop-blur-md shadow-sm border-b border-primary-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Employee Dashboard
                </h1>
                <p className="text-xs text-white/80 font-medium">Welcome back, Employee</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Profile Picture */}
              <Button
                variant="ghost"
                onClick={() => navigate('/employee-personal-info')}
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                  JS
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-white">John Smith</p>
                  <p className="text-xs text-white/80">Claims Processor</p>
                </div>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/login')}
                className="flex items-center space-x-2 border-2 border-gray-300 hover:border-primary-500 rounded-xl transition-all duration-300"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h2>
          <p className="text-gray-600 mb-6">Thursday, June 19, 2025</p>
          
          {/* Quick Stats - Now showing only current employee's tasks */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/task-management?status=new')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-400/10 to-blue-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl mb-3 shadow-lg">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {loading ? '...' : taskStats.new}
                  </div>
                  <div className="text-sm font-medium text-gray-700">New Tasks</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-yellow-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/task-management?status=pending')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl mb-3 shadow-lg">
                    <AlertCircle className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {loading ? '...' : taskStats.pending}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Pending Tasks</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-orange-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/task-management?status=review')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-orange-400/10 to-orange-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl mb-3 shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {loading ? '...' : taskStats.review}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Under Review</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-purple-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/task-management?status=approval')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-400/10 to-purple-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl mb-3 shadow-lg">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {loading ? '...' : taskStats.approval}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Cancelled Counts</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-emerald-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/task-management?status=completed')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-400/10 to-emerald-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl mb-3 shadow-lg">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {loading ? '...' : taskStats.completed}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Completed</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6 animate-slide-up">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm shadow-lg rounded-xl p-1">
            <TabsTrigger value="overview" className="rounded-lg font-semibold">Overview</TabsTrigger>
            <TabsTrigger value="tasks" className="rounded-lg font-semibold">Task Management</TabsTrigger>
            <TabsTrigger value="hr" className="rounded-lg font-semibold">HR</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Quick Actions</CardTitle>
                <CardDescription className="text-gray-600">Get started with your daily tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button 
                    onClick={() => navigate('/task-management')} 
                    className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
                  >
                    View Tasks
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => navigate('/new-task')}
                    className="border-2 border-gray-300 hover:border-primary-500 px-6 py-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    Create New Task
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tasks" className="space-y-4">
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-emerald-50/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Your Task List</CardTitle>
                <CardDescription className="text-gray-600">
                  Manage and track your assigned tasks
                </CardDescription>
                <div className="flex items-center space-x-2 mt-4">
                  <div className="relative">
                    <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <Input
                      placeholder="Search by name, mobile, or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 max-w-sm border-2 border-gray-200 rounded-xl focus:border-primary-500 transition-all duration-300"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left p-4 font-semibold text-gray-700">Task Name</th>
                        <th className="text-left p-4 font-semibold text-gray-700">ID</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Customer</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Mobile</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Assigned</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTasks.map(task => (
                        <tr key={task.id} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors duration-200">
                          <td className="p-4 font-medium text-gray-900">{task.name}</td>
                          <td className="p-4">
                            <button
                              onClick={() => navigate(`/task/${task.id}`)}
                              className="font-mono text-sm text-blue-600 hover:text-blue-800 hover:underline cursor-pointer transition-colors duration-200"
                            >
                              {task.id}
                            </button>
                          </td>
                          <td className="p-4 text-gray-700">{task.customer}</td>
                          <td className="p-4 text-gray-600">{task.mobile}</td>
                          <td className="p-4">
                            <Badge className={`${getStatusColor(task.status)} px-3 py-1 rounded-full font-medium`}>
                              {task.status}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm text-gray-600">{task.assignedDate}</td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => navigate(`/task/${task.id}`)}
                                className="border-2 border-gray-300 hover:border-primary-500 rounded-lg transition-all duration-300"
                              >
                                View
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => navigate(`/task/${task.id}?edit=true`)}
                                className="border-2 border-gray-300 hover:border-primary-500 rounded-lg transition-all duration-300 flex items-center space-x-1"
                              >
                                <Edit className="h-3 w-3" />
                                <span>Edit</span>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hr" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <Card 
                className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-emerald-50/30 backdrop-blur-sm cursor-pointer"
                onClick={() => navigate('/payslips-compensation')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                    <FileText className="h-5 w-5 text-emerald-600" />
                    <span>Payslips & Compensation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Download your monthly payslips</p>
                  <Button variant="outline" className="border-2 border-gray-300 hover:border-emerald-500 rounded-xl transition-all duration-300">
                    View Payslips
                  </Button>
                </CardContent>
              </Card>
              <Card 
                className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm cursor-pointer"
                onClick={() => navigate('/leave-management')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <span>Leave Management</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Apply for leave and view history</p>
                  <Button variant="outline" className="border-2 border-gray-300 hover:border-blue-500 rounded-xl transition-all duration-300">
                    Manage Leave
                  </Button>
                </CardContent>
              </Card>
            </div>
            
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-purple-50/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">HR Policies</CardTitle>
                <CardDescription className="text-gray-600">
                  View company policies and guidelines
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full space-y-2">
                  {hrPolicies.map((policy, index) => (
                    <AccordionItem key={index} value={`policy-${index}`} className="border border-gray-200 rounded-xl px-4">
                      <AccordionTrigger className="font-semibold text-gray-900 hover:no-underline">{policy.title}</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-gray-700 leading-relaxed">{policy.content}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
