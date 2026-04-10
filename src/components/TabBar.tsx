import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, ClipboardList, User } from 'lucide-react';

export const TabBar: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around pb-safe z-50 max-w-md mx-auto">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors ${
            isActive ? 'text-brand' : 'text-muted'
          }`
        }
      >
        <Compass className="w-6 h-6" />
        <span className="text-[10px] font-medium">发现</span>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors ${
            isActive ? 'text-brand' : 'text-muted'
          }`
        }
      >
        <ClipboardList className="w-6 h-6" />
        <span className="text-[10px] font-medium">订单</span>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors ${
            isActive ? 'text-brand' : 'text-muted'
          }`
        }
      >
        <User className="w-6 h-6" />
        <span className="text-[10px] font-medium">我的</span>
      </NavLink>
    </nav>
  );
};
