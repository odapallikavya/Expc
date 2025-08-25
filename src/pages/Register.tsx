
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Simple hash function for password
const hashPassword = (password: string): string => {
  // This is a simple hash - in production, use a proper hashing library
  let hash = 0;
  if (password.length === 0) return hash.toString();
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return `$2b$10$${Math.abs(hash).toString(36)}`;
};

// Static roles interface
interface Role {
  id: string;
  name: string;
  display_name: string;
  description: string;
  permissions: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Static roles data
const staticRoles: Role[] = [
  { id: 'role_001', name: 'employee', display_name: 'Employee', description: 'Regular employee', permissions: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'role_002', name: 'admin', display_name: 'Admin', description: 'Administrator', permissions: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'role_003', name: 'partner', display_name: 'Partner', description: 'External partner', permissions: [], is_active: true, created_at: '', updated_at: '' },
  { id: 'role_004', name: 'customer', display_name: 'Customer', description: 'Customer', permissions: [], is_active: true, created_at: '', updated_at: '' }
];

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    mobile: '',
    first_name: '',
    last_name: '',
    gender: '',
    age: '',
    username: '',
    role: '',
    address: '',
    emergency_contact: '',
    employment_status: '',
    joining_date: '',
    designation: '',
    department: '',
    manager_name: '',
    work_phonenumber: '',
    pan_number: '',
    aadhar_number: '',
    customer_type: '',
    company_name: '',
    source: '',
    communication_preferences: '',
    language_preference: '',
    notes: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [roles] = useState<Role[]>(staticRoles);
  const [isLoadingRoles] = useState(false);
  const navigate = useNavigate();



  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    if (!formData.email || !formData.password || !formData.first_name || !formData.last_name || !formData.username || !formData.role) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      console.log('Creating user with data:', formData);
      
