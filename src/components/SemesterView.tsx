import React, { useState } from 'react';
import { ContentItem, SemesterData, User } from '../App';
import { ArrowLeft, FileText, BookOpen, HelpCircle, Plus } from 'lucide-react';
import { ContentList } from './ContentList';
import { CreateContentModal } from './CreateContentModal';
import { ViewContentModal } from './ViewContentModal';

interface SemesterViewProps {
  semester: number;
  data: SemesterData;
  currentUser: User;
  onBack: () => void;
  onAddContent: (type: 'syllabus' | 'notes' | 'questions', item: ContentItem) => void;
  onDeleteContent: (type: 'syllabus' | 'notes' | 'questions', itemId: string) => void;
}

type TabType = 'syllabus' | 'notes' | 'questions';

export function SemesterView({ semester, data, currentUser, onBack, onAddContent, onDeleteContent }: SemesterViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('syllabus');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [viewingContent, setViewingContent] = useState<ContentItem | null>(null);

  const tabs = [
    { id: 'syllabus' as TabType, label: 'Syllabus', icon: BookOpen, color: 'blue' },
    { id: 'notes' as TabType, label: 'Notes', icon: FileText, color: 'green' },
    { id: 'questions' as TabType, label: 'Questions', icon: HelpCircle, color: 'purple' },
  ];

  const currentTab = tabs.find(tab => tab.id === activeTab)!;

  const handleCreateContent = (title: string, content: string, fileName: string, fileType: 'text' | 'pdf', fileData?: string) => {
    const newItem: ContentItem = {
      id: Date.now().toString(),
      title,
      content,
      fileName,
      createdAt: new Date(),
      fileType,
      fileData,
      createdBy: currentUser.id,
      creatorEmail: currentUser.email,
    };
    onAddContent(activeTab, newItem);
    setIsCreateModalOpen(false);
  };

  const handleDownload = (item: ContentItem) => {
    if (item.fileType === 'pdf' && item.fileData) {
      // Download PDF
      const link = document.createElement('a');
      link.href = item.fileData;
      link.download = item.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Download text file
      const blob = new Blob([item.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-purple-600 transition-colors rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <div className="flex-1">
              <h1 className="text-3xl text-gray-900">Semester {semester}</h1>
              <p className="text-sm text-gray-600">Manage your syllabus, notes, and questions</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl mb-2">Semester {semester} Dashboard</h2>
              <p className="text-xl text-purple-100">Access and manage all your learning materials</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-2 mb-6 flex flex-wrap gap-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                  isActive
                    ? `bg-${tab.color}-600 text-white shadow-md`
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                style={isActive ? {
                  backgroundColor: tab.color === 'blue' ? '#2563eb' : tab.color === 'green' ? '#16a34a' : '#9333ea'
                } : {}}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <currentTab.icon className="w-6 h-6 text-gray-700" />
              <h3 className="text-2xl text-gray-900">{currentTab.label}</h3>
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Create New
            </button>
          </div>

          <ContentList
            items={data[activeTab]}
            currentUser={currentUser}
            onView={setViewingContent}
            onDownload={handleDownload}
            onDelete={(itemId) => onDeleteContent(activeTab, itemId)}
          />
        </div>
      </div>

      {/* Modals */}
      {isCreateModalOpen && (
        <CreateContentModal
          type={activeTab}
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateContent}
        />
      )}

      {viewingContent && (
        <ViewContentModal
          item={viewingContent}
          onClose={() => setViewingContent(null)}
          onDownload={handleDownload}
        />
      )}
    </div>
  );
}