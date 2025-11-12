import React from 'react';

// Small, self-contained FiltersPanel component for EnrolledUsersView.
// Props:
// - filters: array of filter objects { id, field, operator, value }
// - onAdd: () => void
// - onChange: (id, changed) => void
// - onRemove: (id) => void
// - onApply: () => void
// - onClear: () => void
// - joinType: 'any'|'all', onJoinChange
// - extraActions: node to render at the right (e.g. Matricular usuarios button)

export default function FiltersPanel({ filters, onAdd, onChange, onRemove, onApply, onClear, joinType, onJoinChange, filterTypes = [] }) {
  // helper to find filterType metadata
  const findType = (name) => filterTypes.find(t => t.name === name) || null;
  
  // compute which filter types are already used (selected) in other rows
  const usedTypes = (filters || []).map(f => f.field).filter(Boolean);
  

  return (
    <div id="core-filter" className="filter-group my-2 p-2 bg-light border-radius border filters-panel" data-filterverb={joinType === 'all' ? 2 : 1} style={{ position: 'relative' }}>
      <div className="filter-controls" style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <label htmlFor="core-filter-jointype" className="my-0" aria-hidden="true">Coincidir</label>
          <div className="select-wrapper">
            <select className="moodle-select" data-filterfield="join" id="core-filter-jointype" aria-label="Cómo se deben combinar varios filtros" value={joinType === 'all' ? '2' : '1'} onChange={(e) => onJoinChange && onJoinChange(e.target.value === '2' ? 'all' : 'any')}>
              <option value="0">Ninguno</option>
              <option value="1">Cualquiera</option>
              <option value="2">Todos</option>
            </select>
          </div>

          <div className="select-wrapper">
            <select className="moodle-select" defaultValue="" aria-label="Seleccionar tipo de filtro">
              <option value="">Seleccionar</option>
            </select>
          </div>
        </div>

        <button className="filter-close" aria-label="Cerrar filtros" type="button" onClick={() => { /* noop: visual only here */ }} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
          <span style={{ display: 'inline-flex', width: 28, height: 28, borderRadius: 999, background: '#111', color: '#fff', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✕</span>
        </button>
      </div>

      <div data-filterregion="filters" style={{ marginTop: 10 }}>
  {filters && filters.length ? filters.map((f, idx) => (
          <div data-filterregion="filter" data-filter-type={f.field} key={f.id} style={{ marginBottom: 8 }}>
            <fieldset>
              <legend className="sr-only">Filtro {idx + 1}</legend>
              <div className="filter-row" style={{ alignItems: 'center' }}>
                <label className="filter-label">Coincidir</label>

                <div className="filter-control">
                  <div className="select-wrap select-wrapper">
                    <select className="moodle-select small" data-filterfield="join" id={`core-filter_row-jointype-${f.id}`} value={f.join ?? '1'} onChange={(e) => onChange(f.id, { ...f, join: e.target.value })}>
                      <option value="0">Ninguno</option>
                      <option value="1">Cualquiera</option>
                      <option value="2">Todos</option>
                    </select>
                  </div>
                </div>

                <div className="filter-control">
                  <div className="select-wrap select-wrapper">
                    {/* Once a type has been selected for a row it becomes locked (disabled).
                        Also do not show types that are already chosen in other rows. */}
                    <select
                      className="moodle-select large"
                      data-filterfield="type"
                      id={`core-filter_row-filtertype-${f.id}`}
                      value={f.field}
                      onChange={(e) => onChange(f.id, { ...f, field: e.target.value })}
                      disabled={!!f.field}
                    >
                      <option value="">Palabra clave</option>
                      {filterTypes
                        .filter(ft => ft.name === f.field || !usedTypes.includes(ft.name))
                        .map(ft => (<option key={ft.name} value={ft.name}>{ft.title}</option>))}
                    </select>
                  </div>
                </div>

                <div className="filter-control input" style={{ flex: 1 }}>
                  {(() => {
                    const meta = findType(f.field);
                    if (!meta) {
                      // fallback: simple input
                      return <input className="moodle-input" value={f.value || ''} onChange={(e) => onChange(f.id, { ...f, value: e.target.value })} placeholder="Escriba..." />;
                    }

                    if (meta.allowMultiple) {
                      // show native multiple select (fallback) and chips view
                      return (
                        <>
                          <select multiple className="moodle-select" value={Array.isArray(f.value) ? f.value : []} onChange={(e) => {
                            const vals = Array.from(e.target.selectedOptions).map(o => o.value);
                            onChange(f.id, { ...f, value: vals });
                          }}>
                            {meta.values.map(v => <option key={v.value} value={v.value}>{v.title}</option>)}
                          </select>
                          <div className="chips" aria-hidden style={{ marginLeft: 8 }}>
                            {(Array.isArray(f.value) ? f.value : []).map((val) => {
                              const title = (meta.values.find(v => v.value === val) || {}).title || val;
                              return (
                                <div key={val} className="chip">{title} <button type="button" className="chip-close" onClick={() => {
                                  const vals = (Array.isArray(f.value) ? f.value : []).filter(x => x !== val);
                                  onChange(f.id, { ...f, value: vals });
                                }} aria-label={`Quitar ${title}`}>&times;</button></div>
                              );
                            })}
                          </div>
                        </>
                      );
                    }

                    // single select with provided values
                    if (meta.values && meta.values.length) {
                      return (
                        <select className="moodle-select" value={f.value || ''} onChange={(e) => onChange(f.id, { ...f, value: e.target.value })}>
                          <option value="">Seleccionar</option>
                          {meta.values.map(v => <option key={v.value} value={v.value}>{v.title}</option>)}
                        </select>
                      );
                    }

                    // fallback text input
                    return <input className="moodle-input" value={f.value || ''} onChange={(e) => onChange(f.id, { ...f, value: e.target.value })} placeholder={meta.title || 'Escriba...'} />;
                  })()}
                </div>

                <button data-filteraction="remove" onClick={() => onRemove(f.id)} className="filters-remove" aria-label="Eliminar filtro de fila" type="button">✕</button>
              </div>

            </fieldset>
          </div>
  )) : null}
      </div>

      <div className="d-flex" data-filterregion="actions" style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
        <button type="button" className="btn btn-link text-reset" data-filteraction="add" onClick={onAdd} disabled={(filters || []).length >= 5} title={(filters || []).length >= 5 ? 'Máximo 5 condiciones' : ''} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18, lineHeight: 1, display: 'inline-block' }}>+</span>
          <span>Añadir condición</span>
        </button>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          <button data-filteraction="reset" type="button" className="btn btn-secondary" onClick={onClear}>Limpiar filtros</button>
          <button data-filteraction="apply" type="button" className="btn btn-primary" onClick={onApply}>Aplicar filtros</button>
        </div>
      </div>
    </div>
  );
}
