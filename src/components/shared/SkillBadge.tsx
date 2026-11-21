import React from "react";
import { Badge } from "@/components/ui/Badge";
import { ProficiencyLevel } from "@/types";

interface SkillBadgeProps {
  name: string;
  proficiency?: ProficiencyLevel;
  endorsements?: number;
  verified?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({
  name,
  proficiency,
  endorsements,
  verified,
  size = "md",
  className,
}) => {
  const getProficiencyDot = (prof?: ProficiencyLevel) => {
    switch (prof) {
      case "Expert":
        return "bg-indigo-600";
      case "Advanced":
        return "bg-blue-600";
      case "Intermediate":
        return "bg-emerald-500";
      case "Beginner":
        return "bg-slate-400";
      default:
        return "bg-blue-500";
    }
  };

  return (
    <Badge
      variant="secondary"
      size={size}
      className={`border-slate-200/90 text-slate-700 bg-slate-50/80 hover:bg-slate-100/90 transition-colors ${className || ""}`}
    >
      {proficiency && (
        <span
          className={`w-1.5 h-1.5 rounded-full inline-block ${getProficiencyDot(
            proficiency
          )}`}
          title={`Proficiency: ${proficiency}`}
        />
      )}
      <span className="font-medium">{name}</span>
      {verified && (
        <span title="Verified University Skill" className="inline-flex">
          <svg
            className="w-3 h-3 text-blue-600 inline-block -ml-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      )}
      {endorsements !== undefined && endorsements > 0 && (
        <span className="text-[10px] text-slate-400 font-normal">
          {endorsements}
        </span>
      )}
    </Badge>
  );
};
