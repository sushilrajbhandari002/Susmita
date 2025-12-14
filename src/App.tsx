import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { SemesterView } from './components/SemesterView';
import { AdminPanel } from './components/AdminPanel';

export type User = {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
};

export type ContentItem = {
  id: string;
  title: string;
  content: string;
  fileName: string;
  createdAt: Date;
  fileType: 'text' | 'pdf';
  fileData?: string;
  createdBy: string; // User ID who created this content
  creatorEmail: string; // For display purposes
};

export type SemesterData = {
  syllabus: ContentItem[];
  notes: ContentItem[];
  questions: ContentItem[];
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  
  // Mock users database
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      email: 'admin@test.com',
      name: 'Admin User',
      role: 'admin',
      createdAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      email: 'user@test.com',
      name: 'Regular User',
      role: 'user',
      createdAt: new Date('2024-01-02'),
    },
  ]);
  
  // Store data for all 8 semesters
  const [semesterData, setSemesterData] = useState<Record<number, SemesterData>>({
    1: { syllabus: [], notes: [], questions: [] },
    2: { syllabus: [], notes: [], questions: [] },
    3: { syllabus: [], notes: [], questions: [] },
    4: { syllabus: [], notes: [], questions: [] },
    5: { syllabus: [], notes: [], questions: [] },
    6: { syllabus: [], notes: [], questions: [] },
    7: { syllabus: [], notes: [], questions: [] },
    8: { syllabus: [], notes: [], questions: [] },
  });

  const handleLogin = (email: string, password: string) => {
    // Find user by email
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
    } else {
      // For demo purposes, create a new regular user
      const newUser: User = {
        id: Date.now().toString(),
        email: email,
        name: email.split('@')[0],
        role: 'user',
        createdAt: new Date(),
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
    }
  };

  const handleSelectSemester = (semester: number) => {
    setSelectedSemester(semester);
    setShowAdminPanel(false);
  };

  const handleBackToDashboard = () => {
    setSelectedSemester(null);
    setShowAdminPanel(false);
  };

  const handleAddContent = (semester: number, type: 'syllabus' | 'notes' | 'questions', item: ContentItem) => {
    setSemesterData(prev => ({
      ...prev,
      [semester]: {
        ...prev[semester],
        [type]: [...prev[semester][type], item]
      }
    }));
  };

  const handleDeleteContent = (semester: number, type: 'syllabus' | 'notes' | 'questions', itemId: string) => {
    setSemesterData(prev => ({
      ...prev,
      [semester]: {
        ...prev[semester],
        [type]: prev[semester][type].filter(item => item.id !== itemId)
      }
    }));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedSemester(null);
    setShowAdminPanel(false);
  };

  const handleDeleteUser = (userId: string) => {
    // Remove user
    setUsers(prev => prev.filter(u => u.id !== userId));
    
    // Remove all content created by this user
    setSemesterData(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(semKey => {
        const sem = parseInt(semKey);
        updated[sem] = {
          syllabus: updated[sem].syllabus.filter(item => item.createdBy !== userId),
          notes: updated[sem].notes.filter(item => item.createdBy !== userId),
          questions: updated[sem].questions.filter(item => item.createdBy !== userId),
        };
      });
      return updated;
    });
  };

  const handleToggleAdmin = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, role: u.role === 'admin' ? 'user' : 'admin' };
      }
      return u;
    }));
  };

  const handleInviteUser = (email: string, name: string) => {
    // In a real app, this would send an email with a password setup link
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role: 'user',
      createdAt: new Date(),
    };
    setUsers(prev => [...prev, newUser]);
    // Simulated: Email would be sent to user with a link to set up their password
    alert(`Invitation sent to ${email}! They will receive an email to set up their password.`);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (showAdminPanel && currentUser.role === 'admin') {
    return (
      <AdminPanel
        currentUser={currentUser}
        users={users}
        semesterData={semesterData}
        onBack={handleBackToDashboard}
        onDeleteUser={handleDeleteUser}
        onToggleAdmin={handleToggleAdmin}
        onInviteUser={handleInviteUser}
        onLogout={handleLogout}
      />
    );
  }

  if (selectedSemester !== null) {
    return (
      <SemesterView
        semester={selectedSemester}
        data={semesterData[selectedSemester]}
        currentUser={currentUser}
        onBack={handleBackToDashboard}
        onAddContent={(type, item) => handleAddContent(selectedSemester, type, item)}
        onDeleteContent={(type, itemId) => handleDeleteContent(selectedSemester, type, itemId)}
      />
    );
  }

  return (
    <Dashboard
      currentUser={currentUser}
      onSelectSemester={handleSelectSemester}
      onShowAdminPanel={() => setShowAdminPanel(true)}
      onLogout={handleLogout}
    />
  );
}
