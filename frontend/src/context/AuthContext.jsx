import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tt_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return {
      id: 1,
      name: 'Sarah Jenkins',
      email: 'hr@talenttrail.com',
      role: 'hr',
      title: 'Lead Technical Recruiter',
      department: 'Human Resources'
    };
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('tt_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tt_user');
  };

  const switchRole = (roleType) => {
    const rolePresets = {
      hr: {
        id: 1,
        name: 'Sarah Jenkins',
        email: 'hr@talenttrail.com',
        role: 'hr',
        title: 'Lead Technical Recruiter',
        department: 'Human Resources'
      },
      candidate: {
        id: 2,
        name: 'Ravi Kumar',
        email: 'ravi@developer.com',
        role: 'candidate',
        title: 'Frontend Engineer',
        phone: '+91 98765 43210'
      },
      interviewer: {
        id: 4,
        name: 'David Chen',
        email: 'david.lead@talenttrail.com',
        role: 'interviewer',
        title: 'Staff Software Engineer / Tech Lead',
        department: 'Engineering'
      },
      admin: {
        id: 5,
        name: 'Elena Rostova',
        email: 'admin@talenttrail.com',
        role: 'admin',
        title: 'VP of Engineering & Operations',
        department: 'Executive Management'
      }
    };

    if (rolePresets[roleType]) {
      login(rolePresets[roleType]);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
