import React from 'react'
import { BookOpen, GraduationCap, Clock } from "lucide-react";
import { StatCard } from '../ProgressComponents/StatCard';
import ModuleAccordion from '../ProgressComponents/ModuleAccordion';
const Progress = () => {
  const stats = [
  {
    count: 76,
    label: "Total Topics",
    icon: BookOpen,
    iconBg: "bg-green-100",
    iconColor: "text-green-500",
  },
  {
    count: 51,
    label: "Total Completed",
    icon: GraduationCap,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-500",
  },
  {
    count: 25,
    label: "Not Completed",
    icon: Clock,
    iconBg: "bg-red-100",
    iconColor: "text-red-400",
  },
];
  return (
    <div>
       <div className="flex flex-wrap gap-4 pt-4   items-start">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
<div className='px-2 pt-4'>
<ModuleAccordion/>
</div>
    </div>
  )
}

export default Progress
