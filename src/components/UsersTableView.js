// src/components/UsersTableView.js
import React, { useEffect, useState, useCallback, useRef } from "react";
// using font-awesome <i> elements instead of react-icons
import { getUsers, getUsersByField, deleteUsers } from "../services/usersService";
import "../styles/moodle-theme.css";
import { useNavigate } from "react-router-dom";

export default function UsersTableView() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [fullTotal, setFullTotal] = useState(null); // total without filters (full dataset)
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(30);
  const [filters, setFilters] = useState([]);
  const [filterOp, setFilterOp] = useState("contains");
  const [filterValue, setFilterValue] = useState("");
  const [showFilterSection, setShowFilterSection] = useState(true);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [lastNameOp, setLastNameOp] = useState("contains");
  const [lastNameVal, setLastNameVal] = useState("");
  const [firstNameOp, setFirstNameOp] = useState("contains");
  const [firstNameVal, setFirstNameVal] = useState("");
  const [usernameOp, setUsernameOp] = useState("contains");
  const [usernameVal, setUsernameVal] = useState("");
  const [emailOp, setEmailOp] = useState("contains");
  const [emailVal, setEmailVal] = useState("");
  const [filterLogic] = useState("AND"); // AND | OR
  const [showActiveFilters, setShowActiveFilters] = useState(true);
  const [selectedFiltersToRemove, setSelectedFiltersToRemove] = useState([]);
  const filterInputRef = useRef(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      // Predicados por operador
      const opMatch = (value, op, needle) => {
        const v = `${value ?? ""}`.toLowerCase();
        const n = `${needle ?? ""}`.toLowerCase();
        switch (op) {
          case "equals": return v === n;
          case "starts": return v.startsWith(n);
          case "ends": return v.endsWith(n);
          case "notcontains": return !v.includes(n);
          case "empty": return (v === "" || v.trim() === "");
          case "contains":
          default: return v.includes(n);
        }
      };

      // Separar filtros por tipo
      const fieldSet = new Set(["lastname", "firstname", "username", "email"]);
      const fieldFilters = filters.filter((f) => fieldSet.has(f.field));
      const fullnameFilters = filters.filter((f) => f.field === "fullname");

      const normalizeList = (raw) => {
        if (Array.isArray(raw)) return raw;
        if (raw?.items && Array.isArray(raw.items)) return raw.items;
        if (raw?.users && Array.isArray(raw.users)) return raw.users;
        if (raw?.data && Array.isArray(raw.data)) return raw.data;
        if (raw?.result && Array.isArray(raw.result)) return raw.result;
        for (const k in raw || {}) { if (Array.isArray(raw[k])) return raw[k]; }
        return [];
      };

  // baseDataset not used in current implementation

      if (fieldFilters.length > 0) {
        // Agrupar por campo y obtener desde by-field en paralelo
        const groups = fieldFilters.reduce((acc, f) => {
          acc[f.field] = acc[f.field] || [];
          acc[f.field].push(f);
          return acc;
        }, {});

        const entries = Object.entries(groups);
        const results = await Promise.all(entries.map(async ([field, flist]) => {
          const values = Array.from(new Set(flist.map((x) => x.value)));
          const raw = await getUsersByField(field, values);
          return [field, normalizeList(raw)];
        }));

  // Combinar por lógica seleccionada (AND/OR) usando ids
        const lists = results.map(([, list]) => list);

        const idOf = (u) => u.id ?? `${u.userid ?? u.ID ?? JSON.stringify(u)}`; // heurística

        let combined;
        if (filterLogic === "AND") {
          // Intersección por id
          const idSets = lists.map((lst) => new Set(lst.map(idOf)));
          const intersectionIds = Array.from(idSets[0] || []).filter((id) => idSets.every((s) => s.has(id)));
          // Tomar desde el primer listado
          const refList = lists[0] || [];
          combined = refList.filter((u) => intersectionIds.includes(idOf(u)));
        } else {
          // Unión por id
          const map = new Map();
          lists.forEach((lst) => lst.forEach((u) => map.set(idOf(u), u)));
          combined = Array.from(map.values());
        }

        // Aplicar todos los predicados de filtros (campo + fullname) según lógica
        const allFilters = [...fieldFilters, ...fullnameFilters];
        const matchesFilter = (u, f) => {
          if (f.field === "fullname") {
            const full = `${u.firstname ?? ""} ${u.lastname ?? ""}`;
            return opMatch(full, f.op, f.value);
          }
          return opMatch(u[f.field], f.op, f.value);
        };

        const finalFiltered = combined.filter((u) => {
          if (allFilters.length === 0) return true;
          if (filterLogic === "AND") return allFilters.every((f) => matchesFilter(u, f));
          return allFilters.some((f) => matchesFilter(u, f));
        });

        // Paginar en cliente
        const totalCount = finalFiltered.length;
        const start = (currentPage - 1) * perPage;
        const pageSlice = finalFiltered.slice(start, start + perPage);
        setUsers(pageSlice);
        setTotal(totalCount);
      } else {
        // Sin filtros por campo: usar búsqueda general. Usamos únicamente el filtro
        // `fullname` si fue añadido mediante "Añadir filtro"; no realizamos
        // búsquedas en vivo mientras el usuario escribe en el campo.
        let queryString = fullnameFilters[0]?.value || "";
        const data = await getUsers(queryString, currentPage, perPage, 0);
        let usersList = normalizeList(data);

        if (fullnameFilters.length > 0) {
          const combinedPred = (u) => {
            if (filterLogic === "AND") {
              return fullnameFilters.every((f) => opMatch(`${u.firstname ?? ""} ${u.lastname ?? ""}`, f.op, f.value));
            }
            return fullnameFilters.some((f) => opMatch(`${u.firstname ?? ""} ${u.lastname ?? ""}`, f.op, f.value));
          };
          usersList = usersList.filter(combinedPred);
        }

        setUsers(usersList);
        // Si el backend no nos da total, asumimos longitud
        const computedTotal = Array.isArray(data?.total) ? data.total : (data?.total ?? usersList.length);
        setTotal(computedTotal);
        // Capture full dataset total only cuando no hay queryString (búsqueda en curso).
        // Esto evita que el contador total completo sea sobrescrito mientras el usuario
        // escribe en el campo de búsqueda (live-search).
        if (!queryString) {
          setFullTotal((prev) => prev ?? computedTotal);
        }
      }
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
      setUsers([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [currentPage, perPage, filters, filterLogic]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleAddFilter = () => {
    const newFilters = [];
    if (filterValue.trim()) {
      newFilters.push({ field: "fullname", op: filterOp, value: filterValue.trim() });
    }
    if (lastNameVal.trim()) {
      newFilters.push({ field: "lastname", op: lastNameOp, value: lastNameVal.trim() });
    }
    if (firstNameVal.trim()) {
      newFilters.push({ field: "firstname", op: firstNameOp, value: firstNameVal.trim() });
    }
    if (usernameVal.trim()) {
      newFilters.push({ field: "username", op: usernameOp, value: usernameVal.trim() });
    }
    if (emailVal.trim()) {
      newFilters.push({ field: "email", op: emailOp, value: emailVal.trim() });
    }
    if (newFilters.length > 0) {
      setFilters([...filters, ...newFilters]);
      setFilterValue("");
      setLastNameVal("");
      setFirstNameVal("");
      setUsernameVal("");
      setEmailVal("");
      setCurrentPage(1);
      setShowMoreFilters(false);
    }
  };

  const handleReplaceFilters = () => {
    const newFilters = [];
    if (filterValue.trim()) {
      newFilters.push({ field: "fullname", op: filterOp, value: filterValue.trim() });
    }
    if (lastNameVal.trim()) {
      newFilters.push({ field: "lastname", op: lastNameOp, value: lastNameVal.trim() });
    }
    if (firstNameVal.trim()) {
      newFilters.push({ field: "firstname", op: firstNameOp, value: firstNameVal.trim() });
    }
    if (usernameVal.trim()) {
      newFilters.push({ field: "username", op: usernameOp, value: usernameVal.trim() });
    }
    if (emailVal.trim()) {
      newFilters.push({ field: "email", op: emailOp, value: emailVal.trim() });
    }
    // Replace existing filters instead of appending
    setFilters(newFilters);
    setFilterValue("");
    setLastNameVal("");
    setFirstNameVal("");
    setUsernameVal("");
    setEmailVal("");
    setCurrentPage(1);
    setShowMoreFilters(false);
  };

  // individual filter removal is handled via selection and handleRemoveSelectedFilters

  const handleRemoveSelectedFilters = () => {
    const newFilters = filters.filter((_, i) => !selectedFiltersToRemove.includes(i));
    setFilters(newFilters);
    setSelectedFiltersToRemove([]);
    setCurrentPage(1);
  };

  const handleToggleFilterSelection = (idx) => {
    setSelectedFiltersToRemove((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleClearFilters = () => {
    setFilters([]);
    setSelectedFiltersToRemove([]);
    setCurrentPage(1);
  };

  const handleDelete = async (user) => {
    if (window.confirm(`¿Eliminar usuario ${user.firstname} ${user.lastname}?`)) {
      try {
        await deleteUsers([user.id]);
        fetchUsers();
      } catch (error) {
        console.error("Error al eliminar usuario:", error);
      }
    }
  };

  const totalPages = Math.ceil(total / perPage);

  const Pagination = ({ position }) => {
    const getPageNumbers = () => {
      const pages = [];
      // Mostrar todas las páginas sin ellipsis
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    };

    // If a filter/search is active and results fit on one page, hide the pager
    if ((filters.length > 0 || (filterValue && filterValue.trim() !== '')) && total <= perPage) return null;
    // Do not render pager if there are no pages
    if (totalPages < 1) return null;

    return (
      <div className="moodle-pager">
        {currentPage > 1 && (
          <button aria-label="Página anterior" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
            «
          </button>
        )}
        {getPageNumbers().map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={currentPage === page ? "active" : ""}
            aria-current={currentPage === page ? 'page' : undefined}
          >
            {page}
          </button>
        ))}
        {currentPage < totalPages && (
          <button aria-label="Página siguiente" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}>
            »
          </button>
        )}
      </div>
    );
  };

  return (
    <div style={{ position: "relative" }}>
      <div className="moodle-side-marker" aria-hidden="true" />
      <div className="moodle-container" style={{ position: "relative" }}>
        <style>{`
          .moodle-filter select.moodle-search-input {
            border: 2px solid #39A900;
            background: #fff;
            color: #222;
            border-radius: 8px;
            font-size: 15px;
            padding: 8px 16px;
            box-shadow: none;
            outline: none;
            transition: border 0.2s, box-shadow 0.2s;
          }
          .moodle-filter select.moodle-search-input:focus {
            border-color: #39A900;
            box-shadow: 0 0 0 2px rgba(57,169,0,0.2);
          }
          /* Tamaño solicitado para los select en la vista de usuarios.
             Use la misma especificidad que la regla global y !important para
             asegurarnos de que esta medida prevalezca. */
          .moodle-filter .filter-row .moodle-select {
            width: 134.617px !important;
            height: 36.5px !important;
            min-width: 134.617px !important;
            min-height: 36.5px !important;
            border-radius: 12px !important;
            box-sizing: border-box;
          }
          .moodle-filter .filter-row .moodle-select:focus {
            outline: none !important;
            box-shadow: 0 0 0 2px rgba(57,169,0,0.12) !important;
          }
            /* Tamaño solicitado para los inputs de búsqueda en la vista de usuarios */
            .moodle-filter .filter-row .moodle-search-input {
              width: 218px !important;
              height: 36.5px !important;
              min-width: 218px !important;
              min-height: 36.5px !important;
              box-sizing: border-box;
              padding: 6px 12px !important;
            }
            .moodle-filter .filter-row .moodle-search-input:focus {
              outline: none !important;
              box-shadow: 0 0 0 2px rgba(57,169,0,0.12) !important;
            }
            /* Show-more button style + hover (cover both .filter-row and .filter-body placements) */
            .moodle-filter .filter-row .show-more-btn,
            .moodle-filter .filter-body .show-more-btn {
              background: none !important;
              border: none !important;
              color: #39A900 !important;
              font-size: .9375rem !important;
              text-decoration: none !important;
              cursor: pointer !important;
              margin-left: 0 !important;
              padding-left: 0 !important;
            }
            .moodle-filter .filter-row .show-more-btn:hover,
            .moodle-filter .filter-body .show-more-btn:hover {
              color: #1f5d00 !important;
            }

            /* Use the bulk-action select caret (double-triangle) used in EnrolledUsersView.
              Apply it only to wrappers that have the bulk-caret class so we don't
              accidentally hide other pseudo-elements. */
            .moodle-filter .filter-row .select-wrapper.bulk-caret {
              position: relative;
              display: inline-block;
            }
            .moodle-filter .filter-row .select-wrapper.bulk-caret::after {
              content: "";
              position: absolute;
              right: 10px;
              top: 50%;
              transform: translateY(-50%);
              width: 16px;
              height: 18px;
              pointer-events: none;
              /* remove any border-based triangle from the original rule */
              border-left: 0 !important;
              border-right: 0 !important;
              border-top: 0 !important;
              background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 16'%3e%3cpath fill='%23343a40' d='M7 3L3 7h8L7 3z'/%3e%3cpath fill='%23343a40' d='M7 13l4-4H3l4 4z'/%3e%3c/svg%3e") !important;
              background-size: 16px 18px;
              background-repeat: no-repeat;
            }
            .moodle-filter .filter-row .select-wrapper.bulk-caret .moodle-select {
              padding-right: 44px !important; /* reserve space for custom caret */
              background-image: none !important;
              appearance: none !important;
              -webkit-appearance: none !important;
              -moz-appearance: none !important;
              color: #495057 !important;
            }
            /* Ensure option text also uses the desired color */
            .moodle-filter .filter-row .select-wrapper.bulk-caret .moodle-select option {
              color: #495057 !important;
            }
            /* Hide IE/Edge native expand glyph just in case */
            .moodle-filter .filter-row .moodle-select::-ms-expand { display: none !important; }

            /* Pager controls: force exact box size for pager buttons */
            .moodle-pager button {
              width: 34.35px !important;
              min-width: 34.35px !important;
              height: 36.75px !important;
              line-height: 36.75px !important;
              padding: 0 !important;
              box-sizing: border-box !important;
              font-size: .9375rem !important;
            }
            .moodle-pager button:first-child {
              border-radius: .25rem 0 0 .25rem !important;
              height: 36.75px !important;
            }
            .moodle-pager button:last-child {
              border-radius: 0 .25rem .25rem 0 !important;
              height: 36.75px !important;
            }
            /* Table headers and cells: enforce requested font size */
            .table-moodle th, .table-moodle td {
              font-size: .9375rem !important;
            }
            /* Icons inside action buttons: ensure consistent size */
            .table-icons .icon,
            .icon-btn .icon {
              font-size: 16px !important;
              line-height: 1 !important;
            }
            /* Ensure the 'Suspender cuenta de usuario' (eye) button shows green by default */
            .table-icons .icon-btn.gray,
            .table-icons .icon-btn.gray .icon {
              color: var(--moodle-green) !important;
            }
            /* Ensure icons animate color changes smoothly */
            .table-icons .icon,
            .table-icons .icon-btn {
              transition: color 120ms ease, opacity 120ms ease, transform 120ms ease;
            }
            /* Hover: change color of action icons (borrar, editar, suspender) */
            .table-icons .icon-btn:hover .icon,
            .table-icons .icon-btn:hover,
            /* Extra specific rule so .icon-btn.gray hover can override the default !important color */
            .table-icons .icon-btn.gray:hover .icon,
            .table-icons .icon-btn.gray:hover {
              color: #1f5d00 !important;
            }
            /* Force table cell height to 33.6px and center content vertically */
            .table-moodle th, .table-moodle td {
              height: 33.6px !important;
              min-height: 33.6px !important;
              line-height: 33.6px !important;
              padding-top: 0 !important;
              padding-bottom: 0 !important;
              vertical-align: middle !important;
              box-sizing: border-box !important;
            }
        `}</style>
        <div className="moodle-top-row">
          <h2 className="moodle-title h2">
            {filters.length > 0 ? `${total} / ${fullTotal ?? total} Usuarios` : `${fullTotal ?? total} Usuarios`}
          </h2>
        </div>
        
        {/* Empty-state: when there are zero users, show message under the totals header */}
        {!loading && users.length === 0 && (
          <div style={{ marginTop: 8 }}>
            <h2 className="users-empty-state">No se encuentran usuarios</h2>
          </div>
        )}

        <div style={{ marginTop: 8 }}>
          <Pagination position="top" />
        </div>

        <div className="moodle-filter" style={{ borderBottom: 'none', paddingLeft: 0, paddingBottom:0 }}>
          <div className="filter-header" style={{ marginLeft: 0 }}>
            <button
              className={`filter-toggle moodle-chevron-toggle${showFilterSection ? '' : ' closed'}`}
              onClick={() => setShowFilterSection((v) => !v)}
              aria-expanded={showFilterSection}
              aria-controls="filter-body"
              style={{ fontSize: 16, fontWeight: 400, color: '#333', display: 'flex', alignItems: 'center', gap: 0, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <span className="moodle-chevron-circle" tabIndex={-1} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: '50%', transition: 'background 0.15s', marginRight: 5 }}>
                <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                  style={{ transform: showFilterSection ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }}>
                  <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="filter-title" style={{ fontSize: 16, fontWeight: 400, color: '#333' }}>Nuevo filtro</span>
            </button>
          </div>
          {showFilterSection && (
          <div id="filter-body" className="filter-body">
            <form onSubmit={(e) => { e.preventDefault(); handleAddFilter(); if (filterInputRef.current) filterInputRef.current.blur(); }}>
            <div className="filter-row">
              <label>Nombre completo del usuario</label>
              <div className="select-wrap select-wrapper form-inline bulk-caret">
                <select
                  value={filterOp}
                  onChange={(e) => setFilterOp(e.target.value)}
                  className="moodle-select"
                >
                  <option value="contains">contiene</option>
                  <option value="notcontains">no contiene</option>
                  <option value="equals">es igual a</option>
                  <option value="starts">comienza con</option>
                  <option value="ends">termina en</option>
                  <option value="empty">está vacío</option>
                </select>
              </div>
              <input
                ref={filterInputRef}
                className="moodle-search-input"
                type="text"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                placeholder="Buscar usuario..."
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginLeft: 0, marginTop: 0, marginBottom: 0 }}>
                    <button
                      type="button"
                      onClick={() => setShowMoreFilters((v) => !v)}
                      className="show-more-btn"
                    >
                      {showMoreFilters ? 'Ver menos...' : 'Mostrar más...'}
                    </button>
            </div>
            {showMoreFilters && (
              <>
                <div className="filter-row" style={{ marginTop: 12 }}>
                  <label>Apellido(s)</label>
                  <div className="select-wrap select-wrapper form-inline bulk-caret">
                    <select className="moodle-select" value={lastNameOp} onChange={(e) => setLastNameOp(e.target.value)}>
                      <option value="contains">contiene</option>
                      <option value="notcontains">no contiene</option>
                      <option value="equals">es igual a</option>
                      <option value="starts">comienza con</option>
                      <option value="ends">termina en</option>
                      <option value="empty">está vacío</option>
                    </select>
                  </div>
                  <input
                    className="moodle-search-input"
                    type="text"
                    value={lastNameVal}
                    onChange={(e) => setLastNameVal(e.target.value)}
                    placeholder="Buscar por apellidos..."
                  />
                </div>
                <div className="filter-row">
                  <label>Nombre</label>
                  <div className="select-wrap select-wrapper form-inline bulk-caret">
                    <select className="moodle-select" value={firstNameOp} onChange={(e) => setFirstNameOp(e.target.value)}>
                      <option value="contains">contiene</option>
                      <option value="notcontains">no contiene</option>
                      <option value="equals">es igual a</option>
                      <option value="starts">comienza con</option>
                      <option value="ends">termina en</option>
                      <option value="empty">está vacío</option>
                    </select>
                  </div>
                  <input
                    className="moodle-search-input"
                    type="text"
                    value={firstNameVal}
                    onChange={(e) => setFirstNameVal(e.target.value)}
                    placeholder="Buscar por nombre..."
                  />
                </div>
                <div className="filter-row">
                  <label>Nombre de usuario</label>
                  <div className="select-wrap select-wrapper form-inline bulk-caret">
                    <select className="moodle-select" value={usernameOp} onChange={(e) => setUsernameOp(e.target.value)}>
                      <option value="contains">contiene</option>
                      <option value="notcontains">no contiene</option>
                      <option value="equals">es igual a</option>
                      <option value="starts">comienza con</option>
                      <option value="ends">termina en</option>
                      <option value="empty">está vacío</option>
                    </select>
                  </div>
                  <input
                    className="moodle-search-input"
                    type="text"
                    value={usernameVal}
                    onChange={(e) => setUsernameVal(e.target.value)}
                    placeholder="Buscar por nombre de usuario..."
                  />
                </div>
                <div className="filter-row">
                  <label>Dirección de correo</label>
                  <div className="select-wrap select-wrapper form-inline bulk-caret">
                    <select className="moodle-select" value={emailOp} onChange={(e) => setEmailOp(e.target.value)}>
                      <option value="contains">contiene</option>
                      <option value="notcontains">no contiene</option>
                      <option value="equals">es igual a</option>
                      <option value="starts">comienza con</option>
                      <option value="ends">termina en</option>
                      <option value="empty">está vacío</option>
                    </select>
                  </div>
                  <input
                    className="moodle-search-input"
                    type="text"
                    value={emailVal}
                    onChange={(e) => setEmailVal(e.target.value)}
                    placeholder="Buscar por correo..."
                  />
                </div>
              </>
            )}
            <div className="filter-actions actions-aligned" style={{ marginTop: 15, marginLeft: 350, display: 'flex', gap: 8 }}>
              {filters.length > 0 && (
                <button type="button" className="btn-moodle" onClick={handleReplaceFilters}>Reemplazar filtros</button>
              )}
              <button type="submit" className="btn-moodle">Añadir filtro</button>
            </div>
            </form>
          </div>
          )}
        </div>

        {filters.length > 0 && (
          <div style={{ padding: '15px 0 0 0' }}>
            <div style={{ borderTop: '1px solid #d6d6d6', marginBottom: 12 }}></div>
            <div className="filter-header">
              <button
                className={`filter-toggle moodle-chevron-toggle${showActiveFilters ? '' : ' closed'}`}
                onClick={() => setShowActiveFilters((v) => !v)}
                aria-expanded={showActiveFilters}
                aria-controls="active-filters-body"
                style={{ fontSize: 16, fontWeight: 400, color: '#333', display: 'flex', alignItems: 'center', gap: 0, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
              >
                <span className="moodle-chevron-circle" tabIndex={-1} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: '50%', transition: 'background 0.15s', marginRight: 5 }}>
                  <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                    style={{ transform: showActiveFilters ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }}>
                    <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="filter-title" style={{ fontSize: 16, fontWeight: 400, color: '#333' }}>Filtros activos</span>
              </button>
            </div>
            {showActiveFilters && (
            <div id="active-filters-body" style={{ marginTop: 10 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginLeft: '350px' }}>
                {filters.map((f, idx) => (
                  <label
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 14,
                      color: '#333',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedFiltersToRemove.includes(idx)}
                      onChange={() => handleToggleFilterSelection(idx)}
                        style={{
                        width: 14,
                        height: 14,
                        cursor: 'pointer',
                        accentColor: '#d32f2f',
                      }}
                    />
                    <span>
                      {f.field === 'fullname' ? 'Nombre completo'
                        : f.field === 'lastname' ? 'Apellido(s)'
                        : f.field === 'firstname' ? 'Nombre'
                        : f.field === 'username' ? 'Nombre de usuario'
                        : f.field === 'email' ? 'Dirección de correo'
                        : f.field}
                      {' '}
                      {f.op === 'contains' ? 'contiene' : f.op === 'equals' ? 'es igual a' : f.op === 'starts' ? 'empieza por' : f.op === 'ends' ? 'termina en' : f.op}
                      {' '}"{f.value}"
                    </span>
                  </label>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16, marginLeft: '350px' }}>
                <button
                  className="btn-moodle"
                  style={{
                    fontWeight: 400,
                    fontSize: 14,
                    padding: '8px 17.6px',
                    borderRadius: 12,
                    cursor: selectedFiltersToRemove.length === 0 ? 'not-allowed' : 'pointer',
                    opacity: selectedFiltersToRemove.length === 0 ? 0.5 : 1,
                  }}
                  onClick={handleRemoveSelectedFilters}
                  disabled={selectedFiltersToRemove.length === 0}
                >
                  Eliminar seleccionados
                </button>
                <button
                  className="btn-moodle"
                  style={{
                    fontWeight: 400,
                    fontSize: 14,
                    padding: '8px 17.6px',
                    borderRadius: 12,
                    cursor: 'pointer',
                  }}
                  onClick={handleClearFilters}
                >
                  Eliminar todos los filtros
                </button>
              </div>
            </div>
            )}
          </div>
        )}

        <div style={{ borderTop: '1px solid #d6d6d6', marginTop: 15, marginBottom: 10 }}></div>

        {loading ? (
          <table className="table-moodle" aria-label="Lista de usuarios" style={{ marginTop: 0 }}>
            <thead>
              <tr>
                <th style={{ borderBottom: '2px solid #bbb', width: '26%' }}>Nombre / Apellido(s)</th>
                <th style={{ borderBottom: '2px solid #bbb', width: '23%' }}>Dirección de correo</th>
                <th style={{ borderBottom: '2px solid #bbb', width: '13%' }}>Ciudad</th>
                <th style={{ borderBottom: '2px solid #bbb', width: '11%' }}>País</th>
                <th style={{ borderBottom: '2px solid #bbb', width: '14%' }}>Último acceso</th>
                <th className="table-icons" style={{ borderBottom: '2px solid #bbb', width: '13%' }}>Editar</th>
              </tr>
            </thead>
            <tbody>
              <tr><td colSpan="6" style={{ padding: 24, textAlign: "center" }}>Cargando...</td></tr>
            </tbody>
          </table>
        ) : users.length === 0 ? (
          null
        ) : (
          <>
            <table className="table-moodle" aria-label="Lista de usuarios" style={{ marginTop: 0 }}>
              <thead>
                <tr>
                  <th style={{ borderBottom: '2px solid #bbb', width: '26%' }}>Nombre / Apellido(s)</th>
                  <th style={{ borderBottom: '2px solid #bbb', width: '23%' }}>Dirección de correo</th>
                  <th style={{ borderBottom: '2px solid #bbb', width: '13%' }}>Ciudad</th>
                  <th style={{ borderBottom: '2px solid #bbb', width: '11%' }}>País</th>
                  <th style={{ borderBottom: '2px solid #bbb', width: '14%' }}>Último acceso</th>
                  <th className="table-icons" style={{ borderBottom: '2px solid #bbb', width: '13%' }}>Editar</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="user-name">{`${u.firstname || ""} ${u.lastname || ""}`}</td>
                    <td>{u.email}</td>
                    <td>{u.city}</td>
                    <td>{u.country}</td>
                    <td>{u.lastlogin || "Nunca"}</td>
                    <td className="table-icons">
                      <button title="Borrar" onClick={() => handleDelete(u)} className="icon-btn">
                        <i className="icon fa fa-trash fa-fw" title="Borrar" role="img" aria-label="Borrar"></i>
                      </button>
                      <button title="Suspender cuenta de usuario" className="icon-btn gray" onClick={() => { }}>
                        <i className="icon fa fa-eye fa-fw" title="Suspender cuenta de usuario" role="img" aria-label="Suspender cuenta de usuario"></i>
                      </button>
                      <button title="Editar" className="icon-btn" onClick={() => navigate(`/users/${u.id}/edit`)}>
                        <i className="icon fa fa-cog fa-fw" title="Editar" role="img" aria-label="Editar"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: 24, marginBottom: 8 }}>
              <Pagination position="bottom" />
            </div>
          </>
        )}

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-start' }}>
          <button
            className="btn-moodle btn-nuevo-usuario"
            style={{
              background: '#cfd4db',
              color: '#222',
              fontWeight: 400,
              fontSize: 14,
              padding: '8px 17.6px',
              borderRadius: 12,
              border: 'none',
              boxShadow: 'none',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={e => e.currentTarget.style.background = '#bfc3c7'}
            onMouseOut={e => e.currentTarget.style.background = '#cfd4db'}
            onClick={() => navigate('/users/new')}
          >
            Añade un nuevo usuario
          </button>
        </div>


      </div>
    </div>
  );
}
