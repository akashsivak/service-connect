import { PieChart, Pie, Label } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

// #region Sample data
const data = [
  { name: 'S1', value: 400, fill: '#5151AD' },
  { name: 'S2', value: 300, fill: '#00C49F' },
  { name: 'S3', value: 200, fill: '#FF8042' },
];

// #endregion
const MyPie = () => (
  <Pie data={data} dataKey="value" nameKey="name" outerRadius="80%" innerRadius="60%" isAnimationActive={false} />
);
const RevenuePieChart = () => {
  return (
    
        <div className='flex flex-col items-start justify-center h-full w-full bg-white p-4 shadow-lg '
    >  
        <div className='w-full flex flex-col justify-center items-center h-[420px] sm:h-[320px] md:h-[620px]'>
            
        <h3 className='font-semibold'>Revenue by service</h3>
      <PieChart responsive style={{ height: 'calc(100% - 20px)', width: '50%', flex: '1 1 200px', aspectRatio: 1 }} >
        <MyPie/>
        <Label position="center" fill="#525151ff" textAnchor="middle" fontWeight="bold">
          {data.length}Service
        </Label>
        <RechartsDevtools />
      </PieChart>
        </div>
      <div className='flex gap-2'>
        {data.map((entry, index) => (
        <div key={`item-${index}`}style={{ backgroundColor: entry.fill }}  className="flex items-center gap-2 w-12 justify-center  rounded-md text-white">
          <span className="text-sm">{entry.name}</span>
        </div>
      ))}
      </div>
    </div>
  );
};

export default RevenuePieChart;
