import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaQuestionCircle, FaExclamationCircle } from 'react-icons/fa';
import AttoToolbar from '../components/AttoToolbar/AttoToolbar';
import '../styles/moodle-theme.css';
import { coursesService } from '../services/coursesService';

export default function CategoryCreatePage() {
  const [parent, setParent] = useState('');
  const [name, setName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [parentError, setParentError] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownClicked, setDropdownClicked] = useState(false);
  const parentInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await coursesService.getCategories();
        const cats = Array.isArray(res) ? res : (res.items || res.categories || res || []);
        if (!mounted) return;
        setCategories(cats);
        // If navigation state provided a parentId (user came from Categories panel), prefer it.
        const incomingParent = location && location.state && location.state.parentId ? String(location.state.parentId) : null;
        if (incomingParent) {
          setParent(incomingParent);
        } else {
          // default new category to be a top-level ('Superior') category
          setParent('0');
        }
      } catch (e) {
        setCategories([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!parent) {
      setParentError('Debe suministrar un valor aquí');
      return;
    }
    // Placeholder: call backend to create category. For now just log
    console.log('Crear categoría', { parent, name, idNumber, description });
    // Reset form
    setName(''); setIdNumber(''); setDescription('');
  };

  // current selected category name (derived from categories list)
  const selectedName = parent === '0' ? 'Superior' : (parent ? ((categories || []).find((c) => String(c.id) === String(parent)) || {}).name || '' : '');

  // Use users-category-page so the layout fills the available view and is not boxed inside a panel
  return (
  <div className="users-category-page" style={{ padding: 0, background: '#fff', minHeight: 'calc(100vh - 120px)' }}>
      {/* Outer container replicates the screenshot: left green vertical stripe and wide content area (full-bleed, no panel) */}
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ flex: 1 }}>
          {/* reduce left padding to align with other content (Users table) */}
          <div className="mform-user-title" style={{ padding: '0px' }}>
            <h2 style={{ margin: 0, fontSize: 30, fontWeight: 300 }}>Crear nueva categoría</h2>
          </div>

          {/* use the standard mform-body padding so content sits closer to the left gutter */}
          <div className="mform-body" style={{ padding: '16px 0px' }}>
              {/* Use the same container used by other pages so horizontal gutters align */}
              <div className="moodle-side-marker" aria-hidden="true" />
              <div className="moodle-container" style={{ position: 'relative' }}>
            <form className="moodle-userform" onSubmit={handleCreate}>
              <div className="mform-row">
                <div className="mform-label" style={{ gap: 2, width: 330 }}>
                  <span>Categoría padre</span>
                  <span className="req-icon" title="Requerido" style={{ marginLeft: 2, display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}>
                    <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                  </span>
                </div>
                <div className="mform-field">
                  {/* Stack the pill and the select vertically so the select sits below the label */}
                  <div className="field-with-icons" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>

                      {/* Dynamic pill: shows selected category and can be removed with the × button */}
                      {parent ? (
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#d8d8d8', border: '3px solid var(--moodle-green)', height: 34, padding: '0 10px', borderRadius: 6, color: '#000' }}>
                            <button type="button" aria-label="Eliminar categoría padre" onClick={() => { setParent(''); setParentError('Debe suministrar un valor aquí'); }} style={{ background: 'transparent', border: 'none', color: '#000', fontWeight: 400, cursor: 'pointer', padding: 0, margin: 0 }}>×</button>
                            <span style={{ lineHeight: '34px', color: '#000', fontWeight: 700, fontSize: 15 }}>{selectedName || parent}</span>
                          </div>
                      ) : null}

                      {parentError ? (
                        <div style={{ marginBottom: 6 }}>
                          <div style={{ color: '#b00020', fontWeight: 400, fontSize: '13px' }}>- {parentError}</div>
                          <div style={{ color: '#666', marginTop: 6, fontSize: '12px' }}>No hay selección</div>
                        </div>
                      ) : null}
                      
                      <div className="select-wrapper" style={{ position: 'relative' }}>
                        <input
                          ref={parentInputRef}
                          type="text"
                          className="mform-select"
                          placeholder="Buscar"
                          value={searchInput}
                          onChange={(e) => {
                            setSearchInput(e.target.value);
                            setShowDropdown(true);
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                            }
                          }}
                          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                          style={{ width: 218, height: 36.5, color: '#777' }}
                        />
                        <span 
                          onMouseDown={(e) => {
                            e.preventDefault();
                            const newShowDropdown = !showDropdown;
                            setShowDropdown(newShowDropdown);
                            setDropdownClicked(newShowDropdown);
                            if (!newShowDropdown) {
                              setSearchInput('');
                            }
                            setTimeout(() => parentInputRef.current?.focus(), 0);
                          }}
                          style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            color: '#000',
                            fontSize: '16px'
                          }}
                        >
                          ▼
                        </span>
                        {showDropdown && (() => {
                          const filtered = (categories || [])
                            .filter(c => String(c.id) !== String(parent))
                            .filter(c =>
                              searchInput === '' || (c.name || c.fullname || c.text || '')
                                .toLowerCase()
                                .includes(searchInput.toLowerCase())
                            );
                          
                          // Add Superior option if not currently selected AND matches search
                          const allOptions = String(parent) !== '0' && 
                            (searchInput === '' || 'Superior'.toLowerCase().includes(searchInput.toLowerCase()))
                            ? [{ id: '0', name: 'Superior' }, ...filtered]
                            : filtered;
                          
                          return (
                            <div style={{
                              position: 'absolute',
                              top: '100%',
                              left: 0,
                              width: 218,
                              maxHeight: 200,
                              overflowY: 'auto',
                              border: '1px solid #bdbdbd',
                              borderRadius: 4,
                              backgroundColor: '#fff',
                              marginTop: 4,
                              zIndex: 1000
                            }}>
                              {allOptions.length === 0 ? (
                                <div style={{
                                  padding: '8px 10px',
                                  color: '#666',
                                  fontSize: '14px'
                                }}>
                                  No hay sugerencias
                                </div>
                              ) : (
                                allOptions.map(c => (
                                  <div
                                    key={c.id}
                                    onClick={() => {
                                      setParent(String(c.id));
                                      setSearchInput('');
                                      setShowDropdown(false);
                                      setDropdownClicked(false);
                                      setParentError('');
                                    }}
                                    style={{
                                      padding: '8px 10px',
                                      cursor: 'pointer',
                                      backgroundColor: '#fff',
                                      borderBottom: '1px solid #f0f0f0',
                                      fontSize: '14px',
                                      color: '#000'
                                    }}
                                    onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                                    onMouseLeave={(e) => e.target.style.backgroundColor = '#fff'}
                                  >
                                    {c.name || c.fullname || c.text}
                                  </div>
                                ))
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                </div>
              </div>

              <div className="mform-row">
                <div className="mform-label" style={{ gap: 2, width: 330 }}>
                  <span>Nombre de la categoría</span>
                  <span className="req-icon" title="Requerido" style={{ marginLeft: 2, display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}>
                    <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                  </span>
                </div>
                <div className="mform-field">
                  <input className="mform-input" value={name} onChange={(e) => setName(e.target.value)} style={{ width: 308, height: 36.5 }} />
                </div>
              </div>

              <div className="mform-row">
                <div className="mform-label" style={{width:330}}>
                  <span>Número ID de la categoría</span>
                  <span className="help-icon" title="Ayuda" style={{ marginLeft: 8, display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}>
                    <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Número ID de la categoría" role="img" aria-label="Ayuda con Número ID de la categoría" size={16} />
                  </span>
                </div>
                <div className="mform-field">
                  <input className="mform-input" value={idNumber} onChange={(e) => setIdNumber(e.target.value)} style={{ width: 128, height: 36.5 }} />
                </div>
              </div>

              <div className="mform-row">
                <div className="mform-label" style={{width:330}}><span>Descripción</span></div>
                <div className="mform-field">
                  {/* Atto-like editor toolbar (visual replica) */}
                  <AttoToolbar value={description} onChange={(html) => setDescription(html)} placeholder="Introduce la descripción..." />
                </div>
              </div>

              {/* Actions row moved out so buttons align with inputs */}
              <div className="mform-row">
                <div className="mform-label" style={{width:330}}/>
                <div className="mform-field">
                  <div className="mform-actions">
                    <button type="submit" className="btn-primary">Crear categoría</button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => {
                        // Navigate back to the admin/manage view for courses and categories
                        navigate('/courses/manage');
                      }}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>

              <div className="mform-hint" style={{ marginTop: 18 }}>
                <span className="req-icon" style={{ marginRight: 2, display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}>
                  <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                </span>
                Requerido
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
