export interface Provider {
  id: string;
  name: string;
  image: string;
  specialties: string[];
  services: string[];
  types: string[];
  centers: string[];
}

export interface TimeSlot {
  id: string;
  time: string;
  status: 'online' | 'offline' | 'mixed' | 'blocked' | 'available' | 'unavailable';
  duration: number; // in minutes
  providerId: string;
  date: string;
}

export interface RosterFilters {
  services: string[];
  types: string[];
  centers: string[];
  searchQuery: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  status: TimeSlot['status'];
  providerId: string;
}

export type ViewMode = 'slots' | 'calendar';