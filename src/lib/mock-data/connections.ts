import { Connection } from "@/types";

export const INITIAL_CONNECTIONS: Connection[] = [
  {
    id: "conn-1",
    userId: "student-1",
    connectedStudentId: "student-2",
    status: "accepted",
    createdAt: "2 weeks ago",
    initiatorId: "student-2",
    note: "Hey Kofi! Saw your Next.js project on GitHub, let's connect!",
  },
  {
    id: "conn-2",
    userId: "student-1",
    connectedStudentId: "student-3",
    status: "accepted",
    createdAt: "3 weeks ago",
    initiatorId: "student-1",
  },
];
