import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../landing/utils/authClient';

/**
 * Componente ProtectedRoute
 * Protege rutas que requieren autenticación.
 * 
 * Si el usuario NO está autenticado, redirige a la Landing Page (/).
 * Si el usuario está autenticado, renderiza el componente hijo.
 * 
 * @param {Object} props - Propiedades del componente
 * @param {React.ReactNode} props.children - Componente hijo a renderizar si está autenticado
 * @returns {React.ReactNode} Componente hijo o redirección a /
 */
function ProtectedRoute({ children }) {
  const authenticated = isAuthenticated();

  if (!authenticated) {
    // Usuario no autenticado: redirigir a la Landing Page
    return <Navigate to="/" replace />;
  }

  // Usuario autenticado: permitir acceso
  return children;
}

export default ProtectedRoute;
