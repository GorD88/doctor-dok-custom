'use client'
import { useContext, useState } from 'react';
import { FolderContext } from '@/contexts/folder-context';
import { DatabaseContext } from '@/contexts/db-context';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  FolderIcon, 
  FolderOpenIcon, 
  PlusIcon, 
  SettingsIcon,
  BarChart3Icon,
  ShieldIcon,
  UsersIcon,
  FileTextIcon,
  ActivityIcon,
  CalendarIcon,
  ClockIcon,
  StarIcon,
  SearchIcon,
  FilterIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export default function ModernSidebar({ className }: SidebarProps) {
  const folderContext = useContext(FolderContext);
  const dbContext = useContext(DatabaseContext);
  const [searchQuery, setSearchQuery] = useState('');

  const quickStats = [
    { label: 'Total Records', value: '1,247', icon: FileTextIcon, color: 'text-blue-600' },
    { label: 'Active Patients', value: '89', icon: UsersIcon, color: 'text-emerald-600' },
    { label: 'This Month', value: '156', icon: CalendarIcon, color: 'text-purple-600' },
    { label: 'Pending Review', value: '12', icon: ClockIcon, color: 'text-orange-600' },
  ];

  const recentFolders = [
    { name: 'Emergency Cases', count: 23, lastUpdated: '2 hours ago', urgent: true },
    { name: 'Cardiology', count: 156, lastUpdated: '1 day ago', urgent: false },
    { name: 'Pediatrics', count: 89, lastUpdated: '2 days ago', urgent: false },
    { name: 'Oncology', count: 45, lastUpdated: '3 days ago', urgent: false },
    { name: 'Orthopedics', count: 78, lastUpdated: '1 week ago', urgent: false },
  ];

  return (
    <aside className={cn("sidebar-modern w-80 h-full overflow-hidden flex flex-col", className)}>
      {/* Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Dashboard
          </h2>
          <Button variant="outline" size="sm">
            <SettingsIcon className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search folders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
          Quick Stats
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <stat.icon className={cn("h-4 w-4", stat.color)} />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Recent Folders
            </h3>
            <Button variant="ghost" size="sm" className="text-xs">
              <PlusIcon className="h-3 w-3 mr-1" />
              New
            </Button>
          </div>

          <div className="space-y-2">
            {recentFolders.map((folder, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors",
                  "hover:bg-slate-50 dark:hover:bg-slate-800",
                  folder.urgent && "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    folder.urgent ? "bg-red-100 dark:bg-red-800" : "bg-slate-100 dark:bg-slate-700"
                  )}>
                    {folder.urgent ? (
                      <ActivityIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                    ) : (
                      <FolderIcon className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {folder.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {folder.lastUpdated}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    {folder.count}
                  </Badge>
                  {folder.urgent && (
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start" size="sm">
              <BarChart3Icon className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <ShieldIcon className="h-4 w-4 mr-2" />
              Security Audit
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <StarIcon className="h-4 w-4 mr-2" />
              Favorites
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {dbContext?.user?.email?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
              {dbContext?.user?.email || 'User'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Healthcare Provider
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
