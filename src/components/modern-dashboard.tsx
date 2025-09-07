'use client'
import { useContext, useState } from 'react';
import { FolderContext } from '@/contexts/folder-context';
import { DatabaseContext } from '@/contexts/db-context';
import { RecordContext } from '@/contexts/record-context';
import ModernSidebar from './modern-sidebar';
import ModernRecordCard, { sampleRecords } from './modern-record-card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  PlusIcon, 
  SearchIcon, 
  FilterIcon, 
  GridIcon, 
  ListIcon,
  CalendarIcon,
  TrendingUpIcon,
  UsersIcon,
  FileTextIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  ClockIcon,
  BarChart3Icon,
  ActivityIcon,
  HeartIcon,
  StethoscopeIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from './ui/tabs';

export default function ModernDashboard() {
  const folderContext = useContext(FolderContext);
  const dbContext = useContext(DatabaseContext);
  const recordContext = useContext(RecordContext);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const stats = [
    { label: 'Total Records', value: '1,247', change: '+12%', trend: 'up', icon: FileTextIcon },
    { label: 'Active Patients', value: '89', change: '+5%', trend: 'up', icon: UsersIcon },
    { label: 'Pending Review', value: '12', change: '-3%', trend: 'down', icon: ClockIcon },
    { label: 'Critical Cases', value: '3', change: '+1', trend: 'up', icon: AlertCircleIcon },
  ];

  const recentActivity = [
    { action: 'New blood test added', patient: 'John Smith', time: '2 minutes ago', type: 'success' },
    { action: 'MRI scan completed', patient: 'Emily Davis', time: '15 minutes ago', type: 'info' },
    { action: 'Critical alert triggered', patient: 'Robert Wilson', time: '1 hour ago', type: 'warning' },
    { action: 'Prescription updated', patient: 'Sarah Johnson', time: '2 hours ago', type: 'success' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <ModernSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Medical Records Dashboard
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Manage and monitor patient health records
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button className="gradient-medical text-white shadow-medical">
                <PlusIcon className="h-4 w-4 mr-2" />
                Add Record
              </Button>
            </div>
          </div>
        </header>

        {/* Stats Overview */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="card-medical p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {stat.value}
                    </p>
                    <p className={cn(
                      "text-xs font-medium",
                      stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                    )}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <stat.icon className="h-6 w-6 text-slate-600 dark:text-slate-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full flex">
            {/* Records Section */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                {/* Filters and Search */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        placeholder="Search records..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-80"
                      />
                    </div>
                    
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="abnormal">Abnormal</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="blood_test">Blood Test</SelectItem>
                        <SelectItem value="mri_scan">MRI Scan</SelectItem>
                        <SelectItem value="xray">X-Ray</SelectItem>
                        <SelectItem value="consultation">Consultation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <GridIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      <ListIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Records Grid/List */}
                <div className={cn(
                  viewMode === 'grid' 
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
                    : 'space-y-4'
                )}>
                  {sampleRecords.map((record) => (
                    <ModernRecordCard
                      key={record.id}
                      record={record}
                      className={viewMode === 'list' ? 'w-full' : ''}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Activity Sidebar */}
            <div className="w-80 border-l border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-y-auto">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
                  Recent Activity
                </h3>
                
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                      <div className={cn(
                        "w-2 h-2 rounded-full mt-2",
                        activity.type === 'success' ? 'bg-emerald-500' :
                        activity.type === 'warning' ? 'bg-yellow-500' :
                        activity.type === 'info' ? 'bg-blue-500' : 'bg-slate-500'
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {activity.action}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {activity.patient} • {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                    Quick Actions
                  </h4>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <BarChart3Icon className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <ActivityIcon className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      Schedule Follow-up
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
