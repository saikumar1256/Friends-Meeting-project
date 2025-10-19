
export interface User {
  phoneNumber: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'other';
  text: string;
  timestamp: string;
}

export interface Group {
  id: string;
  name: string;
  members: string[]; // array of phoneNumbers
  messages: Message[];
}

export interface AllGroups {
  [key: string]: Group;
}

export type View = 'login' | 'otp' | 'team-entry' | 'group-list' | 'chat';
