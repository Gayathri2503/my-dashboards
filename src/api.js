export const fetchDashboardData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        users: 1250,
        revenue: '$85,000',
        orders: 450,
        pageViews: 25000,
      });
    }, 1000); // Simulate a 1-second network delay
  });
};