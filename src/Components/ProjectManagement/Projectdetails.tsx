import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Mail, Users } from "lucide-react";
import "./Projectdetail.scss";

type User = {
  userId: number;
  username: string;
  email: string;
};

type Team = {
  id: number;
  teamName: string;
  users: User[];
};

type Project = {
  projectId: number;
  projectName: string;
  description: string;
  teams: Team[];
};

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/project/${id}`);
        const data: Project = await res.json();
        setProject(data);
      } catch (err) {
        console.error("Error fetching project:", err);
      }
    };
    fetchProject();
  }, [id]);

  if (!project) return <p className="loading">Loading...</p>;

  return (
    <div className="project-detail">
      {/* Project Header */}
      {/* <div className="header">
        <h1>{project.projectName}</h1>
        <p>{project.description}</p>
      </div> */}

      {/* Teams Section */}
      {project.teams.map((team) => (
        <div key={team.id} className="team-card">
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
                    <Mail /> {user.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
