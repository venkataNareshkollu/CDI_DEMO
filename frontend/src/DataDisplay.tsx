import React from 'react';

const DataDisplay: React.FC = () => {
    const [data, setData] = React.useState(null);

    React.useEffect(() => {
        fetchdata();
    }, []);
    const fetchdata = async () => {
        const response = await fetch('http://127.0.0.1:8001/api/kpi/metrics?user_id=1470&start_date=2025-01-01&end_date=2025-11-01');
        const result = await response.json();
        setData(result);
        console.log(result);
    }
    
  return <div>{ data.CDI_USER_ID} </div>;
};

export default  DataDisplay;