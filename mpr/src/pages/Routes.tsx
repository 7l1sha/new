import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Route, MapPin, Clock, Package, TrendingUp, RefreshCw, Download, Map } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import MapVisualization from "../components/MapVisualization";

interface RouteStop {
  id: string;
  address: string;
  customerName: string;
  priority: 'high' | 'medium' | 'low';
  timeWindow?: string;
  packages: number;
  estimatedArrival: string;
  travelTime: string;
}

interface OptimizedRoute {
  id: string;
  name: string;
  stops: RouteStop[];
  totalDistance: string;
  totalTime: string;
  totalPackages: number;
  efficiency: number;
  generatedAt: string;
}

const Routes = () => {
  const { toast } = useToast();
  const [routes, setRoutes] = useState<OptimizedRoute[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [constraints, setConstraints] = useState<any>(null);
  const [deliveryStops, setDeliveryStops] = useState<any[]>([]);
  const [showMapView, setShowMapView] = useState(false);

  useEffect(() => {
    // Load constraints and delivery stops from localStorage
    const savedConstraints = localStorage.getItem('routeConstraints');
    const savedStops = localStorage.getItem('deliveryStops');
    
    if (savedConstraints) {
      setConstraints(JSON.parse(savedConstraints));
    }
    
    if (savedStops) {
      setDeliveryStops(JSON.parse(savedStops));
    }

    // Load existing routes
    const savedRoutes = localStorage.getItem('optimizedRoutes');
    if (savedRoutes) {
      setRoutes(JSON.parse(savedRoutes));
    }
  }, []);

  const generateRoute = async () => {
    if (deliveryStops.length === 0) {
      toast({
        title: "No Delivery Stops",
        description: "Please add delivery stops before generating routes.",
        variant: "destructive"
      });
      return;
    }

    if (!constraints) {
      toast({
        title: "No Constraints Set",
        description: "Please set route constraints before generating routes.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);

    // Simulate AI route optimization (in real app, this would call your backend API)
    setTimeout(() => {
      const mockOptimizedStops: RouteStop[] = deliveryStops.map((stop, index) => ({
        ...stop,
        estimatedArrival: `${9 + index}:${String(15 + index * 5).padStart(2, '0')} AM`,
        travelTime: index === 0 ? '0 min' : `${10 + Math.random() * 20} min`
      }));

      const newRoute: OptimizedRoute = {
        id: Date.now().toString(),
        name: `Route ${routes.length + 1}`,
        stops: mockOptimizedStops,
        totalDistance: `${(15 + Math.random() * 25).toFixed(1)} km`,
        totalTime: `${Math.floor(deliveryStops.length * 15 / 60)}h ${(deliveryStops.length * 15) % 60}m`,
        totalPackages: deliveryStops.reduce((sum, stop) => sum + stop.packages, 0),
        efficiency: Math.floor(75 + Math.random() * 20),
        generatedAt: new Date().toLocaleString()
      };

      const updatedRoutes = [...routes, newRoute];
      setRoutes(updatedRoutes);
      localStorage.setItem('optimizedRoutes', JSON.stringify(updatedRoutes));
      
      setIsGenerating(false);
      
      toast({
        title: "Route Generated",
        description: `Optimized route with ${deliveryStops.length} stops has been generated.`,
      });
    }, 3000);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Route Optimization
          </h1>
          <p className="text-xl text-muted-foreground">
            AI-powered route generation for maximum efficiency
          </p>
        </div>

        {/* Route Generation Card */}
        <Card className="mb-8 shadow-logistics animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Route className="h-6 w-6 text-primary" />
              <span>Generate Optimized Route</span>
            </CardTitle>
            <CardDescription>
              Create an AI-optimized delivery route based on your constraints and stops
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <Package className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold">{deliveryStops.length}</div>
                <div className="text-sm text-muted-foreground">Delivery Stops</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold">
                  {constraints ? `${Math.floor(constraints.maxDeliveryTime / 60)}h ${constraints.maxDeliveryTime % 60}m` : 'N/A'}
                </div>
                <div className="text-sm text-muted-foreground">Max Delivery Time</div>
              </div>
              
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <TrendingUp className="h-8 w-8 text-warning mx-auto mb-2" />
                <div className="text-2xl font-bold">{routes.length}</div>
                <div className="text-sm text-muted-foreground">Routes Generated</div>
              </div>
            </div>

            <Button 
              onClick={generateRoute} 
              disabled={isGenerating || deliveryStops.length === 0}
              size="lg" 
              className="w-full mb-4"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                  Generating Optimized Route...
                </>
              ) : (
                <>
                  <Route className="h-5 w-5 mr-2" />
                  Generate AI-Optimized Route
                </>
              )}
            </Button>

            {routes.length > 0 && (
              <Button 
                onClick={() => setShowMapView(!showMapView)} 
                variant="outline"
                size="lg" 
                className="w-full"
              >
                <Map className="h-5 w-5 mr-2" />
                {showMapView ? 'Hide Map View' : 'Show Interactive Map'}
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Interactive Map View */}
        {showMapView && routes.length > 0 && (
          <Card className="mb-8 shadow-logistics">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Map className="h-6 w-6 text-primary" />
                <span>Interactive Route Map</span>
              </CardTitle>
              <CardDescription>
                Compare multiple route options and select the best one for your needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MapVisualization 
                deliveryStops={deliveryStops} 
                constraints={constraints}
              />
            </CardContent>
          </Card>
        )}

        {/* Generated Routes */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Generated Routes ({routes.length})</h2>

          {routes.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Route className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                  No routes generated yet
                </h3>
                <p className="text-muted-foreground">
                  Generate your first optimized route to get started
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {routes.map((route) => (
                <Card key={route.id} className="shadow-logistics">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center space-x-2">
                          <Route className="h-5 w-5 text-primary" />
                          <span>{route.name}</span>
                          <Badge variant="outline" className={getEfficiencyColor(route.efficiency)}>
                            {route.efficiency}% Efficient
                          </Badge>
                        </CardTitle>
                        <CardDescription>Generated on {route.generatedAt}</CardDescription>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {/* Route Summary */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
                      <div className="text-center">
                        <div className="text-xl font-bold text-primary">{route.stops.length}</div>
                        <div className="text-xs text-muted-foreground">Stops</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-accent">{route.totalDistance}</div>
                        <div className="text-xs text-muted-foreground">Distance</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-warning">{route.totalTime}</div>
                        <div className="text-xs text-muted-foreground">Total Time</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold">{route.totalPackages}</div>
                        <div className="text-xs text-muted-foreground">Packages</div>
                      </div>
                    </div>

                    {/* Route Steps */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-lg mb-3">Route Sequence</h4>
                      
                      {/* Starting Point */}
                      <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg">
                        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                          S
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">Starting Point</div>
                          <div className="text-sm text-muted-foreground flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {constraints?.startingLocation || 'Distribution Center'}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">8:00 AM</div>
                          <div className="text-xs text-muted-foreground">Departure</div>
                        </div>
                      </div>

                      {/* Delivery Stops */}
                      {route.stops.map((stop, index) => (
                        <div key={stop.id} className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/20 transition-colors">
                          <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium">{stop.customerName}</span>
                              <Badge variant="secondary" className={getPriorityColor(stop.priority)}>
                                {stop.priority}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {stop.address}
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center mt-1">
                              <Package className="h-4 w-4 mr-1" />
                              {stop.packages} packages
                              {stop.timeWindow && (
                                <>
                                  <Clock className="h-4 w-4 ml-3 mr-1" />
                                  {stop.timeWindow}
                                </>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{stop.estimatedArrival}</div>
                            <div className="text-xs text-muted-foreground">
                              +{stop.travelTime} travel
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Routes;