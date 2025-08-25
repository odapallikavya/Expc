
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import TaskDetail from "./pages/TaskDetail";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerPortal from "./pages/CustomerPortal";
import NewTask from "./pages/NewTask";
import NotFound from "./pages/NotFound";
import TaskManagement from "./pages/TaskManagement";
import PayslipsCompensation from "./pages/PayslipsCompensation";
import LeaveManagement from "./pages/LeaveManagement";
import Unauthorized from "./pages/Unauthorized";
import RoleTest from "./components/RoleTest";
import EmployeePersonalInfo from "./pages/EmployeePersonalInfo";
import PartnerDashboard from "./pages/PartnerDashboard";
import PartnerClaimDetail from "./pages/PartnerClaimDetail";
import CustomerClaimDetail from "./pages/CustomerClaimDetail";
import CustomerFAQ from "./pages/CustomerFAQ";
import CustomerDocumentUpload from "./pages/CustomerDocumentUpload";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="/test-roles" element={<RoleTest />} />
            <Route 
              path="/employee-dashboard" 
              element={
                <ProtectedRoute requiredRole="employee">
                  <EmployeeDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/partner-dashboard" 
              element={
                <ProtectedRoute requiredRole="partner">
                  <PartnerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/partner-claim/:taskId" 
              element={
                <ProtectedRoute requiredRole="partner">
                  <PartnerClaimDetail />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/task/:taskId" 
              element={
                <ProtectedRoute>
                  <TaskDetail />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer-portal" 
              element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerPortal />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer-claim/:taskId" 
              element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerClaimDetail />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer-faq" 
              element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerFAQ />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer-upload" 
              element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerDocumentUpload />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/new-task" 
              element={
                <ProtectedRoute>
                  <NewTask />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/task-management" 
              element={
                <ProtectedRoute>
                  <TaskManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/payslips-compensation" 
              element={
                <ProtectedRoute>
                  <PayslipsCompensation />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/leave-management" 
              element={
                <ProtectedRoute>
                  <LeaveManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/employee-personal-info" 
              element={
                <ProtectedRoute requiredRole="employee">
                  <EmployeePersonalInfo />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/claim/:claimId" 
              element={
                <ProtectedRoute>
                  <TaskDetail />
                </ProtectedRoute>
              } 
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
