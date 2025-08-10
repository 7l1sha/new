import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Package, Plus, MapPin, Clock, Trash2, Edit } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface DeliveryStop {
  id: string;
  address: string;
  customerName: string;
  priority: 'high' | 'medium' | 'low';
  timeWindow: string;
  packages: number;
}

const DeliveryStops = () => {
  const { toast } = useToast();
  const [stops, setStops] = useState<DeliveryStop[]>([]);
  const [isAddingStop, setIsAddingStop] = useState(false);
  const [newStop, setNewStop] = useState({
    address: '',
    customerName: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    timeWindow: '',
    packages: 1
  });

  const handleAddStop = (e: React.FormEvent) => {
    e.preventDefault();
    
    const stop: DeliveryStop = {
      id: Date.now().toString(),
      ...newStop
    };
    
    setStops([...stops, stop]);
    setNewStop({
      address: '',
      customerName: '',
      priority: 'medium',
      timeWindow: '',
      packages: 1
    });
    setIsAddingStop(false);
    
    // Save to localStorage
    localStorage.setItem('deliveryStops', JSON.stringify([...stops, stop]));
    
    toast({
      title: "Stop Added",
      description: "New delivery stop has been added successfully.",
    });
  };

  const handleDeleteStop = (id: string) => {
    const updatedStops = stops.filter(stop => stop.id !== id);
    setStops(updatedStops);
    localStorage.setItem('deliveryStops', JSON.stringify(updatedStops));
    
    toast({
      title: "Stop Removed",
      description: "Delivery stop has been removed.",
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Delivery Stops
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your delivery destinations and customer details
          </p>
        </div>

        {/* Add New Stop Card */}
        <Card className="mb-8 shadow-logistics animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Plus className="h-6 w-6 text-primary" />
              <span>Add New Delivery Stop</span>
            </CardTitle>
            <CardDescription>
              Enter delivery address and customer information
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            {!isAddingStop ? (
              <Button onClick={() => setIsAddingStop(true)} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Delivery Stop
              </Button>
            ) : (
              <form onSubmit={handleAddStop} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Customer Name</Label>
                    <Input
                      id="customerName"
                      value={newStop.customerName}
                      onChange={(e) => setNewStop({...newStop, customerName: e.target.value})}
                      placeholder="Enter customer name"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="packages">Number of Packages</Label>
                    <Input
                      id="packages"
                      type="number"
                      min="1"
                      value={newStop.packages}
                      onChange={(e) => setNewStop({...newStop, packages: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Delivery Address</Label>
                  <Input
                    id="address"
                    value={newStop.address}
                    onChange={(e) => setNewStop({...newStop, address: e.target.value})}
                    placeholder="Enter full delivery address"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority Level</Label>
                    <select
                      id="priority"
                      value={newStop.priority}
                      onChange={(e) => setNewStop({...newStop, priority: e.target.value as 'high' | 'medium' | 'low'})}
                      className="w-full p-2 border border-input rounded-md bg-background"
                    >
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="timeWindow">Preferred Time Window</Label>
                    <Input
                      id="timeWindow"
                      value={newStop.timeWindow}
                      onChange={(e) => setNewStop({...newStop, timeWindow: e.target.value})}
                      placeholder="e.g., 9AM-12PM"
                    />
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button type="submit" className="flex-1">
                    Add Stop
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setIsAddingStop(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Delivery Stops List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Current Delivery Stops ({stops.length})</h2>
            {stops.length > 0 && (
              <Badge variant="outline" className="text-sm">
                Total Packages: {stops.reduce((sum, stop) => sum + stop.packages, 0)}
              </Badge>
            )}
          </div>

          {stops.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                  No delivery stops added yet
                </h3>
                <p className="text-muted-foreground">
                  Add your first delivery stop to start planning your route
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {stops.map((stop, index) => (
                <Card key={stop.id} className="hover:shadow-logistics transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            Stop #{index + 1}
                          </Badge>
                          <Badge className={getPriorityColor(stop.priority)}>
                            {stop.priority.charAt(0).toUpperCase() + stop.priority.slice(1)} Priority
                          </Badge>
                        </div>
                        
                        <h3 className="font-semibold text-lg mb-1">{stop.customerName}</h3>
                        
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{stop.address}</span>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Package className="h-4 w-4" />
                              <span>{stop.packages} packages</span>
                            </div>
                            
                            {stop.timeWindow && (
                              <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{stop.timeWindow}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteStop(stop.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {stops.length > 0 && (
          <div className="mt-8 text-center">
            <Button size="lg" className="bg-gradient-primary">
              <Package className="h-5 w-5 mr-2" />
              Generate Optimized Route
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryStops;