import React, { useState } from 'react';
import { User, SemesterData } from '../App';
import { ArrowLeft, Shield, Users, Trash2, UserPlus, Mail, BarChart3, FileText, ShieldCheck, ShieldOff, AlertTriangle } from 'lucide-react';

interface AdminPanelProps {
  currentUser: User;
  users: User[];
  semesterData: Record<number, SemesterData>;
  onBack: () => void;
  onDeleteUser: (userId: string) => void;
  onToggleAdmin: (userId: string) => void;
  onInviteUser: (email: string, name: string) => void;
  onLogout: () => void;
}

export function AdminPanel({
  currentUser,
  users,
  semesterData,
  onBack,
  onDeleteUser,
  onToggleAdmin,
  onInviteUser,
  onLogout,
}: AdminPanelProps) {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Calculate statistics
  const totalDocuments = Object.values(semesterData).reduce((total, semester) => {
    return total + semester.syllabus.length + semester.notes.length + semester.questions.length;
  }, 0);

  const adminCount = users.filter(u => u.role === 'admin').length;
  const userCount = users.filter(u => u.role === 'user').length;

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteEmail && inviteName) {
      onInviteUser(inviteEmail, inviteName);
      setInviteEmail('');
      setInviteName('');
      setShowInviteModal(false);
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (userId === currentUser.id) {
      alert("You cannot delete your own account!");
      return;
    }
    if (deleteConfirm === userId) {
      onDeleteUser(userId);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(userId);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-purple-600 transition-colors rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Dashboard
              </button>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-12 h-12" />
            <div>
              <h1 className="text-4xl mb-2">Admin Panel</h1>
              <p className="text-xl text-purple-100">Manage users and system settings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <span className="text-3xl text-gray-900">{users.length}</span>
            </div>
            <h3 className="text-gray-600">Total Users</h3>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <Shield className="w-8 h-8 text-purple-600" />
              <span className="text-3xl text-gray-900">{adminCount}</span>
            </div>
            <h3 className="text-gray-600">Admins</h3>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-green-600" />
              <span className="text-3xl text-gray-900">{userCount}</span>
            </div>
            <h3 className="text-gray-600">Regular Users</h3>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-orange-600" />
              <span className="text-3xl text-gray-900">{totalDocuments}</span>
            </div>
            <h3 className="text-gray-600">Total Documents</h3>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl text-gray-900">User Management</h2>
            </div>
            <button
              onClick={() => setShowInviteModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <UserPlus className="w-5 h-5" />
              Invite User
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">User</th>
                  <th className="px-6 py-3 text-left text-gray-700">Email</th>
                  <th className="px-6 py-3 text-left text-gray-700">Role</th>
                  <th className="px-6 py-3 text-left text-gray-700">Joined</th>
                  <th className="px-6 py-3 text-right text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <span className="text-purple-600">{user.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <span className="text-gray-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                          user.role === 'admin'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {user.role === 'admin' ? (
                          <Shield className="w-4 h-4" />
                        ) : (
                          <Users className="w-4 h-4" />
                        )}
                        {user.role === 'admin' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {user.id !== currentUser.id && (
                          <>
                            <button
                              onClick={() => onToggleAdmin(user.id)}
                              className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-colors text-sm ${
                                user.role === 'admin'
                                  ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                                  : 'bg-green-100 text-green-700 hover:bg-green-200'
                              }`}
                              title={user.role === 'admin' ? 'Remove admin privileges' : 'Make admin'}
                            >
                              {user.role === 'admin' ? (
                                <>
                                  <ShieldOff className="w-4 h-4" />
                                  Demote
                                </>
                              ) : (
                                <>
                                  <ShieldCheck className="w-4 h-4" />
                                  Promote
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-colors text-sm ${
                                deleteConfirm === user.id
                                  ? 'bg-red-600 text-white hover:bg-red-700'
                                  : 'bg-red-100 text-red-700 hover:bg-red-200'
                              }`}
                              title={deleteConfirm === user.id ? 'Click again to confirm' : 'Delete user'}
                            >
                              {deleteConfirm === user.id ? (
                                <>
                                  <AlertTriangle className="w-4 h-4" />
                                  Confirm?
                                </>
                              ) : (
                                <>
                                  <Trash2 className="w-4 h-4" />
                                  Delete
                                </>
                              )}
                            </button>
                          </>
                        )}
                        {user.id === currentUser.id && (
                          <span className="text-sm text-gray-500 italic">(You)</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invite User Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-purple-100 rounded-full p-3">
                <UserPlus className="w-6 h-6 text-purple-600" />
              </div>
              <h2 className="text-2xl text-gray-900">Invite New User</h2>
            </div>

            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2 text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> An email will be sent to this address with a link to set up their password and access the system.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowInviteModal(false);
                    setInviteEmail('');
                    setInviteName('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
