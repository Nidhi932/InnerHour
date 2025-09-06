import { Provider, TimeSlot } from "../types/roster";

export const mockProviders: Provider[] = [
  {
    id: "1",
    name: "Pratishtha Trivedi Mirza",
    image: "/assets/user.png",
    specialties: ["Cardiology", "Internal Medicine"],
    services: ["Consultation", "Emergency", "Follow-up"],
    types: ["In-person", "Telemedicine"],
    centers: ["Main Hospital", "Cardiac Center"],
  },
  {
    id: "2",
    name: "Dr. Sarah Johnson",
    image: "/assets/user.png",
    specialties: ["Pediatrics", "Family Medicine"],
    services: ["Consultation", "Vaccination", "Check-up"],
    types: ["In-person", "Telemedicine"],
    centers: ["Main Hospital", "Pediatric Center"],
  },
  {
    id: "3",
    name: "Dr. Michael Chen",
    image: "/assets/user.png",
    specialties: ["Orthopedics", "Sports Medicine"],
    services: ["Consultation", "Surgery", "Therapy"],
    types: ["In-person"],
    centers: ["Main Hospital", "Sports Medicine Center"],
  },
];

// Generate time slots for the next 7 days
export const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const statuses: TimeSlot["status"][] = [
    "online",
    "offline",
    "mixed",
    "blocked",
    "available",
  ];

  for (let day = 0; day < 7; day++) {
    const date = new Date();
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split("T")[0];

    // Generate slots from 8:00 AM to 6:00 PM (15-minute intervals)
    for (let hour = 8; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const time = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;

        mockProviders.forEach((provider) => {
          slots.push({
            id: `${provider.id}-${dateStr}-${time}`,
            time,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            duration: 15,
            providerId: provider.id,
            date: dateStr,
          });
        });
      }
    }
  }

  return slots;
};

export const mockTimeSlots = generateTimeSlots();

// Mock data for filters
export const mockServices = [
  "Consultation",
  "Emergency",
  "Follow-up",
  "Vaccination",
  "Check-up",
  "Surgery",
  "Therapy",
];
export const mockTypes = ["In-person", "Telemedicine"];
export const mockCenters = [
  "Main Hospital",
  "Cardiac Center",
  "Pediatric Center",
  "Sports Medicine Center",
];
