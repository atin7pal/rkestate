import { useState, useCallback } from "react";
import { properties as initialProperties, testimonials as initialTestimonials, blogPosts as initialBlogPosts, events as initialEvents } from "./data";
import type { Property, Testimonial, BlogPost, Event } from "./data";

// Simple global state using module-level variables + re-render triggers
let _properties = [...initialProperties];
let _testimonials = [...initialTestimonials];
let _blogPosts = [...initialBlogPosts];
let _events = [...initialEvents];

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  property: string;
  date: string;
  status: "New" | "Contacted" | "Closed";
  message: string;
}

let _inquiries: Inquiry[] = [
  { id: "1", name: "Vikram Patel", email: "vikram@email.com", phone: "+91 98765 00001", property: "Grand Villa Residences", date: "Feb 12, 2026", status: "New", message: "Interested in a site visit this weekend." },
  { id: "2", name: "Meera Joshi", email: "meera@email.com", phone: "+91 98765 00002", property: "Lakeside Premium Flat", date: "Feb 11, 2026", status: "Contacted", message: "Looking for 3BHK with lake view." },
  { id: "3", name: "Suresh Kumar", email: "suresh@email.com", phone: "+91 98765 00003", property: "Azure Sky Apartments", date: "Feb 10, 2026", status: "New", message: "Need home loan assistance." },
  { id: "4", name: "Ananya Das", email: "ananya@email.com", phone: "+91 98765 00004", property: "The Penthouse Collection", date: "Feb 9, 2026", status: "Closed", message: "Booking confirmed." },
  { id: "5", name: "Karan Singh", email: "karan@email.com", phone: "+91 98765 00005", property: "Green Valley Townhouses", date: "Feb 8, 2026", status: "New", message: "Want to compare with other options." },
];

let _isLoggedIn = false;

let _settings = {
  siteTitle: "RK Estate - Premium Real Estate",
  metaDescription: "Discover premium properties across India. Buy, rent, or invest in luxury real estate with RK Estate.",
  phone: "+91 98765 43210",
  email: "hello@rkestate.in",
  instagram: "",
  linkedin: "",
  twitter: "",
};

// Listeners for re-renders
type Listener = () => void;
const listeners = new Set<Listener>();
const notify = () => listeners.forEach((l) => l());

function useStore<T>(getter: () => T): T {
  const [, setTick] = useState(0);
  const rerender = useCallback(() => setTick((t) => t + 1), []);
  
  // Register listener on mount
  useState(() => {
    listeners.add(rerender);
    return () => listeners.delete(rerender);
  });

  return getter();
}

// Properties
export const useProperties = () => useStore(() => _properties);
export const addProperty = (p: Omit<Property, "id">) => {
  _properties = [..._properties, { ...p, id: String(Date.now()) }];
  notify();
};
export const updateProperty = (id: string, data: Partial<Property>) => {
  _properties = _properties.map((p) => (p.id === id ? { ...p, ...data } : p));
  notify();
};
export const deleteProperty = (id: string) => {
  _properties = _properties.filter((p) => p.id !== id);
  notify();
};

// Blog Posts
export const useBlogPosts = () => useStore(() => _blogPosts);
export const addBlogPost = (p: Omit<BlogPost, "id">) => {
  _blogPosts = [..._blogPosts, { ...p, id: String(Date.now()) }];
  notify();
};
export const updateBlogPost = (id: string, data: Partial<BlogPost>) => {
  _blogPosts = _blogPosts.map((p) => (p.id === id ? { ...p, ...data } : p));
  notify();
};
export const deleteBlogPost = (id: string) => {
  _blogPosts = _blogPosts.filter((p) => p.id !== id);
  notify();
};

// Events
export const useEvents = () => useStore(() => _events);
export const addEvent = (e: Omit<Event, "id">) => {
  _events = [..._events, { ...e, id: String(Date.now()) }];
  notify();
};
export const updateEvent = (id: string, data: Partial<Event>) => {
  _events = _events.map((e) => (e.id === id ? { ...e, ...data } : e));
  notify();
};
export const deleteEvent = (id: string) => {
  _events = _events.filter((e) => e.id !== id);
  notify();
};

// Testimonials
export const useTestimonials = () => useStore(() => _testimonials);
export const addTestimonial = (t: Omit<Testimonial, "id">) => {
  _testimonials = [..._testimonials, { ...t, id: String(Date.now()) }];
  notify();
};
export const updateTestimonial = (id: string, data: Partial<Testimonial>) => {
  _testimonials = _testimonials.map((t) => (t.id === id ? { ...t, ...data } : t));
  notify();
};
export const deleteTestimonial = (id: string) => {
  _testimonials = _testimonials.filter((t) => t.id !== id);
  notify();
};

// Inquiries
export const useInquiries = () => useStore(() => _inquiries);
export const updateInquiryStatus = (id: string, status: Inquiry["status"]) => {
  _inquiries = _inquiries.map((i) => (i.id === id ? { ...i, status } : i));
  notify();
};
export const deleteInquiry = (id: string) => {
  _inquiries = _inquiries.filter((i) => i.id !== id);
  notify();
};

// Auth
export const useIsLoggedIn = () => useStore(() => _isLoggedIn);
export const login = () => { _isLoggedIn = true; notify(); };
export const logout = () => { _isLoggedIn = false; notify(); };

// Settings
export const useSettings = () => useStore(() => _settings);
export const updateSettings = (data: Partial<typeof _settings>) => {
  _settings = { ..._settings, ...data };
  notify();
};
