import { Button } from "@/components/ui/button";
import { Truck, MapPin, Route, History } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-primary rounded-lg shadow-glow">
              <Truck className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                GenRoute AI
              </h1>
              <p className="text-xs text-muted-foreground">Smart Logistics</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-2">
            <Button
              variant={isActive("/constraints") ? "default" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/constraints" className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Constraints</span>
              </Link>
            </Button>
            
            <Button
              variant={isActive("/stops") ? "default" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/stops" className="flex items-center space-x-2">
                <Route className="h-4 w-4" />
                <span>Delivery Stops</span>
              </Link>
            </Button>

            <Button
              variant={isActive("/routes") ? "default" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/routes" className="flex items-center space-x-2">
                <Route className="h-4 w-4" />
                <span>Generate Routes</span>
              </Link>
            </Button>

            <Button
              variant={isActive("/history") ? "default" : "ghost"}
              size="sm"
              asChild
            >
              <Link to="/history" className="flex items-center space-x-2">
                <History className="h-4 w-4" />
                <span>History</span>
              </Link>
            </Button>
          </nav>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <span className="hidden sm:inline">Quick Start</span>
              <span className="sm:hidden">Start</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;