import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Truck, Clock, MapPin, Save } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Constraints = () => {
  const { toast } = useToast();
  const [constraints, setConstraints] = useState({
    vehicleCapacity: 50,
    maxDeliveryTime: 480,
    startingLocation: "Distribution Center"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save constraints (will integrate with backend later)
    localStorage.setItem('routeConstraints', JSON.stringify(constraints));
    
    toast({
      title: "Constraints Saved",
      description: "Your route constraints have been successfully saved.",
    });
  };

  const handleInputChange = (field: string, value: string | number) => {
    setConstraints(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Route Constraints
          </h1>
          <p className="text-xl text-muted-foreground">
            Configure your delivery parameters for optimal route planning
          </p>
        </div>

        <Card className="shadow-logistics animate-fade-in">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center space-x-2">
              <Truck className="h-6 w-6 text-primary" />
              <span>Delivery Configuration</span>
            </CardTitle>
            <CardDescription>
              Set your vehicle and route constraints to ensure efficient deliveries
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Vehicle Capacity */}
              <div className="space-y-2">
                <Label htmlFor="capacity" className="flex items-center space-x-2">
                  <Truck className="h-4 w-4 text-primary" />
                  <span>Vehicle Capacity (packages)</span>
                </Label>
                <Input
                  id="capacity"
                  type="number"
                  min="1"
                  max="1000"
                  value={constraints.vehicleCapacity}
                  onChange={(e) => handleInputChange('vehicleCapacity', parseInt(e.target.value))}
                  className="text-lg"
                  placeholder="Enter maximum package capacity"
                />
                <p className="text-sm text-muted-foreground">
                  Maximum number of packages your vehicle can carry
                </p>
              </div>

              {/* Max Delivery Time */}
              <div className="space-y-2">
                <Label htmlFor="time" className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Maximum Delivery Time (minutes)</span>
                </Label>
                <Input
                  id="time"
                  type="number"
                  min="60"
                  max="720"
                  value={constraints.maxDeliveryTime}
                  onChange={(e) => handleInputChange('maxDeliveryTime', parseInt(e.target.value))}
                  className="text-lg"
                  placeholder="Enter maximum delivery time"
                />
                <p className="text-sm text-muted-foreground">
                  Total time limit for completing all deliveries (8 hours = 480 minutes)
                </p>
              </div>

              {/* Starting Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Starting Location</span>
                </Label>
                <Input
                  id="location"
                  type="text"
                  value={constraints.startingLocation}
                  onChange={(e) => handleInputChange('startingLocation', e.target.value)}
                  className="text-lg"
                  placeholder="Enter your starting address or depot"
                />
                <p className="text-sm text-muted-foreground">
                  Address where your delivery route will begin and end
                </p>
              </div>

              {/* Summary Card */}
              <Card className="bg-muted/50 border-primary/20">
                <CardContent className="pt-4">
                  <h3 className="font-semibold mb-3 text-primary">Configuration Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Capacity:</span>
                      <div className="font-medium">{constraints.vehicleCapacity} packages</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Max Time:</span>
                      <div className="font-medium">{Math.floor(constraints.maxDeliveryTime / 60)}h {constraints.maxDeliveryTime % 60}m</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Starting Point:</span>
                      <div className="font-medium truncate">{constraints.startingLocation}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full">
                <Save className="h-5 w-5 mr-2" />
                Save Constraints
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Constraints;