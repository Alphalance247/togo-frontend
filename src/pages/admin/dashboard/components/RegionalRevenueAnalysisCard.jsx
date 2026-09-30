import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
;
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getRevenueByState } from "@/services/admin";

const RegionalRevenueAnalysisCard = () => {
  const { token } = useSelector((state) => state.user);
  const { data, isLoading, error } = useQuery({
    queryKey: ["revenueByState", token],
    queryFn: () => getRevenueByState(token),
    onError: (error) => {
      console.error("Error fetching revenue by state data:", error);
    },
  });

  // Process data for the chart
  const chartData = React.useMemo(() => {
    if (!data?.states || !Array.isArray(data.states)) {
      return [];
    }

    return data.states.map((item) => {
      // Get state name or use placeholder for null
      const stateName = item.rider__state || "Unknown";

      // Create abbreviated version (first 3 characters)
      const abbreviatedState = stateName.substring(0, 3).toUpperCase();

      return {
        region: abbreviatedState,
        revenue: item.total_revenue,
        percentage: item.percentage,
        fullStateName: stateName,
      };
    });
  }, [data]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-[10px] p-4 font-poppins">Loading...</div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-[10px] p-4 font-poppins">
        Error loading data
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>Regional Revenue Analysis</p>
      </div>
      <div className="mt-8 flex w-full flex-col md:flex-row">
        <div className="w-full md:w-[88%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData} maxBarSize={16}>
              <XAxis
                dataKey="region"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#1D1E1D" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#695E0F", textAnchor: "end" }}
                domain={[0, "dataMax"]}
                tickFormatter={(value) => {
                  if (value >= 1000000) {
                    return `${(value / 1000000).toFixed(1)}M`;
                  } else if (value >= 1000) {
                    return `${(value / 1000).toFixed(1)}K`;
                  }
                  return value;
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="revenue"
                fill="#B1B1B1"
                fillOpacity={0.2}
                radius={4}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap md:flex-col justify-end gap-4 w-full md:w-[12%] relative mt-4 md:mt-0">
          <div className="md:absolute md:bottom-20 md:right-0 h-[72px] flex flex-col gap-2 py-2 bg-[#FDFBE9] outline-none rounded-lg px-3 text-[#343434] font-normal text-[7.5px] w-[128px]">
            <div className="flex justify-between">
              <div>
                <p className="text-[#B1B1B1] text-[6.43px] ">Most Profitable</p>
                <h6 className="text-[#343434] text-[9.26px] !leading-4 ">
                  {data?.analytics?.highest_revenue_state?.state}
                </h6>
              </div>
              <div>
                <CircularRing 
                  percentage={data?.analytics?.highest_revenue_state?.percentage}
                  size={28}
                  strokeWidth={4}
                />
              </div>
            </div>
            <p className="text-[#343434] text-[9.26px] !leading-4 font-bold flex gap-1">
              {formatNumber(data?.analytics?.total_revenue)}
              <span className="font-normal text-[11.11px] ">/</span>
              <span className="font-normal">
                {formatNumber(
                  data?.analytics?.highest_revenue_state?.total_revenue
                )}
              </span>
            </p>
          </div>
          <div className="md:absolute md:bottom-0 md:right-0 h-[72px] flex flex-col gap-2 py-2 bg-[#F3F3F3] outline-none rounded-lg px-3 text-[#343434] font-normal text-[7.5px] w-[128px]">
            <div className="flex justify-between">
              <div>
                <p className="text-[#B1B1B1] text-[6.43px] ">Least Profitable</p>
                <h6 className="text-[#343434] text-[9.26px] !leading-4 ">
                  {data?.analytics?.lowest_revenue_state?.state}
                </h6>
              </div>
              <div>
                <CircularRing
                  percentage={data?.analytics?.lowest_revenue_state?.percentage}
                  size={28}
                  strokeWidth={4}
                />
              </div>
            </div>
            <p className="text-[#343434] text-[9.26px] !leading-4 font-bold flex gap-1">
              {formatNumber(data?.analytics?.total_revenue)}
              <span className="font-normal text-[11.11px] ">/</span>
              <span className="font-normal">
                {formatNumber(
                  data?.analytics?.lowest_revenue_state?.total_revenue
                )}
              </span>
            </p>
          </div>
          {/* <div className="absolute bottom-4 right-0 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px] ">
            <img src={checkMarkIconGold} alt="" />
            <div className="flex flex-col">
              <p>Total Active Drivers</p>
              <p className="text-[10px]">340</p>
            </div>
          </div>
          <div className="absolute right-0 top-16 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[7.5px] w-[92px] ">
            <PiSteeringWheelFill size={30} />
            <div className="flex flex-col">
              <p>Average Availability</p>
              <p className="text-[10px]">65</p>
            </div>
          </div>
          <div className="absolute right-0 top-32 h-12 flex gap-2 items-center bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[6.8px] w-[92px] ">
            <img src={pieChartIconColored} alt="" />
            <div className="flex flex-col">
              <p>Peak revenue Coverage</p>
              <p className="text-[10px]">82%</p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

// Format number with K, M suffix for thousands and millions
const formatNumber = (num) => {
  const value = Number(num);
  if (!isFinite(value)) {
    return "₦0";
  }
  if (value >= 1000000) {
    return `₦${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `₦${(value / 1000).toFixed(1)}K`;
  }
  return `₦${value.toFixed(0)}`;
};

// Custom tooltip to show the full state name on hover
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p className="font-medium">{`State: ${data.fullStateName}`}</p>
        <p>{`Revenue: ${formatNumber(data.revenue)}`}</p>
        <p>{`Percentage: ${data.percentage}%`}</p>
      </div>
    );
  }
  return null;
};

export default RegionalRevenueAnalysisCard;


const CircularRing = ({ percentage = 0, size = 28, strokeWidth = 4 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <svg width={size} height={size}>
      {/* Background ring (white) */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#fff"
        strokeWidth={strokeWidth}
        fill="none"
      />
      {/* Foreground ring (yellow, based on percentage) */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#EAD221"
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.4s" }}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      {/* Centered percentage text */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="6.43"
        fill="#343434"
        fontWeight="normal"
      >
        {`${Math.round(percentage)}%`}
      </text>
    </svg>
  );
};
