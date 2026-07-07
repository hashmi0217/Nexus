import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, Building2, CircleDollarSign, Users, MessageCircle, 
  Bell, FileText, Settings, HelpCircle, Calendar, Video, X, LogOut, User
} from 'lucide-react';
import { Button } from '../ui/Button';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, text, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => 
        `flex items-center py-2.5 px-4 rounded-md transition-colors duration-200 ${
          isActive 
            ? 'bg-primary-50 text-primary-700' 
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`
      }
    >
      <span className="mr-3">{icon}</span>
      <span className="text-sm font-medium">{text}</span>
    </NavLink>
  );
};

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  if (!user) return null;
  
  const userId = user?.id || 'demo';
  const profileRoute = `/profile/${user.role}/${userId}`;
  
  const handleLogout = () => {
    setIsOpen(false);
    logout();
    navigate('/login');
  };
  
  const entrepreneurItems = [
    { to: '/dashboard/entrepreneur', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/entrepreneur/' + userId, icon: <Building2 size={20} />, text: 'My Startup' },
    { to: '/investors', icon: <CircleDollarSign size={20} />, text: 'Find Investors' },
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications' },
    { to: '/documents', icon: <FileText size={20} />, text: 'Document Chamber' }, // ✒️ Perfectly linked to App.tsx /documents route
    { to: '/calendar', icon: <Calendar size={20} />, text: 'Calendar' }, 
    { to: '/video-pitch', icon: <Video size={20} />, text: 'Video Pitch' },
  ];
  
  const investorItems = [
    { to: '/dashboard/investor', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/investor/' + userId, icon: <CircleDollarSign size={20} />, text: 'My Portfolio' },
    { to: '/entrepreneurs', icon: <Users size={20} />, text: 'Find Startups' },
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications' },
    { to: '/deals', icon: <FileText size={20} />, text: 'Deals Chamber' }, // ✒️ Perfectly linked to App.tsx /deals route
    { to: '/calendar', icon: <Calendar size={20} />, text: 'Calendar' },
    { to: '/video-pitch', icon: <Video size={20} />, text: 'Video Pitch' },
  ];
  
  const sidebarItems = user.role === 'investor' ? investorItems : entrepreneurItems;
  
  const commonItems = [
    { to: '/settings', icon: <Settings size={20} />, text: 'Settings' },
    { to: '/help', icon: <HelpCircle size={20} />, text: 'Help & Support' },
  ];
  
  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Layout */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white h-full border-r border-gray-200 flex flex-col transform 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}
      >
        {/* Mobile Header Inside Sidebar */}
        <div className="flex justify-between items-center p-4 border-b md:hidden bg-gray-50">
          <div className="flex flex-col">
            <span className="font-bold text-sm text-gray-900">{user.name}</span>
            <span className="text-xs text-gray-500 capitalize">{user.role} Account</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-1 rounded-md text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="h-full flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 py-4 overflow-y-auto">
            
            {/* Mobile-Only Links Section (Merged from Navbar) */}
            <div className="px-3 mb-4 md:hidden space-y-1 pb-4 border-b border-gray-100">
              <h3 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Navigation</h3>
              <SidebarItem to={profileRoute} icon={<User size={20} />} text="View Profile" onClick={() => setIsOpen(false)} />
            </div>

            {/* Core Dashboard items */}
            <div className="px-3 space-y-1">
              {sidebarItems.map((item, index) => (
                <SidebarItem 
                  key={index} 
                  to={item.to} 
                  icon={item.icon} 
                  text={item.text} 
                  onClick={() => setIsOpen(false)} 
                />
              ))}
            </div>
            
            {/* Settings & Support */}
            <div className="mt-6 px-3">
              <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Account</h3>
              <div className="mt-2 space-y-1">
                {commonItems.map((item, index) => (
                  <SidebarItem 
                    key={index} 
                    to={item.to} 
                    icon={item.icon} 
                    text={item.text} 
                    onClick={() => setIsOpen(false)}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Bottom Support & Mobile Logout Action */}
          <div className="p-4 border-t border-gray-200 space-y-3">
            <div className="bg-gray-50 rounded-md p-3">
              <p className="text-xs text-gray-600">Need assistance?</p>
              <a href="mailto:support@businessnexus.com" className="text-xs font-medium text-primary-600 hover:text-primary-500 break-all">
                support@businessnexus.com
              </a>
            </div>

            {/* Mobile Only Logout Button embedded inside the merged sidebar */}
            <div className="md:hidden pt-1">
              <Button 
                variant="outline"
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                onClick={handleLogout}
                leftIcon={<LogOut size={18} />}
              >
                Logout
              </Button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};