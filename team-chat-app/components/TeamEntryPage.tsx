
import React, { useState } from 'react';
import type { View, User, AllGroups, Group } from '../types';

interface TeamEntryPageProps {
  setView: React.Dispatch<React.SetStateAction<View>>;
  currentUser: User;
  setAllGroups: React.Dispatch<React.SetStateAction<AllGroups>>;
  setUserGroups: React.Dispatch<React.SetStateAction<string[]>>;
  allGroups: AllGroups;
}

const TeamEntryPage: React.FC<TeamEntryPageProps> = ({ setView, currentUser, setAllGroups, setUserGroups, allGroups }) => {
  const [teamCode, setTeamCode] = useState('');
  const [error, setError] = useState('');

  const generateTeamCode = () => {
    let code;
    do {
        code = Math.floor(100000 + Math.random() * 900000).toString();
    } while(allGroups[code]); // Ensure code is unique
    return code;
  };

  const handleCreateTeam = () => {
    const newTeamCode = generateTeamCode();
    const newGroup: Group = {
      id: newTeamCode,
      name: `Team ${newTeamCode}`,
      members: [currentUser.phoneNumber],
      messages: [],
    };
    
    const updatedAllGroups = { ...allGroups, [newTeamCode]: newGroup };
    setAllGroups(updatedAllGroups);
    localStorage.setItem('chat-app-all-groups', JSON.stringify(updatedAllGroups));

    setUserGroups(prev => {
        const updatedUserGroups = [...prev, newTeamCode];
        localStorage.setItem('chat-app-user-groups', JSON.stringify(updatedUserGroups));
        return updatedUserGroups;
    });

    setView('group-list');
  };

  const handleJoinTeam = () => {
    if (!teamCode || !allGroups[teamCode]) {
      setError('Invalid team code. Please check and try again.');
      return;
    }
    
    setError('');
    const groupToJoin = allGroups[teamCode];
    if (!groupToJoin.members.includes(currentUser.phoneNumber)) {
        groupToJoin.members.push(currentUser.phoneNumber);
    }
    
    const updatedAllGroups = { ...allGroups, [teamCode]: groupToJoin };
    setAllGroups(updatedAllGroups);
    localStorage.setItem('chat-app-all-groups', JSON.stringify(updatedAllGroups));
    
    setUserGroups(prev => {
        const updatedUserGroups = [...new Set([...prev, teamCode])];
        localStorage.setItem('chat-app-user-groups', JSON.stringify(updatedUserGroups));
        return updatedUserGroups;
    });

    setView('group-list');
  };

  return (
    <div className="bg-slate-800 p-8 rounded-xl shadow-2xl w-full animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-4 text-white">Join or Create a Team</h2>
      <p className="text-center text-slate-400 mb-8">
        Enter a team code to join or create a new one to start collaborating.
      </p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-slate-300 text-sm font-bold mb-2" htmlFor="team-code">
            Enter Team Code
          </label>
          <input
            id="team-code"
            type="text"
            value={teamCode}
            onChange={(e) => setTeamCode(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="e.g., 123456"
          />
        </div>
        {error && <p className="text-red-400 text-center">{error}</p>}
        <button
          onClick={handleJoinTeam}
          className="w-full bg-secondary hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
        >
          Join Team
        </button>
      </div>

      <div className="flex items-center my-8">
        <hr className="flex-grow border-slate-600"/>
        <span className="mx-4 text-slate-500">OR</span>
        <hr className="flex-grow border-slate-600"/>
      </div>
      
      <button
        onClick={handleCreateTeam}
        className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
      >
        Create a New Team
      </button>
    </div>
  );
};

export default TeamEntryPage;
