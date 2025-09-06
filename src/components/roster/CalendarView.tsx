import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Provider, TimeSlot } from '@/types/roster';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CalendarViewProps {
  providers: Provider[];
  timeSlots: TimeSlot[];
  selectedProviders: string[];
  onToggleProvider: (providerId: string) => void;
  onClose: () => void;
}

const getStatusColor = (status: TimeSlot['status']) => {
  const colors = {
    online: 'bg-status-online text-status-online-fg',
    offline: 'bg-status-offline text-status-offline-fg',
    mixed: 'bg-status-mixed text-status-mixed-fg',
    blocked: 'bg-status-blocked text-status-blocked-fg',
    available: 'bg-status-available text-status-available-fg',
    unavailable: 'bg-status-unavailable text-status-unavailable-fg'
  };
  return colors[status];
};

export const CalendarView = ({ 
  providers, 
  timeSlots, 
  selectedProviders, 
  onToggleProvider,
  onClose 
}: CalendarViewProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Get the start of the week (Monday)
  const getWeekStart = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };

  const weekStart = getWeekStart(currentDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    return date;
  });

  const timeSlotHours = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentDate(newDate);
  };

  const filteredProviders = providers.filter(p => selectedProviders.includes(p.id));

  return (
    <div className="flex-1 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-lg font-semibold">Provider Calendar</h2>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigateWeek('prev')}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[140px] text-center">
            {weekStart.toLocaleDateString('en-GB', { 
              day: '2-digit', 
              month: 'short', 
              year: 'numeric' 
            })}
          </span>
          <Button variant="ghost" size="sm" onClick={() => navigateWeek('next')}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Selected Providers List */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {filteredProviders.map(provider => (
            <div key={provider.id} className="flex items-center gap-2 bg-muted px-3 py-2 rounded">
              <span className="text-sm">{provider.name}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleProvider(provider.id)}
                className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
        {filteredProviders.length === 0 && (
          <p className="text-sm text-muted-foreground">No providers selected</p>
        )}
      </div>

      {/* Calendar Grid */}
      <Card className="border border-border">
        <div className="grid grid-cols-8 gap-0">
          {/* Header row */}
          <div className="p-3 border-b border-r bg-muted/50"></div>
          {weekDays.map(day => (
            <div key={day.toISOString()} className="p-3 border-b border-r bg-muted/50 text-center">
              <div className="text-sm font-medium">
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="text-sm text-muted-foreground">
                {day.getDate()}
              </div>
            </div>
          ))}

          {/* Time rows */}
          {timeSlotHours.map(hour => (
            <div key={hour} className="contents">
              <div className="p-3 border-b border-r bg-muted/50 text-sm text-right">
                {hour.toString().padStart(2, '0')}:00
              </div>
              {weekDays.map(day => {
                const dayStr = day.toISOString().split('T')[0];
                const daySlots = timeSlots.filter(slot => 
                  slot.date === dayStr && 
                  parseInt(slot.time.split(':')[0]) === hour &&
                  selectedProviders.includes(slot.providerId)
                );

                return (
                  <div key={`${day.toISOString()}-${hour}`} className="p-2 border-b border-r min-h-[60px] bg-background">
                    <div className="space-y-1">
                      {daySlots.slice(0, 3).map(slot => {
                        const provider = providers.find(p => p.id === slot.providerId);
                        return (
                          <div key={slot.id} className="text-xs">
                            <Badge className={cn("text-[10px] px-1 py-0.5", getStatusColor(slot.status))}>
                              {slot.time}
                            </Badge>
                            <div className="text-muted-foreground truncate mt-1">
                              {provider?.name.split(' ')[0]}
                            </div>
                          </div>
                        );
                      })}
                      {daySlots.length > 3 && (
                        <div className="text-[10px] text-muted-foreground">
                          +{daySlots.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};