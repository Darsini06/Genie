import React, { useState, ReactNode } from "react";

interface ToolTipProps {
  children: ReactNode;
  content: string;
}

const ToolTip: React.FC<ToolTipProps> = ({ children, content }) => {
  const [visible, setVisible] = useState<boolean>(false);

  return (
    <div
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      {visible && (
        <div
          style={{
            position: "absolute",
            bottom: "120%",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#333",
            color: "#fff",
            padding: "6px 10px",
            borderRadius: "6px",
            fontSize: "12px",
            whiteSpace: "nowrap",
            zIndex: 100,
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default ToolTip;
