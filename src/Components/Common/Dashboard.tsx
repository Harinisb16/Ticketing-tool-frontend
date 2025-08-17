import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import type { User } from '../../Model/user.model';
import type { TeamFormInputs } from '../../Model/team.model';
import type { Project } from '../../Model/project.model';
import { fetchUsers } from '../UserManagement/UserMangement.service';
import { fetchProject } from '../ProjectManagement/ProjectMangement.service';
import { teamService } from '../TeamManagement/TeamManagement.service';
import './Dashboard.scss';

// Register chart components
ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const UserDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [teams, setTeams] = useState<TeamFormInputs[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
const totalCount = users.length + teams.length + projects.length || 1;

  useEffect(() => {
    const loadData = async () => {
      try {
        const [usersData, teamsData, projectsData] = await Promise.all([
          fetchUsers(),
          teamService.getAllTeams(),
          fetchProject(),
        ]);
        setUsers(usersData);
        setTeams(teamsData);
        setProjects(projectsData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      }
    };
    loadData();
  }, []);

  const chartData = {
    labels: ['Users', 'Teams', 'Projects'],
    datasets: [
      {
        label: 'Total Count',
        data: [users.length, teams.length, projects.length],
        backgroundColor: ['#36A2EB', '#FFCE56', '#FF6384'],
        borderWidth: 1,
      },
    ],
  };
const userPercent = Math.round((users.length / totalCount) * 100);
const teamPercent = Math.round((teams.length / totalCount) * 100);
const projectPercent = Math.round((projects.length / totalCount) * 100);

  return (
    <div className="dashboard-container">
      <h2>User Management Dashboard</h2>

      {/* Summary Cards */}
      <div className="dashboard-cards">
        <div className="card user-card">
          <h3>Total Users</h3>
          <p>{users.length}</p>
        </div>
        <div className="card team-card">
          <h3>Total Teams</h3>
          <p>{teams.length}</p>
        </div>
        <div className="card project-card">
          <h3>Total Projects</h3>
          <p>{projects.length}</p>
        </div>
      </div>
<div></div>

<div className="task-progress">
  <div className="progress-item blue">
    <div className="label">Users ({users.length})</div>
    <div className="bar blue">
      <div className="fill" style={{ width: `${userPercent}%` }}>
        {userPercent}%
      </div>
    </div>
  </div>

  <div className="progress-item purple">
    <div className="label">Teams ({teams.length})</div>
    <div className="bar purple">
      <div className="fill" style={{ width: `${teamPercent}%` }}>
        {teamPercent}%
      </div>
    </div>
  </div>

  <div className="progress-item pink">
    <div className="label">Projects ({projects.length})</div>
    <div className="bar pink">
      <div className="fill" style={{ width: `${projectPercent}%` }}>
        {projectPercent}%
      </div>
    </div>
  </div>
</div>

      {/* Overview Bar Chart */}
      <div className="chart-card">
        <h3>Overview Chart</h3>
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default UserDashboard;
