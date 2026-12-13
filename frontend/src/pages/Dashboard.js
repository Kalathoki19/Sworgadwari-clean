
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import API_BASE_URL from '../api';

const DashboardContainer = styled.div`
  padding: 100px 5% 80px;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f0e8, #fff8f0);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  color: #b8860b;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  }
  
  .icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  .number {
    font-size: 2.5rem;
    font-weight: bold;
    color: #b8860b;
    margin-bottom: 0.5rem;
  }
  
  .label {
    color: #666;
    font-size: 0.9rem;
  }
`;

const RecentBookings = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  overflow: hidden;
  
  h2 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }
`;

const Table = styled.table`
  width: 100%;
  min-width: 600px;
  border-collapse: collapse;
  
  th {
    text-align: left;
    padding: 1rem;
    background: #f5f5f5;
    color: #333;
  }
  
  td {
    padding: 1rem;
    border-bottom: 1px solid #eee;
  }
  
  .status {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    
    &.pending {
      background: #ff9800;
      color: white;
    }
    
    &.confirmed {
      background: #4caf50;
      color: white;
    }
    
    &.cancelled {
      background: #f44336;
      color: white;
    }
  }
`;

function Dashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalVisitors: 0,
    totalRevenue: 0,
    pendingBookings: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/bookings`);
      if (response.data.success) {
        const bookings = response.data.data;
        
        // Calculate stats
        const total = bookings.length;
        const visitors = bookings.reduce((sum, b) => sum + b.numberOfPeople, 0);
        const revenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
        const pending = bookings.filter(b => b.status === 'pending').length;
        
        setStats({
          totalBookings: total,
          totalVisitors: visitors,
          totalRevenue: revenue,
          pendingBookings: pending
        });
        
        // Get recent 5 bookings
        setRecentBookings(bookings.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const statsData = [
    { icon: "", number: stats.totalBookings, label: "Total Bookings" },
    { icon: "", number: stats.totalVisitors, label: "Total Visitors" },
    { icon: "", number: `NPR ${stats.totalRevenue.toLocaleString()}`, label: "Total Revenue" },
    { icon: "", number: stats.pendingBookings, label: "Pending Bookings" }
  ];

  return (
    <DashboardContainer>
      <Container>
        <Title> Admin Dashboard</Title>
        
        <StatsGrid>
          {statsData.map((stat, index) => (
            <StatCard key={index}>
              <div className="icon">{stat.icon}</div>
              <div className="number">{stat.number}</div>
              <div className="label">{stat.label}</div>
            </StatCard>
          ))}
        </StatsGrid>
        
        <RecentBookings>
          <h2> Recent Bookings</h2>
          <Table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Date</th>
                <th>Pooja Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.name}</td>
                  <td>{booking.date}</td>
                  <td>{booking.poojaType?.toUpperCase() || 'Regular'}</td>
                  <td>NPR {booking.totalAmount}</td>
                  <td>
                    <span className={`status ${booking.status}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </RecentBookings>
      </Container>
    </DashboardContainer>
  );
}

export default Dashboard;
