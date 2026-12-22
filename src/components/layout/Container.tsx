import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1280px] px-4 min-[600px]:px-6 md:px-8 lg:px-10 2xl:max-w-[1360px] ${className}`}
    >
      {children}
    </div>
  );
}
