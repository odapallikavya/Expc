
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Plus, X, Upload, FileText, ArrowLeft } from 'lucide-react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { Database } from '@/integrations/supabase/types';
import { useAuth } from '@/contexts/AuthContext';

type TaskStatus = Database['public']['Enums']['task_status'];
type TicketStage = Database['public']['Enums']['ticket_stage'];
type TaskPriority = Database['public']['Enums']['task_priority'];

interface Stakeholder {
  id: string;
  name: string;
  contact: string;
  contact_email: string;
  role: string;
  notes: string;
}

interface Comment {
  id: string;
  text: string;
  isInternal: boolean;
}



interface User {
  id: string;
  full_name: string;
  email: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
}

// Case type and document mapping
const caseTypeDocumentMap: {[key: string]: string[]} = {
  'health-insurance': ['Medical Certificates', 'Hospital Bills', 'Prescription Documents', 'Diagnostic Reports', 'Claim Forms'],
  'life-insurance': ['Death Certificate', 'Policy Documents', 'Medical Reports', 'Nominee Documents', 'Claim Forms'],
  'motor-insurance': ['Vehicle Registration', 'Insurance Certificate', 'Driving License', 'Accident Report', 'Repair Estimates'],
  'commercial-insurance': ['Business Documents', 'Insurance Policy', 'Claim Forms', 'Damage Assessment', 'Financial Records']
};

