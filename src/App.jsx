import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Layout
import Sidebar from "./components/layout/Sidebar";

// Auth
import LoginPage from "./components/auth/LoginPage";

// Public
import Home           from "./pages/public/Home";
import SearchResults  from "./pages/public/SearchResults";
import PropertyDetail from "./pages/public/PropertyDetail";

// Admin
import AdminDashboard    from "./pages/admin/Dashboard";
import AddProperty       from "./pages/admin/AddProperty";
import AllProperties     from "./pages/admin/AllProperties";
import TransferRequests  from "./pages/admin/TransferRequests";
import AuditHistory      from "./pages/admin/AuditHistory";
import AreaReport        from "./pages/admin/AreaReport";
import VerifyIntegrity   from "./pages/admin/VerifyIntegrity";
import ManageUsers       from "./pages/admin/ManageUsers";

// Client
import ClientDashboard  from "./pages/client/ClientDashboard";
import MyProperties     from "./pages/client/MyProperties";
import TransferRequest  from "./pages/client/TransferRequest";
import Certificate      from "./pages/client/Certificate";
import Account          from "./pages/client/Account";

function AppLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: "auto", padding: "32px 36px", background: "#060C1A" }}>
        {children}
      </main>
    </div>
  );
}

function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth();
  if (!user)    return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/client" replace />;
  return <AppLayout>{children}</AppLayout>;
}

function ClientRoute({ children }) {
  const { user, isClient } = useAuth();
  if (!user)     return <Navigate to="/login" replace />;
  if (!isClient) return <Navigate to="/admin" replace />;
  return <AppLayout>{children}</AppLayout>;
}

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      {/* Public */}
      <Route path="/"              element={<Home />} />
      <Route path="/search"        element={<SearchResults />} />
      <Route path="/property/:id"  element={<PropertyDetail />} />
      <Route path="/login"         element={!user ? <LoginPage /> : <Navigate to={user.role === "admin" ? "/admin" : "/client"} replace />} />

      {/* Admin */}
      <Route path="/admin"                   element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/add"               element={<AdminRoute><AddProperty /></AdminRoute>} />
      <Route path="/admin/properties"        element={<AdminRoute><AllProperties /></AdminRoute>} />
      <Route path="/admin/transfer-requests" element={<AdminRoute><TransferRequests /></AdminRoute>} />
      <Route path="/admin/history"           element={<AdminRoute><AuditHistory /></AdminRoute>} />
      <Route path="/admin/report"            element={<AdminRoute><AreaReport /></AdminRoute>} />
      <Route path="/admin/verify"            element={<AdminRoute><VerifyIntegrity /></AdminRoute>} />
      <Route path="/admin/users"             element={<AdminRoute><ManageUsers /></AdminRoute>} />

      {/* Client */}
      <Route path="/client"                        element={<ClientRoute><ClientDashboard /></ClientRoute>} />
      <Route path="/client/my-properties"          element={<ClientRoute><MyProperties /></ClientRoute>} />
      <Route path="/client/transfer-request"       element={<ClientRoute><TransferRequest /></ClientRoute>} />
      <Route path="/client/certificate/:id"        element={<ClientRoute><Certificate /></ClientRoute>} />
      <Route path="/client/account"                element={<ClientRoute><Account /></ClientRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}