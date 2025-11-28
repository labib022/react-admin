// Theme Configuration Types
export interface ThemeConfig {
  theme: 'light' | 'dark';
  layoutMode: 'fluid' | 'detached';
  topbarColor: 'light' | 'dark' | 'brand';
  menuColor: 'light' | 'dark' | 'brand';
  sidenavSize: 'default' | 'compact' | 'condensed' | 'sm-hover' | 'full' | 'fullscreen';
}

// Menu Types
export interface MenuItem {
  key: string;
  label: string;
  icon?: string;
  url?: string;
  badge?: {
    text: string;
    variant: string;
  };
  children?: MenuItem[];
  isTitle?: boolean;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
}

// Notification Types
export interface Notification {
  id: string;
  avatar?: string;
  icon?: string;
  iconBg?: string;
  title: string;
  description: string;
  time: string;
  isRead: boolean;
}

// Dashboard Stats Types
export interface DashboardStats {
  totalOrders: number;
  totalRevenue: string;
  newUsers: number;
  customerSatisfaction: number;
}

// Brand Types
export interface Brand {
  id: string;
  logo: string;
  name: string;
  country: string;
  category: string;
  established: string;
  stores: number;
  products: number;
  status: 'Active' | 'Pending' | 'Inactive';
}

// Product Types
export interface Product {
  id: string;
  image: string;
  name: string;
  date: string;
  price: number;
  quantity: number;
  amount: number;
}

// Team Member Types
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  feedbacks: string;
}

// Chart Options Types
export interface ChartColors {
  primary: string;
  secondary: string;
  success: string;
  danger: string;
  warning: string;
  info: string;
}

// Calendar Event Types
export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end?: Date;
  className?: string;
  allDay?: boolean;
}

// Chat Types
export interface ChatMessage {
  id: string;
  content: string;
  sender: string;
  time: string;
  isOwn: boolean;
}

export interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastMessage?: string;
  unreadCount?: number;
}

// Email Types
export interface Email {
  id: string;
  from: {
    name: string;
    email: string;
    avatar?: string;
  };
  subject: string;
  preview: string;
  date: string;
  isStarred: boolean;
  isRead: boolean;
  labels?: string[];
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee?: User;
  dueDate?: string;
}

// Invoice Types
export interface Invoice {
  id: string;
  invoiceNumber: string;
  customer: {
    name: string;
    email: string;
    address: string;
  };
  date: string;
  dueDate: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Draft';
  items: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// File Manager Types
export interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  size?: string;
  modified: string;
  icon?: string;
}

// Project Types
export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'Active' | 'Completed' | 'On Hold';
  team: User[];
  deadline: string;
}

// Ticket Types
export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  createdBy: User;
  assignedTo?: User;
  createdAt: string;
}

// Table Column Types
export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

// Form Field Types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'file' | 'date';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    pattern?: RegExp;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
  };
}

// Language Types
export interface Language {
  code: string;
  name: string;
  flag: string;
}

// App Dropdown Types
export interface AppLink {
  name: string;
  icon: string;
  url: string;
}
