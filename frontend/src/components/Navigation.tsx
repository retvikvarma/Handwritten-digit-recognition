import { NavLink } from "react-router-dom";
import { Brain } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-electric-blue" />
            <span className="text-xl font-orbitron font-bold text-neon bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent">
              Neural Sketch AI
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              About
            </NavLink>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;