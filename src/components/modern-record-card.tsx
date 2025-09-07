'use client'
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  FileTextIcon, 
  CalendarIcon, 
  ClockIcon, 
  UserIcon, 
  HeartIcon,
  ActivityIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  EyeIcon,
  EditIcon,
  DownloadIcon,
  ShareIcon,
  MoreHorizontalIcon,
  StethoscopeIcon,
  PillIcon,
  MicroscopeIcon,
  XRayIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface PatientRecord {
  id: string;
  patientName: string;
  recordType: 'blood_test' | 'mri_scan' | 'xray' | 'lab_report' | 'prescription' | 'consultation';
  date: string;
  status: 'normal' | 'abnormal' | 'critical' | 'pending';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  doctor: string;
  department: string;
  summary: string;
  attachments?: number;
  lastUpdated: string;
}

interface ModernRecordCardProps {
  record: PatientRecord;
  onClick?: () => void;
  className?: string;
}

const recordTypeConfig = {
  blood_test: { icon: MicroscopeIcon, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
  mri_scan: { icon: XRayIcon, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  xray: { icon: XRayIcon, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  lab_report: { icon: FileTextIcon, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
  prescription: { icon: PillIcon, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  consultation: { icon: StethoscopeIcon, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
};

const statusConfig = {
  normal: { color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30', icon: CheckCircleIcon },
  abnormal: { color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/30', icon: AlertTriangleIcon },
  critical: { color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/30', icon: AlertTriangleIcon },
  pending: { color: 'text-slate-600', bg: 'bg-slate-100 dark:bg-slate-900/30', icon: ClockIcon },
};

const priorityConfig = {
  low: { color: 'text-slate-500', label: 'Low' },
  medium: { color: 'text-blue-500', label: 'Medium' },
  high: { color: 'text-orange-500', label: 'High' },
  urgent: { color: 'text-red-500', label: 'Urgent' },
};

export default function ModernRecordCard({ record, onClick, className }: ModernRecordCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const typeConfig = recordTypeConfig[record.recordType];
  const statusInfo = statusConfig[record.status];
  const priorityInfo = priorityConfig[record.priority];
  const StatusIcon = statusInfo.icon;

  return (
    <Card 
      className={cn(
        "card-medical cursor-pointer transition-all duration-200 hover:scale-[1.02] group",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={cn("p-2 rounded-lg", typeConfig.bg)}>
              <typeConfig.icon className={cn("h-5 w-5", typeConfig.color)} />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {record.patientName}
              </CardTitle>
              <p className="text-sm text-slate-500 dark:text-slate-400 capitalize">
                {record.recordType.replace('_', ' ')}
              </p>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontalIcon className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <EyeIcon className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <EditIcon className="h-4 w-4 mr-2" />
                Edit Record
              </DropdownMenuItem>
              <DropdownMenuItem>
                <DownloadIcon className="h-4 w-4 mr-2" />
                Download
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ShareIcon className="h-4 w-4 mr-2" />
                Share
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Status and Priority */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={cn("px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1", statusInfo.bg)}>
              <StatusIcon className={cn("h-3 w-3", statusInfo.color)} />
              <span className={cn("capitalize", statusInfo.color)}>
                {record.status}
              </span>
            </div>
            <Badge variant="outline" className={cn("text-xs", priorityInfo.color)}>
              {priorityInfo.label}
            </Badge>
          </div>
          
          {record.attachments && (
            <Badge variant="secondary" className="text-xs">
              {record.attachments} files
            </Badge>
          )}
        </div>

        {/* Summary */}
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
          {record.summary}
        </p>

        {/* Metadata */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-1">
              <CalendarIcon className="h-3 w-3" />
              <span>{record.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ClockIcon className="h-3 w-3" />
              <span>{record.lastUpdated}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-1">
              <UserIcon className="h-3 w-3" />
              <span>{record.doctor}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ActivityIcon className="h-3 w-3" />
              <span>{record.department}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className={cn(
          "flex items-center justify-end space-x-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        )}>
          <Button variant="outline" size="sm">
            <EyeIcon className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button variant="outline" size="sm">
            <EditIcon className="h-4 w-4 mr-1" />
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Sample data for demonstration
export const sampleRecords: PatientRecord[] = [
  {
    id: '1',
    patientName: 'John Smith',
    recordType: 'blood_test',
    date: '2024-01-15',
    status: 'normal',
    priority: 'medium',
    doctor: 'Dr. Sarah Johnson',
    department: 'Hematology',
    summary: 'Complete blood count shows normal values across all parameters. No abnormalities detected.',
    attachments: 3,
    lastUpdated: '2 hours ago',
  },
  {
    id: '2',
    patientName: 'Emily Davis',
    recordType: 'mri_scan',
    date: '2024-01-14',
    status: 'abnormal',
    priority: 'high',
    doctor: 'Dr. Michael Chen',
    department: 'Radiology',
    summary: 'MRI scan reveals minor inflammation in the lower spine region. Follow-up recommended.',
    attachments: 5,
    lastUpdated: '1 day ago',
  },
  {
    id: '3',
    patientName: 'Robert Wilson',
    recordType: 'consultation',
    date: '2024-01-13',
    status: 'critical',
    priority: 'urgent',
    doctor: 'Dr. Lisa Anderson',
    department: 'Cardiology',
    summary: 'Patient presents with chest pain and elevated blood pressure. Immediate attention required.',
    attachments: 2,
    lastUpdated: '3 hours ago',
  },
];
