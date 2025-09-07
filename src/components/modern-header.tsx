'use client'
import { Button } from "./ui/button";
import { SettingsPopup } from "@/components/settings-popup";
import FolderListPopup from "./folder-list-popup";
import RecordForm from "./record-form";
import { FolderContext } from "@/contexts/folder-context";
import { Suspense, useContext, useEffect, useState } from "react";
import { Chat } from "./chat";
import { 
  Edit3Icon, 
  FileIcon, 
  FolderIcon, 
  FolderOpen, 
  FoldersIcon, 
  FormInputIcon, 
  ImportIcon, 
  KeyIcon, 
  LanguagesIcon, 
  LogOutIcon, 
  LogsIcon, 
  MenuIcon, 
  MenuSquareIcon, 
  MessageCircleIcon, 
  PlusIcon, 
  SaveAllIcon, 
  Settings2Icon, 
  SettingsIcon, 
  Share2Icon, 
  Wand2,
  Stethoscope,
  Heart,
  Activity,
  Shield,
  Bell,
  Search
} from "lucide-react";
import { DatabaseContext } from "@/contexts/db-context";
import { toast } from "sonner";
import { useTheme } from 'next-themes';
import SharedKeysPopup from "./shared-keys-popup";
import { KeyContext } from "@/contexts/key-context";
import { ChangeKeyPopup } from "./change-key-popup";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { ConfigContext } from "@/contexts/config-context";
import { ChatContext } from "@/contexts/chat-context";
import { RecordContext } from "@/contexts/record-context";
import { useEffectOnce } from "react-use";
import StatsPopup from "@/components/stats-popup";
import { RecordEditMode } from "@/components/record-form";
import ChatCommands from "@/components/chat-commands";
import { audit } from "@/data/server/db-schema-audit";
import { AuditContext } from "@/contexts/audit-context";
import AuditLogPopup from "./audit-log";
import { useFilePicker } from 'use-file-picker';
import { TermsContext } from "@/contexts/terms-context";
import { SaaSContext } from "@/contexts/saas-context";
import FeedbackWidget from "./feedback-widget";
import { SaaSContextLoader } from "./saas-context-loader";
import TranslationBenchmarkPopup from "./translation-benchmark-popup";
import ParsingProgressDialog from '@/components/ParsingProgressDialog';
import { isIOS } from "@/lib/utils";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

