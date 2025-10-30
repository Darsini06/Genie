import React from "react";
import { cn } from "../lib/utils";

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
}

const Wrapper: React.FC<WrapperProps> = ({ children, className }) => {
  return (
    <div className={cn("max-w-[1440px] w-[95%] mx-auto", className)}>
      {children}
    </div>
  );
};

export default Wrapper;
