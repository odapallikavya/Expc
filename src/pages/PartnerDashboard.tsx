import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Search, User, FileText, DollarSign, TrendingUp, Shield, LogOut, RefreshCw, Eye, Calendar, Phone, Mail } from 'lucide-react';

interface ReferralCase {
  id: string;
  caseId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  caseType: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  referralDate: string;
  lastUpdated: string;
  estimatedBonus: number;
  bonusStatus: 'pending' | 'approved' | 'paid' | 'rejected';
  paymentDate?: string;
  caseValue: number;
}

const PartnerDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [referralStats, setReferralStats] = useState({
    totalReferrals: 0,
    pendingCases: 0,
    completedCases: 0,
    totalEarned: 0,
    pendingBonus: 0
  });

  // Mock data for partner referrals
  const mockReferrals: ReferralCase[] = [
    {
      id: 'ref-001',
      caseId: 'CLM-2024-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+91 9876543210',
      caseType: 'Health Insurance Claim',
      status: 'completed',
      referralDate: '2024-01-15',
      lastUpdated: '2024-03-20',
      estimatedBonus: 2500,
      bonusStatus: 'paid',
      paymentDate: '2024-03-25',
      caseValue: 150000
    },
    {
      id: 'ref-002',
      caseId: 'CLM-2024-002',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      customerPhone: '+91 9876543211',
      caseType: 'Vehicle Insurance Claim',
      status: 'in-progress',
      referralDate: '2024-02-10',
      lastUpdated: '2024-03-18',
      estimatedBonus: 1800,
      bonusStatus: 'approved',
      caseValue: 85000
    },
    {
      id: 'ref-003',
      caseId: 'CLM-2024-003',
      customerName: 'Michael Brown',
      customerEmail: 'michael.b@email.com',
      customerPhone: '+91 9876543212',
      caseType: 'Property Insurance Claim',
      status: 'pending',
      referralDate: '2024-03-05',
      lastUpdated: '2024-03-15',
      estimatedBonus: 3200,
      bonusStatus: 'pending',
      caseValue: 250000
    },
    {
      id: 'ref-004',
      caseId: 'CLM-2024-004',
      customerName: 'Emily Davis',
      customerEmail: 'emily.d@email.com',
      customerPhone: '+91 9876543213',
      caseType: 'Life Insurance Claim',
      status: 'completed',
      referralDate: '2024-01-20',
      lastUpdated: '2024-03-10',
      estimatedBonus: 4500,
      bonusStatus: 'paid',
      paymentDate: '2024-03-15',
      caseValue: 500000
    },
    {
      id: 'ref-005',
      caseId: 'CLM-2024-005',
      customerName: 'David Wilson',
      customerEmail: 'david.w@email.com',
      customerPhone: '+91 9876543214',
      caseType: 'Travel Insurance Claim',
      status: 'cancelled',
      referralDate: '2024-02-25',
      lastUpdated: '2024-03-12',
      estimatedBonus: 800,
      bonusStatus: 'rejected',
      caseValue: 25000
    }
  ];

  useEffect(() => {
    // Calculate stats from mock data
    const stats = {
      totalReferrals: mockReferrals.length,
      pendingCases: mockReferrals.filter(ref => ref.status === 'pending').length,
      completedCases: mockReferrals.filter(ref => ref.status === 'completed').length,
      totalEarned: mockReferrals.filter(ref => ref.bonusStatus === 'paid').reduce((sum, ref) => sum + ref.estimatedBonus, 0),
      pendingBonus: mockReferrals.filter(ref => ref.bonusStatus === 'approved').reduce((sum, ref) => sum + ref.estimatedBonus, 0)
    };
    setReferralStats(stats);
    setLoading(false);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getBonusStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'paid': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReferrals = mockReferrals.filter(referral =>
    referral.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    referral.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    referral.caseType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fetchDashboardData = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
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
                  Partner Dashboard
                </h1>
                <p className="text-xs text-white/80 font-medium">Referral Management & Bonus Tracking</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Refresh Button */}
              <Button
                variant="outline"
                onClick={fetchDashboardData}
                disabled={loading}
                className="flex items-center space-x-2 border-2 border-gray-300 hover:border-primary-500 rounded-xl transition-all duration-300"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </Button>
              {/* Profile Picture */}
              <Button
                variant="ghost"
                onClick={() => navigate('/partner-personal-info')}
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                  PA
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-white">Partner Agent</p>
                  <p className="text-xs text-white/80">Referral Partner</p>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Partner!</h2>
          <p className="text-gray-600 mb-6">Track your referrals and manage your bonus earnings</p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/partner-referrals?status=all')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-400/10 to-blue-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl mb-3 shadow-lg">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {loading ? '...' : referralStats.totalReferrals}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Total Referrals</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-yellow-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/partner-referrals?status=pending')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl mb-3 shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {loading ? '...' : referralStats.pendingCases}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Pending Cases</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-green-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/partner-referrals?status=completed')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-green-400/10 to-green-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl mb-3 shadow-lg">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {loading ? '...' : referralStats.completedCases}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Completed Cases</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-emerald-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/partner-bonuses?status=paid')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-400/10 to-emerald-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl mb-3 shadow-lg">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-emerald-600 mb-2">
                    ₹{loading ? '...' : referralStats.totalEarned.toLocaleString()}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Total Earned</div>
                </div>
              </CardContent>
            </Card>
            <Card 
              className="border-none shadow-xl card-hover bg-gradient-to-br from-white to-purple-50/50 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/partner-bonuses?status=approved')}
            >
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-400/10 to-purple-600/10 rounded-full -translate-y-8 translate-x-8"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl mb-3 shadow-lg">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    ₹{loading ? '...' : referralStats.pendingBonus.toLocaleString()}
                  </div>
                  <div className="text-sm font-medium text-gray-700">Pending Bonus</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="referrals" className="space-y-6 animate-slide-up">
          <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm shadow-lg rounded-xl p-1">
            <TabsTrigger value="referrals" className="rounded-lg font-semibold">My Referrals</TabsTrigger>
            <TabsTrigger value="bonuses" className="rounded-lg font-semibold">Bonus Tracking</TabsTrigger>
          </TabsList>

          <TabsContent value="referrals" className="space-y-4">
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-emerald-50/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">My Referral Cases</CardTitle>
                <CardDescription className="text-gray-600">
                  Track all the cases you've referred to ExpertClaims
                </CardDescription>
                <div className="flex items-center space-x-2 mt-4">
                  <div className="relative">
                    <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <Input
                      placeholder="Search by customer name, case ID, or type..."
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
                        <th className="text-left p-4 font-semibold text-gray-700">Case ID</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Customer</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Case Type</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Referral Date</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Case Value</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReferrals.map(referral => (
                        <tr key={referral.id} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors duration-200">
                                                     <td className="p-4">
                             <button
                               onClick={() => navigate(`/partner-claim/${referral.caseId}`)}
                               className="font-mono text-sm text-blue-600 hover:text-blue-800 hover:underline cursor-pointer transition-colors duration-200"
                             >
                               {referral.caseId}
                             </button>
                           </td>
                          <td className="p-4">
                            <div>
                              <div className="font-medium text-gray-900">{referral.customerName}</div>
                              <div className="text-sm text-gray-500 flex items-center space-x-2">
                                <Mail className="h-3 w-3" />
                                <span>{referral.customerEmail}</span>
                              </div>
                              <div className="text-sm text-gray-500 flex items-center space-x-2">
                                <Phone className="h-3 w-3" />
                                <span>{referral.customerPhone}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-gray-700">{referral.caseType}</td>
                          <td className="p-4">
                            <Badge className={`${getStatusColor(referral.status)} px-3 py-1 rounded-full font-medium`}>
                              {referral.status}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm text-gray-600">{referral.referralDate}</td>
                          <td className="p-4 text-sm text-gray-600">₹{referral.caseValue.toLocaleString()}</td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                                                             <Button 
                                 size="sm" 
                                 variant="outline"
                                 onClick={() => navigate(`/partner-claim/${referral.caseId}`)}
                                 className="border-2 border-gray-300 hover:border-primary-500 rounded-lg transition-all duration-300"
                               >
                                 <Eye className="h-3 w-3 mr-1" />
                                 View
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

          <TabsContent value="bonuses" className="space-y-4">
            <Card className="border-none shadow-xl bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Bonus Payment Status</CardTitle>
                <CardDescription className="text-gray-600">
                  Track your referral bonus payments and earnings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left p-4 font-semibold text-gray-700">Case ID</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Customer</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Estimated Bonus</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Bonus Status</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Payment Date</th>
                        <th className="text-left p-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReferrals.map(referral => (
                        <tr key={referral.id} className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors duration-200">
                          <td className="p-4">
                            <span className="font-mono text-sm text-gray-900">{referral.caseId}</span>
                          </td>
                          <td className="p-4 text-gray-700">{referral.customerName}</td>
                          <td className="p-4">
                            <span className="font-semibold text-green-600">₹{referral.estimatedBonus.toLocaleString()}</span>
                          </td>
                          <td className="p-4">
                            <Badge className={`${getBonusStatusColor(referral.bonusStatus)} px-3 py-1 rounded-full font-medium`}>
                              {referral.bonusStatus}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm text-gray-600">
                            {referral.paymentDate || 'Pending'}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                                                             <Button 
                                 size="sm" 
                                 variant="outline"
                                 onClick={() => navigate(`/partner-claim/${referral.caseId}`)}
                                 className="border-2 border-gray-300 hover:border-primary-500 rounded-lg transition-all duration-300"
                               >
                                 <Eye className="h-3 w-3 mr-1" />
                                 View Case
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


        </Tabs>
      </div>
    </div>
  );
};

export default PartnerDashboard;
