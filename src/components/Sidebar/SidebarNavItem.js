import React from "react";
import { FaHome, FaGlobe, FaBook, FaCog, FaChevronRight, FaUsers, FaUserPlus, FaUsersCog } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../../styles/moodle-theme.css";

const iconMap = {
  home: FaHome,
  site: FaGlobe,
  book: FaBook,
  admin: FaCog,
  chevron: FaChevronRight,
  users: FaUsers,
  "user-plus": FaUserPlus,
  "users-cog": FaUsersCog,
  cog: FaCog, // Moodle settings icon
};

export default function SidebarNavItem({ 
  icon, 
  text, 
  level = 0, 
  href = "#", 
  active = false,
  onClick,
  hasChildren = false,
  isExpanded = false,
  onToggle,
  showBullet = false,
}) {
  const IconComponent = icon ? iconMap[icon] : null;
  const navigate = useNavigate();
  
  const handleChevronClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasChildren && onToggle) {
      onToggle();
    }
  };

  const handleTextClick = (e) => {
    // Si tiene href válido, navegar
    if (href && href !== "#") {
      e.preventDefault();
      navigate(href);
    } else if (onClick) {
      // Si tiene onClick personalizado
      e.preventDefault();
      onClick();
    } else if (hasChildren && onToggle) {
      // Si solo tiene hijos y no hay href, hacer toggle
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div className={`sidebar-nav-item level-${level} ${active ? 'active' : ''}`}>
      <div className="sidebar-nav-link">
        {(hasChildren || showBullet) && (
          <span className="nav-item-chevron" onClick={handleChevronClick}>
            <FaChevronRight 
              size={10} 
              style={{ 
                transform: hasChildren && isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s'
              }} 
            />
          </span>
        )}
        {IconComponent && (
          <span className="nav-item-icon">
            <IconComponent size={14} />
          </span>
        )}
        <span className="nav-item-text" onClick={handleTextClick}>{text}</span>
      </div>
    </div>
  );
}
