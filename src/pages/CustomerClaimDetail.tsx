import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Shield, FileText, User, Calendar, Phone, Mail, MapPin, DollarSign, Clock, CheckCircle, AlertCircle, XCircle, MessageCircle } from 'lucide-react';

interface CustomerClaimDetail {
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
  submissionDate: string;
  lastUpdated: string;
  assignedAgent: string;
  agentEmail: string;
  agentPhone: string;
  caseValue: number;
  description: string;
  documentsSubmitted: string[];
  currentStage: string;
  nextMilestone: string;
  estimatedCompletion: string;
}

const CustomerClaimDetail = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [claim, setClaim] = useState<CustomerClaimDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data for customer claim details
  const mockClaimDetails: { [key: string]: CustomerClaimDetail } = {
    'CLM-001': {
      id: 'CLM-001',
      caseId: 'CLM-001',
      customerName: 'John Doe',
      customerEmail: 'john.doe@email.com',
      customerPhone: '+91 9876543210',
      customerAddress: '123 Main Street, Mumbai, Maharashtra 400001',
      caseType: 'Health Insurance Claim',
      insuranceCompany: 'Star Health Insurance',
      policyNumber: 'STAR-2024-001234',
      claimAmount: 50000,
      status: 'in-progress',
      submissionDate: '2024-06-10',
      lastUpdated: '2024-06-18',
      assignedAgent: 'John Employee',
      agentEmail: 'john.employee@expertclaims.com',
      agentPhone: '+91 9876543211',
      caseValue: 50000,
      description: 'Hospitalization claim for appendectomy surgery. Patient was admitted for 5 days and underwent successful surgery.',
      documentsSubmitted: ['Hospital Discharge Summary', 'Medical Bills', 'Prescription Records', 'Insurance Policy Document'],
      currentStage: 'Documents Under Review',
      nextMilestone: 'Claim Approval',
      estimatedCompletion: '2024-07-15'
    },
    'CLM-002': {
      id: 'CLM-002',
      caseId: 'CLM-002',
      customerName: 'John Doe',
      customerEmail: 'john.doe@email.com',
      customerPhone: '+91 9876543210',
      customerAddress: '123 Main Street, Mumbai, Maharashtra 400001',
      caseType: 'Car Insurance Claim',
      insuranceCompany: 'Bajaj Allianz',
      policyNumber: 'BAJAJ-2024-005678',
      claimAmount: 25000,
      status: 'pending',
      submissionDate: '2024-06-12',
      lastUpdated: '2024-06-17',
      assignedAgent: 'Jane Worker',
      agentEmail: 'jane.worker@expertclaims.com',
      agentPhone: '+91 9876543212',
      caseValue: 25000,
      description: 'Vehicle damage claim due to accident. Car was damaged in a collision and requires repair work.',
      documentsSubmitted: ['FIR Copy', 'Vehicle Registration', 'Driving License', 'Repair Estimates'],
      currentStage: 'Initial Assessment',
      nextMilestone: 'Document Verification',
      estimatedCompletion: '2024-07-20'
    },
    'CLM-003': {
      id: 'CLM-003',
      caseId: 'CLM-003',
      customerName: 'John Doe',
      customerEmail: 'john.doe@email.com',
      customerPhone: '+91 9876543210',
      customerAddress: '123 Main Street, Mumbai, Maharashtra 400001',
      caseType: 'Life Insurance Claim',
      insuranceCompany: 'HDFC Life',
      policyNumber: 'HDFC-2024-003456',
      claimAmount: 100000,
      status: 'completed',
      submissionDate: '2024-06-05',
      lastUpdated: '2024-06-15',
      assignedAgent: 'Mike Senior',
      agentEmail: 'mike.senior@expertclaims.com',
      agentPhone: '+91 9876543213',
      caseValue: 100000,
      description: 'Life insurance claim settlement. Policyholder passed away due to natural causes.',
      documentsSubmitted: ['Death Certificate', 'Policy Document', 'Nominee Details', 'Medical Records'],
      currentStage: 'Claim Settled',
      nextMilestone: 'Payment Processed',
      estimatedCompletion: '2024-06-15'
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
              <Button onClick={() => navigate('/customer-portal')} className="bg-primary-500 hover:bg-primary-600">
                Back to Portal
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
                onClick={() => navigate('/customer-portal')}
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
                <p className="text-xs text-white/80 font-medium">{claim.caseId} • {claim.caseType}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => navigate('/customer-portal')}
                className="border-2 border-blue-200 hover:border-blue-300 text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 rounded-xl transition-all duration-300"
              >
                Back to Portal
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
                    <label className="text-sm font-medium text-gray-500">Submission Date</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.submissionDate}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-gray-900 mt-1">{claim.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Assigned Agent Information */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <User className="h-5 w-5 text-primary-500" />
                  <span>Your Assigned Agent</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Agent Name</label>
                    <p className="text-lg font-semibold text-gray-900">{claim.assignedAgent}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <p className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{claim.agentEmail}</span>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <p className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{claim.agentPhone}</span>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Contact Agent</label>
                    <Button className="w-full bg-primary-500 hover:bg-primary-600 text-white">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documents Submitted */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-primary-500" />
                  <span>Documents Submitted</span>
                </CardTitle>
                <CardDescription>Documents you have provided for this claim</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {claim.documentsSubmitted.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <FileText className="h-5 w-5 text-primary-500" />
                      <span className="text-gray-900 font-medium">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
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
                  <label className="text-sm font-medium text-gray-500">Estimated Completion</label>
                  <p className="text-lg font-semibold text-gray-900">{claim.estimatedCompletion}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Updated</label>
                  <p className="text-lg font-semibold text-gray-900">{claim.lastUpdated}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full border-2 border-gray-300 hover:border-primary-500 rounded-xl transition-all duration-300"
                  onClick={() => navigate('/customer-portal')}
                >
                  Back to Portal
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-2 border-gray-300 hover:border-primary-500 rounded-xl transition-all duration-300"
                  onClick={() => window.print()}
                >
                  Print Details
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerClaimDetail;
