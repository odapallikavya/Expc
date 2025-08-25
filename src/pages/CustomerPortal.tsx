
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Upload, FileText, LogOut, Phone, Shield, TrendingUp, Clock, CheckCircle, Mail, X } from 'lucide-react';
import { AuthService } from '@/services/authService';

const CustomerPortal = () => {
  const navigate = useNavigate();
  const [customerSessionDetails, setCustomerSessionDetails] = useState<any>(null);
  const [showContactPopup, setShowContactPopup] = useState(false);

  // Load customer session details on component mount
  useEffect(() => {
    const sessionDetails = AuthService.getCustomerSessionDetails();
    if (sessionDetails) {
      setCustomerSessionDetails(sessionDetails);
      console.log('Customer session details loaded:', sessionDetails);
    }
  }, []);

  // Mock customer data
  const customerStats = {
    inProgress: 2,
    approved: 1,
    rejected: 0,
    total: 3
  };

  const customerClaims = [
    {
      id: 'CLM-001',
      type: 'Health Insurance',
      agent: 'John Employee',
      status: 'In Progress',
      lastUpdate: '2024-06-18',
      amount: '₹50,000'
    },
    {
      id: 'CLM-002',
      type: 'Car Insurance',
      agent: 'Jane Worker',
      status: 'Under Review',
      lastUpdate: '2024-06-17',
      amount: '₹25,000'
    },
    {
      id: 'CLM-003',
      type: 'Life Insurance',
      agent: 'Mike Senior',
      status: 'Approved',
      lastUpdate: '2024-06-15',
      amount: '₹1,00,000'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'in progress': return 'bg-blue-100 text-blue-800';
      case 'under review': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const contactInfo = {
    email: 'support@expertclaims.com',
    phone: '+91 98765 43210'
  };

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
                  Customer Portal
                </h1>
                <p className="text-xs text-white/80 font-medium">Welcome back, John Doe</p>
              </div>
            </div>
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
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-fade-in">
          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-400/10 to-blue-600/10 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl mb-3 shadow-lg">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-blue-600">{customerStats.inProgress}</div>
                <div className="text-sm text-gray-600 font-medium">In Progress</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-emerald-50/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-400/10 to-emerald-600/10 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl mb-3 shadow-lg">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-green-600">{customerStats.approved}</div>
                <div className="text-sm text-gray-600 font-medium">Approved</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-red-50/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-400/10 to-red-600/10 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-xl mb-3 shadow-lg">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-red-600">{customerStats.rejected}</div>
                <div className="text-sm text-gray-600 font-medium">Rejected</div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-gray-400/10 to-gray-600/10 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl mb-3 shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{customerStats.total}</div>
                <div className="text-sm text-gray-600 font-medium">Total Claims</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* My Claims Table */}
        <Card className="mb-8 border-none shadow-xl bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm animate-slide-up">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">My Claims</CardTitle>
            <CardDescription className="text-gray-600">
              Track the progress of your insurance claim recoveries
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left p-4 font-semibold text-gray-700">Claim ID</th>
                    <th className="text-left p-4 font-semibold text-gray-700">Type</th>
                    <th className="text-left p-4 font-semibold text-gray-700">Assigned Agent</th>
                    <th className="text-left p-4 font-semibold text-gray-700">Amount</th>
                    <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left p-4 font-semibold text-gray-700">Last Update</th>
                    <th className="text-left p-4 font-semibold text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {customerClaims.map(claim => (
                    <tr key={claim.id} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors duration-200">
                      <td className="p-4 font-mono text-sm text-gray-600">{claim.id}</td>
                      <td className="p-4 font-medium text-gray-900">{claim.type}</td>
                      <td className="p-4 text-gray-700">{claim.agent}</td>
                      <td className="p-4 font-medium text-gray-900">{claim.amount}</td>
                      <td className="p-4">
                        <Badge className={`${getStatusColor(claim.status)} px-3 py-1 rounded-full font-medium`}>
                          {claim.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-sm text-gray-600">{claim.lastUpdate}</td>
                      <td className="p-4">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => navigate(`/customer-claim/${claim.id}`)}
                          className="border-2 border-gray-300 hover:border-primary-500 rounded-lg transition-all duration-300"
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Support Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                <Phone className="h-5 w-5 text-blue-600" />
                <span>Contact My Agent</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Need to speak with your assigned agent about your claim?
              </p>
              <Button 
                onClick={() => setShowContactPopup(true)}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Contact Agent
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-emerald-50/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                <Upload className="h-5 w-5 text-green-600" />
                <span>Upload Documents</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Submit additional documents for your claims
              </p>
              <Button 
                onClick={() => navigate('/customer-upload')}
                className="w-full" 
                variant="outline"
              >
                Upload Files
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-purple-50/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-xl font-bold text-gray-900">
                <MessageCircle className="h-5 w-5 text-purple-600" />
                <span>FAQ & Support</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Find answers to common questions
              </p>
              <Button 
                onClick={() => navigate('/customer-faq')}
                className="w-full" 
                variant="outline"
              >
                View FAQ
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-white to-emerald-50/30 backdrop-blur-sm animate-fade-in">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-medium text-gray-900">Claim CLM-001 updated</p>
                  <p className="text-xs text-gray-600">Agent requested additional medical records - 2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-medium text-gray-900">New message from your agent</p>
                  <p className="text-xs text-gray-600">John Employee sent you an update - 1 day ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                    <Upload className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-medium text-gray-900">Documents uploaded successfully</p>
                  <p className="text-xs text-gray-600">Policy documents received - 2 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showContactPopup} onOpenChange={setShowContactPopup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between text-xl font-bold text-gray-900">
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-blue-600" />
                <span>Contact Information</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowContactPopup(false)}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
              <Mail className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <p className="text-gray-600">{contactInfo.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
              <Phone className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">Phone</p>
                <p className="text-gray-600">{contactInfo.phone}</p>
              </div>
            </div>
            <div className="text-center pt-4">
              <Button 
                onClick={() => setShowContactPopup(false)}
                className="w-full bg-primary-500 hover:bg-primary-600"
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CustomerPortal;
