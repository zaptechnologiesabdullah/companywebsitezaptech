import { useState, useRef, useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Paperclip,
  Link2,
  X,
  FileText,
  Globe,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useToast } from "@/hooks/use-toast";
import { API_BASE_URL, SITE_ORIGIN } from "@/lib/apiConfig";
import { useSeoHead } from "@/lib/seoHead";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "zaptechnologies.online@gmail.com",
    href: "mailto:zaptechnologies.online@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 3014174921",
    href: "tel:+923014174921",
  },
  { icon: MapPin, label: "Office", value: "Multan, Pakistan", href: null },
  { icon: Clock, label: "Business Hours", value: "Mon – Fri: 9 AM – 6 PM PKT", href: null },
];

const faqs = [
  {
    q: "How do I start a project with Zap Technologies?",
    a: "Fill out the contact form above or email us directly. We respond within 24 hours to discuss your goals, timeline, and recommended architecture.",
  },
  {
    q: "What are your pricing models?",
    a: "We offer flexible engagement models: fixed-price milestones for well-defined scopes, hourly rates for ongoing sprints, and dedicated full-time developers.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. We provide post-launch maintenance and SLA support packages covering monitoring, security updates, bug fixes, and iterative feature delivery.",
  },
  {
    q: "What technologies do you work with?",
    a: "Our engineers work across React, Next.js, TypeScript, Node.js, Laravel, Python, Flutter, Swift, AWS, and modern AI/LLM integrations.",
  },
  {
    q: "How long does a typical project take?",
    a: "Focused websites and MVPs typically ship in 1–4 weeks, while full-scale web or mobile applications run 1–3 months depending on scope.",
  },
];

const inquiryTypes = [
  "General Inquiry",
  "Service Request",
  "Support Request",
  "Partnership Inquiry",
  "Other",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/zip",
  "text/plain",
];

