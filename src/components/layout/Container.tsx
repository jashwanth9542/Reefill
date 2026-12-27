import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1220px] px-4 min-[360px]:px-5 min-[390px]:px-6 md:px-8 lg:px-10 ${className}`}
    >
      {children}
    </div>
  );
}
