import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { RosterFilters } from "@/types/roster";
import { mockServices, mockTypes, mockCenters } from "@/data/mockData";

interface FilterSidebarProps {
  filters: RosterFilters;
  onFiltersChange: (filters: RosterFilters) => void;
  onApply: () => void;
  onReset: () => void;
}

export const FilterSidebar = ({
  filters,
  onFiltersChange,
  onApply,
  onReset,
}: FilterSidebarProps) => {
  const [localFilters, setLocalFilters] = useState<RosterFilters>(filters);

  const handleFilterChange = (
    key: keyof RosterFilters,
    value: string | string[]
  ) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters: RosterFilters = {
      services: [],
      types: [],
      centers: [],
      searchQuery: "",
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
    onReset();
  };

  return (
    <div className="w-80 bg-card border-r border-border p-6 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2 h-6 bg-status-online rounded-sm"></div>
        <h2 className="text-lg font-semibold text-foreground">
          Provider Calendar
        </h2>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search" className="text-sm rounded-md font-medium">
          Search Provider
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Enter Text"
            value={localFilters.searchQuery}
            onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Service Filter */}
      <div className="space-y-2">
        <Label className="text-sm rounded-md font-medium">Service</Label>
        <Select
          value={localFilters.services[0] || ""}
          onValueChange={(value) =>
            handleFilterChange("services", value ? [value] : [])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Enter Text" />
          </SelectTrigger>
          <SelectContent>
            {mockServices.map((service) => (
              <SelectItem key={service} value={service}>
                {service}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Type Filter */}
      <div className="space-y-2">
        <Label className="text-sm rounded-md font-medium">Type</Label>
        <Select
          value={localFilters.types[0] || ""}
          onValueChange={(value) =>
            handleFilterChange("types", value ? [value] : [])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Enter Text" />
          </SelectTrigger>
          <SelectContent>
            {mockTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Center Filter */}
      <div className="space-y-2">
        <Label className="text-sm rounded-md font-medium">Center</Label>
        <Select
          value={localFilters.centers[0] || ""}
          onValueChange={(value) =>
            handleFilterChange("centers", value ? [value] : [])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Enter Text" />
          </SelectTrigger>
          <SelectContent>
            {mockCenters.map((center) => (
              <SelectItem key={center} value={center}>
                {center}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className="flex rounded-md gap-3 pt-4">
        <Button onClick={onApply} variant="filter" className="flex-1">
          Apply
        </Button>
        <Button onClick={handleReset} variant="outline" className="flex-1">
          Reset
        </Button>
      </div>
    </div>
  );
};
