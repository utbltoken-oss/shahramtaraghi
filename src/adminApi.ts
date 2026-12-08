import { BookingSession, Language, ManagedBlogPost, SiteContent, YoutubeItem } from './types';

export class AdminApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
  }
}

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  if (url.startsWith('/api/admin/') && !url.endsWith('/login')) headers.set('X-Admin-Request', '1');

  const response = await fetch(url, { ...init, headers, credentials: 'same-origin' });
  if (!response.ok) {
    let message = `درخواست ناموفق بود (${response.status}).`;
    try {
      const body = await response.json() as { error?: string };
      if (body.error) message = body.error;
    } catch {
      message = `پاسخ سرور قابل خواندن نیست (${response.status}).`;
    }
    throw new AdminApiError(message, response.status);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function fetchPublicContent(): Promise<SiteContent> {
  return request<SiteContent>('/api/public/content');
}

export function fetchBookedSlots(date: string): Promise<{ bookedSlots: string[] }> {
  return request<{ bookedSlots: string[] }>(`/api/public/availability/${encodeURIComponent(date)}`);
}

export function createBooking(
  booking: Omit<BookingSession, 'id' | 'status' | 'createdAt'> & { language: Language },
): Promise<BookingSession> {
  return request<BookingSession>('/api/public/bookings', {
    method: 'POST',
    body: JSON.stringify(booking),
  });
}

export function checkAdminSession(): Promise<{ authenticated: boolean }> {
  return request<{ authenticated: boolean }>('/api/admin/session');
}

export function loginAdmin(username: string, password: string): Promise<{ authenticated: boolean }> {
  return request<{ authenticated: boolean }>('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export function fetchAdminContent(): Promise<SiteContent> {
  return request<SiteContent>('/api/admin/content');
}

export function fetchAdminBookings(): Promise<BookingSession[]> {
  return request<BookingSession[]>('/api/admin/bookings');
}

export function updateBookingStatus(id: string, status: BookingSession['status']): Promise<BookingSession> {
  return request<BookingSession>(`/api/admin/bookings/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function updateSectionVisibility(
  sectionVisibility: SiteContent['sectionVisibility'],
): Promise<SiteContent> {
  return request<SiteContent>('/api/admin/sections', {
    method: 'PATCH',
    body: JSON.stringify({ sectionVisibility }),
  });
}

export function saveBlogPost(post: Omit<ManagedBlogPost, 'id'>, id?: string): Promise<ManagedBlogPost> {
  return request<ManagedBlogPost>(id ? `/api/admin/blog/${encodeURIComponent(id)}` : '/api/admin/blog', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(post),
  });
}

export function deleteBlogPost(id: string): Promise<void> {
  return request<void>(`/api/admin/blog/${encodeURIComponent(id)}`, { method: 'DELETE' });
}

export function saveYoutubeItem(item: Omit<YoutubeItem, 'id'>): Promise<YoutubeItem> {
  return request<YoutubeItem>('/api/admin/youtube', {
    method: 'POST',
    body: JSON.stringify(item),
  });
}

export function deleteYoutubeItem(id: string): Promise<void> {
  return request<void>(`/api/admin/youtube/${encodeURIComponent(id)}`, { method: 'DELETE' });
}

export function uploadAdminImage(file: File): Promise<{ image: string }> {
  const form = new FormData();
  form.set('file', file);
  return request<{ image: string }>('/api/admin/images', { method: 'POST', body: form });
}

export function logoutAdmin(): Promise<void> {
  return request<void>('/api/admin/logout', { method: 'POST' });
}
