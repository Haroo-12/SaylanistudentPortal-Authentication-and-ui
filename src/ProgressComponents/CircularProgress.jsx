// import { useState } from "react";
import { Clock, ChevronUp, ChevronDown } from "lucide-react";
import TopicList from "./TopicList";



export function CircularProgress({ percentage }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <svg width="48" height="48" className="-rotate-90">
        <circle
          cx="24" cy="24" r={radius}
          stroke="#e5e7eb" strokeWidth="4" fill="none"
        />
        <circle
          cx="24" cy="24" r={radius}
          stroke="#3b82f6" strokeWidth="4" fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      </svg>
      <span className="absolute text-[10px] font-semibold text-blue-500">
        {percentage}%
      </span>
    </div>
  );
}

