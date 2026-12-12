export interface Message {
  id: number;
  sender: "me" | "them";
  text: string;
  time: string;
  read: boolean;
}

export interface Chat {
  id: number;
  handle: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

export type SidebarTab = "chats" | "contacts" | "calls";

export interface Contact {
  id: number;
  name: string;
  avatar: string;
  status: string;
  online: boolean;
  chatHandle?: string;
}

export interface CallRecord {
  id: number;
  name: string;
  avatar: string;
  type: "incoming" | "outgoing" | "missed";
  duration: string;
  time: string;
  isVideo: boolean;
}

export const CONTACTS: Contact[] = [
  { id: 1, name: "Sarah Chen", avatar: "SC", status: "Building something cool", online: true, chatHandle: "sarah-chen" },
  { id: 2, name: "Alex Rivera", avatar: "AR", status: "In a meeting", online: false, chatHandle: "alex-rivera" },
  { id: 3, name: "Mika Tanaka", avatar: "MT", status: "Available", online: true, chatHandle: "mika-tanaka" },
  { id: 4, name: "David Park", avatar: "DP", status: "On vacation", online: false, chatHandle: "david-park" },
  { id: 5, name: "Emma Wilson", avatar: "EW", status: "Coding...", online: true },
  { id: 6, name: "James Lee", avatar: "JL", status: "Away", online: false },
  { id: 7, name: "Nina Patel", avatar: "NP", status: "Available", online: true },
];

export const CALL_HISTORY: CallRecord[] = [
  { id: 1, name: "Sarah Chen", avatar: "SC", type: "outgoing", duration: "12:34", time: "Today, 2:30 PM", isVideo: false },
  { id: 2, name: "Design Team", avatar: "DT", type: "incoming", duration: "45:12", time: "Today, 11:00 AM", isVideo: true },
  { id: 3, name: "Alex Rivera", avatar: "AR", type: "missed", duration: "", time: "Yesterday, 4:15 PM", isVideo: false },
  { id: 4, name: "Mika Tanaka", avatar: "MT", type: "incoming", duration: "8:22", time: "Yesterday, 1:00 PM", isVideo: true },
  { id: 5, name: "David Park", avatar: "DP", type: "outgoing", duration: "3:45", time: "Mon, 10:30 AM", isVideo: false },
  { id: 6, name: "Emma Wilson", avatar: "EW", type: "missed", duration: "", time: "Mon, 9:00 AM", isVideo: true },
];

export const CHATS: Chat[] = [
  {
    id: 1,
    handle: "design-team",
    name: "Design Team",
    avatar: "DT",
    lastMessage: "New mockups are ready for review",
    time: "2m",
    unread: 3,
    online: true,
    messages: [
      { id: 1, sender: "them", text: "Hey team, I just finished the new landing page mockups", time: "10:30 AM", read: true },
      { id: 2, sender: "them", text: "They incorporate all the feedback from last week", time: "10:31 AM", read: true },
      { id: 3, sender: "me", text: "Awesome! Let me take a look at them", time: "10:35 AM", read: true },
      { id: 4, sender: "them", text: "Also updated the component library docs", time: "10:40 AM", read: true },
      { id: 5, sender: "me", text: "The hero section looks great. Can we explore a darker variant too?", time: "10:45 AM", read: true },
      { id: 6, sender: "them", text: "Sure thing, I will put together a dark version by EOD", time: "10:47 AM", read: true },
      { id: 7, sender: "them", text: "New mockups are ready for review", time: "11:02 AM", read: false },
    ],
  },
  {
    id: 2,
    handle: "sarah-chen",
    name: "Sarah Chen",
    avatar: "SC",
    lastMessage: "Thanks for the code review!",
    time: "15m",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "them", text: "Hi! Could you review my PR when you get a chance?", time: "9:00 AM", read: true },
      { id: 2, sender: "me", text: "Sure, I will look at it after standup", time: "9:15 AM", read: true },
      { id: 3, sender: "me", text: "Left some comments on the auth module. Looks solid overall", time: "11:30 AM", read: true },
      { id: 4, sender: "them", text: "Thanks for the code review!", time: "11:45 AM", read: true },
    ],
  },
  {
    id: 3,
    handle: "alex-rivera",
    name: "Alex Rivera",
    avatar: "AR",
    lastMessage: "Let me check the deployment logs",
    time: "1h",
    unread: 1,
    online: false,
    messages: [
      { id: 1, sender: "me", text: "Hey, the staging env seems to be down", time: "8:00 AM", read: true },
      { id: 2, sender: "them", text: "Let me check the deployment logs", time: "8:30 AM", read: false },
    ],
  },
  {
    id: 4,
    handle: "product-team",
    name: "Product Team",
    avatar: "PT",
    lastMessage: "Sprint planning at 2pm",
    time: "3h",
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: "them", text: "Sprint planning at 2pm", time: "7:00 AM", read: true },
    ],
  },
  {
    id: 5,
    handle: "mika-tanaka",
    name: "Mika Tanaka",
    avatar: "MT",
    lastMessage: "The API integration is complete",
    time: "5h",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "them", text: "The API integration is complete", time: "6:00 AM", read: true },
    ],
  },
  {
    id: 6,
    handle: "david-park",
    name: "David Park",
    avatar: "DP",
    lastMessage: "See you at the demo!",
    time: "1d",
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: "them", text: "See you at the demo!", time: "Yesterday", read: true },
    ],
  },
];

export const DEFAULT_CHAT_HANDLE = "design-team";

export function getChat(handle: string): Chat | undefined {
  return CHATS.find((chat) => chat.handle === handle);
}
