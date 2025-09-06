import { TimeSlot, Provider } from "@/types/roster";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TimeSlotGridProps {
  providers: Provider[];
  timeSlots: TimeSlot[];
  selectedDate: string;
}

const getStatusColor = (status: TimeSlot["status"]) => {
  const colors = {
    online: "bg-status-online text-status-online-fg",
    offline: "bg-status-offline text-status-offline-fg",
    mixed: "bg-status-mixed text-status-mixed-fg",
    blocked: "bg-status-blocked text-status-blocked-fg",
    available: "bg-status-available text-status-available-fg",
    unavailable: "bg-status-unavailable text-status-unavailable-fg",
  };
  return colors[status];
};

const getStatusText = (status: TimeSlot["status"]) => {
  const texts = {
    online: "ONL",
    offline: "OFF",
    mixed: "MIX",
    blocked: "BLK",
    available: "AVL",
    unavailable: "UNA",
  };
  return texts[status];
};

export const TimeSlotGrid = ({
  providers,
  timeSlots,
  selectedDate,
}: TimeSlotGridProps) => {
  // Get unique times for the selected date
  const times = Array.from(
    new Set(
      timeSlots
        .filter((slot) => slot.date === selectedDate)
        .map((slot) => slot.time)
    )
  ).sort();

  // Get slots for a specific provider and time
  const getSlot = (providerId: string, time: string) => {
    return timeSlots.find(
      (slot) =>
        slot.providerId === providerId &&
        slot.time === time &&
        slot.date === selectedDate
    );
  };

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-2">
          Showing full schedules for Thu, 21 Sep 2024
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Showing up to 5 providers to view their availability specifically.
        </p>

        {/* Legend */}
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-status-online"></div>
            <span>Online Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-status-offline"></div>
            <span>Offline Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-status-blocked"></div>
            <span>Blocked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-status-mixed"></div>
            <span>Mixed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-status-available"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-status-unavailable"></div>
            <span>Unavailable</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {providers.map((provider) => {
          const todaySlots = timeSlots.filter(
            (slot) =>
              slot.providerId === provider.id && slot.date === selectedDate
          );

          return (
            <Card key={provider.id} className="p-4 border border-border">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-medium text-sm text-foreground">
                    {provider.name}
                  </h3>
                  <div className="flex gap-2 mt-1">
                    <span className="w-2 h-2 rounded-full bg-status-online"></span>
                    <span className="w-2 h-2 rounded-full bg-status-unavailable"></span>
                  </div>
                </div>
              </div>

              {/* Time slots grid */}
              <div className="grid grid-cols-8 gap-1 text-xs">
                {times.slice(0, 32).map((time) => {
                  const slot = getSlot(provider.id, time);
                  if (!slot) return null;

                  return (
                    <div
                      key={`${provider.id}-${time}`}
                      className="flex flex-col items-center"
                    >
                      <div className="text-muted-foreground mb-1 text-[10px]">
                        {time}
                      </div>
                      <Badge
                        className={cn(
                          "text-[9px] px-1 py-0.5 h-6 min-w-[40px] font-medium",
                          getStatusColor(slot.status)
                        )}
                      >
                        {getStatusText(slot.status)}
                      </Badge>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 text-right">
                <button className="text-status-mixed text-xs hover:underline">
                  View Calendar →
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
