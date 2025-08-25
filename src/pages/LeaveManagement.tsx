import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, Clock, CheckCircle, XCircle, X, Eye, User, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const LeaveManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showLeaveDetails, setShowLeaveDetails] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for all employee leave applications
  const mockAllLeaves = [
    {
      id: 'LEAVE-001',
      employeeName: 'John Smith',
      employeeId: 'EMP001',
      type: 'Annual Leave',
      startDate: '2024-07-01',
      endDate: '2024-07-05',
      days: 5,
      reason: 'Family vacation to Goa. Need to attend my sister\'s wedding and spend quality time with family. This is a pre-planned trip that has been discussed with my team lead.',
      status: 'pending',
      appliedDate: '2024-06-15',
      approvedBy: null,
      employeeEmail: 'john.smith@company.com',
      department: 'IT Department',
      contactNumber: '+91 98765 43210',
      emergencyContact: 'Sarah Smith (+91 98765 43211)',
      
    },
    {
      id: 'LEAVE-002',
      employeeName: 'Sarah Johnson',
      employeeId: 'EMP002',
      type: 'Sick Leave',
      startDate: '2024-06-20',
      endDate: '2024-06-21',
      days: 2,
      reason: 'Medical appointment for dental surgery. Doctor has advised complete rest for 2 days after the procedure. I have attached the medical certificate from Dr. Kumar.',
      status: 'pending',
      appliedDate: '2024-06-18',
      approvedBy: null,
      employeeEmail: 'sarah.johnson@company.com',
      department: 'HR Department',
      contactNumber: '+91 98765 43212',
      emergencyContact: 'Mike Johnson (+91 98765 43213)',
      
    },
    {
      id: 'LEAVE-003',
      employeeName: 'Mike Wilson',
      employeeId: 'EMP003',
      type: 'Personal Leave',
      startDate: '2024-05-15',
      endDate: '2024-05-15',
      days: 1,
      reason: 'Personal matters - need to attend to urgent family business. This is a confidential matter that requires my immediate attention.',
      status: 'rejected',
      appliedDate: '2024-05-10',
      approvedBy: 'Admin User',
      employeeEmail: 'mike.wilson@company.com',
      department: 'Finance Department',
      contactNumber: '+91 98765 43214',
      emergencyContact: 'Lisa Wilson (+91 98765 43215)',
      
    },
    {
      id: 'LEAVE-004',
      employeeName: 'Emily Davis',
      employeeId: 'EMP004',
      type: 'Maternity Leave',
      startDate: '2024-08-01',
      endDate: '2024-11-30',
      days: 90,
      reason: 'Maternity leave as per company policy. Expected delivery date is August 15th. I have attached the medical certificate from my gynecologist confirming the pregnancy and expected delivery date.',
      status: 'approved',
      appliedDate: '2024-06-01',
      approvedBy: 'Admin User',
      employeeEmail: 'emily.davis@company.com',
      department: 'Marketing Department',
      contactNumber: '+91 98765 43216',
      emergencyContact: 'David Davis (+91 98765 43217)',
      
    },
    {
      id: 'LEAVE-005',
      employeeName: 'Alex Brown',
      employeeId: 'EMP005',
      type: 'Emergency Leave',
      startDate: '2024-06-25',
      endDate: '2024-06-26',
      days: 2,
      reason: 'Emergency leave due to sudden illness of my mother. She has been admitted to the hospital and requires immediate care. I need to be with her during this critical time.',
      status: 'pending',
      appliedDate: '2024-06-24',
      approvedBy: null,
      employeeEmail: 'alex.brown@company.com',
      department: 'Operations Department',
      contactNumber: '+91 98765 43218',
      emergencyContact: 'Maria Brown (+91 98765 43219)',
      
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleViewLeave = (leave: any) => {
    setSelectedLeave(leave);
    setShowLeaveDetails(true);
  };

  const handleApproveLeave = async (leaveId: string) => {
    setIsProcessing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Leave Approved",
        description: "The leave application has been approved successfully.",
      });
      
      setShowLeaveDetails(false);
      setSelectedLeave(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve leave application.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRejectLeave = async (leaveId: string) => {
    setIsProcessing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Leave Rejected",
        description: "The leave application has been rejected.",
      });
      
      setShowLeaveDetails(false);
      setSelectedLeave(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject leave application.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredLeaves = mockAllLeaves.filter(leave => {
    const matchesStatus = filterStatus === 'all' || leave.status === filterStatus;
    const matchesSearch = leave.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         leave.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         leave.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pendingLeaves = mockAllLeaves.filter(leave => leave.status === 'pending');
  const approvedLeaves = mockAllLeaves.filter(leave => leave.status === 'approved');
  const rejectedLeaves = mockAllLeaves.filter(leave => leave.status === 'rejected');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-primary-500 backdrop-blur-md shadow-sm border-b border-primary-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2 border-2 border-gray-300 hover:border-primary-500 rounded-xl transition-all duration-300"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Leave Management
                </h1>
                <p className="text-sm text-white/80 font-medium">Review and manage employee leave applications</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900">{mockAllLeaves.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-yellow-50/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">{pendingLeaves.length}</p>
                </div>
                <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-green-50/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Approved</p>
                  <p className="text-2xl font-bold text-gray-900">{approvedLeaves.length}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-red-50/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rejected</p>
                  <p className="text-2xl font-bold text-gray-900">{rejectedLeaves.length}</p>
                </div>
                <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search by employee name, ID, or leave type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-md"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('all')}
              size="sm"
            >
              All
            </Button>
            <Button
              variant={filterStatus === 'pending' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('pending')}
              size="sm"
            >
              Pending
            </Button>
            <Button
              variant={filterStatus === 'approved' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('approved')}
              size="sm"
            >
              Approved
            </Button>
            <Button
              variant={filterStatus === 'rejected' ? 'default' : 'outline'}
              onClick={() => setFilterStatus('rejected')}
              size="sm"
            >
              Rejected
            </Button>
          </div>
        </div>

        {/* Leave Applications Table */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Leave Applications</CardTitle>
            <CardDescription className="text-gray-600">Review and manage all employee leave applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredLeaves.map((leave) => (
                <div key={leave.id} className="p-6 border border-gray-200 rounded-xl hover:bg-blue-50/50 transition-colors duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{leave.employeeName}</h3>
                          <p className="text-sm text-gray-600">{leave.employeeId} • {leave.department}</p>
                        </div>
                        <Badge className={`${getStatusColor(leave.status)} px-3 py-1 rounded-full font-medium flex items-center space-x-1`}>
                          {getStatusIcon(leave.status)}
                          <span className="capitalize">{leave.status}</span>
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div>
                          <span className="font-medium">Leave Type:</span> {leave.type}
                        </div>
                        <div>
                          <span className="font-medium">Duration:</span> {leave.startDate} to {leave.endDate}
                        </div>
                        <div>
                          <span className="font-medium">Days:</span> {leave.days}
                        </div>
                        <div>
                          <span className="font-medium">Applied:</span> {leave.appliedDate}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Reason:</span> {leave.reason.length > 100 ? `${leave.reason.substring(0, 100)}...` : leave.reason}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewLeave(leave)}
                        className="flex items-center space-x-1"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View Details</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredLeaves.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No leave applications found matching your criteria.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Leave Details Modal */}
        <Dialog open={showLeaveDetails} onOpenChange={setShowLeaveDetails}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                <Calendar className="h-6 w-6 text-primary-600" />
                <span>Leave Application Details</span>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Review the complete leave application details before making a decision.
              </DialogDescription>
            </DialogHeader>
            
            {selectedLeave && (
              <div className="space-y-6 mt-6">
                {/* Employee Information */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-900 mb-3">Employee Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-blue-700 font-medium">Name:</span>
                      <span className="ml-2 text-blue-600">{selectedLeave.employeeName}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Employee ID:</span>
                      <span className="ml-2 text-blue-600">{selectedLeave.employeeId}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Department:</span>
                      <span className="ml-2 text-blue-600">{selectedLeave.department}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Email:</span>
                      <span className="ml-2 text-blue-600">{selectedLeave.employeeEmail}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Contact:</span>
                      <span className="ml-2 text-blue-600">{selectedLeave.contactNumber}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Emergency Contact:</span>
                      <span className="ml-2 text-blue-600">{selectedLeave.emergencyContact}</span>
                    </div>
                  </div>
                </div>

                {/* Leave Details */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Leave Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-700 font-medium">Leave Type:</span>
                      <span className="ml-2 text-gray-600">{selectedLeave.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-700 font-medium">Duration:</span>
                      <span className="ml-2 text-gray-600">{selectedLeave.startDate} to {selectedLeave.endDate}</span>
                    </div>
                    <div>
                      <span className="text-gray-700 font-medium">Number of Days:</span>
                      <span className="ml-2 text-gray-600">{selectedLeave.days}</span>
                    </div>
                    <div>
                      <span className="text-gray-700 font-medium">Applied Date:</span>
                      <span className="ml-2 text-gray-600">{selectedLeave.appliedDate}</span>
                    </div>
                    <div>
                      <span className="text-gray-700 font-medium">Status:</span>
                      <Badge className={`${getStatusColor(selectedLeave.status)} ml-2`}>
                        {getStatusIcon(selectedLeave.status)}
                        <span className="ml-1 capitalize">{selectedLeave.status}</span>
                      </Badge>
                    </div>
                    {selectedLeave.approvedBy && (
                      <div>
                        <span className="text-gray-700 font-medium">Approved By:</span>
                        <span className="ml-2 text-gray-600">{selectedLeave.approvedBy}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Reason for Leave */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <h4 className="font-semibold text-yellow-900 mb-3">Reason for Leave</h4>
                  <p className="text-sm text-yellow-800 leading-relaxed">{selectedLeave.reason}</p>
                </div>



                {/* Action Buttons */}
                {selectedLeave.status === 'pending' && (
                  <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                    <Button 
                      variant="outline"
                      className="border-2 border-gray-300 hover:border-gray-400 rounded-xl transition-all duration-300"
                      onClick={() => setShowLeaveDetails(false)}
                      disabled={isProcessing}
                    >
                      Cancel
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-2 border-red-300 hover:border-red-400 text-red-600 hover:text-red-700 rounded-xl transition-all duration-300"
                      onClick={() => handleRejectLeave(selectedLeave.id)}
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : 'Reject Leave'}
                    </Button>
                    <Button 
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
                      onClick={() => handleApproveLeave(selectedLeave.id)}
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : 'Approve Leave'}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default LeaveManagement;