const NewTask = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    task_summary: '',
    priority: 'medium' as TaskPriority,
    ticket_stage: 'analysis' as TicketStage,
    current_status: 'new' as TaskStatus,
    due_date: '',
    assigned_to: '',
    customer_id: '',
    reviewer_id: '',
    approver_id: '',
    estimatedDuration: '',
    caseType: '',
    selectedDocuments: [] as string[],
  });
  const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
  const [newStakeholder, setNewStakeholder] = useState({ name: '', contact: '', contact_email: '', role: '', notes: '' });
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState({ text: '', isInternal: false });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [createCustomerOpen, setCreateCustomerOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState<{
    first_name: string;
    last_name: string;
    email: string;
    mobile: string;
    emergency_contact: string;
    gender: string;
    age: string;
    address: string;
    customer_type: string;
    source: string;
    partner: string;
    communication_preference: string;
    language_preference: string;
    notes: string;
  }>({
    first_name: '',
    last_name: '',
    email: '',
    mobile: '',
    emergency_contact: '',
    gender: '',
    age: '',
    address: '',
    customer_type: '',
    source: '',
    partner: '',
    communication_preference: '',
    language_preference: '',
    notes: ''
  });
  const mockPartners = [
    { id: 'p1', name: 'Acme Insurance' },
    { id: 'p2', name: 'Global Brokers' },
    { id: 'p3', name: 'Sunrise Associates' }
  ];
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [documentUploads, setDocumentUploads] = useState<{[key: string]: {file: File | null}}>({});
  const [documentTypes, setDocumentTypes] = useState<{[key: string]: string}>({});
  const [customDocumentNames, setCustomDocumentNames] = useState<{[key: string]: string}>({});
  const navigate = useNavigate();
  const location = useLocation();
  const { session, userDetails } = useAuth();

  // Determine the appropriate dashboard based on user role
  const getDashboardRoute = () => {
    const referrer = document.referrer;
    
    // Check if we came from admin dashboard
    if (referrer.includes('/admin-dashboard') || 
        location.state?.from === 'admin-dashboard') {
      return '/admin-dashboard';
    }
    
    // Check user role from session or user details
    const userRole = session?.userRole || userDetails?.role;
    
    if (userRole === 'admin') {
      return '/admin-dashboard';
    } else if (userRole === 'employee') {
      return '/employee-dashboard';
    }
    
    // Default to employee dashboard if role is not clear
    return '/employee-dashboard';
  };

  useEffect(() => {
    fetchCurrentUser();
    fetchUsers();
  }, []);

  const fetchCurrentUser = async () => {
    // For now, we'll use the first admin/employee user as the current user
    // In a real app, this would come from authentication
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .in('role', ['admin', 'employee'])
      .limit(1);
    
    if (error) {
      console.error('Error fetching current user:', error);
      toast({
        title: "Error",
        description: "Failed to get current user",
        variant: "destructive",
      });
    } else if (data && data.length > 0) {
      setCurrentUserId(data[0].id);
    }
  };

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, email')
      .in('role', ['admin', 'employee']);
    
    if (error) {
      console.error('Error fetching users:', error);
    } else {
      setUsers(data || []);
    }
  };

  const handleCreateCustomer = async () => {
    try {
      const fullName = `${newCustomer.first_name} ${newCustomer.last_name}`.trim();
      if (!newCustomer.first_name.trim() || !newCustomer.last_name.trim() || !newCustomer.email.trim()) {
        toast({ title: 'Error', description: 'Customer name and email are required', variant: 'destructive' });
        return;
      }
      const { data, error } = await supabase
        .from('profiles')
        .insert({ full_name: fullName, email: newCustomer.email, role: 'customer' })
        .select('id, full_name, email')
        .single();
      if (error) {
        console.error('Error creating customer:', error);
        toast({ title: 'Error', description: 'Failed to create customer', variant: 'destructive' });
        return;
      }
      setFormData(prev => ({ ...prev, customer_id: data.id }));
      setCreateCustomerOpen(false);
      toast({ title: 'Customer created', description: `${data.full_name} (${data.email})` });
    } catch (err) {
      console.error('Unexpected error creating customer:', err);
      toast({ title: 'Error', description: 'Unexpected error creating customer', variant: 'destructive' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCaseTypeChange = (caseType: string) => {
    setFormData(prev => ({ 
      ...prev, 
      caseType: caseType,
      selectedDocuments: [] // Reset selected documents when case type changes
    }));
    setDocumentUploads({}); // Reset document uploads
  };

  const handleDocumentSelection = (documentName: string, isSelected: boolean) => {
    setFormData(prev => ({
      ...prev,
      selectedDocuments: isSelected 
        ? [...prev.selectedDocuments, documentName]
        : prev.selectedDocuments.filter(doc => doc !== documentName)
    }));
  };

  const handleDocumentUpload = (documentName: string, file: File | null) => {
    setDocumentUploads(prev => ({
      ...prev,
      [documentName]: {
        ...prev[documentName],
        file: file
      }
    }));
  };

  const handleDocumentTypeChange = (documentName: string, documentType: string) => {
    setDocumentTypes(prev => ({
      ...prev,
      [documentName]: documentType
    }));
    
    // Reset custom document name if not "Other"
    if (documentType !== 'Other') {
      setCustomDocumentNames(prev => {
        const newState = { ...prev };
        delete newState[documentName];
        return newState;
      });
    }
  };

  const handleCustomDocumentNameChange = (documentName: string, customName: string) => {
    setCustomDocumentNames(prev => ({
      ...prev,
      [documentName]: customName
    }));
  };

  const handleDateChange = (date: Date | undefined) => {
    setFormData(prev => ({ ...prev, due_date: date ? date.toISOString().split('T')[0] : '' }));
  };

  const addStakeholder = () => {
    if (newStakeholder.name.trim() && newStakeholder.contact.trim() && newStakeholder.role.trim()) {
      setStakeholders(prev => [...prev, { ...newStakeholder, id: Date.now().toString() }]);
      setNewStakeholder({ name: '', contact: '', contact_email: '', role: '', notes: '' });
    }
  };

  const removeStakeholder = (id: string) => {
    setStakeholders(prev => prev.filter(stakeholder => stakeholder.id !== id));
  };

  const addComment = () => {
    if (newComment.text.trim()) {
      setComments(prev => [...prev, { ...newComment, id: Date.now().toString() }]);
      setNewComment({ text: '', isInternal: false });
    }
  };

  const removeComment = (id: string) => {
    setComments(prev => prev.filter(comment => comment.id !== id));
  };



  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      if (!formData.task_summary.trim()) {
        toast({
          title: "Error",
          description: "Task summary is required",
          variant: "destructive",
        });
        return;
      }

      if (!currentUserId) {
        toast({
          title: "Error",
          description: "User not authenticated",
          variant: "destructive",
        });
        return;
      }

      // Generate a task ID first
      const { data: taskIdData, error: taskIdError } = await supabase
        .rpc('generate_task_id');

      if (taskIdError) {
        console.error('Error generating task ID:', taskIdError);
        toast({
          title: "Error",
          description: "Failed to generate task ID",
          variant: "destructive",
        });
        return;
      }

      console.log('Generated task ID:', taskIdData);

      // Create the task with all fields
      const { data: taskData, error: taskError } = await supabase
        .from('tasks')
        .insert({
          task_id: taskIdData,
          title: formData.title,
          task_summary: formData.task_summary,
          description: formData.description,
          priority: formData.priority,
          due_date: formData.due_date ? new Date(formData.due_date).toISOString() : null,
          assigned_to: formData.assigned_to || null,

          customer_id: formData.customer_id || null,
          reviewer_id: formData.reviewer_id || null,
          approver_id: formData.approver_id || null,
          ticket_stage: formData.ticket_stage,
          current_status: formData.current_status,
          estimated_efforts: formData.estimatedDuration ? parseFloat(formData.estimatedDuration) : null,
          case_type: formData.caseType || null,
          selected_documents: formData.selectedDocuments.length > 0 ? formData.selectedDocuments : null,
          created_by: currentUserId,
        })
        .select()
        .single();

      if (taskError) {
        console.error('Error creating task:', taskError);
        toast({
          title: "Error",
          description: "Failed to create task",
          variant: "destructive",
        });
        return;
      }

      console.log('Task created successfully:', taskData);

      // Add stakeholders if any
      if (stakeholders.length > 0) {
        const stakeholderInserts = stakeholders.map(stakeholder => ({
          task_id: taskData.id,
          stakeholder_name: stakeholder.name,
          contact: stakeholder.contact,
          contact_email: stakeholder.contact_email,
          role: stakeholder.role,
          notes: stakeholder.notes,
        }));

        const { error: stakeholderError } = await supabase
          .from('task_stakeholders')
          .insert(stakeholderInserts);

        if (stakeholderError) {
          console.error('Error adding stakeholders:', stakeholderError);
          toast({
            title: "Warning",
            description: "Task created but failed to add some stakeholders",
            variant: "destructive",
          });
        }
      }

      // Add comments if any
      if (comments.length > 0) {
        const commentInserts = comments.map(comment => ({
          task_id: taskData.id,
          comment_text: comment.text,
          is_internal: comment.isInternal,
          created_by: currentUserId,
        }));

        const { error: commentError } = await supabase
          .from('task_comments')
          .insert(commentInserts);

        if (commentError) {
          console.error('Error adding comments:', commentError);
          toast({
            title: "Warning",
            description: "Task created but failed to add some comments",
            variant: "destructive",
          });
        }
      }

      

      // Upload document files if any
      if (Object.keys(documentUploads).length > 0) {
        for (const [documentName, uploadInfo] of Object.entries(documentUploads)) {
          if (uploadInfo.file) {
            try {
              const fileExt = uploadInfo.file.name.split('.').pop();
              const fileName = `${taskData.id}/${Date.now()}-${documentName}.${fileExt}`;

              const { error: uploadError } = await supabase.storage
                .from('task-documents')
                .upload(fileName, uploadInfo.file);

              if (uploadError) {
                console.error('Error uploading document file:', uploadError);
                continue;
              }

              // Note: Document metadata can be stored in task metadata or a separate table
              console.log(`Document ${documentName} uploaded successfully for task ${taskData.id}`);
            } catch (error) {
              console.error('Error processing document upload:', error);
            }
          }
        }
      }

      toast({
        title: "Success",
        description: `Task "${taskData.task_id}" created successfully`,
      });

      // Navigate to the task details page
      navigate(`/task/${taskData.id}`);

    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-500 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg rounded-lg bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-6">
            <CardTitle className="text-2xl font-bold">Create New Task</CardTitle>
            <Button onClick={() => navigate(getDashboardRoute())}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </CardHeader>
          <CardDescription className="px-6 pb-4 text-gray-500">
            Fill in the details below to create a new task.
          </CardDescription>
          <CardContent className="space-y-6">
            {/* Basic Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="summary">Task Summary *</Label>
                  <Input
                    type="text"
                    id="task_summary"
                    name="task_summary"
                    value={formData.task_summary}
                    onChange={handleInputChange}
                    placeholder="Enter a brief summary of the task"
                  />
                </div>

              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter a detailed description of the task"
                  rows={4}
                />
              </div>
            </div>

            {/* Case Type & Document Selection Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Case Type & Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Case Type *</Label>
                  <Select value={formData.caseType} onValueChange={handleCaseTypeChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select case type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="health-insurance">Health Insurance</SelectItem>
                      <SelectItem value="life-insurance">Life Insurance</SelectItem>
                      <SelectItem value="motor-insurance">Motor Insurance</SelectItem>
                      <SelectItem value="commercial-insurance">Commercial Insurance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {formData.caseType && (
                <div>
                  <Label>Document List *</Label>
                  <div className="space-y-2">
                    {caseTypeDocumentMap[formData.caseType]?.map((documentName) => (
                      <div key={documentName} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={documentName}
                          checked={formData.selectedDocuments.includes(documentName)}
                          onChange={(e) => handleDocumentSelection(documentName, e.target.checked)}
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor={documentName} className="text-sm font-normal cursor-pointer">
                          {documentName}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Assignment Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Assignment & Review</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Assigned To</Label>
                  <Select value={formData.assigned_to} onValueChange={(value) => handleSelectChange('assigned_to', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select assignee" />
                    </SelectTrigger>
                    <SelectContent>
                      {users.map(user => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.full_name} ({user.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Customer</Label>
                  <div className="flex items-center space-x-3">
                    {formData.customer_id ? (
                      <Badge className="rounded-full">Selected</Badge>
                    ) : (
                      <span className="text-sm text-gray-500">No customer selected</span>
                    )}
                    <Dialog open={createCustomerOpen} onOpenChange={setCreateCustomerOpen}>
                      <DialogTrigger asChild>
                        <Button type="button">Create New Customer</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-4xl w-[96vw] p-0">
                        <DialogHeader>
                          <DialogTitle className="px-4 sm:px-6 pt-4">Create New Customer</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6 py-4 px-4 sm:px-6 max-h-[75vh] overflow-y-auto">
                          <div className="rounded-lg border bg-white p-4 sm:p-5 shadow-sm">
                            <h4 className="text-lg font-semibold mb-4">Basic Information</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              <div>
                                <Label>First Name *</Label>
                                <Input value={newCustomer.first_name} onChange={(e) => setNewCustomer({ ...newCustomer, first_name: e.target.value })} placeholder="Enter first name" />
                              </div>
                              <div>
                                <Label>Last Name *</Label>
                                <Input value={newCustomer.last_name} onChange={(e) => setNewCustomer({ ...newCustomer, last_name: e.target.value })} placeholder="Enter last name" />
                              </div>
                              <div>
                                <Label>Email Address *</Label>
                                <Input type="email" value={newCustomer.email} onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })} placeholder="customer@example.com" />
                              </div>
                              <div>
                                <Label>Mobile Number</Label>
                                <Input value={newCustomer.mobile} onChange={(e) => setNewCustomer({ ...newCustomer, mobile: e.target.value })} placeholder="Enter mobile number" />
                              </div>
                              <div>
                                <Label>Emergency Contact</Label>
                                <Input value={newCustomer.emergency_contact} onChange={(e) => setNewCustomer({ ...newCustomer, emergency_contact: e.target.value })} placeholder="Enter emergency contact" />
                              </div>
                              <div>
                                <Label>Gender</Label>
                                <Select value={newCustomer.gender} onValueChange={(v) => setNewCustomer({ ...newCustomer, gender: v })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select gender" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label>Age</Label>
                                <Input value={newCustomer.age} onChange={(e) => setNewCustomer({ ...newCustomer, age: e.target.value })} placeholder="Enter age" />
                              </div>
                            </div>
                            <div className="mt-4">
                              <Label>Address</Label>
                              <Input value={newCustomer.address} onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })} placeholder="Enter address" />
                            </div>
                          </div>
                          <div className="rounded-lg border bg-white p-4 sm:p-5 shadow-sm">
                            <h4 className="text-lg font-semibold mb-4">Customer Information</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              <div>
                                <Label>Customer Type</Label>
                                <Select value={newCustomer.customer_type} onValueChange={(v) => setNewCustomer({ ...newCustomer, customer_type: v })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select customer type" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Individual">Individual</SelectItem>
                                    <SelectItem value="Corporate">Corporate</SelectItem>
                                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                                    <SelectItem value="Government">Government</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label>Communication Preferences</Label>
                                <Select value={newCustomer.communication_preference} onValueChange={(v) => setNewCustomer({ ...newCustomer, communication_preference: v })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select communication preference" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Email">Email</SelectItem>
                                    <SelectItem value="Phone">Phone</SelectItem>
                                    <SelectItem value="SMS">SMS</SelectItem>
                                    <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                                    <SelectItem value="Postal Mail">Postal Mail</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label>Source</Label>
                                <Select value={newCustomer.source} onValueChange={(v) => setNewCustomer({ ...newCustomer, source: v, partner: v === 'Referral' ? newCustomer.partner : '' })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select source" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Website">Website</SelectItem>
                                    <SelectItem value="Referral">Referral</SelectItem>
                                    <SelectItem value="Social Media">Social Media</SelectItem>
                                    <SelectItem value="Advertisement">Advertisement</SelectItem>
                                    <SelectItem value="Direct Contact">Direct Contact</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              {newCustomer.source === 'Referral' && (
                                <div>
                                  <Label>Partner</Label>
                                  <Select value={newCustomer.partner} onValueChange={(v) => setNewCustomer({ ...newCustomer, partner: v })}>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select partner" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {mockPartners.map(p => (
                                        <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              )}
                              <div>
                                <Label>Language Preference</Label>
                                <Select value={newCustomer.language_preference} onValueChange={(v) => setNewCustomer({ ...newCustomer, language_preference: v })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select language preference" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="English">English</SelectItem>
                                    <SelectItem value="Hindi">Hindi</SelectItem>
                                    <SelectItem value="Spanish">Spanish</SelectItem>
                                    <SelectItem value="French">French</SelectItem>
                                    <SelectItem value="German">German</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="mt-4">
                              <Label>Notes</Label>
                              <Textarea value={newCustomer.notes} onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })} placeholder="Any additional notes" rows={4} />
                            </div>
                          </div>
                        </div>
                        <DialogFooter className="px-4 sm:px-6 pb-4">
                          <Button variant="outline" onClick={() => setCreateCustomerOpen(false)}>Cancel</Button>
                          <Button onClick={handleCreateCustomer}>Create Customer</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                {formData.ticket_stage === 'review' && (
                  <div>
                    <Label>Reviewer</Label>
                    <Select value={formData.reviewer_id} onValueChange={(value) => handleSelectChange('reviewer_id', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select reviewer" />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map(user => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.full_name} ({user.email})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                {formData.ticket_stage === 'approval' && (
                  <div>
                    <Label>Approver</Label>
                    <Select value={formData.approver_id} onValueChange={(value) => handleSelectChange('approver_id', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select approver" />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map(user => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.full_name} ({user.email})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>

            {/* Priority & Status Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Priority & Status</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label>Priority</Label>
                  <Select value={formData.priority} onValueChange={(value) => handleSelectChange('priority', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">low</SelectItem>
                      <SelectItem value="medium">medium</SelectItem>
                      <SelectItem value="high">high</SelectItem>
                      <SelectItem value="critical">critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Ticket Stage</Label>
                  <Select value={formData.ticket_stage} onValueChange={(value) => handleSelectChange('ticket_stage', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="analysis">analysis</SelectItem>
                      <SelectItem value="processing">processing</SelectItem>
                      <SelectItem value="review">review</SelectItem>
                      <SelectItem value="resolved">resolved</SelectItem>
                      <SelectItem value="closed">closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                
              </div>
              <div>
                <Label>Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !formData.due_date && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.due_date ? format(new Date(formData.due_date), 'PPP') : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={formData.due_date ? new Date(formData.due_date) : undefined} onSelect={handleDateChange} disabled={false} />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {formData.caseType === 'commercial-insurance' && (
              <div className="space-y-2">
                <Label>Stakeholders</Label>
                <div className="space-y-2">
                  {stakeholders.map(stakeholder => (
                    <Badge key={stakeholder.id} variant="secondary" className="flex items-center justify-between w-full rounded-full">
                      {stakeholder.name} - {stakeholder.role} ({stakeholder.contact})
                      {stakeholder.contact_email && ` | ${stakeholder.contact_email}`}
                      {stakeholder.notes && ` | Notes: ${stakeholder.notes}`}
                      <Button variant="ghost" size="sm" className="rounded-full hover:bg-gray-200" onClick={() => removeStakeholder(stakeholder.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </Badge>
                  ))}
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="text"
                      placeholder="Name"
                      value={newStakeholder.name}
                      onChange={e => setNewStakeholder({ ...newStakeholder, name: e.target.value })}
                    />
                    <Input
                      type="text"
                      placeholder="Contact"
                      value={newStakeholder.contact}
                      onChange={e => setNewStakeholder({ ...newStakeholder, contact: e.target.value })}
                    />
                    <Input
                      type="email"
                      placeholder="Contact Email"
                      value={newStakeholder.contact_email}
                      onChange={e => setNewStakeholder({ ...newStakeholder, contact_email: e.target.value })}
                    />
                    <Input
                      type="text"
                      placeholder="Role"
                      value={newStakeholder.role}
                      onChange={e => setNewStakeholder({ ...newStakeholder, role: e.target.value })}
                    />
                  </div>
                  <Textarea
                    placeholder="Notes (optional)"
                    value={newStakeholder.notes}
                    onChange={e => setNewStakeholder({ ...newStakeholder, notes: e.target.value })}
                    rows={2}
                  />
                  <Button size="sm" className="w-full" onClick={addStakeholder}>
                    Add Stakeholder <Plus className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Comments</Label>
              <div className="space-y-2">
                {comments.map(comment => (
                  <Badge key={comment.id} variant="outline" className="flex items-center justify-between w-full rounded-full">
                    {comment.text} {comment.isInternal && <>(Internal)</>}
                    <Button variant="ghost" size="sm" className="rounded-full hover:bg-gray-200" onClick={() => removeComment(comment.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </Badge>
                ))}
                <Textarea
                  placeholder="Add comment"
                  value={newComment.text}
                  onChange={e => setNewComment({ ...newComment, text: e.target.value })}
                />
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="internal"
                    checked={newComment.isInternal}
                    onChange={() => setNewComment({ ...newComment, isInternal: !newComment.isInternal })}
                  />
                  <Label htmlFor="internal">Internal</Label>
                </div>
                <Button size="sm" className="w-full" onClick={addComment}>
                  Add Comment <Plus className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            

            {/* Document Uploads Section */}
            {formData.selectedDocuments.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold border-b pb-2">Document Uploads</h3>
                {formData.selectedDocuments.map((documentName) => (
                  <div key={documentName} className="space-y-4 p-4 border rounded-lg bg-gray-50">
                    <h4 className="text-md font-semibold">{documentName}</h4>
                    <div>
                      <Label htmlFor={`upload-${documentName}`}>Upload {documentName} *</Label>
                      <div className="flex items-center space-x-4 mt-2">
                        <Input 
                          type="file" 
                          id={`upload-${documentName}`} 
                          className="hidden" 
                          onChange={(e) => handleDocumentUpload(documentName, e.target.files?.[0] || null)}
                          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        />
                        <Label 
                          htmlFor={`upload-${documentName}`} 
                          className="cursor-pointer py-2 px-4 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200"
                        >
                          <Upload className="mr-2 h-4 w-4 inline-block" />
                          <span>Choose File</span>
                        </Label>
                        <span className="text-sm text-gray-500">
                          {documentUploads[documentName]?.file ? documentUploads[documentName].file?.name : 'No file selected'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 5MB)</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Button className="w-full" onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  Creating Task...
                </>
              ) : (
                <>
                  Create Task
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NewTask;

