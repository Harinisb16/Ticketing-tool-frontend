import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Mail, Users } from "lucide-react";
import "./Userdata.scss";
import { FaBirthdayCake, FaPhoneAlt, FaTransgender } from "react-icons/fa";

type Role = {
  role: string;
};

type User = {
  id: number;
  username: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  dob: string | null;
  gender: string | null;
  photo: string | null;
  email: string;
  roleId: number;
  role: Role;
};

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p className="loading">Loading...</p>;

  const filteredUsers = id
    ? users.filter((user) => user.id === Number(id))
    : users;

  // helper: convert backend photo path to usable URL
  const getPhotoUrl = (photo: string | null) => {
    if (!photo) return null;
    const filename = photo.split("\\").pop(); // extract only the file name
    return `http://localhost:5000/uploads/${filename}`;
  };

  return (
    <div className="user-detail">
      {filteredUsers.map((user) => (
        <div key={user.id} className="user-card">
          {user.photo ? (
          <img
  src={getPhotoUrl(user.photo) ?? undefined}
  alt={user.username}
  className="avatar"
/>

          ) : (
            <div className="avatar-placeholder">
              {user.username.charAt(0).toUpperCase()}
            </div>
          )}
     <div className="info">
  <p className="name">
    {user.firstName ? `${user.firstName} ${user.lastName ?? ""}` : user.username}
  </p>
  <p className="email">
    <Mail /> {user.email}
  </p>
  <p className="role">
    <Users /> {user.role.role}
  </p>

<div className="extra">
  {user.phone && (
    <p>
      <FaPhoneAlt className="icon" /> {user.phone}
    </p>
  )}
  {user.dob && (
    <p>
      <FaBirthdayCake className="icon" /> {user.dob}
    </p>
  )}
  {user.gender && (
    <p>
      <FaTransgender className="icon" /> {user.gender}
    </p>
  )}
</div>
</div>

        </div>
      ))}
    </div>
  );
}
