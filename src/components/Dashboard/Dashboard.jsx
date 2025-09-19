import React, { useState, useEffect } from 'react';
import Card from '../Card/Card';
import { fetchDashboardData } from '../../api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData().then(fetchedData => {
      setData(fetchedData);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!data) {
    return <h2>Error fetching data!</h2>;
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      <Card title="Total Users" value={data.users} />
      <Card title="Total Revenue" value={data.revenue} />
      <Card title="Orders" value={data.orders} />
      <Card title="Page Views" value={data.pageViews} />
    </div>
  );
};

export default Dashboard;