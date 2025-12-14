import React from 'react';
import { ContentItem } from '../App';
import { X, Download, FileText, Calendar, FileType } from 'lucide-react';

interface ViewContentModalProps {
  item: ContentItem;
  onClose: () => void;
  onDownload: (item: ContentItem) => void;
}

export function ViewContentModal({ item, onClose, onDownload }: ViewContentModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              {item.fileType === 'pdf' ? (
                <FileType className="w-8 h-8 flex-shrink-0" />
              ) : (
                <FileText className="w-8 h-8 flex-shrink-0" />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl truncate">{item.title}</h2>
                  {item.fileType === 'pdf' && (
                    <span className="text-xs bg-red-500 px-2 py-1 rounded">PDF</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm opacity-90 mt-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0 ml-4"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {item.fileType === 'text' ? (
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <pre className="whitespace-pre-wrap break-words text-gray-800">{item.content}</pre>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              {item.fileData ? (
                <div className="w-full h-[600px]">
                  <iframe
                    src={item.fileData}
                    className="w-full h-full border-0 rounded"
                    title={item.title}
                  />
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <FileType className="w-16 h-16 mx-auto mb-4" />
                  <p>PDF preview not available</p>
                  <p className="text-sm">Click download to view the file</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              File: <span className="font-mono text-gray-900">{item.fileName}</span>
              {item.fileType === 'pdf' && <span className="ml-2 text-red-600">(PDF Document)</span>}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onDownload(item)}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-5 h-5" />
                Download
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}