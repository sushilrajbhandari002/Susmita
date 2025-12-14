import React, { useState } from 'react';
import { X, Save, FileText, BookOpen, HelpCircle, Upload } from 'lucide-react';

interface CreateContentModalProps {
  type: 'syllabus' | 'notes' | 'questions';
  onClose: () => void;
  onCreate: (title: string, content: string, fileName: string, fileType: 'text' | 'pdf', fileData?: string) => void;
}

export function CreateContentModal({ type, onClose, onCreate }: CreateContentModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [contentType, setContentType] = useState<'text' | 'pdf'>('text');
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      if (!title) {
        setTitle(file.name.replace('.pdf', ''));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (contentType === 'text') {
      if (title && content) {
        const fileName = `${title.replace(/\s+/g, '_')}.txt`;
        onCreate(title, content, fileName, 'text');
      }
    } else {
      if (title && pdfFile) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target?.result as string;
          onCreate(title, '', pdfFile.name, 'pdf', base64);
        };
        reader.readAsDataURL(pdfFile);
      }
    }
  };

  const typeConfig = {
    syllabus: { icon: BookOpen, color: 'blue', label: 'Syllabus' },
    notes: { icon: FileText, color: 'green', label: 'Notes' },
    questions: { icon: HelpCircle, color: 'purple', label: 'Questions' },
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className={`bg-gradient-to-r ${
          config.color === 'blue' ? 'from-blue-600 to-blue-700' :
          config.color === 'green' ? 'from-green-600 to-green-700' :
          'from-purple-600 to-purple-700'
        } text-white p-6`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon className="w-8 h-8" />
              <div>
                <h2 className="text-2xl">Create New {config.label}</h2>
                <p className="text-sm opacity-90">Add a new {type} item</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-auto max-h-[calc(90vh-200px)]">
          <div className="space-y-6">
            {/* Content Type Selection */}
            <div>
              <label className="block mb-2 text-gray-700">
                Content Type
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setContentType('text')}
                  className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                    contentType === 'text'
                      ? 'border-purple-600 bg-purple-50 text-purple-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  <FileText className="w-5 h-5 mx-auto mb-1" />
                  Text Content
                </button>
                <button
                  type="button"
                  onClick={() => setContentType('pdf')}
                  className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                    contentType === 'pdf'
                      ? 'border-purple-600 bg-purple-50 text-purple-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  <Upload className="w-5 h-5 mx-auto mb-1" />
                  PDF Upload
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="title" className="block mb-2 text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                placeholder="Enter title..."
                required
              />
            </div>

            {contentType === 'text' ? (
              <div>
                <label htmlFor="content" className="block mb-2 text-gray-700">
                  Content
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
                  rows={12}
                  placeholder="Enter your content here..."
                  required
                />
              </div>
            ) : (
              <div>
                <label htmlFor="pdfFile" className="block mb-2 text-gray-700">
                  Upload PDF File
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
                  <input
                    type="file"
                    id="pdfFile"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    required
                  />
                  <label
                    htmlFor="pdfFile"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <Upload className="w-12 h-12 text-gray-400 mb-3" />
                    {pdfFile ? (
                      <div className="text-purple-600">
                        <p className="font-medium">{pdfFile.name}</p>
                        <p className="text-sm text-gray-500">
                          {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-gray-600 mb-1">Click to upload PDF</p>
                        <p className="text-sm text-gray-400">or drag and drop</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 mt-6">
            <button
              type="submit"
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 ${
                config.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                config.color === 'green' ? 'bg-green-600 hover:bg-green-700' :
                'bg-purple-600 hover:bg-purple-700'
              } text-white rounded-lg transition-colors`}
            >
              <Save className="w-5 h-5" />
              Create {config.label}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}