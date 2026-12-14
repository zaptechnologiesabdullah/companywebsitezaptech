import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import {
  Search,
  Loader2,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Trash2,
  Save,
  Clock,
  MessageCircle,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  MENTORSHIP_PROGRAMS,
  LEVEL_LABELS,
  FORMAT_LABELS,
  STATUS_LABELS,
  getProgramTitle,
  type MentorshipStatus,
} from "@/data/mentorshipPrograms";
import {
  fetchAdminMentorshipApplications,
  updateAdminMentorshipApplication,
  deleteAdminMentorshipApplication,
  MentorshipApiError,
  type MentorshipApplication,
  type AdminMentorshipListMeta,
} from "@/lib/mentorshipApi";

const STATUS_BADGE_CLASSES: Record<MentorshipStatus, string> = {
  new: "bg-brand-steel-light text-brand-navy border-brand-navy/20",
  contacted: "bg-brand-gold-soft text-brand-gold-dark border-brand-gold/40",
  accepted: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30",
  waitlisted: "bg-slate-100 text-slate-700 border-slate-300",
  rejected: "bg-destructive/10 text-destructive border-destructive/30",
};

function toWhatsAppUrl(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}`;
}

const AdminMentorshipManager = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [applications, setApplications] = useState<MentorshipApplication[]>([]);
  const [meta, setMeta] = useState<AdminMentorshipListMeta>({
    total: 0,
    new: 0,
    contacted: 0,
    accepted: 0,
    waitlisted: 0,
    rejected: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [programFilter, setProgramFilter] = useState<string>("all");

  // Detail modal state
  const [selected, setSelected] = useState<MentorshipApplication | null>(null);
  const [editStatus, setEditStatus] = useState<MentorshipStatus>("new");
  const [editNotes, setEditNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Delete confirm modal state
  const [deletingApp, setDeletingApp] = useState<MentorshipApplication | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const getToken = useCallback(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin/login");
      return null;
    }
    return token;
  }, [navigate]);

  const loadApplications = useCallback(async () => {
    const token = getToken();
    if (!token) return;
    setIsLoading(true);
    try {
      const res = await fetchAdminMentorshipApplications(token, {
        status: statusFilter,
        program: programFilter,
        search,
      });
      setApplications(res.data);
      setMeta(res.meta);
    } catch (err) {
      if (err instanceof MentorshipApiError && err.status === 401) {
        localStorage.removeItem("admin_token");
        navigate("/admin/login");
        return;
      }
      toast({
        title: "Failed to load applications",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [getToken, navigate, programFilter, search, statusFilter, toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadApplications();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadApplications]);

  const openDetail = (app: MentorshipApplication) => {
    setSelected(app);
    setEditStatus(app.status);
    setEditNotes(app.admin_notes || "");
  };

  const handleSaveReview = async () => {
    if (!selected) return;
    const token = getToken();
    if (!token) return;
    setIsSaving(true);
    try {
      const res = await updateAdminMentorshipApplication(token, selected.id, {
        status: editStatus,
        admin_notes: editNotes.trim() || null,
      });
      setSelected(res.data);
      toast({
        title: "Application updated",
        description: `Status set to ${STATUS_LABELS[res.data.status]}.`,
      });
      await loadApplications();
    } catch (err) {
      toast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Could not save changes",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingApp) return;
    const token = getToken();
    if (!token) return;
    setIsDeleting(true);
    try {
      await deleteAdminMentorshipApplication(token, deletingApp.id);
      toast({
        title: "Application deleted",
        description: `Removed application from ${deletingApp.full_name}.`,
      });
      if (selected?.id === deletingApp.id) {
        setSelected(null);
      }
      setDeletingApp(null);
      await loadApplications();
    } catch (err) {
      toast({
        title: "Delete failed",
        description: err instanceof Error ? err.message : "Could not delete application",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Mentorship Applications</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Review incoming 1-on-1 mentorship applicants, update screening status, and keep internal notes.
        </p>
      </div>

      {/* Stat Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Total", value: meta.total, accent: "text-foreground" },
          { label: "New", value: meta.new, accent: "text-brand-navy" },
          { label: "Contacted", value: meta.contacted, accent: "text-brand-gold-dark" },
          { label: "Accepted", value: meta.accepted, accent: "text-emerald-700" },
          { label: "Waitlisted", value: meta.waitlisted, accent: "text-slate-700" },
          { label: "Rejected", value: meta.rejected, accent: "text-destructive" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {stat.label}
            </p>
            <p className={`text-2xl font-bold mt-1 ${stat.accent}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search by applicant name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-lg border-border bg-card h-10"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground"
        >
          <option value="all">All Statuses</option>
          {(Object.keys(STATUS_LABELS) as MentorshipStatus[]).map((st) => (
            <option key={st} value={st}>
              {STATUS_LABELS[st]}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by program"
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value)}
          className="h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground max-w-xs"
        >
          <option value="all">All Programs</option>
          {MENTORSHIP_PROGRAMS.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.shortTitle}
            </option>
          ))}
        </select>
      </div>

      {/* Applications List */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="w-7 h-7 animate-spin text-brand-navy" />
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center p-12 text-muted-foreground">
            <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium text-foreground">No mentorship applications found.</p>
            <p className="text-xs mt-1">
              Applications submitted on /mentorship will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Applicant</th>
                  <th className="px-5 py-3.5 font-semibold">Program</th>
                  <th className="px-5 py-3.5 font-semibold">Level &amp; Format</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Submitted</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    onClick={() => openDetail(app)}
                    className="hover:bg-muted/30 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">{app.full_name}</p>
                      <p className="text-xs text-muted-foreground">{app.email}</p>
                      <p className="text-xs text-muted-foreground">{app.city_country}</p>
                    </td>
                    <td className="px-5 py-4 max-w-xs">
                      <p className="font-medium text-foreground leading-snug">
                        {getProgramTitle(app.program)}
                      </p>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <p className="text-xs font-semibold text-foreground">
                        {LEVEL_LABELS[app.current_level] || app.current_level}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {FORMAT_LABELS[app.preferred_format] || app.preferred_format}
                      </p>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          STATUS_BADGE_CLASSES[app.status] || STATUS_BADGE_CLASSES.new
                        }`}
                      >
                        {STATUS_LABELS[app.status] || app.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted-foreground whitespace-nowrap">
                      {format(new Date(app.created_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 gap-1.5"
                          onClick={(e) => {
                            e.stopPropagation();
                            openDetail(app);
                          }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeletingApp(app);
                          }}
                          title="Delete application"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Readable Detail Dialog */}
      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 flex-wrap pr-6">
                  <DialogTitle className="text-xl font-bold text-foreground">
                    {selected.full_name}
                  </DialogTitle>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      STATUS_BADGE_CLASSES[selected.status] || STATUS_BADGE_CLASSES.new
                    }`}
                  >
                    {STATUS_LABELS[selected.status] || selected.status}
                  </span>
                </div>
                <DialogDescription className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  Submitted on {format(new Date(selected.created_at), "PPP 'at' p")}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 mt-3">
                {/* Program & Format Card */}
                <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Mentorship Track &amp; Preference
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="sm:col-span-2">
                      <p className="text-xs text-muted-foreground">Selected Program</p>
                      <p className="font-semibold text-foreground mt-0.5">
                        {getProgramTitle(selected.program)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Current Skill Level</p>
                      <p className="font-medium text-foreground mt-0.5">
                        {LEVEL_LABELS[selected.current_level] || selected.current_level}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Preferred Format</p>
                      <p className="font-medium text-foreground mt-0.5">
                        {FORMAT_LABELS[selected.preferred_format] || selected.preferred_format}
                      </p>
                    </div>
                    {selected.current_role && (
                      <div>
                        <p className="text-xs text-muted-foreground">Current Role</p>
                        <p className="font-medium text-foreground mt-0.5">
                          {selected.current_role}
                        </p>
                      </div>
                    )}
                    {selected.availability && (
                      <div>
                        <p className="text-xs text-muted-foreground">Weekly Availability</p>
                        <p className="font-medium text-foreground mt-0.5">
                          {selected.availability}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Applicant Contact Card */}
                <div className="rounded-xl border border-border bg-background p-4 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Contact Details
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-brand-steel shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Email</p>
                        <a
                          href={`mailto:${selected.email}`}
                          className="font-medium text-brand-navy hover:underline break-all"
                        >
                          {selected.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-brand-steel shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">Phone / WhatsApp</p>
                        <div className="flex items-center gap-2 flex-wrap mt-0.5">
                          <a
                            href={`tel:${selected.phone}`}
                            className="font-medium text-foreground hover:text-brand-navy"
                          >
                            {selected.phone}
                          </a>
                          <a
                            href={toWhatsAppUrl(selected.phone)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md hover:bg-emerald-500/20"
                          >
                            <MessageCircle className="w-3 h-3" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-brand-steel shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="font-medium text-foreground">{selected.city_country}</p>
                      </div>
                    </div>

                    {selected.heard_from && (
                      <div>
                        <p className="text-xs text-muted-foreground">Heard From</p>
                        <p className="font-medium text-foreground">{selected.heard_from}</p>
                      </div>
                    )}
                  </div>

                  {(selected.portfolio_url || selected.linkedin_url) && (
                    <div className="pt-3 border-t border-border flex flex-wrap gap-3">
                      {selected.portfolio_url && (
                        <a
                          href={selected.portfolio_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy bg-brand-steel-light px-3 py-1.5 rounded-lg hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Portfolio / GitHub
                        </a>
                      )}
                      {selected.linkedin_url && (
                        <a
                          href={selected.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy bg-brand-steel-light px-3 py-1.5 rounded-lg hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          LinkedIn Profile
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Goals */}
                <div className="rounded-xl border border-border bg-background p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Goals — What They Want to Achieve
                  </p>
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                    {selected.goals}
                  </p>
                </div>

                {/* Background */}
                {selected.background && (
                  <div className="rounded-xl border border-border bg-background p-4 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                      Current Background &amp; Blockers
                    </p>
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                      {selected.background}
                    </p>
                  </div>
                )}

                {/* Admin Review Controls */}
                <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Screening Status &amp; Internal Notes
                  </p>

                  <div className="space-y-1.5">
                    <Label htmlFor="admin-mentorship-status" className="text-xs font-semibold">
                      Application Status
                    </Label>
                    <select
                      id="admin-mentorship-status"
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as MentorshipStatus)}
                      className="flex h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
                    >
                      {(Object.keys(STATUS_LABELS) as MentorshipStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="admin-mentorship-notes" className="text-xs font-semibold">
                      Admin Notes (internal only)
                    </Label>
                    <Textarea
                      id="admin-mentorship-notes"
                      rows={3}
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="Screening call notes, assigned mentor, quoted schedule..."
                      className="bg-background border-border"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5"
                      onClick={() => setDeletingApp(selected)}
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Application
                    </Button>

                    <Button
                      type="button"
                      onClick={handleSaveReview}
                      disabled={isSaving}
                      className="bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold gap-2"
                    >
                      {isSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      Save Changes
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={Boolean(deletingApp)} onOpenChange={(open) => !open && setDeletingApp(null)}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle>Delete Mentorship Application?</DialogTitle>
            <DialogDescription>
              This will permanently remove the application from{" "}
              <span className="font-semibold text-foreground">{deletingApp?.full_name}</span>.
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setDeletingApp(null)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
            >
              {isDeleting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Delete Application
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMentorshipManager;
