import React, { useEffect, useState, useMemo } from 'react';
import { CircularProgress } from '@mui/material';
import { coursesService } from '../services/coursesService';

// Render enrolled users for a given course in a Moodle-like table
export default function EnrolledUsersView({ course, onClose }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [letterFilter, setLetterFilter] = useState('');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!course) return;
      setLoading(true);
      setError(null);
      try {
        const data = await coursesService.getEnrolledUsers(course.id);
  const arr = Array.isArray(data) ? data : (data.items || data.users || []);
  if (!mounted) return;
  // debug log to inspect payload shape and roles
  console.debug('EnrolledUsersView: raw payload', data);
  console.debug('EnrolledUsersView: users array', arr && arr.length ? arr.slice(0,5) : arr);
  // additional serialized debug: print role-related fields for first users so it's easy to copy/paste
  try {
    const sample = (arr && arr.length) ? arr.slice(0,5).map(u => ({ id: u.id, roles: u.roles, Role: u.Role, role: u.role, role_assignments: u.role_assignments, roleassignments: u.roleassignments })) : [];
    console.debug('EnrolledUsersView: roles fields (serialized)', sample);
    if (arr && arr.length) console.debug('EnrolledUsersView: first user JSON', JSON.stringify(arr[0]));
  } catch (err) {
    console.debug('EnrolledUsersView: failed to serialize sample users', err);
  }
  setUsers(arr);
      } catch (e) {
        console.error('Failed to load enrolled users', e);
        setError('No se pudieron cargar los usuarios matriculados');
        if (mounted) setUsers([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [course]);

  const letters = useMemo(() => ['Todos', 'A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R','S','T','U','V','W','X','Y','Z'], []);

  const filtered = users.filter((u) => {
    if (letterFilter && letterFilter !== 'Todos') {
      const name = `${u.firstname || ''} ${u.lastname || ''}`.trim();
      if (!name) return false;
      const first = name.charAt(0).toUpperCase();
      if (letterFilter === 'Ñ') {
        if (first !== 'Ñ') return false;
      } else if (first !== letterFilter) return false;
    }
    if (!query) return true;
    const q = query.toLowerCase();
    const hay = ((u.firstname || '') + ' ' + (u.lastname || '') + ' ' + (u.email || '') + ' ' + (u.username || '')).toLowerCase();
    return hay.includes(q);
  });

  const formatLastAccess = (u) => {
    if (!u) return '-';
    // backend may provide lastaccess or lastlogin as timestamp or human string
    const v = u.lastaccess ?? u.lastlogin ?? u.lastseen ?? u.lastcourseaccess;
    if (!v) return '-';
    // if it's numeric timestamp in seconds
    if (typeof v === 'number') {
      try {
        const d = new Date(v * 1000);
        return d.toLocaleString();
      } catch (e) { return String(v); }
    }
    return String(v);
  };

  const isActive = (u) => {
    if (!u) return false;
    if (u.suspended || u.deleted) return false;
    return true;
  };

  const extractRoles = (u) => {
    if (!u) return '-';
    // Prefer when backend returns an array under 'roles' (lowercase)
    if (Array.isArray(u.roles) && u.roles.length) return u.roles.join(', ');
    // If backend provided a simple string
    if (typeof u.roles === 'string' && u.roles.trim()) return u.roles;
    // support backend returning Roles as array in different capitalizations (Role, role)
    if (Array.isArray(u.Role) && u.Role.length) return u.Role.join(', ');
    if (Array.isArray(u.role) && u.role.length) return u.role.join(', ');
    if (typeof u.roleshort === 'string' && u.roleshort.trim()) return u.roleshort + (u.rolename ? `, ${u.rolename}` : '');
    if (typeof u.rolename === 'string' && u.rolename.trim()) return u.rolename;

    // Try multiple possible fields that may contain role arrays
  const candidates = [u.roles, u.Role, u.role, u.role_assignments, u.roleassignments, u.roleAssignments, u.roles_array];
    let arr = null;
    for (const c of candidates) {
      if (Array.isArray(c) && c.length > 0) { arr = c; break; }
    }

    if (!arr) return '-';

    const labels = arr.map((r) => {
      if (!r) return null;
      if (typeof r === 'string') return r;
      // try common keys
      return r.shortname || r.roleshort || r.name || r.rolename || r.role || r.role_short || r.role_shortname || (r.roleid ? String(r.roleid) : null) || null;
    }).filter(Boolean);

    return labels.length ? labels.join(', ') : '-';
  };

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }} className="users-enrolled-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#111', fontWeight: 700, fontSize: 20 }}>
              <span style={{ color: 'inherit' }}>Usuarios matriculados</span>
              <svg width="14" height="10" viewBox="0 0 14 10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                <path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <button
                type="button"
                className="btn-moodle btn-primary"
                onClick={() => { /* TODO: abrir modal/flujo de matriculación */ }}
                style={{ background: 'var(--moodle-green)', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 6, fontWeight: 700 }}
              >
                Matricular usuarios
              </button>
            </div>
          </div>

      <div className="moodle-filter" style={{ marginBottom: 8 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {letters.map((L) => (
              <button
                key={L}
                className={`action-pill ${letterFilter === L ? 'active' : ''}`}
                onClick={() => setLetterFilter(L)}
                style={{ padding: '6px 8px', fontSize: 12 }}
              >
                {L}
              </button>
            ))}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <input className="moodle-search-input" placeholder="Buscar usuarios" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn-moodle" onClick={() => setQuery('')}>Limpiar</button>
            {/* Botón 'Volver/Cerrar' eliminado para seguir el flujo de Moodle/Zajuna (vista propia de página) */}
          </div>
        </div>
      </div>

  <div style={{ background: '#fff', borderRadius: 6, padding: 12, flex: 1, overflow: 'auto' }}>
        {loading ? (
          <div style={{ padding: 18, textAlign: 'center' }}><CircularProgress /></div>
        ) : error ? (
          <div style={{ color: '#a00', padding: 8 }}>{error}</div>
        ) : (
          <>
            <table className="table-moodle" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ width: 40 }}><input type="checkbox" disabled /></th>
                  <th>Nombre / Apellido(s)</th>
                  <th>Dirección de correo</th>
                  <th>Roles</th>
                  <th>Grupos</th>
                  <th>Último acceso al curso</th>
                  <th>Estatus</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: 12 }}>No hay usuarios matriculados</td></tr>
                ) : (
                  filtered.map((u) => (
                    <tr key={u.id}>
                      <td><input type="checkbox" /></td>
                      <td className="user-name">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 34, height: 34, borderRadius: 20, background: '#e6efdc', color: 'var(--moodle-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{((u.firstname||'')[0]||'')+((u.lastname||'')[0]||'')}</div>
                          <div>
                            <div style={{ color: 'var(--moodle-green)', fontWeight: 600 }}>{u.firstname} {u.lastname}</div>
                          </div>
                        </div>
                      </td>
                      <td>{u.email || '-'}</td>
                      <td>{extractRoles(u)}</td>
                      <td>{Array.isArray(u.groups) && u.groups.length ? u.groups.map(g => g.name || g).join(', ') : 'No hay grupos'}</td>
                      <td>{formatLastAccess(u)}</td>
                      <td>
                        <span style={{ background: isActive(u) ? 'var(--moodle-green)' : '#ddd', color: isActive(u) ? '#fff' : '#666', padding: '6px 8px', borderRadius: 6, fontWeight: 700, fontSize: 12 }}>{isActive(u) ? 'Activo' : 'Inactivo'}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
