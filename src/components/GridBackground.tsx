import { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const GridBackground: FC<Props> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full bg-background">
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-40" />
      {/* Radial fade from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(0_0%_4%)_70%)]" />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
