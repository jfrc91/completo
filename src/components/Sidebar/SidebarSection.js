import React, { useState } from "react";
import "../../styles/moodle-theme.css";

export default function SidebarSection({ title, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-header">
        <span className="sidebar-section-title">{title}</span>
      </div>
      {isOpen && (
        <nav className="sidebar-section-content">
          {children}
        </nav>
      )}
    </div>
  );
}
