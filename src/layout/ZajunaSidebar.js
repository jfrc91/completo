import React, { useState } from "react";
import SidebarSection from "../components/Sidebar/SidebarSection";
import SidebarNavItem from "../components/Sidebar/SidebarNavItem";
import SidebarSearch from "../components/Sidebar/SidebarSearch";
import "../styles/moodle-theme.css";
import { useLocation } from 'react-router-dom';
import SidebarCalendar from '../components/Sidebar/SidebarCalendar';

function ZajunaSidebar() {
  const [expandedItems, setExpandedItems] = useState({
    areaPersonal: true,
    misCursos: true,
    adminSite: true, // Administración del sitio
    adminUsers: false,
    adminAccounts: false, // Cuentas
    adminCourses: false,
  });

  const toggleItem = (key) => {
    setExpandedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // show the calendar card only when viewing enrolled users (route: /courses/:id/enrolled)
  const location = useLocation();
  const showCalendar = location && location.pathname && /\/courses\/[\w-]+\/enrolled/.test(location.pathname);

  return (
    <aside className="zajuna-sidebar">
      {/* Sección NAVEGACIÓN */}
      <SidebarSection title="NAVEGACIÓN" defaultOpen={true} className="nav-section">
        <SidebarNavItem 
          text="Área personal" 
          hasChildren={true}
          isExpanded={expandedItems.areaPersonal}
          onToggle={() => toggleItem('areaPersonal')}
        />
        {expandedItems.areaPersonal && (
          <>
            <SidebarNavItem 
              icon="home"
              text="Página principal del sitio" 
              href="/usuarios" 
              level={1}
            />
            <SidebarNavItem 
              text="Páginas del sitio" 
              href="/pages" 
              level={1}
              showBullet={true}
            />
            <SidebarNavItem 
              text="Mis cursos" 
              hasChildren={true}
              isExpanded={expandedItems.misCursos}
              onToggle={() => toggleItem('misCursos')}
              level={1}
            />
            {expandedItems.misCursos && (
              <>
                <SidebarNavItem 
                  text="Ingreso_pruebas_Juan" 
                  href="/courses/ingreso-pruebas" 
                  level={2}
                  showBullet={true}
                />
                <SidebarNavItem 
                  text="curso_sava_2024" 
                  href="/courses/sava-2024" 
                  level={2}
                  showBullet={true}
                />
                <SidebarNavItem 
                  text="evaluaciones_transversales" 
                  href="/courses/evaluaciones" 
                  level={2}
                  showBullet={true}
                />
              </>
            )}
          </>
        )}
      </SidebarSection>

      {/* Sección ADMINISTRACIÓN */}
      <SidebarSection title="ADMINISTRACIÓN" defaultOpen={true} className="admin-section">
        {/* Administración del sitio (colapsable) */}
        <SidebarNavItem
          text="Administración del sitio"
          hasChildren={true}
          isExpanded={expandedItems.adminSite}
          onToggle={() => toggleItem('adminSite')}
          showBullet={true}
        />
        {expandedItems.adminSite && (
          <>
            {/* Usuarios (colapsable) */}
            <SidebarNavItem
              text="Usuarios"
              hasChildren={true}
              isExpanded={expandedItems.adminUsers}
              onToggle={() => toggleItem('adminUsers')}
              level={1}
              href="/users"
            />
            {expandedItems.adminUsers && (
              <>
                <SidebarNavItem 
                  text="Cuentas" 
                  hasChildren={true}
                  isExpanded={expandedItems.adminAccounts}
                  onToggle={() => toggleItem('adminAccounts')}
                  level={2}
                  href="/users/accounts"
                />
                {expandedItems.adminAccounts && (
                  <>
                    <SidebarNavItem icon="cog" text="Examinar lista de usuarios" href="/usuarios" level={3} />
                    <SidebarNavItem icon="cog" text="Acciones de usuario masivas" href="#" level={3} />
                    <SidebarNavItem icon="cog" text="Crear un nuevo usuario" href="/users/new" level={3} />
                    <SidebarNavItem icon="cog" text="Gestión de usuarios" href="#" level={3} />
                  </>
                )}
                <SidebarNavItem text="Permisos" href="#" level={2} showBullet={true} />
                <SidebarNavItem text="Privacidad y Políticas" href="#" level={2} showBullet={true} />
              </>
            )}

            {/* Cursos (colapsable) */}
            <SidebarNavItem
              text="Cursos"
              hasChildren={true}
              isExpanded={expandedItems.adminCourses}
              onToggle={() => toggleItem('adminCourses')}
              level={1}
              href="/courses"
            />
            {expandedItems.adminCourses && (
              <>
                <SidebarNavItem icon="cog" text="Administrar cursos y categorías" href="/courses/manage" level={2} />
                <SidebarNavItem icon="cog" text="Añadir una categoría" href="/courses/categories/new" level={2} />
                <SidebarNavItem icon="cog" text="Crear un nuevo curso" href="/courses/new?from=sidebar" level={2} />
                <SidebarNavItem icon="cog" text="Restaurar curso" href="#" level={2} />
                <SidebarNavItem icon="cog" text="Descargar contenido del curso" href="#" level={2} />
                <SidebarNavItem icon="cog" text="Solicitud de curso" href="#" level={2} />
                <SidebarNavItem icon="cog" text="Requerimientos pendientes" href="#" level={2} />
              </>
            )}
          </>
        )}

        <SidebarSearch placeholder="Ajustes de búsqueda" />
      </SidebarSection>

      {/* Calendario funcional (componente) */}
      {showCalendar && <SidebarCalendar />}

      {/* Próximos eventos: aparece solo en la vista de usuarios matriculados */}
      {showCalendar && (
        <SidebarSection title="PRÓXIMOS EVENTOS" defaultOpen={true} className="upcoming-section">
          <div className="upcoming-events-box">
            <div className="upcoming-events-empty">No hay eventos próximos</div>
            <div className="upcoming-events-footer"><a href="/calendar">Ir al calendario...</a></div>
          </div>
        </SidebarSection>
      )}
    </aside>
  );
}

export default ZajunaSidebar;
