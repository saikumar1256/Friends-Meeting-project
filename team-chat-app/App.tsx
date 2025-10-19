
import React, { useState, useEffect } from 'react';
import { View, User, AllGroups } from './types';
import LoginPage from './components/LoginPage';
import OtpPage from './components/OtpPage';
import TeamEntryPage from './components/TeamEntryPage';
import GroupListPage from './components/GroupListPage';
import ChatPage from './components/ChatPage';

const App: React.FC = () => {
  const [view, setView] = useState<View>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allGroups, setAllGroups] = useState<AllGroups>({});
  const [userGroups, setUserGroups] = useState<string[]>([]);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [tempPhoneNumber, setTempPhoneNumber] = useState<string>('');

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('chat-app-user');
      const storedAllGroups = localStorage.getItem('chat-app-all-groups');
      const storedUserGroups = localStorage.getItem('chat-app-user-groups');

      if (storedUser) {
        const user: User = JSON.parse(storedUser);
        setCurrentUser(user);
        
        const allGroupsData: AllGroups = storedAllGroups ? JSON.parse(storedAllGroups) : {};
        setAllGroups(allGroupsData);

        const userGroupsData: string[] = storedUserGroups ? JSON.parse(storedUserGroups) : [];
        setUserGroups(userGroupsData);

        if (userGroupsData.length > 0) {
            setView('group-list');
        } else {
            setView('team-entry');
        }
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      // Clear corrupted storage
      localStorage.removeItem('chat-app-user');
      localStorage.removeItem('chat-app-all-groups');
      localStorage.removeItem('chat-app-user-groups');
    }
  }, []);

  const handleLoginSuccess = (user: User) => {
    setTempPhoneNumber(user.phoneNumber);
    setView('otp');
  };
  
  const handleOtpSuccess = () => {
      const user = { phoneNumber: tempPhoneNumber };
      setCurrentUser(user);
      localStorage.setItem('chat-app-user', JSON.stringify(user));

      const storedAllGroups = localStorage.getItem('chat-app-all-groups');
      const allGroupsData: AllGroups = storedAllGroups ? JSON.parse(storedAllGroups) : {};
      setAllGroups(allGroupsData);
      
      const userGroupIds = Object.keys(allGroupsData).filter(groupId => allGroupsData[groupId].members.includes(user.phoneNumber));
      setUserGroups(userGroupIds);
      localStorage.setItem('chat-app-user-groups', JSON.stringify(userGroupIds));

      if(userGroupIds.length > 0) {
        setView('group-list');
      } else {
        setView('team-entry');
      }
  };
  
  const handleLogout = () => {
    localStorage.removeItem('chat-app-user');
    localStorage.removeItem('chat-app-user-groups');
    setCurrentUser(null);
    setUserGroups([]);
    setActiveGroupId(null);
    setView('login');
  };

  const renderView = () => {
    switch (view) {
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'otp':
        return <OtpPage onOtpSuccess={handleOtpSuccess} phoneNumber={tempPhoneNumber} />;
      case 'team-entry':
        return <TeamEntryPage setView={setView} currentUser={currentUser!} setAllGroups={setAllGroups} setUserGroups={setUserGroups} allGroups={allGroups} />;
      case 'group-list':
        return <GroupListPage 
                    userGroups={userGroups.map(id => allGroups[id]).filter(Boolean)} 
                    setActiveGroupId={setActiveGroupId} 
                    setView={setView} 
                    handleLogout={handleLogout}
                    currentUser={currentUser!}
                    setAllGroups={setAllGroups}
                    setUserGroups={setUserGroups}
                    allGroups={allGroups}
                />;
      case 'chat':
        return activeGroupId && allGroups[activeGroupId] ? 
               <ChatPage 
                   group={allGroups[activeGroupId]} 
                   currentUser={currentUser!} 
                   onBack={() => setView('group-list')}
                   setAllGroups={setAllGroups}
                /> : <GroupListPage 
                        userGroups={userGroups.map(id => allGroups[id]).filter(Boolean)} 
                        setActiveGroupId={setActiveGroupId} 
                        setView={setView} 
                        handleLogout={handleLogout}
                        currentUser={currentUser!}
                        setAllGroups={setAllGroups}
                        setUserGroups={setUserGroups}
                        allGroups={allGroups}
                     />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto">
            {renderView()}
        </div>
    </div>
  );
};

export default App;
