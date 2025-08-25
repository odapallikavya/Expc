import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Upload, User, FileText, Calendar, Edit, Save, X, Plus, Trash2, Clock, MapPin, Eye } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Database } from '@/integrations/supabase/types';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type TaskStatus = Database['public']['Enums']['task_status'];
type TicketStage = Database['public']['Enums']['ticket_stage'];
type TaskPriority = Database['public']['Enums']['task_priority'];

interface TaskData {
  id: string;
  task_id: string;
  title: string;
  description?: string;
  task_summary?: string;
  current_status: TaskStatus;
  ticket_stage: TicketStage;
  priority: TaskPriority;
  due_date?: string;
  estimated_efforts?: number;
  time_tracked?: number;
  progress_percentage?: number;
  resolution_summary?: string;
  customer_satisfaction_rating?: number;
  reviewer_id?: string;
  approver_id?: string;
  category_id?: string;
  case_type?: string;
  selected_documents?: string[];
  created_at: string;
  updated_at: string;
  assigned_to_profile?: { full_name: string };
  customer_profile?: { full_name: string };
  reviewer_profile?: { full_name: string };
  approver_profile?: { full_name: string };
  category?: { name: string; description?: string };
}

interface Stakeholder {
  id: string;
  stakeholder_name?: string;
  role?: string;
  contact?: string;
  contact_email?: string;
  notes?: string;
  stakeholder_id?: string;
  stakeholder_profile?: { full_name: string };
}

// Case type and document mapping
const caseTypeDocumentMap: {[key: string]: string[]} = {
  'insurance-claim': ['Policy Document', 'Claim Form', 'Medical Reports', 'Police Report', 'Photographs', 'Repair Estimates'],
  'legal-case': ['Court Documents', 'Legal Notices', 'Evidence Files', 'Witness Statements', 'Contract Documents'],
  'property-claim': ['Property Documents', 'Insurance Policy', 'Damage Assessment', 'Repair Quotes', 'Photographs'],
  'vehicle-claim': ['Vehicle Registration', 'Insurance Certificate', 'Driving License', 'Accident Report', 'Repair Estimates'],
  'health-insurance': ['Medical Certificates', 'Hospital Bills', 'Prescription Documents', 'Diagnostic Reports', 'Claim Forms'],
  'life-insurance': ['Death Certificate', 'Policy Documents', 'Medical Reports', 'Nominee Documents', 'Claim Forms']
};

// Mock data that matches the task management pages
const mockTasks = [
  {
    id: 'CLM-001',
    task_id: 'CLM-001',
    title: 'Health Insurance Claim Review',
    description: 'Review and process health insurance claim for medical expenses.',
    task_summary: 'Customer John Doe submitted a health insurance claim for recent medical treatment.',
    current_status: 'pending' as TaskStatus,
    ticket_stage: 'review' as TicketStage,
    priority: 'medium' as TaskPriority,
    due_date: '2024-06-25',
    category_id: 'cat-1',
    reviewer_id: 'rev-1',
    approver_id: 'app-1',
    created_at: '2024-06-15T10:00:00Z',
    updated_at: '2024-06-18T14:30:00Z',
    customer_profile: { full_name: 'John Doe' },
    assigned_to_profile: { full_name: 'Current Employee' },
    reviewer_profile: { full_name: 'Jane Reviewer' },
    approver_profile: { full_name: 'Sarah Manager' },
    category: { name: 'Insurance Claims', description: 'Health and medical insurance claims' }
  },
  {
    id: 'CLM-002',
    task_id: 'CLM-002',
    title: 'Car Insurance Claim Appeal',
    description: 'Handle appeal for previously denied car insurance claim.',
    task_summary: 'Customer Jane Smith is appealing the denial of her car insurance claim.',
    current_status: 'in-progress' as TaskStatus,
    ticket_stage: 'review' as TicketStage,
    priority: 'high' as TaskPriority,
    due_date: '2024-06-20',
    category_id: 'cat-2',
    reviewer_id: 'rev-2',
    approver_id: 'app-2',
    created_at: '2024-06-14T09:00:00Z',
    updated_at: '2024-06-17T16:45:00Z',
    customer_profile: { full_name: 'Jane Smith' },
    assigned_to_profile: { full_name: 'Current Employee' },
    reviewer_profile: { full_name: 'Mike Senior' },
    approver_profile: { full_name: 'David Director' },
    category: { name: 'Vehicle Claims', description: 'Car and vehicle insurance claims' }
  },
  {
    id: 'CLM-003',
    task_id: 'CLM-003',
    title: 'Life Insurance Benefit Claim',
    description: 'Process life insurance benefit claim following beneficiary request.',
    task_summary: 'Beneficiary Bob Johnson has submitted a claim for life insurance benefits.',
    current_status: 'new' as TaskStatus,
    ticket_stage: 'analysis' as TicketStage,
    priority: 'urgent' as TaskPriority,
    due_date: '2024-06-22',
    created_at: '2024-06-19T11:30:00Z',
    updated_at: '2024-06-19T11:30:00Z',
    customer_profile: { full_name: 'Bob Johnson' },
    assigned_to_profile: { full_name: 'Current Employee' }
  },
  {
    id: 'CLM-004',
    task_id: 'CLM-004',
    title: 'Property Insurance Assessment',
    description: 'Assess property damage claim for residential property.',
    task_summary: 'Property damage assessment required for Alice Brown\'s home insurance claim.',
    current_status: 'in-progress' as TaskStatus,
    ticket_stage: 'approval' as TicketStage,
    priority: 'medium' as TaskPriority,
    due_date: '2024-06-21',
    created_at: '2024-06-13T08:15:00Z',
    updated_at: '2024-06-16T13:20:00Z',
    customer_profile: { full_name: 'Alice Brown' },
    assigned_to_profile: { full_name: 'Current Employee' }
  },
  {
    id: 'CLM-005',
    task_id: 'CLM-005',
    title: 'Travel Insurance Claim',
    description: 'Process travel insurance claim for cancelled trip.',
    task_summary: 'Charlie Wilson submitted a claim for cancelled travel insurance.',
    current_status: 'completed' as TaskStatus,
    ticket_stage: 'approval' as TicketStage,
    priority: 'low' as TaskPriority,
    due_date: '2024-06-18',
    created_at: '2024-06-10T12:00:00Z',
    updated_at: '2024-06-15T17:00:00Z',
    customer_profile: { full_name: 'Charlie Wilson' },
    assigned_to_profile: { full_name: 'Current Employee' }
  }
];

