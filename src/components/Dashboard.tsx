import React, { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BookOpen, LogOut, GraduationCap, ChevronRight, Settings, Shield } from 'lucide-react';
import { User } from '../App';

interface DashboardProps {
  currentUser: User;
  onSelectSemester: (semester: number) => void;
  onShowAdminPanel: () => void;
  onLogout: () => void;
}

export function Dashboard({ currentUser, onSelectSemester, onShowAdminPanel, onLogout }: DashboardProps) {
  const [selectedFilter, setSelectedFilter] = useState<number | 'all'>('all');

  const semesters = [
    { number: 1, name: '1st Semester', color: 'from-blue-500 to-blue-600' },
    { number: 2, name: '2nd Semester', color: 'from-indigo-500 to-indigo-600' },
    { number: 3, name: '3rd Semester', color: 'from-purple-500 to-purple-600' },
    { number: 4, name: '4th Semester', color: 'from-pink-500 to-pink-600' },
    { number: 5, name: '5th Semester', color: 'from-red-500 to-red-600' },
    { number: 6, name: '6th Semester', color: 'from-orange-500 to-orange-600' },
    { number: 7, name: '7th Semester', color: 'from-yellow-500 to-yellow-600' },
    { number: 8, name: '8th Semester', color: 'from-green-500 to-green-600' },
  ];

  const filteredSemesters = selectedFilter === 'all' 
    ? semesters 
    : semesters.filter(sem => sem.number === selectedFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-2">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl text-gray-900">IT Learning Hub</h1>
                <p className="text-sm text-gray-600">Comprehensive Note Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {currentUser.role === 'admin' && (
                <button
                  onClick={onShowAdminPanel}
                  className="flex items-center gap-2 px-4 py-2 text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                >
                  <Shield className="w-5 h-5" />
                  Admin Panel
                </button>
              )}
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="text-4xl mb-4">Welcome to IT Learning Hub</h2>
              <p className="text-xl text-purple-100">Access all your semesters, syllabus, notes, and questions in one place</p>
              <p className="text-lg text-purple-200 mt-2">Logged in as: {currentUser.email} {currentUser.role === 'admin' && '(Admin)'}</p>
            </div>
            <div className="w-full md:w-80 h-48 rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3RlYm9vayUyMG5vdGVzJTIwc3R1ZHl8ZW58MXx8fHwxNzM0MTU3ODUyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Study notes"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Semester Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl text-gray-900">Choose Semester</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Semesters
            </button>
            {semesters.map(sem => (
              <button
                key={sem.number}
                onClick={() => setSelectedFilter(sem.number)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedFilter === sem.number
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Semester {sem.number}
              </button>
            ))}
          </div>
        </div>

        {/* Semesters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSemesters.map(semester => (
            <div
              key={semester.number}
              onClick={() => onSelectSemester(semester.number)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1 overflow-hidden group"
            >
              <div className={`bg-gradient-to-br ${semester.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <GraduationCap className="w-10 h-10" />
                  <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-sm">Sem {semester.number}</span>
                  </div>
                </div>
                <h3 className="text-2xl">{semester.name}</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Syllabus</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Notes</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Questions</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-purple-600 group-hover:text-purple-700">
                  <span>View Details</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}