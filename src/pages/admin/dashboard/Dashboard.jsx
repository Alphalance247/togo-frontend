import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './topbar';
import DashboardCard from './DashbordCard';
import UserAnalyticsTable from './UserAnalystic';
import Permission from './Permission';
import PromptCart from './promptCard';
import Activity from './Activity';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

function Dashboard() {
  const data = [
    { "name": "Page A", "uv": 4000, "pv": 2400, "amt": 2400 },
    { "name": "Page B", "uv": 3000, "pv": 1398, "amt": 2210 },
    { "name": "Page C", "uv": 2000, "pv": 9800, "amt": 2290 },
    { "name": "Page D", "uv": 2780, "pv": 3908, "amt": 2000 },
    { "name": "Page E", "uv": 1890, "pv": 4800, "amt": 2181 },
    { "name": "Page F", "uv": 2390, "pv": 3800, "amt": 2500 },
    { "name": "Page G", "uv": 3490, "pv": 4300, "amt": 2100 }
  ];

  return (
    <div className="flex h-[900px] w-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        
        <div className="p-1 grid grid-cols-4 gap-6 mb-4 mr-4">
           <Permission/> 
           {/*< UserAnalyticsTable/>*/}
           {/*<Dashboard/>*/}
           {/*< PromptCart/>*/}  
             {/*<Activity/>*/}
           {/*<DashboardCard title="Total Rides" value="42,365" percentageChange={1.2}>
            <LineChart width={220} height={70} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="pv" stroke="#8884d8" />
              
            </LineChart>
          </DashboardCard>

          <DashboardCard title="Active Users" value="34,988" percentageChange={3.5}>
            <LineChart width={220} height={70} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="pv" stroke="#8884d8" />
              
            </LineChart>
          </DashboardCard>

          <DashboardCard title="Ride Bookings" value="65,009" percentageChange={-3.2}>
            <LineChart width={220} height={70} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="pv" stroke="#8884d8" />
            
            </LineChart>
          </DashboardCard>

          <DashboardCard title="Total Revenue" value="234,098" percentageChange={-3.1}>
            <LineChart width={220} height={70} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="pv" stroke="#8884d8" />
            
            </LineChart>
          </DashboardCard> */}
        </div>
        <div className="p-6">
        
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