export default function TopHeader() {
    const folderContext = useContext(FolderContext);
    const dbContext = useContext(DatabaseContext);
    const keyContext = useContext(KeyContext);
    const chatContext = useContext(ChatContext);
    const recordContext = useContext(RecordContext);
    const termsContext = useContext(TermsContext);
    const auditContext = useContext(AuditContext);
    const saasContext = useContext(SaaSContext);
    const config = useContext(ConfigContext);
    const { theme, systemTheme } = useTheme();
    const currentTheme = (theme === 'system' ? systemTheme : theme)
    const [commandDialogOpen, setCommandDialogOpen] = useState(false);
    const [chatCommandsOpen, setChatCommandsOpen] = useState(false);
    const [translationBenchmarkOpen, setTranslationBenchmarkOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    
    const { openFilePicker, filesContent, loading } = useFilePicker({
      accept: '.zip',
      readAs: 'ArrayBuffer',
      onFilesSuccessfullySelected: async () => {
        filesContent.map(async (fileContent) => {
          await recordContext?.importRecords(fileContent.content);
          if (folderContext?.currentFolder) recordContext?.listRecords(folderContext?.currentFolder);
        });
      }
    });

    useEffectOnce(() => {
      chatContext.checkApiConfig();
    }); 

    return (
      <header className="header-modern sticky top-0 z-50 w-full">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="gradient-medical p-2 rounded-xl shadow-medical">
                  <Stethoscope className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Care Clinic
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Medical Records Management
                </p>
              </div>
            </div>
            
            {/* Current Folder Display */}
            {folderContext?.currentFolder && (
              <div className="hidden md:flex items-center space-x-2 ml-6 pl-6 border-l border-slate-200 dark:border-slate-700">
                <FolderOpen className="h-4 w-4 text-primary-600" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {folderContext.currentFolder.displayName()}
                </span>
                <Badge variant="secondary" className="text-xs">
                  Active
                </Badge>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-6 hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search medical records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Suspense fallback={<div className="w-4 h-4 bg-slate-200 rounded animate-pulse" />}>
              <SaaSContextLoader />
            </Suspense>

            {/* Quick Actions */}
            {folderContext?.currentFolder && (
              <div className="flex items-center space-x-1">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => recordContext?.setRecordEditMode(true)}
                  className="hidden sm:flex items-center space-x-2"
                >
                  <PlusIcon className="h-4 w-4" />
                  <span>Add Record</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => recordContext?.setRecordEditMode(true)}
                  className="sm:hidden"
                >
                  <PlusIcon className="h-4 w-4" />
                </Button>

                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => chatContext?.setChatOpen(true)}
                  className="relative"
                >
                  <MessageCircleIcon className="h-4 w-4" />
                  {chatContext?.messages && chatContext.messages.length > 0 && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></div>
                  )}
                </Button>

                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => setChatCommandsOpen(true)}
                >
                  <Wand2 className="h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Folder Management */}
            <FolderListPopup />

            {/* Settings and More */}
            <div className="flex items-center space-x-1 ml-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <FeedbackWidget />
              <StatsPopup />
              
              {!dbContext?.acl || dbContext.acl.role === 'owner' ? (
                <>
                  <AuditLogPopup />
                  <SharedKeysPopup />
                  <ChangeKeyPopup />
                </>
              ) : null}
              
              {!process.env.NEXT_PUBLIC_SAAS && (!dbContext?.acl || dbContext.acl.role === 'owner') ? (
                <SettingsPopup />
              ) : null}

              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setCommandDialogOpen(true)}
                className="relative"
              >
                <MenuIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Command Dialog */}
        <CommandDialog open={commandDialogOpen} onOpenChange={setCommandDialogOpen}>
          <CommandInput 
            className="cursor-pointer text-sm border-0 focus:ring-0" 
            placeholder="Type a command or search..." 
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            
            <CommandGroup heading="Quick Actions">
              <CommandItem 
                key="cmd-edit-folder" 
                className="cursor-pointer text-sm"  
                onSelect={() => recordContext?.setRecordEditMode(true)}
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                Add new record
              </CommandItem>
              
              <CommandItem 
                key="cmd-open-chat" 
                className="cursor-pointer text-sm"  
                onSelect={() => chatContext?.setChatOpen(true)}
              >
                <MessageCircleIcon className="h-4 w-4 mr-2" />
                Open AI Chat
              </CommandItem>
              
              <CommandItem 
                key="cmd-list-folders" 
                className="cursor-pointer text-sm"  
                onSelect={() => {
                  folderContext?.setFolderListPopup(true); 
                  folderContext?.setFolderEditOpen(false);
                }}
              >
                <FoldersIcon className="h-4 w-4 mr-2" />
                Browse folders
              </CommandItem>
            </CommandGroup>

            {!dbContext?.acl || dbContext.acl.role === 'owner' ? (
              <CommandGroup heading="Administration">
                <CommandItem 
                  key="cmd-audit" 
                  className="cursor-pointer text-sm" 
                  onSelect={() => auditContext?.setAuditLogDialogOpen(true)}
                >
                  <LogsIcon className="h-4 w-4 mr-2" />
                  Data Audit Log
                </CommandItem>
                
                <CommandItem 
                  key="cmd-share" 
                  className="cursor-pointer text-sm" 
                  onSelect={() => keyContext.setSharedKeysDialogOpen(true)}
                >
                  <Share2Icon className="h-4 w-4 mr-2" />
                  Shared Keys
                </CommandItem>
                
                {!process.env.NEXT_PUBLIC_SAAS && (
                  <CommandItem 
                    key="cmd-settings" 
                    className="cursor-pointer text-sm" 
                    onSelect={() => config?.setConfigDialogOpen(true)}
                  >
                    <Settings2Icon className="h-4 w-4 mr-2" />
                    Settings
                  </CommandItem>
                )}
              </CommandGroup>
            ) : null}

            {!isIOS() && (
              <CommandGroup heading="Data Management">
                <CommandItem 
                  key="cmd-export" 
                  className="cursor-pointer text-sm" 
                  onSelect={() => recordContext?.exportRecords()}
                >
                  <SaveAllIcon className="h-4 w-4 mr-2" />
                  Export records
                </CommandItem>
                
                <CommandItem 
                  key="cmd-import" 
                  className="cursor-pointer text-sm" 
                  onSelect={() => openFilePicker()}
                >
                  <ImportIcon className="h-4 w-4 mr-2" />
                  Import records
                </CommandItem>
              </CommandGroup>
            )}

            <CommandGroup heading="Security & Support">
              <CommandItem 
                key="cmd-change-key" 
                className="cursor-pointer text-sm" 
                onSelect={() => keyContext.setChangeEncryptionKeyDialogOpen(true)}
              >
                <KeyIcon className="h-4 w-4 mr-2" />
                Change encryption key
              </CommandItem>
              
              <CommandItem 
                key="cmd-contact-us" 
                className="cursor-pointer text-sm" 
                onSelect={() => window.open('mailto:info@catchthetornado.com?subject=' + encodeURIComponent('Contact us for ' + dbContext?.databaseHashId))}
              >
                <FormInputIcon className="h-4 w-4 mr-2" />
                Contact support
              </CommandItem>
              
              <CommandItem 
                key="cmd-logout" 
                className="cursor-pointer text-sm" 
                onSelect={() => dbContext?.logout()}
              >
                <LogOutIcon className="h-4 w-4 mr-2" />
                Logout
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>

        {/* Additional Components */}
        <ChatCommands open={chatCommandsOpen} setOpen={setChatCommandsOpen} />
        <TranslationBenchmarkPopup open={translationBenchmarkOpen} setOpen={setTranslationBenchmarkOpen} />
        <ParsingProgressDialog />
      </header>
    );
}
