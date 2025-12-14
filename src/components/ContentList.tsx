import React from 'react';
import { ContentItem, User } from '../App';
import { Eye, Download, Trash2, Calendar, FileText, FileType, User as UserIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ContentListProps {
  items: ContentItem[];
  currentUser: User;
  onView: (item: ContentItem) => void;
  onDownload: (item: ContentItem) => void;
  onDelete: (itemId: string) => void;
}

export function ContentList({ items, currentUser, onView, onDownload, onDelete }: ContentListProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <div className="w-64 h-48 mb-6 rounded-lg overflow-hidden opacity-50">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1611131922192-9e1d9f483900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3RlYm9vayUyMGxlYXJuaW5nfGVufDF8fHx8MTc2NTU0NTI3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Empty state"
            className="w-full h-full object-cover"
          />
        </div>
        <FileText className="w-16 h-16 mb-4" />
        <p className="text-xl">No content available</p>
        <p className="text-sm">Click "Create New" to add your first item</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(item => (
        <div
          key={item.id}
          className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2 flex-1">
              {item.fileType === 'pdf' ? (
                <FileType className="w-5 h-5 text-red-600 flex-shrink-0" />
              ) : (
                <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
              )}
              <h4 className="text-gray-900 line-clamp-2">{item.title}</h4>
            </div>
            {item.fileType === 'pdf' && (
              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">PDF</span>
            )}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Calendar className="w-4 h-4" />
            <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            <span className="mx-2">•</span>
            <UserIcon className="w-4 h-4" />
            <span className="truncate">{item.creatorEmail}</span>
          </div>

          {item.fileType === 'text' && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.content}</p>
          )}
          {item.fileType === 'pdf' && (
            <p className="text-sm text-gray-600 mb-4 italic">PDF Document - {item.fileName}</p>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => onView(item)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <Eye className="w-4 h-4" />
              View
            </button>
            <button
              onClick={() => onDownload(item)}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              <Download className="w-4 h-4" />
            </button>
            {/* Only show delete button if user owns the content OR is an admin */}
            {(currentUser.id === item.createdBy || currentUser.role === 'admin') && (
              <button
                onClick={() => onDelete(item.id)}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                title={currentUser.role === 'admin' && currentUser.id !== item.createdBy ? 'Delete as admin' : 'Delete'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}