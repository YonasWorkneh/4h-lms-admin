import React from 'react'
import { 
  BookOpen, 
  Calendar, 
  BarChart3, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut,
  GraduationCap,
  FileText,
  Clock
} from 'lucide-react'

interface SidebarProps {
  activeItem: string
  onItemClick: (item: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BookOpen, count: null },
    { id: 'courses', label: 'Courses', icon: GraduationCap, count: null },
    { id: 'assignments', label: 'Assignments', icon: FileText, count: '15' },
    { id: 'schedule', label: 'Schedule', icon: Calendar, count: null },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, count: null },
    { id: 'students', label: 'Students', icon: Users, count: null },
  ]

  const generalItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help', icon: HelpCircle },
    { id: 'logout', label: 'Logout', icon: LogOut },
  ]

  return (
    <div className="w-64 bg-white h-screen shadow-sm border-r border-gray-100 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-semibold text-gray-900">ASFWA</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-6">
        <div className="px-6">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">MENU</p>
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeItem === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onItemClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  {item.count && (
                    <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">
                      {item.count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="px-6 mt-8">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">GENERAL</p>
          <nav className="space-y-2">
            {generalItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onItemClick(item.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Sidebar