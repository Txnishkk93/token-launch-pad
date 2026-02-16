import { FC, ReactNode, useRef, MouseEvent } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export const SpotlightCard: FC<Props> = ({ children, className = "" }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card rounded-xl border border-border bg-card p-6 ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
};
