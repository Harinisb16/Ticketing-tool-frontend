import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Mail, Users } from "lucide-react";
import "../../ProjectManagement/Projectdetail.scss";


// export interface Role {
//   id: number;
//   role: string;
// }


type User = {
  userId: number;
  username: string;
  email: string;
  roleId:string
};

type Team = {
  id: number;
  teamName: string;
  users: User[];
};
export default function TeamDetail() {
  const { id } = useParams<{ id: string }>();
//   const [team, setTeam] = useState<TeamFormInputs | null>(null);
  const [team, setTeam] = useState<Team | null>(null);

// useEffect(() => {
//   const fetchTeam = async () => {
//     if (!id) return;

//     console.log("Fetching team..."); 

//     try {
//       const data = await teamService.fetchTeamById(Number(id));
//       setTeam(data);
//       console.log("teamdetail---->", data); 
//     } catch (err) {
//       console.error("Error fetching team:", err);
//     }
//   };

//   fetchTeam();
// }, [id]);
 useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/teams/${id}`);
        const data: Team = await res.json();
        setTeam(data);
      } catch (err) {
        console.error("Error fetching project:", err);
      }
    };
    fetchProject();
  }, [id]);

  if (!team) {
    return <p>Loading team details...</p>;
  }

  return (
    <div className="project-detail">
      <div className="team-card">
        <div className="team-header">
          <Users />
          <h2>{team.teamName}</h2>
        </div>

        <div className="users-grid">
          {team.users.map((user) => (
            <div key={user.userId} className="user-card">
              <div className="avatar">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="info">
                <p className="name">{user.username}</p>
                <p className="email">
                  <Mail size={14} style={{ marginRight: "5px" }} />
                  {user.email}
                </p>
                 {/* <p className="role">
                  <Mail size={14} style={{ marginRight: "5px" }} />
                  {user.roleId}
                </p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
