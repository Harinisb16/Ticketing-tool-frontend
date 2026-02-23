// // src/Components/Chat/types.ts
// export interface ChatMessage {
//   senderId: number;
//   receiverId: number;
//   message: string;
// }

import type { ReactNode } from "react";

export type ChatMessage = {
  message: ReactNode;
  id: number;
  senderId: string;
  text: string;
};
