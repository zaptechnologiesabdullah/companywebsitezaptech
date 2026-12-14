import { API_BASE_URL } from "./apiConfig";
import type {
  MentorshipFormat,
  MentorshipLevel,
  MentorshipProgramSlug,
  MentorshipStatus,
} from "@/data/mentorshipPrograms";

export interface MentorshipApplicationPayload {
  full_name: string;
  email: string;
  phone: string;
  city_country: string;
  program: MentorshipProgramSlug;
  current_level: MentorshipLevel;
  current_role?: string | null;
  goals: string;
  background?: string | null;
  preferred_format: MentorshipFormat;
  availability?: string | null;
  portfolio_url?: string | null;
  linkedin_url?: string | null;
  heard_from?: string | null;
}

export interface MentorshipApplication extends MentorshipApplicationPayload {
  id: number;
  status: MentorshipStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminMentorshipListMeta {
  total: number;
  new: number;
  contacted: number;
  accepted: number;
  waitlisted: number;
  rejected: number;
}

export interface AdminMentorshipListResponse {
  data: MentorshipApplication[];
  meta: AdminMentorshipListMeta;
}

export class MentorshipApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = "MentorshipApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function handleJson<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const firstFieldError = body?.errors
      ? Object.values(body.errors as Record<string, string[]>)[0]?.[0]
      : undefined;
    throw new MentorshipApiError(
      firstFieldError || body?.message || `Request failed (${response.status})`,
      response.status,
      body?.errors
    );
  }
  return body as T;
}

export async function submitMentorshipApplication(
  payload: MentorshipApplicationPayload
): Promise<{ message: string; data: { id: number } }> {
  const res = await fetch(`${API_BASE_URL}/mentorship-applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleJson<{ message: string; data: { id: number } }>(res);
}

export async function fetchAdminMentorshipApplications(
  token: string,
  params?: { status?: string; program?: string; search?: string }
): Promise<AdminMentorshipListResponse> {
  const qs = new URLSearchParams();
  if (params?.status && params.status !== "all") qs.set("status", params.status);
  if (params?.program && params.program !== "all") qs.set("program", params.program);
  if (params?.search?.trim()) qs.set("search", params.search.trim());

  const query = qs.toString() ? `?${qs.toString()}` : "";
  const res = await fetch(`${API_BASE_URL}/admin/mentorship-applications${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return handleJson<AdminMentorshipListResponse>(res);
}

export async function updateAdminMentorshipApplication(
  token: string,
  id: number,
  payload: { status?: MentorshipStatus; admin_notes?: string | null }
): Promise<{ message?: string; data: MentorshipApplication }> {
  const res = await fetch(`${API_BASE_URL}/admin/mentorship-applications/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleJson<{ message?: string; data: MentorshipApplication }>(res);
}

export async function deleteAdminMentorshipApplication(
  token: string,
  id: number
): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE_URL}/admin/mentorship-applications/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return handleJson<{ message: string }>(res);
}