const TaskDetail = () => {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editMode, setEditMode] = useState(searchParams.get('edit') === 'true');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [taskData, setTaskData] = useState<TaskData | null>(null);
  const [editedTask, setEditedTask] = useState<Partial<TaskData>>({});
  const [newComment, setNewComment] = useState({ text: '', hours_spent: '' });
  const [comments, setComments] = useState<any[]>([]);
  const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
  const [newStakeholder, setNewStakeholder] = useState({
    name: '',
    role: '',
    contact: '',
    contact_email: '',
    notes: ''
  });
  const [showAddStakeholder, setShowAddStakeholder] = useState(false);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [trackingEvents, setTrackingEvents] = useState<any[]>([]);
  const [addingComment, setAddingComment] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [documentUploads, setDocumentUploads] = useState<{[key: string]: {file: File | null}}>({});
  const [viewingFile, setViewingFile] = useState<any>(null);
  const [showFileViewer, setShowFileViewer] = useState(false);
  const [paymentStages, setPaymentStages] = useState<any[]>([]);

  const reviewers = [
    { id: 'rev1', name: 'Jane Reviewer' },
    { id: 'rev2', name: 'Mike Senior' }
  ];

     const approvers = [
     { id: 'app1', name: 'Sarah Manager' },
     { id: 'app2', name: 'David Director' }
   ];

   // Mock payment stages data
   const mockPaymentStages = [
     {
       id: '1',
       stage: 'Claim Received',
       description: 'Initial claim processing fee',
       amount: 25000.00,
       status: 'paid',
       paidDate: '2024-06-15T10:00:00Z',
       dueDate: '2024-06-20T10:00:00Z'
     },
     {
       id: '2',
       stage: 'Document Review',
       description: 'Document verification and review fee',
       amount: 15000.00,
       status: 'paid',
       paidDate: '2024-06-18T14:30:00Z',
       dueDate: '2024-06-25T10:00:00Z'
     },
     {
       id: '3',
       stage: 'Submitted for Ombudsman',
       description: 'Ombudsman submission processing fee',
       amount: 30000.00,
       status: 'pending',
       paidDate: null,
       dueDate: '2024-07-05T10:00:00Z'
     },
     {
       id: '4',
       stage: 'Legal Review',
       description: 'Legal assessment and review fee',
       amount: 50000.00,
       status: 'pending',
       paidDate: null,
       dueDate: '2024-07-15T10:00:00Z'
     },
     {
       id: '5',
       stage: 'Final Settlement',
       description: 'Final processing and settlement fee',
       amount: 20000.00,
       status: 'pending',
       paidDate: null,
       dueDate: '2024-07-30T10:00:00Z'
     }
   ];

     useEffect(() => {
     if (taskId) {
       fetchTaskData();
       fetchComments();
       fetchStakeholders();
       fetchProfiles();
       fetchAttachments();
       fetchTrackingEvents();
       fetchPaymentStages();
       setCurrentUser();
     }
   }, [taskId]);

  const setCurrentUser = () => {
    // Use the first admin/employee user ID as the current user
    // In a real app, this would come from authentication context
    setCurrentUserId('550e8400-e29b-41d4-a716-446655440013'); // Sarah Johnson
  };



  const fetchProfiles = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email')
        .order('full_name');

      if (error) throw error;
      setProfiles(data || []);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    }
  };

  const fetchTaskData = async () => {
    try {
      console.log('Fetching task data for ID:', taskId);
      
      // Check if it's a mock task ID (starts with CLM-)
      if (taskId?.startsWith('CLM-')) {
        const mockTask = mockTasks.find(task => task.id === taskId);
        if (mockTask) {
          console.log('Found mock task:', mockTask);
          setTaskData(mockTask);
          setEditedTask(mockTask);
          setLoading(false);
          return;
        }
      }

      // Try to fetch from database - first by task_id, then by id
      const { data: taskByTaskId, error: taskIdError } = await supabase
        .from('tasks')
        .select(`
          *,
          assigned_to_profile:profiles!tasks_assigned_to_fkey(full_name),
          customer_profile:profiles!tasks_customer_id_fkey(full_name),
          reviewer_profile:profiles!tasks_reviewer_id_fkey(full_name),
          approver_profile:profiles!tasks_approver_id_fkey(full_name),
          category:task_categories!tasks_category_id_fkey(name, description)
        `)
        .eq('task_id', taskId)
        .maybeSingle();

      if (taskByTaskId) {
        console.log('Found task by task_id:', taskByTaskId);
        setTaskData(taskByTaskId);
        setEditedTask(taskByTaskId);
        setLoading(false);
        return;
      }

      // If task_id search didn't work, try by UUID (only if taskId looks like a UUID)
      if (taskId && taskId.includes('-') && taskId.length > 10) {
        const { data: taskById, error: idError } = await supabase
          .from('tasks')
          .select(`
            *,
            assigned_to_profile:profiles!tasks_assigned_to_fkey(full_name),
            customer_profile:profiles!tasks_customer_id_fkey(full_name),
            reviewer_profile:profiles!tasks_reviewer_id_fkey(full_name),
            approver_profile:profiles!tasks_approver_id_fkey(full_name),
            category:task_categories!tasks_category_id_fkey(name, description)
          `)
          .eq('id', taskId)
          .maybeSingle();

        if (taskById) {
          console.log('Found task by id:', taskById);
          setTaskData(taskById);
          setEditedTask(taskById);
          setLoading(false);
          return;
        }
      }

      console.log('Task not found in database or mock data');
      setTaskData(null);
    } catch (error) {
      console.error('Error fetching task:', error);
      toast({
        title: "Error",
        description: "Failed to fetch task details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      console.log('Fetching comments for task:', taskData?.id || taskId);
      
      // For mock tasks, use mock comments
      if (taskId?.startsWith('CLM-')) {
        setComments([
          {
            id: '1',
            comment_text: 'Initial review completed. Waiting for additional documentation.',
            created_at: '2024-06-18T10:30:00Z',
            created_by_profile: { full_name: 'John Reviewer' }
          },
          {
            id: '2',
            comment_text: 'Customer contacted for missing documents.',
            created_at: '2024-06-19T14:15:00Z',
            created_by_profile: { full_name: 'Sarah Agent' }
          }
        ]);
        return;
      }

      // Fetch real comments from database
      const taskIdToUse = taskData?.id || taskId;
      if (!taskIdToUse) {
        console.log('No task ID available for comment fetching');
        return;
      }

      const { data, error } = await supabase
        .from('task_comments')
        .select(`
          *,
          created_by_profile:profiles!task_comments_created_by_fkey(full_name)
        `)
        .eq('task_id', taskIdToUse)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching comments:', error);
        throw error;
      }

      console.log('Fetched comments:', data);
      setComments(data || []);
    } catch (error) {
      console.error('Error fetching comments:', error);
      setComments([]);
    }
  };

  const fetchStakeholders = async () => {
    try {
      // Mock stakeholders for demo tasks
      if (taskId?.startsWith('CLM-')) {
        setStakeholders([
          {
            id: '1',
            stakeholder_name: 'Medical Center Representative',
            role: 'Healthcare Provider',
            contact: 'medical@center.com'
          },
          {
            id: '2',
            stakeholder_name: 'Insurance Adjuster',
            role: 'Claims Adjuster',
            contact: 'adjuster@insurance.com'
          }
        ]);
        return;
      }

      // Get the task ID for database operations
      const taskIdForDb = taskData?.id || taskId;
      if (!taskIdForDb) {
        console.log('No task ID available for stakeholder fetching');
        return;
      }

      const { data, error } = await supabase
        .from('task_stakeholders')
        .select(`
          *,
          stakeholder_profile:profiles!task_stakeholders_stakeholder_id_fkey(full_name, email)
        `)
        .eq('task_id', taskIdForDb);

      if (error) {
        console.error('Error fetching stakeholders:', error);
        throw error;
      }

      console.log('Fetched stakeholders:', data);
      setStakeholders(data || []);
    } catch (error) {
      console.error('Error fetching stakeholders:', error);
      setStakeholders([]);
    }
  };

  const fetchAttachments = async () => {
    try {
      // Mock attachments for demo tasks
      if (taskId?.startsWith('CLM-')) {
        setAttachments([
          {
            id: '1',
            file_name: 'medical_report.pdf',
            file_size: 2048576,
            created_at: '2024-06-18T10:30:00Z',
            uploaded_by_profile: { full_name: 'John Doe' }
          },
          {
            id: '2',
            file_name: 'insurance_form.pdf',
            file_size: 1024000,
            created_at: '2024-06-19T14:15:00Z',
            uploaded_by_profile: { full_name: 'Sarah Agent' }
          },
          {
            id: '3',
            file_name: 'hospital_bills.pdf',
            file_size: 1536000,
            created_at: '2024-06-20T09:45:00Z',
            uploaded_by_profile: { full_name: 'Mike Johnson' }
          },
          {
            id: '4',
            file_name: 'prescription_documents.pdf',
            file_size: 512000,
            created_at: '2024-06-21T11:20:00Z',
            uploaded_by_profile: { full_name: 'Lisa Smith' }
          }
        ]);
        return;
      }

      // Get the task ID for database operations
      const taskIdForDb = taskData?.id || taskId;
      if (!taskIdForDb) {
        console.log('No task ID available for attachment fetching');
        return;
      }

      const { data, error } = await supabase
        .from('task_attachments')
        .select(`
          *,
          uploaded_by_profile:profiles!task_attachments_uploaded_by_fkey(full_name)
        `)
        .eq('task_id', taskIdForDb)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching attachments:', error);
        throw error;
      }

      console.log('Fetched attachments:', data);
      setAttachments(data || []);
    } catch (error) {
      console.error('Error fetching attachments:', error);
      setAttachments([]);
    }
  };

     const fetchTrackingEvents = async () => {
     try {
       // Mock tracking events for demo tasks
       if (taskId?.startsWith('CLM-')) {
         setTrackingEvents([
           {
             id: '1',
             event_type: 'created',
             description: 'Task created and assigned',
             created_at: '2024-06-15T10:00:00Z',
             created_by_profile: { full_name: 'System' },
             location: 'Online Portal'
           },
           {
             id: '2',
             event_type: 'status_change',
             description: 'Status changed from New to Pending',
             created_at: '2024-06-16T14:30:00Z',
             created_by_profile: { full_name: 'Jane Reviewer' },
             location: 'Review Department'
           },
           {
             id: '3',
             event_type: 'comment',
             description: 'Initial review completed',
             created_at: '2024-06-18T10:30:00Z',
             created_by_profile: { full_name: 'John Reviewer' },
             location: 'Claims Office'
           }
         ]);
         return;
       }

       // In a real implementation, fetch from task_tracking table
       setTrackingEvents([]);
     } catch (error) {
       console.error('Error fetching tracking events:', error);
     }
   };

   const fetchPaymentStages = async () => {
     try {
       // For demo tasks, use mock payment data
       if (taskId?.startsWith('CLM-')) {
         setPaymentStages(mockPaymentStages);
         return;
       }

       // In a real implementation, fetch from payment_stages table
       setPaymentStages([]);
     } catch (error) {
       console.error('Error fetching payment stages:', error);
     }
   };

   const handlePaymentStatusUpdate = async (stageId: string) => {
     try {
       // For demo tasks, update mock data
       if (taskId?.startsWith('CLM-')) {
         setPaymentStages(prev => prev.map(stage => 
           stage.id === stageId 
             ? { ...stage, status: 'paid', paidDate: new Date().toISOString() }
             : stage
         ));
         
         toast({
           title: "Payment Updated",
           description: "Payment status has been updated to paid",
           variant: "default",
         });
         return;
       }

       // In a real implementation, update database
       toast({
         title: "Demo Mode",
         description: "Payment status updated in demo mode",
         variant: "default",
       });
     } catch (error) {
       console.error('Error updating payment status:', error);
       toast({
         title: "Error",
         description: "Failed to update payment status",
         variant: "destructive",
       });
     }
   };

  const handleSaveTask = async () => {
    // Skip saving for mock tasks
    if (taskId?.startsWith('CLM-')) {
      toast({
        title: "Demo Mode",
        description: "This is a demo task. Changes cannot be saved.",
        variant: "default",
      });
      setEditMode(false);
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from('tasks')
        .update({
          title: editedTask.title,
          description: editedTask.description,
          task_summary: editedTask.task_summary,
          current_status: editedTask.current_status,
          ticket_stage: editedTask.ticket_stage,
          priority: editedTask.priority,
          due_date: editedTask.due_date,
          estimated_efforts: editedTask.estimated_efforts,
          time_tracked: editedTask.time_tracked,
          progress_percentage: editedTask.progress_percentage,
          resolution_summary: editedTask.resolution_summary,
          customer_satisfaction_rating: editedTask.customer_satisfaction_rating,
          reviewer_id: editedTask.reviewer_id,
          approver_id: editedTask.approver_id,

          case_type: editedTask.case_type,
          selected_documents: editedTask.selected_documents,
          updated_at: new Date().toISOString()
        })
        .eq('id', taskData?.id);

      if (error) throw error;

      // Upload document files if any
      if (Object.keys(documentUploads).length > 0) {
        for (const [documentName, uploadInfo] of Object.entries(documentUploads)) {
          if (uploadInfo.file) {
            try {
              const fileExt = uploadInfo.file.name.split('.').pop();
              const fileName = `${taskData?.id}/${Date.now()}-${documentName}.${fileExt}`;

              const { error: uploadError } = await supabase.storage
                .from('task-documents')
                .upload(fileName, uploadInfo.file);

              if (uploadError) {
                console.error('Error uploading document file:', uploadError);
                continue;
              }

              // Note: Document metadata can be stored in task metadata or a separate table
              console.log(`Document ${documentName} uploaded successfully for task ${taskData?.id}`);
            } catch (error) {
              console.error('Error processing document upload:', error);
            }
          }
        }
      }

      setTaskData({...taskData, ...editedTask} as TaskData);
      setEditMode(false);
      toast({
        title: "Success",
        description: "Task updated successfully",
      });
    } catch (error) {
      console.error('Error updating task:', error);
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.text.trim()) {
      toast({
        title: "Error",
        description: "Please enter a comment",
        variant: "destructive",
      });
      return;
    }

    setAddingComment(true);

    try {
      // Get the task ID for database operations
      const taskIdForDb = taskData?.id || taskId;
      if (!taskIdForDb) {
        toast({
          title: "Error",
          description: "Task ID not found",
          variant: "destructive",
        });
        return;
      }

      // Add comment to database using the current user ID
      const { data, error } = await supabase
        .from('task_comments')
        .insert({
          task_id: taskIdForDb,
          comment_text: newComment.text,
          hours_spent: newComment.hours_spent ? parseFloat(newComment.hours_spent) : null,
          created_by: currentUserId,
          is_internal: false
        })
        .select(`
          *,
          created_by_profile:profiles!task_comments_created_by_fkey(full_name)
        `)
        .single();

      if (error) {
        console.error('Error adding comment:', error);
        throw error;
      }

      console.log('Comment added successfully:', data);
      
      // Add the new comment to the comments list
      setComments([...comments, data]);
      setNewComment({ text: '', hours_spent: '' });
      
      toast({
        title: "Success",
        description: "Comment added successfully",
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Error",
        description: "Failed to add comment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setAddingComment(false);
    }
  };

  const handleDocumentUpload = (documentName: string, file: File | null) => {
    setDocumentUploads(prev => ({
      ...prev,
      [documentName]: {
        file: file
      }
    }));
  };

  const handleAddStakeholder = async () => {
    if (!newStakeholder.name.trim()) {
      toast({
        title: "Error",
        description: "Please enter a stakeholder name",
        variant: "destructive",
      });
      return;
    }

    // Skip stakeholder adding for mock tasks
    if (taskId?.startsWith('CLM-')) {
      const newMockStakeholder = {
        id: (stakeholders.length + 1).toString(),
        stakeholder_name: newStakeholder.name,
        role: newStakeholder.role,
        contact: newStakeholder.contact,
        contact_email: newStakeholder.contact_email,
        notes: newStakeholder.notes
      };
      setStakeholders([...stakeholders, newMockStakeholder]);
      setNewStakeholder({ name: '', role: '', contact: '', contact_email: '', notes: '' });
      setShowAddStakeholder(false);
      toast({
        title: "Demo Mode",
        description: "Stakeholder added to demo task",
        variant: "default",
      });
      return;
    }

    try {
      // Get the task ID for database operations
      const taskIdForDb = taskData?.id || taskId;
      if (!taskIdForDb) {
        toast({
          title: "Error",
          description: "Task ID not found",
          variant: "destructive",
        });
        return;
      }

      const { data, error } = await supabase
        .from('task_stakeholders')
        .insert({
          task_id: taskIdForDb,
          stakeholder_name: newStakeholder.name,
          role: newStakeholder.role || null,
          contact: newStakeholder.contact || null,
          contact_email: newStakeholder.contact_email || null,
          notes: newStakeholder.notes || null
        })
        .select(`
          *,
          stakeholder_profile:profiles!task_stakeholders_stakeholder_id_fkey(full_name, email)
        `)
        .single();

      if (error) {
        console.error('Error adding stakeholder:', error);
        throw error;
      }

      console.log('Stakeholder added successfully:', data);
      setStakeholders([...stakeholders, data]);
      setNewStakeholder({ name: '', role: '', contact: '', contact_email: '', notes: '' });
      setShowAddStakeholder(false);
      toast({
        title: "Success",
        description: "Stakeholder added successfully",
      });
    } catch (error) {
      console.error('Error adding stakeholder:', error);
      toast({
        title: "Error",
        description: "Failed to add stakeholder. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteStakeholder = async (stakeholderId: string) => {
    // Skip deletion for mock tasks
    if (taskId?.startsWith('CLM-')) {
      setStakeholders(stakeholders.filter(s => s.id !== stakeholderId));
      toast({
        title: "Demo Mode",
        description: "Stakeholder removed from demo task",
        variant: "default",
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('task_stakeholders')
        .delete()
        .eq('id', stakeholderId);

      if (error) {
        console.error('Error deleting stakeholder:', error);
        throw error;
      }

      console.log('Stakeholder deleted successfully');
      setStakeholders(stakeholders.filter(s => s.id !== stakeholderId));
      toast({
        title: "Success",
        description: "Stakeholder removed successfully",
      });
    } catch (error) {
      console.error('Error deleting stakeholder:', error);
      toast({
        title: "Error",
        description: "Failed to remove stakeholder. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Skip file upload for mock tasks
    if (taskId?.startsWith('CLM-')) {
      const newMockAttachment = {
        id: (attachments.length + 1).toString(),
        file_name: file.name,
        file_size: file.size,
        created_at: new Date().toISOString(),
        uploaded_by_profile: { full_name: 'Current User' }
      };
      setAttachments([...attachments, newMockAttachment]);
      toast({
        title: "Demo Mode",
        description: "File added to demo task",
        variant: "default",
      });
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    setUploadingFile(true);

    try {
      // Get the task ID for database operations
      const taskIdForDb = taskData?.id || taskId;
      if (!taskIdForDb) {
        toast({
          title: "Error",
          description: "Task ID not found",
          variant: "destructive",
        });
        return;
      }

      // Create unique file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `task-attachments/${taskIdForDb}/${fileName}`;

      // Upload file to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('task-files')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw uploadError;
      }

      // Save file record to database
      const { data: attachment, error: dbError } = await supabase
        .from('task_attachments')
        .insert({
          task_id: taskIdForDb,
          file_name: file.name,
          file_path: filePath,
          file_size: file.size,
          file_type: file.type,
          uploaded_by: currentUserId
        })
        .select(`
          *,
          uploaded_by_profile:profiles!task_attachments_uploaded_by_fkey(full_name)
        `)
        .single();

      if (dbError) {
        console.error('Database error:', dbError);
        
        // If it's a foreign key constraint error, create a placeholder profile
        if (dbError.code === '23503') {
          // First create a placeholder profile
          const { error: profileError } = await supabase
            .from('profiles')
            .upsert({
              id: currentUserId,
              full_name: 'Current User',
              email: 'user@example.com'
            });

          if (profileError) {
            console.error('Error creating profile:', profileError);
            throw profileError;
          }

          // Try adding the attachment again
          const { data: retryData, error: retryError } = await supabase
            .from('task_attachments')
            .insert({
              task_id: taskIdForDb,
              file_name: file.name,
              file_path: filePath,
              file_size: file.size,
              file_type: file.type,
              uploaded_by: currentUserId
            })
            .select(`
              *,
              uploaded_by_profile:profiles!task_attachments_uploaded_by_fkey(full_name)
            `)
            .single();

          if (retryError) {
            throw retryError;
          }

          // Add to attachments list
          setAttachments([retryData, ...attachments]);
          
          toast({
            title: "Success",
            description: "File uploaded successfully",
          });
          return;
        }
        
        throw dbError;
      }

      console.log('File uploaded successfully:', attachment);
      
      // Add to attachments list
      setAttachments([attachment, ...attachments]);

      toast({
        title: "Success",
        description: "File uploaded successfully",
      });

    } catch (error) {
      console.error('Error uploading file:', error);
      toast({
        title: "Error",
        description: "Failed to upload file. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploadingFile(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDeleteAttachment = async (attachmentId: string) => {
    // Skip deletion for mock tasks
    if (taskId?.startsWith('CLM-')) {
      setAttachments(attachments.filter(att => att.id !== attachmentId));
      toast({
        title: "Demo Mode",
        description: "File removed from demo task",
        variant: "default",
      });
      return;
    }

    try {
      const attachment = attachments.find(att => att.id === attachmentId);
      if (!attachment) return;

      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from('task-files')
        .remove([attachment.file_path]);

      if (storageError) {
        console.error('Storage deletion error:', storageError);
      }

      // Delete from database
      const { error: dbError } = await supabase
        .from('task_attachments')
        .delete()
        .eq('id', attachmentId);

      if (dbError) {
        console.error('Error deleting attachment:', dbError);
        throw dbError;
      }

      console.log('Attachment deleted successfully');
      setAttachments(attachments.filter(att => att.id !== attachmentId));
      toast({
        title: "Success",
        description: "File deleted successfully",
      });
    } catch (error) {
      console.error('Error deleting attachment:', error);
      toast({
        title: "Error",
        description: "Failed to delete file. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleViewFile = (attachment: any) => {
    setViewingFile(attachment);
    setShowFileViewer(true);
  };

  const getFileViewerContent = (file: any) => {
    const fileName = file.file_name || file.filename || 'Unknown file';
    const fileExtension = fileName.split('.').pop()?.toLowerCase();

    // For demo tasks, show mock content
    if (taskId?.startsWith('CLM-')) {
      if (fileExtension === 'pdf') {
        return (
          <div className="w-full h-full">
            <iframe
              src="/mock-document.pdf"
              className="w-full h-full border-0"
              title={fileName}
            />
          </div>
        );
      } else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension || '')) {
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-16 w-16 text-gray-400" />
              </div>
              <p className="text-gray-600">Image preview not available in demo mode</p>
              <p className="text-sm text-gray-500">{fileName}</p>
            </div>
          </div>
        );
      } else {
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-16 w-16 text-gray-400" />
              </div>
              <p className="text-gray-600">File preview not available</p>
              <p className="text-sm text-gray-500">{fileName}</p>
            </div>
          </div>
        );
      }
    }

    // For real files, show appropriate content
    if (fileExtension === 'pdf') {
      return (
        <div className="w-full h-full">
          <iframe
            src={`${process.env.REACT_APP_SUPABASE_URL}/storage/v1/object/public/task-files/${file.file_path}`}
            className="w-full h-full border-0"
            title={fileName}
          />
        </div>
      );
    } else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension || '')) {
      return (
        <div className="flex items-center justify-center h-full">
          <img
            src={`${process.env.REACT_APP_SUPABASE_URL}/storage/v1/object/public/task-files/${file.file_path}`}
            alt={fileName}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      );
    } else {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
              <FileText className="h-16 w-16 text-gray-400" />
            </div>
            <p className="text-gray-600">Preview not available for this file type</p>
            <p className="text-sm text-gray-500">{fileName}</p>
          </div>
        </div>
      );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'closed': return 'bg-green-100 text-green-800';
      case 'denied': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div>Loading task details...</div>
      </div>
    );
  }

  if (!taskData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Task not found</h2>
          <p className="text-gray-600 mb-4">The task you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/task-management')}>
            Back to Task Management
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
              <header className="bg-primary-500 shadow-sm border-b border-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              <h1 className="text-2xl font-bold text-white">Task Details</h1>
            </div>
            <div className="flex items-center space-x-2">
              {editMode ? (
                <>
                  <Button 
                    onClick={handleSaveTask}
                    disabled={saving}
                    className="flex items-center space-x-2"
                  >
                    <Save className="h-4 w-4" />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setEditedTask(taskData || {});
                      setEditMode(false);
                    }}
                    className="flex items-center space-x-2"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel</span>
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={() => setEditMode(true)}
                  className="flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit Task</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Task Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                {editMode ? (
                  <Input
                    value={editedTask.title || ''}
                    onChange={(e) => setEditedTask({...editedTask, title: e.target.value})}
                    className="text-2xl font-bold mb-2"
                    placeholder="Task title"
                  />
                ) : (
                  <CardTitle className="text-2xl">{taskData?.title}</CardTitle>
                )}
                <CardDescription>Task ID: {taskData?.task_id}</CardDescription>
              </div>
              <Badge className={getStatusColor(taskData?.current_status || '')}>
                {taskData?.current_status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {/* Basic Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
              <div className="grid md:grid-cols-2 gap-4">

                <div>
                  <p className="text-sm text-gray-600">Due Date</p>
                  {editMode ? (
                    <Input
                      type="date"
                      value={editedTask.due_date ? new Date(editedTask.due_date).toISOString().split('T')[0] : ''}
                      onChange={(e) => setEditedTask({...editedTask, due_date: e.target.value})}
                    />
                  ) : (
                    <p className="font-medium">
                      {taskData?.due_date ? new Date(taskData.due_date).toLocaleDateString() : 'Not set'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Case Type & Document Selection Section */}
            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold border-b pb-2">Case Type & Documents</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Case Type</p>
                  {editMode ? (
                    <Select value={editedTask.case_type || ''} onValueChange={(value) => setEditedTask({...editedTask, case_type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select case type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="insurance-claim">Insurance Claim</SelectItem>
                        <SelectItem value="legal-case">Legal Case</SelectItem>
                        <SelectItem value="property-claim">Property Claim</SelectItem>
                        <SelectItem value="vehicle-claim">Vehicle Claim</SelectItem>
                        <SelectItem value="health-insurance">Health Insurance</SelectItem>
                        <SelectItem value="life-insurance">Life Insurance</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="font-medium capitalize">
                      {taskData?.case_type ? taskData.case_type.replace('-', ' ') : 'Not set'}
                    </p>
                  )}
                </div>
              </div>
              
              {taskData?.case_type && (
                <div>
                  <p className="text-sm text-gray-600">Required Documents</p>
                  {editMode ? (
                    <div className="space-y-2">
                      {caseTypeDocumentMap[editMode ? (editedTask.case_type || taskData.case_type) : taskData.case_type]?.map((documentName) => (
                        <div key={documentName} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={documentName}
                            checked={editedTask.selected_documents?.includes(documentName) || false}
                            onChange={(e) => {
                              const currentDocs = editedTask.selected_documents || [];
                              const newDocs = e.target.checked 
                                ? [...currentDocs, documentName]
                                : currentDocs.filter(doc => doc !== documentName);
                              setEditedTask({...editedTask, selected_documents: newDocs});
                            }}
                            className="rounded border-gray-300"
                          />
                          <Label htmlFor={documentName} className="text-sm font-normal cursor-pointer">
                            {documentName}
                          </Label>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {taskData?.selected_documents && taskData.selected_documents.length > 0 ? (
                        taskData.selected_documents.map((doc, index) => (
                          <Badge key={index} variant="secondary" className="mr-1 mb-1">
                            {doc}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-gray-500">No documents selected</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Document Uploads Section */}
            {editMode && editedTask.selected_documents && editedTask.selected_documents.length > 0 && (
              <div className="space-y-4 mt-6">
                <h3 className="text-lg font-semibold border-b pb-2">Document Uploads</h3>
                {editedTask.selected_documents.map((documentName) => (
                  <div key={documentName} className="space-y-4 p-4 border rounded-lg bg-gray-50">
                    <h4 className="text-md font-semibold">{documentName}</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor={`upload-${documentName}`}>Upload {documentName}</Label>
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
                        <p className="text-xs text-gray-500 mt-1">
                          Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 5MB)
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Assignment Section */}
            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold border-b pb-2">Assignment & Review</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Assignee</p>
                  <p className="font-medium">{taskData?.assigned_to_profile?.full_name || 'Unassigned'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Customer</p>
                  <p className="font-medium">{taskData?.customer_profile?.full_name || 'No customer assigned'}</p>
                </div>
                {(editedTask.ticket_stage === 'review' || (!editMode && taskData?.ticket_stage === 'review')) && (
                  <div>
                    <p className="text-sm text-gray-600">Reviewer</p>
                    {editMode ? (
                      <Select value={editedTask.reviewer_id} onValueChange={(value) => setEditedTask({...editedTask, reviewer_id: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select reviewer" />
                        </SelectTrigger>
                        <SelectContent>
                          {profiles.map(profile => (
                            <SelectItem key={profile.id} value={profile.id}>
                              {profile.full_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="font-medium">{taskData?.reviewer_profile?.full_name || 'No reviewer assigned'}</p>
                    )}
                  </div>
                )}
                {(editedTask.ticket_stage === 'approval' || (!editMode && taskData?.ticket_stage === 'approval')) && (
                  <div>
                    <p className="text-sm text-gray-600">Approver</p>
                    {editMode ? (
                      <Select value={editedTask.approver_id} onValueChange={(value) => setEditedTask({...editedTask, approver_id: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select approver" />
                        </SelectTrigger>
                        <SelectContent>
                          {profiles.map(profile => (
                            <SelectItem key={profile.id} value={profile.id}>
                              {profile.full_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="font-medium">{taskData?.approver_profile?.full_name || 'No approver assigned'}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Priority & Status Section */}
            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold border-b pb-2">Priority & Status</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Priority</p>
                  {editMode ? (
                    <Select value={editedTask.priority} onValueChange={(value: TaskPriority) => setEditedTask({...editedTask, priority: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="font-medium capitalize">{taskData?.priority}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-600">Stage</p>
                  {editMode ? (
                    <Select value={editedTask.ticket_stage} onValueChange={(value: TicketStage) => setEditedTask({...editedTask, ticket_stage: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="analysis">Analysis</SelectItem>
                        <SelectItem value="review">Review</SelectItem>
                        <SelectItem value="approval">Approval</SelectItem>
                        <SelectItem value="waiting">Waiting</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="font-medium capitalize">{taskData?.ticket_stage}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  {editMode ? (
                    <Select value={editedTask.current_status} onValueChange={(value: TaskStatus) => setEditedTask({...editedTask, current_status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="font-medium capitalize">{taskData?.current_status}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-600">Progress (%)</p>
                  {editMode ? (
                    <Input
                      type="number"
                      value={editedTask.progress_percentage || ''}
                      onChange={(e) => setEditedTask({...editedTask, progress_percentage: e.target.value ? parseFloat(e.target.value) : null})}
                      placeholder="Enter percentage"
                      min="0"
                      max="100"
                      step="1"
                    />
                  ) : (
                    <p className="font-medium">
                      {taskData?.progress_percentage ? `${taskData.progress_percentage}%` : 'Not set'}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Estimated Duration (hours)</p>
                  {editMode ? (
                    <Input
                      type="number"
                      value={editedTask.estimated_efforts || ''}
                      onChange={(e) => setEditedTask({...editedTask, estimated_efforts: e.target.value ? parseFloat(e.target.value) : null})}
                      placeholder="Enter hours"
                      min="0"
                      step="0.5"
                    />
                  ) : (
                    <p className="font-medium">
                      {taskData?.estimated_efforts ? `${taskData.estimated_efforts} hours` : 'Not set'}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Hours Spent</p>
                  {editMode ? (
                    <Input
                      type="number"
                      value={editedTask.time_tracked || ''}
                      onChange={(e) => setEditedTask({...editedTask, time_tracked: e.target.value ? parseFloat(e.target.value) : null})}
                      placeholder="Enter hours"
                      min="0"
                      step="0.5"
                    />
                  ) : (
                    <p className="font-medium">
                      {taskData?.time_tracked ? `${taskData.time_tracked} hours` : 'Not set'}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Resolution Summary - Only show when status is completed or cancelled */}
              {(editedTask.current_status === 'completed' || editedTask.current_status === 'cancelled' || 
                (!editMode && (taskData?.current_status === 'completed' || taskData?.current_status === 'cancelled'))) && (
                <div>
                  <p className="text-sm text-gray-600">Resolution Summary</p>
                  {editMode ? (
                    <Textarea
                      value={editedTask.resolution_summary || ''}
                      onChange={(e) => setEditedTask({...editedTask, resolution_summary: e.target.value})}
                      placeholder="Enter resolution summary"
                      rows={3}
                    />
                  ) : (
                    <p className="font-medium">
                      {taskData?.resolution_summary || 'No resolution summary provided'}
                    </p>
                  )}
                </div>
              )}

              {/* Customer Satisfaction Rating - Only show when status is completed or cancelled */}
              {(editedTask.current_status === 'completed' || editedTask.current_status === 'cancelled' || 
                (!editMode && (taskData?.current_status === 'completed' || taskData?.current_status === 'cancelled'))) && (
                <div>
                  <p className="text-sm text-gray-600">Customer Satisfaction Rating</p>
                  {editMode ? (
                    <div className="flex items-center space-x-4">
                      <Select 
                        value={editedTask.customer_satisfaction_rating?.toString() || ''} 
                        onValueChange={(value) => setEditedTask({...editedTask, customer_satisfaction_rating: value ? parseInt(value) : null})}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Select rating" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 - Poor</SelectItem>
                          <SelectItem value="2">2 - Fair</SelectItem>
                          <SelectItem value="3">3 - Good</SelectItem>
                          <SelectItem value="4">4 - Very Good</SelectItem>
                          <SelectItem value="5">5 - Excellent</SelectItem>
                        </SelectContent>
                      </Select>
                      {editedTask.customer_satisfaction_rating && (
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star} className={`text-lg ${star <= editedTask.customer_satisfaction_rating! ? 'text-yellow-400' : 'text-gray-300'}`}>
                              ★
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">
                        {taskData?.customer_satisfaction_rating ? `${taskData.customer_satisfaction_rating}/5` : 'Not rated'}
                      </p>
                      {taskData?.customer_satisfaction_rating && (
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star} className={`text-lg ${star <= taskData.customer_satisfaction_rating! ? 'text-yellow-400' : 'text-gray-300'}`}>
                              ★
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Task Summary and Description */}
        <div className="grid md:grid-cols-1 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Task Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {editMode ? (
                <Textarea
                  value={editedTask.task_summary || ''}
                  onChange={(e) => setEditedTask({...editedTask, task_summary: e.target.value})}
                  placeholder="Task summary"
                  rows={3}
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {taskData?.task_summary || 'No summary provided'}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Task Description</CardTitle>
            </CardHeader>
            <CardContent>
              {editMode ? (
                <Textarea
                  value={editedTask.description || ''}
                  onChange={(e) => setEditedTask({...editedTask, description: e.target.value})}
                  placeholder="Task description"
                  rows={6}
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {taskData?.description || 'No description provided'}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Comments Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Comments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {comments.length > 0 ? (
              comments.map((comment: any) => (
                <div key={comment.id} className="border-l-4 border-blue-200 pl-4 py-2">
                  <div className="flex items-center space-x-2 mb-1">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-gray-900">
                      {comment.created_by_profile?.full_name || 'Unknown User'}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(comment.created_at).toLocaleString()}
                    </span>
                    {comment.hours_spent && (
                      <Badge variant="secondary" className="text-xs">
                        {comment.hours_spent}h spent
                      </Badge>
                    )}
                  </div>
                  <p className="text-gray-700">{comment.comment_text}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-600 text-center py-4">No comments yet.</p>
            )}
            
            <div className="border-t pt-4">
              <Textarea
                placeholder="Add a comment..."
                value={newComment.text}
                onChange={(e) => setNewComment({...newComment, text: e.target.value})}
                className="mb-2"
                disabled={addingComment}
              />
              <Input
                type="number"
                placeholder="Hours spent (optional)"
                value={newComment.hours_spent}
                onChange={(e) => setNewComment({...newComment, hours_spent: e.target.value})}
                className="mb-2"
              />
              <Button 
                onClick={handleAddComment}
                disabled={!newComment.text.trim() || addingComment}
              >
                {addingComment ? 'Adding...' : 'Add Comment'}
              </Button>
            </div>
          </CardContent>
        </Card>

                 {/* Tabs for additional information */}
         <Tabs defaultValue="stakeholders" className="space-y-4">
           <TabsList className="grid w-full grid-cols-4">
             <TabsTrigger value="stakeholders">Stakeholders</TabsTrigger>
             <TabsTrigger value="attachments">Attachments</TabsTrigger>
             <TabsTrigger value="tracking">Task Tracking</TabsTrigger>
             <TabsTrigger value="payments">Payments</TabsTrigger>
           </TabsList>

          <TabsContent value="stakeholders">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Stakeholder Details</CardTitle>
                  <Button 
                    size="sm" 
                    onClick={() => setShowAddStakeholder(!showAddStakeholder)}
                    className="flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Stakeholder</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Add Stakeholder Form */}
                {showAddStakeholder && (
                  <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <Input
                        placeholder="Stakeholder name"
                        value={newStakeholder.name}
                        onChange={(e) => setNewStakeholder({...newStakeholder, name: e.target.value})}
                      />
                      <Input
                        placeholder="Role"
                        value={newStakeholder.role}
                        onChange={(e) => setNewStakeholder({...newStakeholder, role: e.target.value})}
                      />
                      <Input
                        placeholder="Contact"
                        value={newStakeholder.contact}
                        onChange={(e) => setNewStakeholder({...newStakeholder, contact: e.target.value})}
                      />
                      <Input
                        type="email"
                        placeholder="Contact Email"
                        value={newStakeholder.contact_email}
                        onChange={(e) => setNewStakeholder({...newStakeholder, contact_email: e.target.value})}
                      />
                    </div>
                    <Textarea
                      placeholder="Notes (optional)"
                      value={newStakeholder.notes}
                      onChange={(e) => setNewStakeholder({...newStakeholder, notes: e.target.value})}
                      rows={2}
                      className="mb-4"
                    />
                    <div className="flex space-x-2">
                      <Button onClick={handleAddStakeholder} size="sm">
                        Add Stakeholder
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setShowAddStakeholder(false);
                          setNewStakeholder({ name: '', role: '', contact: '', contact_email: '', notes: '' });
                        }} 
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {/* Stakeholders List */}
                {stakeholders.length > 0 ? (
                  <div className="space-y-4">
                    {stakeholders.map((stakeholder) => (
                      <div key={stakeholder.id} className="flex justify-between items-start p-4 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {stakeholder.stakeholder_name || stakeholder.stakeholder_profile?.full_name || 'Unknown'}
                          </h4>
                          {stakeholder.role && (
                            <p className="text-sm text-gray-600">{stakeholder.role}</p>
                          )}
                          {stakeholder.contact && (
                            <p className="text-sm text-blue-600">{stakeholder.contact}</p>
                          )}
                          {stakeholder.contact_email && (
                            <p className="text-sm text-blue-600">{stakeholder.contact_email}</p>
                          )}
                          {stakeholder.notes && (
                            <p className="text-sm text-gray-500 mt-1">{stakeholder.notes}</p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteStakeholder(stakeholder.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-center py-8">No stakeholders added yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attachments">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Task Attachments</CardTitle>
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      accept="*/*"
                    />
                    <Button 
                      size="sm" 
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingFile}
                      className="flex items-center space-x-2"
                    >
                      <Upload className="h-4 w-4" />
                      <span>{uploadingFile ? 'Uploading...' : 'Upload File'}</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {attachments.length > 0 ? (
                  <div className="space-y-4">
                    {attachments.map((attachment: any) => (
                      <div key={attachment.id} className="flex justify-between items-center p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-8 w-8 text-blue-600" />
                          <div>
                            <h4 className="font-medium text-gray-900">{attachment.file_name || attachment.filename}</h4>
                            <p className="text-sm text-gray-600">
                              {formatFileSize(attachment.file_size)} • Uploaded by {attachment.uploaded_by_profile?.full_name} • {new Date(attachment.created_at || attachment.uploaded_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewFile(attachment)}
                            className="flex items-center space-x-1"
                          >
                            <Eye className="h-4 w-4" />
                            <span>View</span>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-red-600 hover:text-red-800"
                            onClick={() => handleDeleteAttachment(attachment.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-center py-8">No attachments uploaded yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tracking">
            <Card>
              <CardHeader>
                <CardTitle>Task Tracking</CardTitle>
                <CardDescription>Timeline of task progress and status changes</CardDescription>
              </CardHeader>
              <CardContent>
                {trackingEvents.length > 0 ? (
                  <div className="space-y-6">
                    {trackingEvents.map((event: any, index: number) => (
                      <div key={event.id} className="relative">
                        {index !== trackingEvents.length - 1 && (
                          <div className="absolute left-4 top-8 h-full w-0.5 bg-gray-200"></div>
                        )}
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <Clock className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-gray-900 capitalize">
                                {event.event_type.replace('_', ' ')}
                              </h4>
                              <span className="text-sm text-gray-500">
                                {new Date(event.created_at).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-gray-700 mt-1">{event.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center space-x-1">
                                <User className="h-3 w-3" />
                                <span>{event.created_by_profile?.full_name}</span>
                              </div>
                              {event.location && (
                                <div className="flex items-center space-x-1">
                                  <MapPin className="h-3 w-3" />
                                  <span>{event.location}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-center py-8">No tracking events recorded yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

                     <TabsContent value="payments">
             <Card>
               <CardHeader>
                 <CardTitle>Payment Stages</CardTitle>
                 <CardDescription>Track payment status for each stage of your claim</CardDescription>
               </CardHeader>
               <CardContent>
                 {paymentStages.length > 0 ? (
                   <div className="space-y-4">
                     {paymentStages.map((stage) => (
                       <div key={stage.id} className="border rounded-lg p-4 bg-gray-50">
                         <div className="flex justify-between items-start mb-3">
                           <div className="flex-1">
                             <h4 className="font-semibold text-gray-900">{stage.stage}</h4>
                             <p className="text-sm text-gray-600 mt-1">{stage.description}</p>
                                                           <div className="flex items-center space-x-4 mt-2">
                                <span className="text-lg font-bold text-blue-600">₹{stage.amount.toLocaleString('en-IN')}</span>
                                <Badge 
                                  variant={stage.status === 'paid' ? 'default' : 'secondary'}
                                  className={stage.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                                >
                                  {stage.status === 'paid' ? 'Paid' : 'Pending'}
                                </Badge>
                              </div>
                             {stage.status === 'paid' && stage.paidDate && (
                               <p className="text-xs text-gray-500 mt-1">
                                 Paid on: {new Date(stage.paidDate).toLocaleDateString()}
                               </p>
                             )}
                             {stage.status === 'pending' && stage.dueDate && (
                               <p className="text-xs text-red-500 mt-1">
                                 Due by: {new Date(stage.dueDate).toLocaleDateString()}
                               </p>
                             )}
                           </div>
                           {stage.status === 'pending' && (
                             <Button
                               size="sm"
                               onClick={() => handlePaymentStatusUpdate(stage.id)}
                               className="bg-green-600 hover:bg-green-700"
                             >
                               Mark as Paid
                             </Button>
                           )}
                         </div>
                       </div>
                     ))}
                     
                     {/* Payment Summary */}
                     <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                       <h4 className="font-semibold text-gray-900 mb-3">Payment Summary</h4>
                       <div className="grid grid-cols-2 gap-4">
                         <div className="text-center">
                           <p className="text-sm text-gray-600">Total Claim Amount</p>
                           <p className="text-2xl font-bold text-gray-900">
                             ₹{paymentStages.reduce((sum, stage) => sum + stage.amount, 0).toLocaleString('en-IN')}
                           </p>
                         </div>
                         <div className="text-center">
                           <p className="text-sm text-gray-600">Pending Amount</p>
                           <p className="text-2xl font-bold text-red-600">
                             ₹{paymentStages
                               .filter(stage => stage.status === 'pending')
                               .reduce((sum, stage) => sum + stage.amount, 0)
                               .toLocaleString('en-IN')}
                           </p>
                         </div>
                       </div>
                       <div className="mt-3 text-center">
                         <p className="text-sm text-gray-600">
                           Paid Amount: ₹{paymentStages
                             .filter(stage => stage.status === 'paid')
                             .reduce((sum, stage) => sum + stage.amount, 0)
                             .toLocaleString('en-IN')}
                         </p>
                       </div>
                     </div>
                   </div>
                 ) : (
                   <p className="text-gray-600 text-center py-8">No payment stages found for this claim.</p>
                 )}
               </CardContent>
             </Card>
           </TabsContent>
        </Tabs>
      </div>

      {/* File Viewer Dialog */}
      <Dialog open={showFileViewer} onOpenChange={setShowFileViewer}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{viewingFile?.file_name || viewingFile?.filename || 'File Viewer'}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFileViewer(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 h-full min-h-0">
            {viewingFile && getFileViewerContent(viewingFile)}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TaskDetail;