      // Get session details for headers
      const sessionStr = localStorage.getItem('expertclaims_session');
      let sessionId = '';
      let jwtToken = '';

      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        sessionId = session.sessionId || '';
        jwtToken = session.jwtToken || '';
      }

      // Get user details for created_by and updated_by
      const userDetailsStr = localStorage.getItem('expertclaims_user_details');
      let currentUserId = 1; // Default fallback

      if (userDetailsStr) {
        const userDetails = JSON.parse(userDetailsStr);
        currentUserId = userDetails.userid || userDetails.id || 1;
      }

      // Prepare API payload based on role
      let apiPayload: any = {
        username: formData.username,
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        mobile_number: formData.mobile,
        password_hash: hashPassword(formData.password), // Hash the password before sending
        role: formData.role,
        status: "active",
        two_factor_enabled: true,
        mobile_verified: true,
        email_verified: true,
        last_login: new Date().toISOString(),
        created_by: currentUserId,
        created_time: new Date().toISOString(),
        updated_by: currentUserId,
        updated_time: new Date().toISOString(),
        deleted_flag: false
      };

      // Add role-specific information
      if (formData.role === 'employee') {
        apiPayload.employee_information = {
          employment_status: formData.employment_status || "Active",
          joining_date: formData.joining_date || new Date().toISOString().split('T')[0],
          designation: formData.designation || "",
          department: formData.department || "",
          manager_name: formData.manager_name || "",
          work_phone_number: formData.work_phonenumber || "",
          pan_number: formData.pan_number || "",
          aadhar_number: formData.aadhar_number || ""
        };
      } else if (formData.role === 'customer') {
        apiPayload.customer_information = {
          customer_type: formData.customer_type || "Individual",
          source: formData.source || "Direct",
          communication_preferences: formData.communication_preferences || "Email",
          language_preference: formData.language_preference || "English",
          contact_number: formData.mobile || "",
          company_name: formData.company_name || "",
          notes: formData.notes || ""
        };
      }

      console.log('Calling create user API with payload:', apiPayload);
      
      const response = await fetch('https://n8n.srv952553.hstgr.cloud/webhook/043d9d36-db23-466d-a791-104c94fba4ab', {
        method: 'POST',
        headers: {
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDkwNjc4NiwiZXhwIjoyMDcwNDgyNzg2fQ.EeSnf_51c6VYPoUphbHC_HU9eU47ybFjDAtYa8oBbws',
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDkwNjc4NiwiZXhwIjoyMDcwNDgyNzg2fQ.EeSnf_51c6VYPoUphbHC_HU9eU47ybFjDAtYa8oBbws`,
          'session_id': sessionId || '211b694f-495c-4b44-b8ad-68559589267d',
          'jwt_token': jwtToken || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6IiBhZG1pbkBleGFtcGxlLmNvbSIsInBhc3N3b3JkIjoiYWRtaW4xMjMiLCJpYXQiOjE3NTUxNzM4MDB9.hAzLoa_XBoVwJFl5vASaX617UAJLYQLjIc9kaxXwJyA',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(apiPayload)
      });

      if (response.status === 200) {
        const result = await response.json();
        console.log('User creation result:', result);
        
        toast({
          title: "Registration Successful",
          description: "User created successfully",
        });
        
        // Navigate to login page
        navigate('/login');
      } else {
        const errorResult = await response.json().catch(() => ({}));
        console.error('User creation failed:', errorResult);
        
        toast({
          title: "Error",
          description: errorResult.message || "Failed to create user",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg rounded-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-6">
            <CardTitle className="text-2xl font-bold">Create New User</CardTitle>
            <Button variant="ghost" onClick={() => navigate('/admin-dashboard')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </CardHeader>
          <CardDescription className="px-6 pb-4 text-gray-500">
            Fill in the details below to create a new user account.
          </CardDescription>
          <CardContent className="space-y-6">
            {/* Basic Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first_name">First Name *</Label>
                  <Input
                    id="first_name"
                    value={formData.first_name}
                    onChange={(e) => handleInputChange('first_name', e.target.value)}
                    placeholder="Enter first name"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="last_name">Last Name *</Label>
                  <Input
                    id="last_name"
                    value={formData.last_name}
                    onChange={(e) => handleInputChange('last_name', e.target.value)}
                    placeholder="Enter last name"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter email address"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="password">Password *</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="Enter password"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="username">Username *</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="Enter username"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="role">Role *</Label>
                  <Select 
                    value={formData.role} 
                    onValueChange={(value) => handleInputChange('role', value)}
                    disabled={isLoadingRoles}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={isLoadingRoles ? "Loading roles..." : "Select role"} />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoadingRoles ? (
                        <SelectItem value="" disabled>Loading roles...</SelectItem>
                      ) : (
                        staticRoles.map(role => (
                          <SelectItem key={role.id} value={role.name}>
                            {role.display_name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <Input
                    id="mobile"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange('mobile', e.target.value)}
                    placeholder="Enter mobile number"
                  />
                </div>

                <div>
                  <Label htmlFor="emergency_contact">Emergency Contact</Label>
                  <Input
                    id="emergency_contact"
                    value={formData.emergency_contact}
                    onChange={(e) => handleInputChange('emergency_contact', e.target.value)}
                    placeholder="Enter emergency contact"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    placeholder="Enter age"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter address"
                />
              </div>
            </div>

            {/* Employee Information Section - Only show when role is employee */}
            {formData.role === 'employee' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Employee Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="employment_status">Employment Status</Label>
                    <Select value={formData.employment_status} onValueChange={(value) => handleInputChange('employment_status', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employment status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full Time</SelectItem>
                        <SelectItem value="part-time">Part Time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="intern">Intern</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="joining_date">Joining Date</Label>
                    <Input
                      id="joining_date"
                      type="date"
                      value={formData.joining_date}
                      onChange={(e) => handleInputChange('joining_date', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="designation">Designation</Label>
                    <Input
                      id="designation"
                      value={formData.designation}
                      onChange={(e) => handleInputChange('designation', e.target.value)}
                      placeholder="Enter designation"
                    />
                  </div>

                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Input
                      id="department"
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      placeholder="Enter department"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="manager_name">Manager Name</Label>
                    <Input
                      id="manager_name"
                      value={formData.manager_name}
                      onChange={(e) => handleInputChange('manager_name', e.target.value)}
                      placeholder="Enter manager name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="work_phonenumber">Work Phone Number</Label>
                    <Input
                      id="work_phonenumber"
                      value={formData.work_phonenumber}
                      onChange={(e) => handleInputChange('work_phonenumber', e.target.value)}
                      placeholder="Enter work phone number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pan_number">PAN Number</Label>
                    <Input
                      id="pan_number"
                      value={formData.pan_number}
                      onChange={(e) => handleInputChange('pan_number', e.target.value)}
                      placeholder="Enter PAN number"
                    />
                  </div>

                  <div>
                    <Label htmlFor="aadhar_number">Aadhar Number</Label>
                    <Input
                      id="aadhar_number"
                      value={formData.aadhar_number}
                      onChange={(e) => handleInputChange('aadhar_number', e.target.value)}
                      placeholder="Enter Aadhar number"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Customer Information Section - Only show when role is customer */}
            {formData.role === 'customer' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Customer Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="customer_type">Customer Type</Label>
                    <Select value={formData.customer_type} onValueChange={(value) => handleInputChange('customer_type', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select customer type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">Individual</SelectItem>
                        <SelectItem value="corporate">Corporate</SelectItem>
                        <SelectItem value="enterprise">Enterprise</SelectItem>
                        <SelectItem value="government">Government</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.customer_type === 'corporate' && (
                    <div>
                      <Label htmlFor="company_name">Company Name</Label>
                      <Input
                        id="company_name"
                        value={formData.company_name}
                        onChange={(e) => handleInputChange('company_name', e.target.value)}
                        placeholder="Enter company name"
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="source">Source</Label>
                    <Select value={formData.source} onValueChange={(value) => handleInputChange('source', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="referral">Referral</SelectItem>
                        <SelectItem value="social-media">Social Media</SelectItem>
                        <SelectItem value="advertisement">Advertisement</SelectItem>
                        <SelectItem value="direct">Direct Contact</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="communication_preferences">Communication Preferences</Label>
                    <Select value={formData.communication_preferences} onValueChange={(value) => handleInputChange('communication_preferences', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select communication preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="postal">Postal Mail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="language_preference">Language Preference</Label>
                    <Select value={formData.language_preference} onValueChange={(value) => handleInputChange('language_preference', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select language preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="spanish">Spanish</SelectItem>
                        <SelectItem value="french">French</SelectItem>
                        <SelectItem value="german">German</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Input
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Enter any additional notes"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-4 pt-6">
              <Button 
                variant="outline" 
                onClick={() => navigate('/admin-dashboard')}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleRegister} 
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Create User'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;
