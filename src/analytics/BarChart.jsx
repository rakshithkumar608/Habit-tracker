import React, { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import "./chartSetup"; // 🔥 REQUIRED — registers BarElement

const BarChart = ({ habits = [], entries = [] }) => {
  const chartData = useMemo(() => {
    const data = habits.map((habit) => {
      const habitEntries = entries.filter((e) => e.habitId === habit.habitId);

      if (habitEntries.length === 0) return 0;

      const completed = habitEntries.filter((e) => e.completed).length;
      return Math.round((completed / habitEntries.length) * 100);
    });

    return {
      labels: habits.map((h) => h.title),
      datasets: [
        {
          label: "Completion %",
          data,
        },
      ],
    };
  }, [habits, entries]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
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
          label: (ctx) => `${ctx.parsed.y}%`,
        },
      },
    },
  };

  return (
    <div className="h-64 w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default BarChart;
