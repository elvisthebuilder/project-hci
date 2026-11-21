import { Message } from "@/types";

export const INITIAL_MESSAGES: Message[] = [
  // Conversation with Akua Serwaa (student-2)
  {
    id: "msg-1",
    conversationId: "conv-student-2",
    senderId: "student-2",
    receiverId: "student-1",
    content: "Hey Kofi! I finished updating the high-fidelity mobile frames for the CampusPulse shuttle live view on Figma.",
    timestamp: "Today, 10:24 AM",
    isRead: true,
  },
  {
    id: "msg-2",
    conversationId: "conv-student-2",
    senderId: "student-1",
    receiverId: "student-2",
    content: "Awesome Akua! The bottom sheet drawer for the shuttle arrival eta looks super clean. Did you add the GPS accuracy badge?",
    timestamp: "Today, 10:28 AM",
    isRead: true,
  },
  {
    id: "msg-3",
    conversationId: "conv-student-2",
    senderId: "student-2",
    receiverId: "student-1",
    content: "Yes! It turns amber if the driver signal hasn't pinged in over 45 seconds. Let me know when you push the Next.js preview branch.",
    timestamp: "Today, 10:31 AM",
    isRead: true,
  },
  {
    id: "msg-4",
    conversationId: "conv-student-2",
    senderId: "student-1",
    receiverId: "student-2",
    content: "Pushing it right now. We can test with the Tesano campus shuttle drivers after lectures at 3 PM.",
    timestamp: "Today, 11:05 AM",
    isRead: true,
  },

  // Conversation with Emmanuel Osei-Bonsu (student-3)
  {
    id: "msg-5",
    conversationId: "conv-student-3",
    senderId: "student-3",
    receiverId: "student-1",
    content: "Yo Kofi, how is the WebSocket latency looking for the live map coordinates?",
    timestamp: "Yesterday, 3:45 PM",
    isRead: true,
  },
  {
    id: "msg-6",
    conversationId: "conv-student-3",
    senderId: "student-1",
    receiverId: "student-3",
    content: "Down to ~120ms over MTN 4G around campus! The Redis adapter handled 50 simulated subscribers without drop.",
    timestamp: "Yesterday, 4:12 PM",
    isRead: true,
  },

  // Conversation with Dzifa Foli (student-6)
  {
    id: "msg-7",
    conversationId: "conv-student-6",
    senderId: "student-6",
    receiverId: "student-1",
    content: "Hi Kofi! We are looking for someone to review our PayBridge Next.js checkout flow before demo day.",
    timestamp: "2 days ago",
    isRead: true,
  },
  {
    id: "msg-8",
    conversationId: "conv-student-6",
    senderId: "student-1",
    receiverId: "student-6",
    content: "Happy to take a look! Send over the repo link or add me as a collaborator.",
    timestamp: "2 days ago",
    isRead: true,
  },
];
