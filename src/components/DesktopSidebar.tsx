import { Search, Sparkles, Heart, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export const DesktopSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { id: "for-you", icon: Sparkles, label: "For You", path: "/for-you" },
    { id: "search", icon: Search, label: "Search", path: "/search" },
    { id: "favorites", icon: Heart, label: "Favorites", path: "/favorites" },
    { id: "profile", icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-56 lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:z-50">
      {/* Background with gradient */}
      <div className="absolute inset-0 glass-strong" />
      
      {/* Right border glow */}
      <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-secondary/20 to-primary/30" />
      
      {/* Content */}
      <div className="relative flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 pb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 group transition-all duration-300 hover:opacity-80"
          >
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                src="/favicon.ico" 
                alt="PartyTap" 
                className="relative w-12 h-12 rounded-xl object-contain drop-shadow-[0_0_8px_hsl(var(--primary)/0.3)] group-hover:drop-shadow-[0_0_12px_hsl(var(--primary)/0.5)] transition-all duration-300 translate-y-[1px]"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient no-desktop-boost group-hover:scale-105 transition-transform duration-300">
                PartyTap
              </h1>
              <p className="text-xs text-muted-foreground mt-1">Discover your night</p>
            </div>
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group",
                  isActive 
                    ? "bg-primary/20 text-primary shadow-[inset_0_0_20px_hsl(var(--primary)/0.15)]" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                )}
              >
                <Icon 
                  className={cn(
                    "w-5 h-5 transition-all duration-300",
                    isActive 
                      ? "drop-shadow-[0_0_8px_hsl(var(--primary))]" 
                      : "group-hover:scale-110"
                  )} 
                />
                <span className={cn(
                  "font-medium transition-all duration-300",
                  isActive && "font-semibold"
                )}>
                  {item.label}
                </span>
                
                {/* Active indicator */}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};
