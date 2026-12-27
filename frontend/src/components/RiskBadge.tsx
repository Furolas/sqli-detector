import type { RiskLevel } from "../types";

const labels: Record<RiskLevel, string> = {
  LOW: "Düşük Risk",
  MEDIUM: "Orta Risk",
  HIGH: "Yüksek Risk",
};

interface RiskBadgeProps {
  level: RiskLevel;
}

export default function RiskBadge({ level }: RiskBadgeProps) {
  return (
    <span className={`risk-badge risk-${level.toLowerCase()}`}>
      {labels[level]}
    </span>
  );
}