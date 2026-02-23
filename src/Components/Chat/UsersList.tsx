// const users = [
//   { id: 1, name: "Monalisa", online: true },
//   { id: 2, name: "Ronald Richards", online: true },
//   { id: 3, name: "Jenny Wilson", online: false },
// ];

// const UsersList = () => {
//   return (
//     <div>
//       <h3 style={{ padding: "12px" }}>Connections</h3>

//       {users.map((user) => (
//         <div
//           key={user.id}
//           style={{
//             padding: "10px",
//             cursor: "pointer",
//             background: "#f9f9f9",
//             borderBottom: "1px solid #eee",
//           }}
//         >
//           <strong>{user.name}</strong>
//           <span style={{ marginLeft: 8 }}>
//             {user.online ? "🟢" : "⚪"}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default UsersList;

const users = [
  { id: 1, name: "Monalisa", online: true },
  { id: 2, name: "Ronald Richards", online: true },
  { id: 3, name: "Jenny Wilson", online: false },
];

const UsersList = () => {
  return (
    <div>
      <h3 style={{ padding: "12px" }}>Connections</h3>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            padding: "10px",
            cursor: "pointer",
            background: "#f9f9f9",
            borderBottom: "1px solid #eee",
          }}
        >
          <strong>{user.name}</strong>
          <span style={{ marginLeft: 8 }}>
            {user.online ? "🟢" : "⚪"}
          </span>
        </div>
      ))}
    </div>
  );
};

export default UsersList;
