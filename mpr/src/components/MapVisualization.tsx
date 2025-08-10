import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Route, TrendingUp, Clock, Package } from 'lucide-react';

interface DeliveryStop {
  id: string;
  address: string;
  customerName: string;
  priority: 'high' | 'medium' | 'low';
  timeWindow?: string;
  packages: number;
}

interface RouteOption {
  id: string;
  name: string;
  color: string;
  efficiency: number;
  totalDistance: string;
  totalTime: string;
  totalPackages: number;
  stops: DeliveryStop[];
  coordinates: Array<[number, number]>;
}

interface MapVisualizationProps {
  deliveryStops?: DeliveryStop[];
  constraints?: any;
}

const MapVisualization: React.FC<MapVisualizationProps> = ({ 
  deliveryStops = [], 
  constraints 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedRoute, setSelectedRoute] = useState<string>('');
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const [routeOptions, setRouteOptions] = useState<RouteOption[]>([]);

  // Sample delivery stops for Mumbai if none provided
  const defaultDeliveryStops: DeliveryStop[] = [
    {
      id: '1',
      address: 'Bandra West, Mumbai',
      customerName: 'Rahul Sharma',
      priority: 'high',
      timeWindow: '9:00 AM - 11:00 AM',
      packages: 3
    },
    {
      id: '2',
      address: 'Andheri East, Mumbai',
      customerName: 'Priya Patel',
      priority: 'medium',
      timeWindow: '11:00 AM - 1:00 PM',
      packages: 2
    },
    {
      id: '3',
      address: 'Powai, Mumbai',
      customerName: 'Amit Singh',
      priority: 'high',
      timeWindow: '1:00 PM - 3:00 PM',
      packages: 1
    },
    {
      id: '4',
      address: 'Lower Parel, Mumbai',
      customerName: 'Sneha Gupta',
      priority: 'low',
      timeWindow: '3:00 PM - 5:00 PM',
      packages: 4
    },
    {
      id: '5',
      address: 'Malad West, Mumbai',
      customerName: 'Vijay Kumar',
      priority: 'medium',
      timeWindow: '5:00 PM - 7:00 PM',
      packages: 2
    }
  ];

  const activeDeliveryStops = deliveryStops.length > 0 ? deliveryStops : defaultDeliveryStops;

  // Generate dynamic route options based on actual delivery stops
  useEffect(() => {
    const generateRouteOptions = () => {
      const totalPackages = activeDeliveryStops.reduce((sum, stop) => sum + stop.packages, 0);
      
      // Generate coordinates for stops in Mumbai area
      const generateCoordinates = (stops: DeliveryStop[], routeType: string) => {
        const baseCoords: [number, number][] = [[72.8777, 19.0760]]; // Mumbai Central as start point
        
        // Create different route orders based on optimization type
        let orderedStops = [...stops];
        
        if (routeType === 'optimal') {
          // Prioritize high priority stops first
          orderedStops.sort((a, b) => {
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
          });
        } else if (routeType === 'distance') {
          // Random order for distance optimization simulation
          orderedStops = stops.sort(() => Math.random() - 0.5);
        } else {
          // Quick route - sort by package count (lighter loads first)
          orderedStops.sort((a, b) => a.packages - b.packages);
        }

        // Mumbai area coordinates for different locations
        const mumbaiLocations = [
          [72.8326, 19.0596], // Bandra
          [72.8697, 19.1136], // Andheri
          [72.9147, 19.1197], // Powai
          [72.8311, 19.0135], // Lower Parel
          [72.8397, 19.1868], // Malad
        ];

        orderedStops.forEach((_, index) => {
          if (index < mumbaiLocations.length) {
            baseCoords.push(mumbaiLocations[index]);
          } else {
            // Generate additional coordinates if more stops than predefined locations
            const baseLat = 19.0760;
            const baseLng = 72.8777;
            const offset = 0.05;
            const lat = baseLat + (Math.random() - 0.5) * offset;
            const lng = baseLng + (Math.random() - 0.5) * offset;
            baseCoords.push([lng, lat]);
          }
        });
        
        baseCoords.push([72.8777, 19.0760]); // Return to start
        return baseCoords;
      };

      const calculateMetrics = (stops: DeliveryStop[], routeType: string) => {
        const baseDistance = 25 + stops.length * 3.5;
        const baseTime = stops.length * 20 + 45; // Base time in minutes
        
        let efficiency = 70;
        let distance = baseDistance;
        let time = baseTime;
        
        // Adjust metrics based on route type
        if (routeType === 'optimal') {
          efficiency = 88 + Math.floor(Math.random() * 7);
          distance = baseDistance * (0.8 + Math.random() * 0.1);
          time = baseTime * (0.85 + Math.random() * 0.1);
        } else if (routeType === 'distance') {
          efficiency = 82 + Math.floor(Math.random() * 8);
          distance = baseDistance * (0.75 + Math.random() * 0.15);
          time = baseTime * (0.9 + Math.random() * 0.15);
        } else {
          efficiency = 78 + Math.floor(Math.random() * 10);
          distance = baseDistance * (0.9 + Math.random() * 0.2);
          time = baseTime * (0.8 + Math.random() * 0.1);
        }
        
        return {
          efficiency: Math.min(95, efficiency),
          totalDistance: `${distance.toFixed(1)} km`,
          totalTime: `${Math.floor(time / 60)}h ${Math.floor(time % 60)}m`
        };
      };

      const routes: RouteOption[] = [];
      const routeTypes = [
        { type: 'optimal', name: 'Optimal Route', color: '#2563eb' },
        { type: 'distance', name: 'Shortest Distance', color: '#dc2626' },
        { type: 'quick', name: 'Fastest Time', color: '#059669' }
      ];

      routeTypes.forEach(({ type, name, color }) => {
        const metrics = calculateMetrics(activeDeliveryStops, type);
        const coordinates = generateCoordinates(activeDeliveryStops, type);
        
        routes.push({
          id: type,
          name,
          color,
          efficiency: metrics.efficiency,
          totalDistance: metrics.totalDistance,
          totalTime: metrics.totalTime,
          totalPackages,
          stops: activeDeliveryStops,
          coordinates
        });
      });

      // Sort by efficiency
      routes.sort((a, b) => b.efficiency - a.efficiency);
      setRouteOptions(routes);
      setSelectedRoute(routes[0]?.id || '');
    };

    generateRouteOptions();
  }, [activeDeliveryStops]);

  const selectedRouteData = routeOptions.find(route => route.id === selectedRoute);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 85) return 'text-yellow-600';
    return 'text-orange-600';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Route Options Sidebar */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Mumbai Route Options</h3>
        <div className="text-sm text-muted-foreground mb-4">
          Choose the best route based on your priorities
        </div>
        
        {routeOptions.map((route, index) => (
          <Card
            key={route.id}
            className={`cursor-pointer transition-all duration-200 ${
              selectedRoute === route.id
                ? 'ring-2 ring-primary shadow-lg'
                : 'hover:shadow-md'
            }`}
            onClick={() => setSelectedRoute(route.id)}
            onMouseEnter={() => setHoveredRoute(route.id)}
            onMouseLeave={() => setHoveredRoute(null)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: route.color }}
                  />
                  <span className="font-medium">{route.name}</span>
                  {index === 0 && (
                    <Badge variant="secondary" className="text-xs">
                      Best
                    </Badge>
                  )}
                </div>
                <Badge
                  variant="outline"
                  className={getEfficiencyColor(route.efficiency)}
                >
                  {route.efficiency}%
                </Badge>
              </div>
              
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Distance:</span>
                  <span>{route.totalDistance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span>{route.totalTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Packages:</span>
                  <span>{route.totalPackages}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button
          className="w-full mt-4"
          disabled={!selectedRouteData}
          onClick={() => {
            if (selectedRouteData) {
              // Store selected route (using in-memory storage instead of localStorage)
              console.log(`Selected route: ${selectedRouteData.name}`);
              alert(`Route "${selectedRouteData.name}" has been selected for optimization!`);
            }
          }}
        >
          {selectedRouteData ? `Use ${selectedRouteData.name}` : 'Select a Route'}
        </Button>
      </div>

      {/* Map Visualization */}
      <div className="lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Mumbai Route Visualization</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-96 rounded-lg border overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d201418.96853858905!2d72.78128151844312!3d19.1182135573023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1754847323593!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{border: 0}} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mumbai Delivery Routes Map"
              />
            </div>
            
            {/* Route Information Overlay */}
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <span>Start: Mumbai Central</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span>{activeDeliveryStops.length} Delivery Stops</span>
                  </div>
                </div>
                {selectedRouteData && (
                  <Badge 
                    style={{ backgroundColor: selectedRouteData.color }}
                    className="text-white"
                  >
                    {selectedRouteData.name}
                  </Badge>
                )}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-500" />
                <span>Depot Location</span>
              </div>
              <div className="flex items-center space-x-2">
                <Package className="h-4 w-4 text-blue-500" />
                <span>Delivery Points</span>
              </div>
              <div className="flex items-center space-x-2">
                <Route className="h-4 w-4 text-primary" />
                <span>Optimized Route</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selected Route Details */}
        {selectedRouteData && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Route className="h-5 w-5" />
                <span>{selectedRouteData.name} Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-muted/30 rounded-lg">
                  <TrendingUp className="h-6 w-6 mx-auto mb-1 text-primary" />
                  <div className="font-bold text-lg">{selectedRouteData.efficiency}%</div>
                  <div className="text-xs text-muted-foreground">Efficiency</div>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-lg">
                  <Route className="h-6 w-6 mx-auto mb-1 text-accent" />
                  <div className="font-bold text-lg">{selectedRouteData.totalDistance}</div>
                  <div className="text-xs text-muted-foreground">Distance</div>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-lg">
                  <Clock className="h-6 w-6 mx-auto mb-1 text-warning" />
                  <div className="font-bold text-lg">{selectedRouteData.totalTime}</div>
                  <div className="text-xs text-muted-foreground">Total Time</div>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-lg">
                  <Package className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                  <div className="font-bold text-lg">{selectedRouteData.totalPackages}</div>
                  <div className="text-xs text-muted-foreground">Packages</div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Delivery Sequence:</h4>
                {selectedRouteData.stops.map((stop, index) => (
                  <div
                    key={stop.id}
                    className="flex items-center justify-between p-2 bg-muted/20 rounded"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{stop.customerName}</div>
                        <div className="text-sm text-muted-foreground">{stop.address}</div>
                        {stop.timeWindow && (
                          <div className="text-xs text-muted-foreground">{stop.timeWindow}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className={getPriorityColor(stop.priority)}>
                        {stop.priority}
                      </Badge>
                      <span className="text-sm">{stop.packages} pkg</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MapVisualization;