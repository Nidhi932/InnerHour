import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Provider } from '@/types/roster';

interface ProviderCardProps {
  provider: Provider;
  onViewCalendar: (providerId: string) => void;
}

export const ProviderCard = ({ provider, onViewCalendar }: ProviderCardProps) => {
  return (
    <Card className="p-4 mb-4 bg-card border border-border">
      <div className="flex items-center gap-4 mb-3">
        <Avatar className="h-12 w-12">
          <AvatarImage src={provider.image} alt={provider.name} />
          <AvatarFallback className="bg-muted">
            {provider.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground text-sm">{provider.name}</h3>
          <p className="text-xs text-muted-foreground">
            {provider.specialties.join(', ')}
          </p>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-status-online"></span>
          <span className="w-2 h-2 rounded-full bg-status-unavailable"></span>
        </div>
        <Button 
          variant="link" 
          size="sm" 
          onClick={() => onViewCalendar(provider.id)}
          className="text-status-mixed hover:text-status-mixed/80 p-0 h-auto font-normal text-xs"
        >
          View Calendar →
        </Button>
      </div>
    </Card>
  );
};