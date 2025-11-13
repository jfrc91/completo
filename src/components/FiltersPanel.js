import React, { useState, useRef, useEffect } from 'react';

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

  // Small combobox component: controlled input with dropdown suggestions.
  function Combobox({ id, value, onChange, options = [], placeholder }) {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [highlight, setHighlight] = useState(0);
    const wrapperRef = useRef(null);

    // Keep query in sync with external value (show title when value set)
    useEffect(() => {
      const selected = options.find(o => o.value === value);
      setQuery(selected ? selected.title : '');
    }, [value, options]);

    // Close on outside click
    useEffect(() => {
      function onDocClick(e) {
        if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
          setOpen(false);
        }
      }
      document.addEventListener('click', onDocClick);
      return () => document.removeEventListener('click', onDocClick);
    }, []);

    const filtered = options.filter(o => {
      if (!query) return true;
      return (o.title || '').toLowerCase().includes(query.toLowerCase()) || (o.value || '').toLowerCase().includes(query.toLowerCase());
    });

    function selectOption(opt) {
      onChange(opt.value);
      setQuery(opt.title);
      setOpen(false);
    }

    function onInputKeyDown(e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
        setHighlight(h => Math.min(h + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
        setHighlight(h => Math.max(h - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (open && filtered[highlight]) {
          selectOption(filtered[highlight]);
        }
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    }

    return (
      <div className="combobox" ref={wrapperRef} style={{ position: 'relative' }}>
        <input
          id={id}
          className="moodle-input combobox-input"
          value={query}
          placeholder={placeholder}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(0); }}
          onKeyDown={onInputKeyDown}
          onFocus={() => setOpen(true)}
          autoComplete="off"
          aria-expanded={open}
          aria-haspopup="listbox"
        />
        {open && (
          <ul role="listbox" className="combobox-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {filtered && filtered.length ? (
              filtered.map((opt, idx) => (
                <li
                  role="option"
                  aria-selected={value === opt.value}
                  key={opt.value}
                  className={`combobox-item ${idx === highlight ? 'highlight' : ''}`}
                  onMouseEnter={() => setHighlight(idx)}
                  onMouseDown={(e) => { e.preventDefault(); selectOption(opt); }}
                  style={{ padding: '8px 12px', cursor: 'pointer' }}
                >
                  {opt.title}
                </li>
              ))
            ) : (
              <li className="combobox-noresults" style={{ padding: '8px 12px', color: '#666' }}>No hay sugerencias</li>
            )}
          </ul>
        )}
      </div>
    );
  }

  // Multi-select combobox: allows typing to filter, selecting items adds them to the array
  function MultiCombobox({ id, value = [], onChange, options = [], placeholder }) {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [highlight, setHighlight] = useState(0);
    const wrapperRef = useRef(null);

    useEffect(() => {
      // clear query when value changes externally
      setQuery('');
    }, [value]);

    useEffect(() => {
      function onDocClick(e) {
        if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
          setOpen(false);
        }
      }
      document.addEventListener('click', onDocClick);
      return () => document.removeEventListener('click', onDocClick);
    }, []);

    const filtered = options.filter(o => {
      // exclude already selected
      if (Array.isArray(value) && value.indexOf(o.value) !== -1) return false;
      if (!query) return true;
      return (o.title || '').toLowerCase().includes(query.toLowerCase()) || (o.value || '').toLowerCase().includes(query.toLowerCase());
    });

    function addOption(opt) {
      const next = Array.isArray(value) ? [...value, opt.value] : [opt.value];
      onChange(next);
      setQuery('');
      setOpen(false);
    }

    function removeOption(val) {
      const next = (Array.isArray(value) ? value : []).filter(x => x !== val);
      onChange(next);
    }

    function onInputKeyDown(e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
        setHighlight(h => Math.min(h + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
        setHighlight(h => Math.max(h - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (open && filtered[highlight]) {
          addOption(filtered[highlight]);
        }
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    }

    return (
      <div className="combobox multi" ref={wrapperRef} style={{ position: 'relative' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {(Array.isArray(value) ? value : []).map((val) => {
            const title = (options.find(o => o.value === val) || {}).title || val;
            return (
              <div key={val} className="chip" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 8px', borderRadius: 8, background: '#fff', border: '1px solid #e6e6e6' }}>
                <span style={{ fontSize: 13 }}>{title}</span>
                <button type="button" className="chip-close" onClick={() => removeOption(val)} aria-label={`Quitar ${title}`} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>×</button>
              </div>
            );
          })}

          <input
            id={id}
            className="moodle-input combobox-input"
            value={query}
            placeholder={placeholder}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(0); }}
            onKeyDown={onInputKeyDown}
            onFocus={() => setOpen(true)}
            autoComplete="off"
            aria-expanded={open}
            aria-haspopup="listbox"
            style={{ minWidth: 120, flex: '1 1 auto' }}
          />
        </div>

        {open && (
          <ul role="listbox" className="combobox-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {filtered && filtered.length ? (
              filtered.map((opt, idx) => (
                <li
                  role="option"
                  aria-selected={false}
                  key={opt.value}
                  className={`combobox-item ${idx === highlight ? 'highlight' : ''}`}
                  onMouseEnter={() => setHighlight(idx)}
                  onMouseDown={(e) => { e.preventDefault(); addOption(opt); }}
                  style={{ padding: '8px 12px', cursor: 'pointer' }}
                >
                  {opt.title}
                </li>
              ))
            ) : (
              <li className="combobox-noresults" style={{ padding: '8px 12px', color: '#666' }}>No hay sugerencias</li>
            )}
          </ul>
        )}
      </div>
    );
  }
  
  // compute which filter types are already used (selected) in other rows
  const usedTypes = (filters || []).map(f => f.field).filter(Boolean);
  

  return (
    <div id="core-filter" className="filter-group my-2 p-2 bg-light border-radius border filters-panel" data-filterverb={joinType === 'all' ? 2 : 1} style={{ position: 'relative' }}>
      {/* Header removed: only functional filter rows are shown below */}

      <div data-filterregion="filters" style={{ marginTop: 10 }}>
  {filters && filters.length ? filters.map((f, idx) => (
          <div data-filterregion="filter" data-filter-type={f.field} key={f.id} style={{ marginBottom: 8 }}>
            <fieldset>
              <legend className="sr-only">Filtro {idx + 1}</legend>
              <div className="filter-row" style={{ alignItems: 'center' }}>
                <label className="filter-label">Coincidir</label>

                <div className="filter-control">
                  <div className="select-wrap select-wrapper">
                    {/* The join selector is global (how rows are combined). Use the provided
                        joinType prop and call onJoinChange when it changes. We keep the
                        selector visually per-row for compatibility with the original UI. */}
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
                      <option value="">Seleccionar</option>
                      {filterTypes
                        .filter(ft => ft.name === f.field || !usedTypes.includes(ft.name))
                        .map(ft => (<option key={ft.name} value={ft.name}>{ft.title}</option>))}
                    </select>
                  </div>
                </div>

                <div className="filter-control input" style={{ flex: 1 }}>
                  {(() => {
                    const meta = findType(f.field);
                    // Do not show any input when no type is selected
                    if (!meta) {
                      return null;
                    }

                    // Determine placeholder: 'Escriba...' for keywords, otherwise
                    // 'Escriba o seleccione...' as requested.
                    const placeholder = (meta && meta.name === 'keywords') ? 'Escriba...' : 'Escriba o seleccione...';

                    // If the type allows free text (custom) or has no predefined values
                    // (e.g. 'keywords' / Palabra clave) show a text input.
                    if (meta.allowCustom || !(meta.values && meta.values.length)) {
                      return <input className="moodle-input" value={f.value || ''} onChange={(e) => onChange(f.id, { ...f, value: e.target.value })} placeholder={placeholder} />;
                    }

                    // Multiple-choice lists (with values) should render a multi-select + chips
                    if (meta.allowMultiple && meta.values && meta.values.length) {
                      // Use the MultiCombobox so users can type to filter and add multiple values (chips)
                      const optsMulti = meta.values.map(v => ({ value: v.value, title: v.title }));
                      return (
                        <MultiCombobox
                          id={`core-filter_row-value-${f.id}`}
                          value={Array.isArray(f.value) ? f.value : []}
                          onChange={(vals) => onChange(f.id, { ...f, value: vals })}
                          options={optsMulti}
                          placeholder={placeholder}
                        />
                      );
                    }

                    // Single select with provided values
                    if (meta.values && meta.values.length) {
                      // Render our custom Combobox for single-choice lists so the user
                      // can type to filter and we can show "No hay sugerencias" when empty.
                      const opts = meta.values.map(v => ({ value: v.value, title: v.title }));
                      return (
                        <Combobox
                          id={`core-filter_row-value-${f.id}`}
                          value={f.value || ''}
                          onChange={(val) => onChange(f.id, { ...f, value: val })}
                          options={opts}
                          placeholder={placeholder}
                        />
                      );
                    }

                    // Fallback: show a text input
                    return <input className="moodle-input" value={f.value || ''} onChange={(e) => onChange(f.id, { ...f, value: e.target.value })} placeholder={placeholder} />;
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
