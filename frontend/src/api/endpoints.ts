export const api = {
  kpi: {
    avgLos: (params: { user_id: string }) => {
      const today = new Date().toISOString().split('T')[0];
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      return `/api/kpi/metrics?user_id=${encodeURIComponent(params.user_id)}&start_date=${thirtyDaysAgo}&end_date=${today}`;
    }
  }
};