const Contact = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const seoConfig = useMemo(() => {
    const origin = SITE_ORIGIN;
    const url = `${origin}/contact`;
    return {
      title: "Contact Zap Technologies | Book a Software Consultation",
      description:
        "Contact Zap Technologies to discuss custom web development, mobile apps, AI SaaS, or hiring dedicated developers. Direct reply from an engineering lead within 24 hours.",
      keywords: [
        "contact Zap Technologies",
        "book software consultation",
        "hire software developers",
        "custom web mobile app quote",
        "Multan software agency",
      ],
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      ogType: "website" as const,
      ogImage: `${origin}/logo.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ContactPage",
            "@id": `${url}#contact`,
            name: "Contact Zap Technologies",
            url,
          },
          {
            "@type": "LocalBusiness",
            "@id": `${origin}/#localbusiness`,
            name: "Zap Technologies",
            url: origin,
            image: `${origin}/logo.png`,
            email: "zaptechnologies.online@gmail.com",
            telephone: "+92-301-4174921",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Multan",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
            openingHours: "Mo-Fr 09:00-18:00",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Contact", item: url },
            ],
          },
        ],
      },
    };
  }, []);

  useSeoHead(seoConfig);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    budget: "",
    timeline: "",
    message: "",
    projectLink: "",
    serviceType: "",
    projectScope: "",
    issueType: "",
    urgency: "",
    existingProjectUrl: "",
    companyName: "",
    partnershipType: "",
    website: "",
    subject: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleChange = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      toast({
        title: "File too large",
        description: "Maximum file size is 10MB.",
        variant: "destructive",
      });
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Allowed: PDF, DOC, DOCX, PNG, JPG, WEBP, ZIP, TXT.",
        variant: "destructive",
      });
      return;
    }
    setSelectedFile(file);
  };

  const buildMetaData = () => {
    const metaData: Record<string, string> = {};
    if (formData.inquiryType === "Service Request") {
      if (formData.serviceType) metaData.serviceType = formData.serviceType;
      if (formData.projectScope) metaData.projectScope = formData.projectScope;
    } else if (formData.inquiryType === "Support Request") {
      if (formData.issueType) metaData.issueType = formData.issueType;
      if (formData.urgency) metaData.urgency = formData.urgency;
      if (formData.existingProjectUrl) metaData.existingProjectUrl = formData.existingProjectUrl;
    } else if (formData.inquiryType === "Partnership Inquiry") {
      if (formData.companyName) metaData.companyName = formData.companyName;
      if (formData.partnershipType) metaData.partnershipType = formData.partnershipType;
      if (formData.website) metaData.website = formData.website;
    }

    if (
      formData.inquiryType !== "Support Request" &&
      formData.inquiryType !== "Partnership Inquiry" &&
      formData.inquiryType !== "Other"
    ) {
      if (formData.budget) metaData.budget = formData.budget;
      if (formData.timeline) metaData.timeline = formData.timeline;
      if (formData.projectLink) metaData.projectLink = formData.projectLink;
    }

    return metaData;
  };

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.inquiryType || "General Inquiry",
        message: data.message,
        meta_data: buildMetaData(),
      };

      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to submit contact form");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        inquiryType: "",
        budget: "",
        timeline: "",
        message: "",
        projectLink: "",
        serviceType: "",
        projectScope: "",
        issueType: "",
        urgency: "",
        existingProjectUrl: "",
        companyName: "",
        partnershipType: "",
        website: "",
        subject: "",
      });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    onError: (e: Error) => {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill in name, email, and message.",
        variant: "destructive",
      });
      return;
    }
    submitMutation.mutate(formData);
  };

  const messagePlaceholders: Record<string, string> = {
    "Service Request": "Describe the service you need, key features, and target timeline...",
    "Support Request": "Describe the issue you're experiencing in detail...",
    "Partnership Inquiry": "Tell us about your organization and how you'd like to collaborate...",
    "General Inquiry": "Tell us about your project or inquiry...",
    Other: "What would you like to discuss?",
  };

  const renderFileUpload = () => (
    <div className="space-y-2">
      <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Paperclip className="w-4 h-4 text-brand-steel" />
        Attach a File (optional)
      </Label>
      <div className="relative">
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelect}
          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.zip,.txt"
          className="hidden"
          id="file-upload"
        />
        {!selectedFile ? (
          <label
            htmlFor="file-upload"
            className="flex items-center justify-center gap-3 p-4 border border-dashed border-border hover:border-brand-navy bg-background rounded-xl cursor-pointer transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-brand-steel-light flex items-center justify-center">
              <Paperclip className="w-4 h-4 text-brand-navy" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">Click to upload a file</p>
              <p className="text-xs text-muted-foreground">
                PDF, DOC, PNG, JPG, ZIP, TXT — Max 10MB
              </p>
            </div>
          </label>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-brand-steel-light border border-border rounded-xl">
            <div className="w-9 h-9 rounded-lg bg-background flex items-center justify-center border border-border">
              <FileText className="w-4 h-4 text-brand-navy" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive rounded-lg"
              onClick={() => {
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  const renderDynamicFields = () => {
    switch (formData.inquiryType) {
      case "Service Request":
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Service Needed *</Label>
                <Select
                  value={formData.serviceType}
                  onValueChange={(v) => handleChange("serviceType", v)}
                >
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Web Development">Web Development</SelectItem>
                    <SelectItem value="Mobile App Development">Mobile App Development</SelectItem>
                    <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                    <SelectItem value="Cloud & DevOps">Cloud &amp; DevOps</SelectItem>
                    <SelectItem value="AI / SaaS">AI / SaaS Solutions</SelectItem>
                    <SelectItem value="Custom Software">Custom Software</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Project Scope</Label>
                <Select
                  value={formData.projectScope}
                  onValueChange={(v) => handleChange("projectScope", v)}
                >
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select scope" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Small (Landing page / MVP)">
                      Small (Landing page / MVP)
                    </SelectItem>
                    <SelectItem value="Medium (Full website / App)">
                      Medium (Full website / App)
                    </SelectItem>
                    <SelectItem value="Large (Enterprise solution)">
                      Large (Enterprise solution)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">
                  Budget Range (optional)
                </Label>
                <Select value={formData.budget} onValueChange={(v) => handleChange("budget", v)}>
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="< $5k">Less than $5,000</SelectItem>
                    <SelectItem value="$5k-$15k">$5,000 – $15,000</SelectItem>
                    <SelectItem value="$15k-$50k">$15,000 – $50,000</SelectItem>
                    <SelectItem value="$50k+">$50,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Timeline</Label>
                <Select
                  value={formData.timeline}
                  onValueChange={(v) => handleChange("timeline", v)}
                >
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="When to start?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ASAP">As soon as possible</SelectItem>
                    <SelectItem value="1-2 months">1 – 2 months</SelectItem>
                    <SelectItem value="3-6 months">3 – 6 months</SelectItem>
                    <SelectItem value="Not sure">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="projectLink"
                className="flex items-center gap-2 text-sm font-semibold text-foreground"
              >
                <Link2 className="w-4 h-4 text-brand-steel" />
                Project Link / Reference URL (optional)
              </Label>
              <Input
                id="projectLink"
                type="url"
                placeholder="https://your-project.com or https://figma.com/..."
                value={formData.projectLink}
                onChange={(e) => handleChange("projectLink", e.target.value)}
                maxLength={500}
                className="bg-background border-border rounded-lg h-11"
              />
            </div>
            {renderFileUpload()}
          </>
        );

      case "Support Request":
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Issue Type *</Label>
                <Select
                  value={formData.issueType}
                  onValueChange={(v) => handleChange("issueType", v)}
                >
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bug / Error">Bug / Error</SelectItem>
                    <SelectItem value="Performance Issue">Performance Issue</SelectItem>
                    <SelectItem value="Feature Not Working">Feature Not Working</SelectItem>
                    <SelectItem value="Account / Access Issue">Account / Access Issue</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Urgency</Label>
                <Select value={formData.urgency} onValueChange={(v) => handleChange("urgency", v)}>
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select urgency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low – No rush</SelectItem>
                    <SelectItem value="Medium">Medium – Within a few days</SelectItem>
                    <SelectItem value="High">High – Urgent, blocking work</SelectItem>
                    <SelectItem value="Critical">Critical – System down</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="existingProjectUrl"
                className="flex items-center gap-2 text-sm font-semibold text-foreground"
              >
                <Link2 className="w-4 h-4 text-brand-steel" />
                Affected Project / URL
              </Label>
              <Input
                id="existingProjectUrl"
                type="url"
                placeholder="https://your-app.com/affected-page"
                value={formData.existingProjectUrl}
                onChange={(e) => handleChange("existingProjectUrl", e.target.value)}
                maxLength={500}
                className="bg-background border-border rounded-lg h-11"
              />
            </div>
            {renderFileUpload()}
          </>
        );

      case "Partnership Inquiry":
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-sm font-semibold text-foreground">
                  Company Name *
                </Label>
                <Input
                  id="companyName"
                  placeholder="Your company name"
                  value={formData.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  maxLength={100}
                  className="bg-background border-border rounded-lg h-11"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Partnership Type</Label>
                <Select
                  value={formData.partnershipType}
                  onValueChange={(v) => handleChange("partnershipType", v)}
                >
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Technology Partner">Technology Partner</SelectItem>
                    <SelectItem value="Reseller / Referral">Reseller / Referral</SelectItem>
                    <SelectItem value="White Label">White Label</SelectItem>
                    <SelectItem value="Joint Venture">Joint Venture</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="website"
                className="flex items-center gap-2 text-sm font-semibold text-foreground"
              >
                <Globe className="w-4 h-4 text-brand-steel" />
                Company Website
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://yourcompany.com"
                value={formData.website}
                onChange={(e) => handleChange("website", e.target.value)}
                maxLength={500}
                className="bg-background border-border rounded-lg h-11"
              />
            </div>
          </>
        );

      case "Other":
        return (
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-sm font-semibold text-foreground">
              Subject *
            </Label>
            <Input
              id="subject"
              placeholder="What is this about?"
              value={formData.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              maxLength={200}
              className="bg-background border-border rounded-lg h-11"
            />
          </div>
        );

      case "General Inquiry":
      default:
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">
                  Budget Range (optional)
                </Label>
                <Select value={formData.budget} onValueChange={(v) => handleChange("budget", v)}>
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="< $5k">Less than $5,000</SelectItem>
                    <SelectItem value="$5k-$15k">$5,000 – $15,000</SelectItem>
                    <SelectItem value="$15k-$50k">$15,000 – $50,000</SelectItem>
                    <SelectItem value="$50k+">$50,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">
                  Timeline (optional)
                </Label>
                <Select
                  value={formData.timeline}
                  onValueChange={(v) => handleChange("timeline", v)}
                >
                  <SelectTrigger className="bg-background border-border rounded-lg h-11">
                    <SelectValue placeholder="When to start?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ASAP">As soon as possible</SelectItem>
                    <SelectItem value="1-2 months">1 – 2 months</SelectItem>
                    <SelectItem value="3-6 months">3 – 6 months</SelectItem>
                    <SelectItem value="Not sure">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="projectLink"
                className="flex items-center gap-2 text-sm font-semibold text-foreground"
              >
                <Link2 className="w-4 h-4 text-brand-steel" />
                Project Link / Reference URL (optional)
              </Label>
              <Input
                id="projectLink"
                type="url"
                placeholder="https://your-project.com or https://figma.com/..."
                value={formData.projectLink}
                onChange={(e) => handleChange("projectLink", e.target.value)}
                maxLength={500}
                className="bg-background border-border rounded-lg h-11"
              />
            </div>
            {renderFileUpload()}
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-24 bg-brand-navy-dark text-white border-b border-white/10">
        <div className="container px-4 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-brand-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
              Start a Conversation
            </span>
            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Get in Touch with Our Team
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or need dedicated engineering capacity? Share your requirements below and we'll reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Form + Sidebar */}
      <section className="py-16 sm:py-24 bg-background border-b border-border">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-3 bg-secondary/50 border border-border rounded-2xl p-6 sm:p-9 space-y-5"
            >
              <div className="pb-2 border-b border-border">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Send Us a Message
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Tell us about your scope, timeline, or technical goals.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold text-foreground">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    maxLength={100}
                    className="bg-background border-border rounded-lg h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    maxLength={255}
                    className="bg-background border-border rounded-lg h-11"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-semibold text-foreground">
                    Phone (optional)
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    maxLength={20}
                    className="bg-background border-border rounded-lg h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Inquiry Type</Label>
                  <Select
                    value={formData.inquiryType}
                    onValueChange={(v) => handleChange("inquiryType", v)}
                  >
                    <SelectTrigger className="bg-background border-border rounded-lg h-11">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {inquiryTypes.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {renderDynamicFields()}

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-semibold text-foreground">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  placeholder={
                    messagePlaceholders[formData.inquiryType] ||
                    messagePlaceholders["General Inquiry"]
                  }
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  required
                  maxLength={2000}
                  className="bg-background border-border rounded-xl resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto bg-brand-navy hover:bg-brand-navy-mid text-white rounded-lg px-9 h-12 text-sm sm:text-base font-semibold gap-2"
                disabled={submitMutation.isPending}
              >
                {submitMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {submitMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-background border border-border rounded-2xl p-6 sm:p-8 space-y-6">
                <h3 className="text-lg font-bold text-foreground">Direct Contact</h3>
                <div className="space-y-5">
                  {contactInfo.map((c) => (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-steel-light flex items-center justify-center text-brand-navy">
                        <c.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {c.label}
                        </p>
                        {c.href ? (
                          <a
                            href={c.href}
                            className="text-sm font-medium text-foreground hover:text-brand-navy transition-colors break-all"
                          >
                            {c.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground">{c.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-navy-dark text-white rounded-2xl p-6 sm:p-8 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
                  What Happens Next
                </span>
                <h3 className="text-lg font-bold text-white">Fast, Clear Response</h3>
                <ul className="space-y-3 text-sm text-white/80">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold-light shrink-0 mt-0.5" />
                    <span>Direct reply from an engineering lead within 24 hours.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold-light shrink-0 mt-0.5" />
                    <span>Scoped roadmap, milestone plan, and transparent pricing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold-light shrink-0 mt-0.5" />
                    <span>NDA available upfront before sharing proprietary specs.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="py-16 sm:py-20 bg-secondary border-b border-border">
        <div className="container px-4 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Our Office
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Multan, Pakistan — Serving Clients Globally
            </h2>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border bg-background">
            <iframe
              title="Zap Technologies Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110067.67794830027!2d71.39032695!3d30.19679235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b316722cee601%3A0x3424f3e0b59eed13!2sMultan%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container px-4 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
              Common Questions
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-background border border-border rounded-xl px-6 py-1 data-[state=open]:border-brand-navy/40 transition-colors"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-foreground hover:text-brand-navy hover:no-underline gap-3 py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4 pt-1">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Contact;
