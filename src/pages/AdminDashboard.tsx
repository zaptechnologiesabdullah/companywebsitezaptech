import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LogOut, LayoutDashboard, Mail, Users, Settings, 
  Search, Bell, Menu, X, ChevronDown, Activity, Loader2, Briefcase, DollarSign, FileText, GraduationCap
} from "lucide-react";
import AdminBlogManager from "@/components/admin/AdminBlogManager";
import AdminMentorshipManager from "@/components/admin/AdminMentorshipManager";
import { API_BASE_URL, API_ORIGIN } from "@/lib/apiConfig";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, 
  DialogDescription, DialogTrigger 
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  meta_data: Record<string, string> | null;
  created_at: string;
}

interface HireRequest {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  description: string;
  budget: string | null;
  role: string | null;
  timeline: string | null;
  project_link: string | null;
  status: string;
  created_at: string;
}

interface PricingQuote {
  id: number;
  name: string;
  email: string;
  service: string | null;
  scope: string;
  budget: string | null;
  timeline: string | null;
  project_link: string | null;
  attachment: string | null;
  status: string;
  created_at: string;
}

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("contact_queries");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [hireRequests, setHireRequests] = useState<HireRequest[]>([]);
  const [pricingQuotes, setPricingQuotes] = useState<PricingQuote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [selectedHireRequest, setSelectedHireRequest] = useState<HireRequest | null>(null);
  const [selectedPricingQuote, setSelectedPricingQuote] = useState<PricingQuote | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin/login");
      return;
    }
    fetchMessages(token);
    fetchHireRequests(token);
    fetchPricingQuotes(token);
  }, [navigate]);

  const fetchMessages = async (token: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/contacts`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem("admin_token");
          navigate("/admin/login");
        }
        throw new Error("Failed to fetch messages");
      }
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load messages", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHireRequests = async (token: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/hire-requests`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (res.ok) {
        const data = await res.json();
        setHireRequests(data);
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to load hire requests", variant: "destructive" });
    }
  };

  const fetchPricingQuotes = async (token: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/pricing-quotes`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (res.ok) {
        const data = await res.json();
        setPricingQuotes(data);
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to load pricing quotes", variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("admin_token");
    try {
      await fetch(`${API_BASE_URL}/logout`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
    } catch (e) {
      // Ignore error and clear token anyway
    }
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  const handleResolveMessage = async (id: number) => {
    const token = localStorage.getItem("admin_token");
    try {
      const res = await fetch(`${API_BASE_URL}/contacts/${id}/resolve`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (!res.ok) throw new Error("Failed to resolve message");
      
      // Update local state
      setMessages(messages.map(msg => 
        msg.id === id ? { ...msg, status: 'resolved' } : msg
      ));
      
      // Update selected message if it's currently open
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, status: 'resolved' });
      }
      
      toast({ title: "Success", description: "Message marked as resolved" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to mark as resolved", variant: "destructive" });
    }
  };

  const handleResolveHireRequest = async (id: number) => {
    const token = localStorage.getItem("admin_token");
    try {
      const res = await fetch(`${API_BASE_URL}/hire-requests/${id}/resolve`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (!res.ok) throw new Error("Failed to resolve message");
      
      setHireRequests(hireRequests.map(req => 
        req.id === id ? { ...req, status: 'resolved' } : req
      ));
      
      if (selectedHireRequest?.id === id) {
        setSelectedHireRequest({ ...selectedHireRequest, status: 'resolved' });
      }
      
      toast({ title: "Success", description: "Hire request marked as resolved" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to mark as resolved", variant: "destructive" });
    }
  };

  const handleResolvePricingQuote = async (id: number) => {
    const token = localStorage.getItem("admin_token");
    try {
      const res = await fetch(`${API_BASE_URL}/pricing-quotes/${id}/resolve`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (!res.ok) throw new Error("Failed to resolve message");
      
      setPricingQuotes(pricingQuotes.map(quote => 
        quote.id === id ? { ...quote, status: 'resolved' } : quote
      ));
      
      if (selectedPricingQuote?.id === id) {
        setSelectedPricingQuote({ ...selectedPricingQuote, status: 'resolved' });
      }
      
      toast({ title: "Success", description: "Pricing quote marked as resolved" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to mark as resolved", variant: "destructive" });
    }
  };

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-card/80 backdrop-blur-xl border-r border-border transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:block`}>
      <div className="h-full flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Activity className="w-6 h-6 text-primary mr-2" />
          <span className="text-xl font-bold text-foreground tracking-tight">Zap Admin</span>
          <Button variant="ghost" size="icon" className="ml-auto lg:hidden" onClick={() => setIsSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Button 
            variant={activeTab === 'dashboard' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'dashboard' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" /> Dashboard
          </Button>
          <Button 
            variant={activeTab === 'contact_queries' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'contact_queries' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('contact_queries')}
          >
            <Mail className="w-5 h-5 mr-3" /> Contact Queries
          </Button>
          <Button 
            variant={activeTab === 'hire_requests' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'hire_requests' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('hire_requests')}
          >
            <Briefcase className="w-5 h-5 mr-3" /> Hire Requests
          </Button>

          <Button 
            variant={activeTab === 'pricing_quotes' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'pricing_quotes' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('pricing_quotes')}
          >
            <DollarSign className="w-5 h-5 mr-3" /> Pricing Quotes
          </Button>
          <Button 
            variant={activeTab === 'blog_posts' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'blog_posts' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('blog_posts')}
          >
            <FileText className="w-5 h-5 mr-3" /> Blog Posts
          </Button>
          <Button 
            variant={activeTab === 'mentorship' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'mentorship' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('mentorship')}
          >
            <GraduationCap className="w-5 h-5 mr-3" /> Mentorship
          </Button>
          <Button 
            variant={activeTab === 'users' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'users' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('users')}
          >
            <Users className="w-5 h-5 mr-3" /> Users
          </Button>
          <Button 
            variant={activeTab === 'settings' ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === 'settings' ? 'text-primary font-medium bg-primary/10 hover:bg-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="w-5 h-5 mr-3" /> Settings
          </Button>
        </nav>

        <div className="p-4 border-t border-border">
          <Button variant="outline" className="w-full justify-start text-muted-foreground border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" /> Sign Out
          </Button>
        </div>
      </div>
    </div>
  );

  const MessageModal = ({ msg }: { msg: ContactMessage }) => (
    <Dialog open={selectedMessage?.id === msg.id} onOpenChange={(open) => !open && setSelectedMessage(null)}>
      <DialogContent className="sm:max-w-[600px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2 flex-wrap pr-8">
            {msg.subject}
            <span className={`text-xs px-2 py-1 rounded-full ${msg.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
              {msg.status}
            </span>
            {msg.status === 'pending' && (
              <Button 
                variant="outline" 
                size="sm" 
                className="ml-auto text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950"
                onClick={() => handleResolveMessage(msg.id)}
              >
                Mark as Resolved
              </Button>
            )}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground flex items-center gap-2 text-sm">
            Received {format(new Date(msg.created_at), 'PPP at p')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-xl border border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">From</p>
              <p className="font-medium text-foreground">{msg.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Email</p>
              <a href={`mailto:${msg.email}`} className="font-medium text-primary hover:underline">{msg.email}</a>
            </div>
            {msg.phone && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Phone</p>
                <a href={`tel:${msg.phone}`} className="font-medium text-foreground">{msg.phone}</a>
              </div>
            )}
          </div>

          {msg.meta_data && Object.keys(msg.meta_data).length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-3 border-b border-border pb-2">Additional Details</h4>
              <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                {Object.entries(msg.meta_data).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs text-muted-foreground capitalize mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                    <p className="text-sm text-foreground font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="text-sm font-semibold mb-3 border-b border-border pb-2">Message</h4>
            <div className="p-4 bg-background rounded-xl border border-border text-sm leading-relaxed whitespace-pre-wrap">
              {msg.message}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const HireRequestModal = ({ msg }: { msg: HireRequest }) => (
    <Dialog open={selectedHireRequest?.id === msg.id} onOpenChange={(open) => !open && setSelectedHireRequest(null)}>
      <DialogContent className="sm:max-w-[700px] bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2 flex-wrap pr-8">
            Hire: {msg.role || 'Developer'}
            <span className={`text-xs px-2 py-1 rounded-full ${msg.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
              {msg.status}
            </span>
            {msg.status === 'pending' && (
              <Button 
                variant="outline" 
                size="sm" 
                className="ml-auto text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950"
                onClick={() => handleResolveHireRequest(msg.id)}
              >
                Mark as Resolved
              </Button>
            )}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground flex items-center gap-2 text-sm">
            Received {format(new Date(msg.created_at), 'PPP at p')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-xl border border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">From</p>
              <p className="font-medium text-foreground">{msg.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Email</p>
              <a href={`mailto:${msg.email}`} className="font-medium text-primary hover:underline">{msg.email}</a>
            </div>
            {msg.phone && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Phone</p>
                <a href={`tel:${msg.phone}`} className="font-medium text-foreground">{msg.phone}</a>
              </div>
            )}
            {msg.budget && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Budget</p>
                <p className="font-medium text-foreground">{msg.budget}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 border-b border-border pb-2">Project Details</h4>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Role Needed</p>
                <p className="text-sm text-foreground font-medium">{msg.role || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Timeline</p>
                <p className="text-sm text-foreground font-medium">{msg.timeline || 'Not specified'}</p>
              </div>
              {msg.project_link && (
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground mb-1">Project Link</p>
                  <a href={msg.project_link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium break-all">{msg.project_link}</a>
                </div>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 border-b border-border pb-2">Description</h4>
            <div className="p-4 bg-background rounded-xl border border-border text-sm leading-relaxed whitespace-pre-wrap">
              {msg.description}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const PricingQuoteModal = ({ msg }: { msg: PricingQuote }) => (
    <Dialog open={selectedPricingQuote?.id === msg.id} onOpenChange={(open) => !open && setSelectedPricingQuote(null)}>
      <DialogContent className="sm:max-w-[700px] bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2 flex-wrap pr-8">
            Quote: {msg.service || 'General Service'}
            <span className={`text-xs px-2 py-1 rounded-full ${msg.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
              {msg.status}
            </span>
            {msg.status === 'pending' && (
              <Button 
                variant="outline" 
                size="sm" 
                className="ml-auto text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950"
                onClick={() => handleResolvePricingQuote(msg.id)}
              >
                Mark as Resolved
              </Button>
            )}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground flex items-center gap-2 text-sm">
            Received {format(new Date(msg.created_at), 'PPP at p')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-xl border border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">From</p>
              <p className="font-medium text-foreground">{msg.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Email</p>
              <a href={`mailto:${msg.email}`} className="font-medium text-primary hover:underline">{msg.email}</a>
            </div>
            {msg.budget && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Budget</p>
                <p className="font-medium text-foreground">{msg.budget}</p>
              </div>
            )}
            {msg.timeline && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Timeline</p>
                <p className="font-medium text-foreground">{msg.timeline}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 border-b border-border pb-2">Project Requirements</h4>
            {msg.project_link && (
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Project Link</p>
                <a href={msg.project_link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium break-all">{msg.project_link}</a>
              </div>
            )}
            {msg.attachment && (
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Attachment</p>
                <a href={`${API_ORIGIN}/storage/${msg.attachment}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium break-all flex items-center">
                  View Attachment
                </a>
              </div>
            )}
            <div className="p-4 bg-background rounded-xl border border-border text-sm leading-relaxed whitespace-pre-wrap">
              {msg.scope}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      <Sidebar />
      
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </Button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 w-64 bg-muted/50 border-border focus-visible:ring-primary rounded-full"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-primary rounded-full"></span>
            </Button>
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center cursor-pointer">
              <span className="text-sm font-bold text-primary">A</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gradient-to-br from-background to-muted/20">
          <div className="max-w-6xl mx-auto space-y-6">
            
            {activeTab === 'dashboard' && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight mb-6">Overview Dashboard</h1>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center text-center">
                    <Mail className="w-8 h-8 text-primary mb-3" />
                    <p className="text-3xl font-bold">{messages.length}</p>
                    <p className="text-sm text-muted-foreground">Total Inquiries</p>
                  </div>
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center text-center">
                    <Briefcase className="w-8 h-8 text-primary mb-3" />
                    <p className="text-3xl font-bold">{hireRequests.length}</p>
                    <p className="text-sm text-muted-foreground">Hire Requests</p>
                  </div>
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center text-center">
                    <DollarSign className="w-8 h-8 text-primary mb-3" />
                    <p className="text-3xl font-bold">{pricingQuotes.length}</p>
                    <p className="text-sm text-muted-foreground">Pricing Quotes</p>
                  </div>
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center text-center">
                    <Activity className="w-8 h-8 text-primary mb-3" />
                    <p className="text-3xl font-bold">{messages.filter(m => m.status === 'pending').length + hireRequests.filter(h => h.status === 'pending').length + pricingQuotes.filter(p => p.status === 'pending').length}</p>
                    <p className="text-sm text-muted-foreground">Pending Action</p>
                  </div>
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center text-center">
                    <Users className="w-8 h-8 text-primary mb-3" />
                    <p className="text-3xl font-bold">1</p>
                    <p className="text-sm text-muted-foreground">Admins</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contact_queries' && (
              <>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Contact Submissions</h1>
                  <p className="text-muted-foreground text-sm mt-1">Review and manage inquiries from the website.</p>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                  {isLoading ? (
                    <div className="flex items-center justify-center p-12">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="text-center p-12 text-muted-foreground">
                      <Mail className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>No messages yet.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                          <tr>
                            <th className="px-6 py-4 font-medium">Name</th>
                            <th className="px-6 py-4 font-medium">Type</th>
                            <th className="px-6 py-4 font-medium">Date</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {messages.map((msg, idx) => (
                            <motion.tr 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              key={msg.id} 
                              className="border-b border-border hover:bg-muted/30 transition-colors group cursor-pointer"
                              onClick={() => setSelectedMessage(msg)}
                            >
                              <td className="px-6 py-4 font-medium text-foreground">
                                {msg.name}
                                <span className="block text-xs text-muted-foreground font-normal">{msg.email}</span>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                  {msg.subject}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                                {format(new Date(msg.created_at), 'MMM d, yyyy')}
                              </td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${msg.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-green-500/10 text-green-500 border-green-500/20'}`}>
                                  {msg.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); setSelectedMessage(msg); }}>
                                  View
                                </Button>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === 'hire_requests' && (
              <>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Hire Requests</h1>
                  <p className="text-muted-foreground text-sm mt-1">Review and manage developer hiring inquiries.</p>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                  {isLoading ? (
                    <div className="flex items-center justify-center p-12">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                  ) : hireRequests.length === 0 ? (
                    <div className="text-center p-12 text-muted-foreground">
                      <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>No hire requests yet.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                          <tr>
                            <th className="px-6 py-4 font-medium">Name</th>
                            <th className="px-6 py-4 font-medium">Role</th>
                            <th className="px-6 py-4 font-medium">Budget</th>
                            <th className="px-6 py-4 font-medium">Date</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {hireRequests.map((msg, idx) => (
                            <motion.tr 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              key={msg.id} 
                              className="border-b border-border hover:bg-muted/30 transition-colors group cursor-pointer"
                              onClick={() => setSelectedHireRequest(msg)}
                            >
                              <td className="px-6 py-4 font-medium text-foreground">
                                {msg.name}
                                <span className="block text-xs text-muted-foreground font-normal">{msg.email}</span>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                  {msg.role || 'Not specified'}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-medium text-foreground">
                                {msg.budget || 'N/A'}
                              </td>
                              <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                                {format(new Date(msg.created_at), 'MMM d, yyyy')}
                              </td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${msg.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-green-500/10 text-green-500 border-green-500/20'}`}>
                                  {msg.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); setSelectedHireRequest(msg); }}>
                                  View
                                </Button>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === 'pricing_quotes' && (
              <>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Pricing Quotes</h1>
                  <p className="text-muted-foreground text-sm mt-1">Review and manage project pricing quote requests.</p>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                  {isLoading ? (
                    <div className="flex items-center justify-center p-12">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                  ) : pricingQuotes.length === 0 ? (
                    <div className="text-center p-12 text-muted-foreground">
                      <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>No pricing quotes yet.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                          <tr>
                            <th className="px-6 py-4 font-medium">Name</th>
                            <th className="px-6 py-4 font-medium">Service</th>
                            <th className="px-6 py-4 font-medium">Budget</th>
                            <th className="px-6 py-4 font-medium">Date</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pricingQuotes.map((msg, idx) => (
                            <motion.tr 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              key={msg.id} 
                              className="border-b border-border hover:bg-muted/30 transition-colors group cursor-pointer"
                              onClick={() => setSelectedPricingQuote(msg)}
                            >
                              <td className="px-6 py-4 font-medium text-foreground">
                                {msg.name}
                                <span className="block text-xs text-muted-foreground font-normal">{msg.email}</span>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                  {msg.service || 'Not specified'}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-medium text-foreground">
                                {msg.budget || 'N/A'}
                              </td>
                              <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                                {format(new Date(msg.created_at), 'MMM d, yyyy')}
                              </td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${msg.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-green-500/10 text-green-500 border-green-500/20'}`}>
                                  {msg.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); setSelectedPricingQuote(msg); }}>
                                  View
                                </Button>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === 'blog_posts' && <AdminBlogManager />}
            {activeTab === 'mentorship' && <AdminMentorshipManager />}

            {(activeTab === 'users' || activeTab === 'settings') && (
              <div className="text-center p-20 text-muted-foreground bg-card rounded-2xl border border-border shadow-sm">
                <Settings className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <h2 className="text-lg font-medium text-foreground mb-2">Coming Soon</h2>
                <p>This module is currently under development.</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {selectedMessage && <MessageModal msg={selectedMessage} />}
      {selectedHireRequest && <HireRequestModal msg={selectedHireRequest} />}
      {selectedPricingQuote && <PricingQuoteModal msg={selectedPricingQuote} />}
    </div>
  );
};

export default AdminDashboard;
