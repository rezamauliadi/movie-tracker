import { cn } from "@/lib/utils";

type RatingProps = {
  percentage: number;
  size?: "default" | "sm";
  className?: string;
};

const SIZES = {
  default: {
    dimension: 80,
    strokeWidth: 8,
  },
  sm: {
    dimension: 40,
    strokeWidth: 4,
  },
};

function Rating({ percentage, size = "default", className }: RatingProps) {
  const { dimension, strokeWidth } = SIZES[size];

  const radius = (dimension - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference - (percentage / 100) * circumference;
  const transform = `rotate(-90 ${dimension / 2} ${dimension / 2})`;

  let color = "stroke-green-500";
  if (percentage < 60) {
    color = "stroke-yellow-500";
  }
  if (percentage < 40) {
    color = "stroke-red-500";
  }

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        "bg-black/90 rounded-full",
        className,
      )}
      style={{ width: dimension, height: dimension }}
    >
      <svg className="absolute left-0 top-0 h-full w-full">
        <title>Rating</title>
        <circle
          className="stroke-slate-200"
          cx="50%"
          cy="50%"
          r={radius}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          className={color}
          cx="50%"
          cy="50%"
          r={radius}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          transform={transform}
        />
      </svg>

      <span className="text-[10px] font-bold text-white">{percentage}%</span>
    </div>
  );
}

export { Rating };
