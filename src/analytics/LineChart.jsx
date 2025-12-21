import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { format, eachDayOfInterval, subDays } from "date-fns";

/* ✅ REQUIRED: register Chart.js components */
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const LineChart = ({ habits = [], entries = [] }) => {
  const chartData = useMemo(() => {
    // Last 30 days
    const today = new Date();
    const thirtyDaysAgo = subDays(today, 29);

    const dateRange = eachDayOfInterval({
      start: thirtyDaysAgo,
      end: today,
    });

    const dailyData = dateRange.map((date) => {
      const dateStr = format(date, "yyyy-MM-dd");

      const completedCount = entries.filter(
        (entry) => entry.date === dateStr && entry.completed
      ).length;

      return habits.length > 0
        ? Math.round((completedCount / habits.length) * 100)
        : 0;
    });

    return {
      labels: dateRange.map((date) => format(date, "MMM dd")),
      datasets: [
        {
          label: "Completion %",
          data: dailyData,
          fill: true,
          tension: 0.4,
          backgroundColor: "rgba(79, 70, 229, 0.2)",
          borderColor: "rgba(79, 70, 229, 1)",
          pointRadius: 3,
        },
      ],
    };
  }, [habits, entries]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false, // ✅ prevents canvas reuse error in dev
    scales: {
      y: {
        type: "linear",
        min: 0,
        max: 100,
        ticks: {
          callback: (value) => `${value}%`,
        },
      },
    },
    plugins: {
      legend: {
        display: true,
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y}% completed`,
        },
      },
    },
  };

  if (!habits.length) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No data to display
      </div>
    );
  }

  return (
    <div className="h-64 bg-white p-4 rounded-lg shadow">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default LineChart;
