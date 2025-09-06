import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { FilterSidebar } from "./FilterSidebar";
import { ProviderCard } from "./ProviderCard";
import { TimeSlotGrid } from "./TimeSlotGrid";
import { CalendarView } from "./CalendarView";
import { mockProviders, mockTimeSlots } from "@/data/mockData";
import { RosterFilters, ViewMode } from "@/types/roster";
import { Calendar, Grid3X3 } from "lucide-react";
import { addDays, format, startOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const RosterManagement = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("slots");
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filters, setFilters] = useState<RosterFilters>({
    services: [],
    types: [],
    centers: [],
    searchQuery: "",
  });

  const today = new Date().toISOString().split("T")[0];
  const WeeklyCalendar = ({
    selectedDate,
    onSelectDate,
    onWeekChange,
  }: {
    selectedDate: Date;
    onSelectDate: (date: Date) => void;
    onWeekChange: (date: Date) => void;
  }) => {
    const start = startOfWeek(selectedDate, { weekStartsOn: 0 }); // Sunday
    const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));

    return (
      <div className="flex items-center justify-between p-2 border-b border-border bg-white">
        {/* Left Arrow */}
        <button
          onClick={() => onWeekChange(addWeeks(selectedDate, -1))}
          className="p-2 rounded-full hover:bg-accent"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Days */}
        <div className="flex gap-2">
          {days.map((day) => {
            const isSelected =
              format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
            return (
              <button
                key={day.toISOString()}
                onClick={() => onSelectDate(day)}
                className={`px-12 py-2 rounded-lg text-sm font-medium ${
                  isSelected
                    ? "bg-primary text-white"
                    : "bg-card text-foreground hover:bg-accent"
                }`}
              >
                <div>{format(day, "EEE")}</div>
                <div>{format(day, "d")}</div>
              </button>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => onWeekChange(addWeeks(selectedDate, 1))}
          className="p-2 rounded-full hover:bg-accent"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    );
  };
  const handleWeekChange = (date: Date) => {
    setSelectedDate(date);
  };

  // Filter providers based on current filters
  const filteredProviders = useMemo(() => {
    return mockProviders.filter((provider) => {
      // Search query filter
      if (
        filters.searchQuery &&
        !provider.name.toLowerCase().includes(filters.searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Service filter
      if (
        filters.services.length > 0 &&
        !filters.services.some((service) => provider.services.includes(service))
      ) {
        return false;
      }

      // Type filter
      if (
        filters.types.length > 0 &&
        !filters.types.some((type) => provider.types.includes(type))
      ) {
        return false;
      }

      // Center filter
      if (
        filters.centers.length > 0 &&
        !filters.centers.some((center) => provider.centers.includes(center))
      ) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const handleViewCalendar = (providerId: string) => {
    setSelectedProviders((prev) =>
      prev.includes(providerId)
        ? prev.filter((id) => id !== providerId)
        : [...prev, providerId]
    );
    setViewMode("calendar");
  };

  const handleToggleProvider = (providerId: string) => {
    setSelectedProviders((prev) => prev.filter((id) => id !== providerId));
  };

  const handleApplyFilters = () => {
    // Filters are applied in real-time, this could trigger analytics or other actions
    console.log("Filters applied:", filters);
  };

  const handleResetFilters = () => {
    setFilters({
      services: [],
      types: [],
      centers: [],
      searchQuery: "",
    });
  };

  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b  border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-xl font-semibold text-foreground">
                Roster Management
              </h1>
            </div>

            <div className="flex items-center ">
              <Button
                variant={viewMode === "slots" ? "default" : "outline"}
                onClick={() => setViewMode("slots")}
                className="flex h-9  px-3 items-center"
              >
                <Grid3X3 className="h-4 w-4 gap-2" />
              </Button>
              <Button
                variant={viewMode === "calendar" ? "default" : "outline"}
                onClick={() => setViewMode("calendar")}
                className="flex items-center h-9  px-3 gap-2"
              >
                <Calendar className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-1">
          <FilterSidebar
            filters={filters}
            onFiltersChange={setFilters}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />
          {/* Main Content */}
          <div className="flex-1 flex">
            {viewMode === "slots" ? (
              <div className="flex flex-1 flex-col ">
                {/* Weekly Calendar */}
                <WeeklyCalendar
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                  onWeekChange={handleWeekChange}
                />
                <div className="flex flex-row">
                  {/* Provider List */}
                  <div className="w-80 p-4 border-r border-border bg-card overflow-y-auto">
                    <h3 className="font-medium text-foreground mb-4">
                      Providers ({filteredProviders.length})
                    </h3>
                    <div className="space-y-2">
                      {filteredProviders.map((provider) => (
                        <ProviderCard
                          key={provider.id}
                          provider={provider}
                          onViewCalendar={handleViewCalendar}
                        />
                      ))}
                    </div>
                  </div>

                  <TimeSlotGrid
                    providers={filteredProviders}
                    timeSlots={mockTimeSlots}
                    selectedDate={selectedDate.toISOString().split("T")[0]}
                  />
                </div>
              </div>
            ) : (
              <CalendarView
                providers={filteredProviders}
                timeSlots={mockTimeSlots}
                selectedProviders={selectedProviders}
                onToggleProvider={handleToggleProvider}
                onClose={() => setViewMode("slots")}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
