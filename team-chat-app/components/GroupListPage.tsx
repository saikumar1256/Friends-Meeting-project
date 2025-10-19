
import React, { useState } from 'react';
import type { View, Group, User, AllGroups } from '../types';

interface GroupListPageProps {
  userGroups: Group[];
  setActiveGroupId: (id: string) => void;
  setView: (view: View) => void;
  handleLogout: () => void;
  currentUser: User;
  setAllGroups: React.Dispatch<React.SetStateAction<AllGroups>>;
  setUserGroups: React.Dispatch<React.SetStateAction<string[]>>;
  allGroups: AllGroups;
}

const GroupListPage: React.FC<GroupListPageProps> = ({ userGroups, setActiveGroupId, setView, handleLogout, currentUser, setAllGroups, setUserGroups, allGroups }) => {
  
  const handleSelectGroup = (groupId: string) => {
    setActiveGroupId(groupId);
    setView('chat');
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl w-full animate-fade-in max-h-[90vh] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Your Groups</h2>
        <button onClick={handleLogout} className="text-sm text-slate-400 hover:text-white transition-colors">
          Logout
        </button>
      </div>

      {userGroups.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-slate-400 mb-4">You haven't joined any groups yet.</p>
          <button
            onClick={() => setView('team-entry')}
            className="bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
          >
            Join or Create a Group
          </button>
        </div>
      ) : (
        <div className="overflow-y-auto flex-grow pr-2 -mr-2">
            <ul className="space-y-3">
            {userGroups.map((group) => (
                <li
                key={group.id}
                onClick={() => handleSelectGroup(group.id)}
                className="bg-slate-700 p-4 rounded-lg cursor-pointer hover:bg-slate-600 transition-all duration-200 transform hover:scale-105"
                >
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="font-semibold text-white">{group.name}</h3>
                        <p className="text-sm text-slate-400">{group.members.length} members</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-500">Code</p>
                        <p className="font-mono text-primary">{group.id}</p>
                    </div>
                </div>
                </li>
            ))}
            </ul>
        </div>
      )}
       <div className="mt-6 pt-6 border-t border-slate-700">
        <button
            onClick={() => setView('team-entry')}
            className="w-full bg-secondary hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            Join/Create Another Group
          </button>
      </div>
    </div>
  );
};

export default GroupListPage;
