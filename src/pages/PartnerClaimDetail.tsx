import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Shield, FileText, User, Calendar, Phone, Mail, MapPin, DollarSign, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface ClaimDetail {
  id: string;
  caseId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  caseType: string;
  insuranceCompany: string;
  policyNumber: string;
  claimAmount: number;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  referralDate: string;
  lastUpdated: string;
  estimatedBonus: number;
  bonusStatus: 'pending' | 'approved' | 'paid' | 'rejected';
  paymentDate?: string;
  caseValue: number;
  description: string;
  documentsSubmitted: string[];
  currentStage: string;
  nextMilestone: string;
}

const PartnerClaimDetail = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [claim, setClaim] = useState<ClaimDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data for partner claim details
  const mockClaimDetails: { [key: string]: ClaimDetail } = {
    'CLM-2024-001': {
      id: 'ref-001',
      caseId: 'CLM-2024-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+91 9876543210',
      customerAddress: '123 Main Street, Mumbai, Maharashtra 400001',
      caseType: 'Health Insurance Claim',
      insuranceCompany: 'Star Health Insurance',
      policyNumber: 'STAR-2024-001234',
      claimAmount: 150000,
      status: 'completed',
      referralDate: '2024-01-15',
      lastUpdated: '2024-03-20',
      estimatedBonus: 2500,
      bonusStatus: 'paid',
      paymentDate: '2024-03-25',
      caseValue: 150000,
      description: 'Hospitalization claim for appendectomy surgery. Patient was admitted for 5 days and underwent successful surgery.',
      documentsSubmitted: ['Hospital Discharge Summary', 'Medical Bills', 'Prescription Records', 'Insurance Policy Document'],
      currentStage: 'Claim Settled',
      nextMilestone: 'Bonus Payment Completed'
    },
    'CLM-2024-002': {
      id: 'ref-002',
      caseId: 'CLM-2024-002',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      customerPhone: '+91 9876543211',
      customerAddress: '456 Park Avenue, Delhi, Delhi 110001',
      caseType: 'Vehicle Insurance Claim',
      insuranceCompany: 'Bajaj Allianz',
      policyNumber: 'BAJAJ-2024-005678',
      claimAmount: 85000,
      status: 'in-progress',
      referralDate: '2024-02-10',
      lastUpdated: '2024-03-18',
      estimatedBonus: 1800,
      bonusStatus: 'approved',
      caseValue: 85000,
      description: 'Vehicle damage claim due to accident. Car was damaged in a collision and requires repair work.',
      documentsSubmitted: ['FIR Copy', 'Vehicle Registration', 'Driving License', 'Repair Estimates'],
      currentStage: 'Documents Under Review',
      nextMilestone: 'Claim Approval'
    },
    'CLM-2024-003': {
      id: 'ref-003',
      caseId: 'CLM-2024-003',
      customerName: 'Michael Brown',
      customerEmail: 'michael.b@email.com',
      customerPhone: '+91 9876543212',
      customerAddress: '789 Lake Road, Bangalore, Karnataka 560001',
      caseType: 'Property Insurance Claim',
      insuranceCompany: 'ICICI Lombard',
      policyNumber: 'ICICI-2024-009012',
      claimAmount: 250000,
      status: 'pending',
      referralDate: '2024-03-05',
      lastUpdated: '2024-03-15',
      estimatedBonus: 3200,
      bonusStatus: 'pending',
      caseValue: 250000,
      description: 'Property damage claim due to fire incident. House suffered damage to kitchen and living area.',
      documentsSubmitted: ['Fire Department Report', 'Property Documents', 'Damage Assessment Report'],
      currentStage: 'Initial Assessment',
      nextMilestone: 'Document Verification'
    },
    'CLM-2024-004': {
      id: 'ref-004',
      caseId: 'CLM-2024-004',
      customerName: 'Emily Davis',
      customerEmail: 'emily.d@email.com',
      customerPhone: '+91 9876543213',
      customerAddress: '321 Garden Street, Chennai, Tamil Nadu 600001',
      caseType: 'Life Insurance Claim',
      insuranceCompany: 'HDFC Life',
      policyNumber: 'HDFC-2024-003456',
      claimAmount: 500000,
      status: 'completed',
      referralDate: '2024-01-20',
      lastUpdated: '2024-03-10',
      estimatedBonus: 4500,
      bonusStatus: 'paid',
      paymentDate: '2024-03-15',
      caseValue: 500000,
      description: 'Life insurance claim settlement. Policyholder passed away due to natural causes.',
      documentsSubmitted: ['Death Certificate', 'Policy Document', 'Nominee Details', 'Medical Records'],
      currentStage: 'Claim Settled',
      nextMilestone: 'Bonus Payment Completed'
    },
    'CLM-2024-005': {
      id: 'ref-005',
      caseId: 'CLM-2024-005',
      customerName: 'David Wilson',
      customerEmail: 'david.w@email.com',
      customerPhone: '+91 9876543214',
      customerAddress: '654 Beach Road, Goa, Goa 403001',
      caseType: 'Travel Insurance Claim',
      insuranceCompany: 'Reliance General',
      policyNumber: 'REL-2024-007890',
      claimAmount: 25000,
      status: 'cancelled',
      referralDate: '2024-02-25',
      lastUpdated: '2024-03-12',
      estimatedBonus: 800,
      bonusStatus: 'rejected',
      caseValue: 25000,
      description: 'Travel insurance claim for trip cancellation. Trip was cancelled due to personal reasons.',
      documentsSubmitted: ['Travel Itinerary', 'Cancellation Receipts', 'Policy Document'],
      currentStage: 'Claim Rejected',
      nextMilestone: 'Case Closed'
    }
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      if (taskId && mockClaimDetails[taskId]) {
        setClaim(mockClaimDetails[taskId]);
      }
      setLoading(false);
    }, 1000);
  }, [taskId]);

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'in-progress': return <Clock className="h-5 w-5 text-blue-600" />;
      case 'pending': return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'cancelled': return <XCircle className="h-5 w-5 text-red-600" />;
      default: return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded"></div>
                ))}
              </div>
              <div className="space-y-4">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="h-24 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!claim) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-none shadow-xl bg-white">
            <CardContent className="p-8 text-center">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Claim Not Found</h2>
              <p className="text-gray-600 mb-6">The claim you're looking for doesn't exist or you don't have access to it.</p>
              <Button onClick={() => navigate('/partner-dashboard')} className="bg-primary-500 hover:bg-primary-600">
                Back to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-primary-500 backdrop-blur-md shadow-sm border-b border-primary-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                onClick={() => navigate('/partner-dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                <ArrowLeft className="h-5 w-5 text-white/80" />
              </Button>
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Claim Details
                </h1>
                <p className="text-xs text-white/80 font-medium">{claim.caseId} • {claim.customerName}</p>
              </div>
            </div>
                         <div className="flex items-center space-x-4">
               <Button 
                 variant="outline" 
                 onClick={() => navigate('/partner-dashboard')}
                 className="border-2 border-blue-200 hover:border-blue-300 text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 rounded-xl transition-all duration-300"
               >
                 Back to Dashboard
               </Button>
               <Badge className={`${getStatusColor(claim.status)} px-4 py-2 rounded-full font-medium flex items-center space-x-2`}>
                 {getStatusIcon(claim.status)}
                 <span className="capitalize">{claim.status}</span>
               </Badge>
             </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Claim Overview */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-primary-500" />
                  <span>Claim Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Case ID</label>
                    <p className="text-lg font-semibold text-gray-900 font-mono">{claim.caseId}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Case Type</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.caseType}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Insurance Company</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.insuranceCompany}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Policy Number</label>
                    <p className="text-lg font-semibold text-gray-900 font-mono">{claim.policyNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Claim Amount</label>
                    <p className="text-lg font-semibold text-green-600">₹{claim.claimAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Referral Date</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.referralDate}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-gray-900 mt-1">{claim.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Customer Information */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <User className="h-5 w-5 text-primary-500" />
                  <span>Customer Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Customer Name</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.customerName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <p className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{claim.customerEmail}</span>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <p className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{claim.customerPhone}</span>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Address</label>
                    <p className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span>{claim.customerAddress}</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Referral Bonus Status */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  <span>Referral Bonus</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Estimated Bonus</label>
                  <p className="text-2xl font-bold text-green-600">₹{claim.estimatedBonus.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Bonus Status</label>
                  <Badge className={`${getBonusStatusColor(claim.bonusStatus)} px-3 py-1 rounded-full font-medium mt-1`}>
                    {claim.bonusStatus}
                  </Badge>
                </div>
                {claim.paymentDate && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Payment Date</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.paymentDate}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Case Progress */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-900">Case Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Current Stage</label>
                  <p className="text-lg font-semibold text-gray-900">{claim.currentStage}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Next Milestone</label>
                  <p className="text-lg font-semibold text-primary-600">{claim.nextMilestone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Updated</label>
                  <p className="text-lg font-semibold text-gray-900">{claim.lastUpdated}</p>
                </div>
              </CardContent>
            </Card>

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerClaimDetail;
