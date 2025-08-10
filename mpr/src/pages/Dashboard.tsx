import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StatsCard from "@/components/ui/stats-card";
import { ArrowRight, MapPin, Route, Truck, Clock, TrendingUp, Package } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-logistics.jpg";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-primary-foreground">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              AI-Powered Route
              <span className="block text-accent-glow">Optimization</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-up">
              Transform your logistics with intelligent route planning that reduces costs, 
              saves time, and optimizes every delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/constraints" className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Start Planning</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Logistics Intelligence at a Glance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Routes Generated"
              value="0"
              icon={Route}
              description="Smart optimizations"
              trend="up"
            />
            <StatsCard
              title="Delivery Stops Managed"
              value="0"
              icon={Package}
              description="Across all routes"
              trend="up"
            />
            <StatsCard
              title="Time Saved"
              value="0hrs"
              icon={Clock}
              description="Through optimization"
              trend="up"
            />
            <StatsCard
              title="Efficiency Gain"
              value="0%"
              icon={TrendingUp}
              description="Vs manual planning"
              trend="up"
            />
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="group hover:shadow-logistics transition-all duration-300 cursor-pointer">
              <Link to="/constraints">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Set Constraints</CardTitle>
                      <CardDescription>Configure vehicle and route limits</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Define your delivery vehicle capacity, maximum delivery time, and starting location 
                    to ensure optimal route planning.
                  </p>
                </CardContent>
              </Link>
            </Card>

            <Card className="group hover:shadow-logistics transition-all duration-300 cursor-pointer">
              <Link to="/stops">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                      <Package className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Add Delivery Stops</CardTitle>
                      <CardDescription>Manage your delivery destinations</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Add delivery addresses with customer details, priorities, and time windows 
                    for precise route optimization.
                  </p>
                </CardContent>
              </Link>
            </Card>

            <Card className="group hover:shadow-logistics transition-all duration-300 cursor-pointer">
              <Link to="/routes">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-warning/10 rounded-lg group-hover:bg-warning group-hover:text-warning-foreground transition-colors">
                      <Route className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Generate Routes</CardTitle>
                      <CardDescription>AI-powered optimization</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Generate optimized delivery routes using AI that considers traffic, 
                    priorities, and time constraints.
                  </p>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;