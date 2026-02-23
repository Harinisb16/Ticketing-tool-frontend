import { useEffect, useState } from "react";
import { Socket } from "socket.io-client";

interface OnlineUser {
  userId: number;
  role: "admin" | "user";
}

interface OnlineUsersProps {
  socket: Socket | null;
  currentUserRole: "admin" | "user";
}

const OnlineUsers = ({ socket, currentUserRole }: OnlineUsersProps) => {
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);

  useEffect(() => {
    if (!socket) return;

    socket.on("online-users", (users: OnlineUser[]) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off("online-users");
    };
  }, [socket]);

  //  Only admin should see online users
  if (currentUserRole !== "admin") return null;

  return (
    <div style={{ padding: "12px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h3> Online Users</h3>

      {onlineUsers.length === 0 && <p>No users online</p>}

      {onlineUsers.map((user) => (
        <div key={user.userId} style={{ marginBottom: "6px" }}>
          <strong>User ID:</strong> {user.userId}{" "}
          <span
            style={{
              fontSize: "12px",
              padding: "2px 6px",
              background: user.role === "admin" ? "#ffe0b2" : "#e3f2fd",
              borderRadius: "4px",
              marginLeft: "6px",
            }}
          >
            {user.role}
          </span>
        </div>
      ))}
    </div>
  );
};

export default OnlineUsers;
