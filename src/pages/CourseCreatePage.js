import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaQuestionCircle, FaExclamationCircle, FaCalendarAlt } from 'react-icons/fa';
import AttoToolbar from '../components/AttoToolbar/AttoToolbar';
import '../styles/moodle-theme.css';
import { coursesService } from '../services/coursesService';

export default function CourseCreatePage() {
  const navigate = useNavigate();
  const [collapsedAll, setCollapsedAll] = useState(false);
  const [sectionsCollapsed, setSectionsCollapsed] = useState({
    general: false,
    description: false,
    format: true,
    appearance: true,
    files: true,
    completion: true,
    groups: true,
    tags: true,
  });

  const [fullname, setFullname] = useState('');
  const [shortname, setShortname] = useState('');
  const [category, setCategory] = useState('');
  const [summary, setSummary] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectValue, setSelectValue] = useState('');
  const [parentError, setParentError] = useState('');
  const location = useLocation();

  // Start date (Fecha de inicio) - current date
  const today = new Date();
  const [startDay, setStartDay] = useState(String(today.getDate()));
  const [startMonth, setStartMonth] = useState(['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][today.getMonth()]);
  const [startYear, setStartYear] = useState(String(today.getFullYear()));
  const [startHour, setStartHour] = useState('00');
  const [startMinute, setStartMinute] = useState('00');
  const startCalendarIconRef = useRef(null);

  // End date (Fecha de finalización) states to match UsersTableView calendar behavior
  const [endEnabled, setEndEnabled] = useState(true);
  const [endDay, setEndDay] = useState(String(today.getDate()));
  const [endMonth, setEndMonth] = useState(String(today.getMonth() + 1));
  const [endYear, setEndYear] = useState(String(today.getFullYear() + 1));
  const [endHour, setEndHour] = useState('00');
  const [endMinute, setEndMinute] = useState('00');
  const endCalendarIconRef = useRef(null);
  const [calendarState, setCalendarState] = useState({ visible: false, which: null, x: 0, y: 0, placement: 'bottom', month: null, year: null });

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await coursesService.getCategories();
        const cats = Array.isArray(res) ? res : (res.items || res.categories || res || []);
        if (!mounted) return;
        setCategories(cats);
        const incomingParent = location && location.state && location.state.parentId ? String(location.state.parentId) : null;
        if (incomingParent) {
          setCategory(incomingParent);
        } else {
          setCategory('0');
        }
      } catch (e) {
        setCategories([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [location]);

  const selectedName = category === '0' ? 'Superior' : (category ? ((categories || []).find((c) => String(c.id) === String(category)) || {}).name || '' : '');

  const toggleSection = (key) => setSectionsCollapsed((s) => ({ ...s, [key]: !s[key] }));
  const toggleAll = () => {
    const next = !collapsedAll;
    setCollapsedAll(next);
    setSectionsCollapsed((prev) => Object.keys(prev).reduce((acc, k) => ({ ...acc, [k]: next }), {}));
  };

  const handleSave = (e) => {
    e && e.preventDefault();
    console.log('Guardar curso (simulado)', { fullname, shortname, category, summary });
    navigate('/courses/manage');
  };

  const openCalendarFor = (which, anchorEl) => {
    if (calendarState.visible && calendarState.which === which) {
      setCalendarState((s) => ({ ...s, visible: false }));
      return;
    }
    let el = anchorEl || endCalendarIconRef.current;
    if (which === 'start') {
      el = startCalendarIconRef.current;
    }
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const preferBelow = rect.bottom + 260 < vh;
    const placement = preferBelow ? 'bottom' : 'top';
    
    let month, year;
    if (which === 'start') {
      const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
      month = monthNames.indexOf(startMonth);
      year = Number(startYear);
    } else {
      month = Number(endMonth) - 1;
      year = Number(endYear);
    }
    
    if (!Number.isFinite(month) || isNaN(month) || month < 0 || month > 11 || !Number.isFinite(year) || isNaN(year)) {
      const now = new Date();
      month = now.getMonth();
      year = now.getFullYear();
    }
    setCalendarState({ visible: true, which, x: rect.left + rect.width / 2, y: placement === 'bottom' ? rect.bottom : rect.top, placement, month, year });
  };

  const closeCalendar = () => setCalendarState((s) => ({ ...s, visible: false }));

  const handleCalendarSelect = (which, y, m, d) => {
    if (which === 'start') {
      setStartYear(String(y));
      setStartMonth(['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][m]);
      setStartDay(String(d));
    } else if (which === 'end') {
      setEndYear(String(y));
      setEndMonth(String(m + 1));
      setEndDay(String(d));
      setEndEnabled(true);
    }
    closeCalendar();
  };

  useEffect(() => {
    if (!calendarState.visible) return undefined;
    const onDocClick = (ev) => {
      const pop = document.getElementById('zajuna-calendar-popup');
      if (!pop) return;
      const isClickOnStartIcon = startCalendarIconRef.current?.contains(ev.target);
      const isClickOnEndIcon = endCalendarIconRef.current?.contains(ev.target);
      if (!pop.contains(ev.target) && !isClickOnStartIcon && !isClickOnEndIcon) closeCalendar();
    };
    const onKey = (ev) => { if (ev.key === 'Escape') closeCalendar(); };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDocClick); document.removeEventListener('keydown', onKey); };
  }, [calendarState.visible]);

  function CalendarPopup({ state }) {
    if (!state.visible) return null;
    const w = 260; const h = 260;
    const left = Math.max(8, Math.min(window.innerWidth - w - 8, Math.round(state.x - w / 2)));
    const top = state.placement === 'bottom' ? Math.round(state.y + 6) : Math.round(state.y - h - 6);
    const month = state.month; const year = state.year;
    const firstOfMonth = new Date(year, month, 1);
    const dayOfWeek = firstOfMonth.getDay();
    const adjustedStart = (dayOfWeek + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = adjustedStart;
    const cells = [];
    const prevMonthLast = new Date(year, month, 0).getDate();
    for (let i = prevMonthLast - prevDays + 1; i <= prevMonthLast; i++) cells.push({ d: i, inMonth: false });
    for (let d = 1; d <= daysInMonth; d++) cells.push({ d, inMonth: true });
    while (cells.length % 7 !== 0) cells.push({ d: cells.length - daysInMonth - prevDays + 1, inMonth: false });
    const prevMonthFn = () => {
      let m = month - 1; let y = year; if (m < 0) { m = 11; y -= 1; }
      setCalendarState((s) => ({ ...s, month: m, year: y }));
    };
    const nextMonthFn = () => {
      let m = month + 1; let y = year; if (m > 11) { m = 0; y += 1; }
      setCalendarState((s) => ({ ...s, month: m, year: y }));
    };
    const weekdayLabels = ['lun','mar','mié','jue','vie','sáb','dom'];
    
    // Get today's date
    const todayDate = new Date();
    const todayDay = todayDate.getDate();
    const todayMonth = todayDate.getMonth();
    const todayYear = todayDate.getFullYear();
    
    // Determine selected date based on which calendar is open
    let selectedDay, selectedMonth, selectedYear;
    if (state.which === 'start') {
      selectedDay = Number(startDay);
      const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
      selectedMonth = monthNames.indexOf(startMonth.trim());
      selectedYear = Number(startYear);
    } else {
      selectedDay = Number(endDay);
      selectedMonth = Number(endMonth) - 1;
      selectedYear = Number(endYear);
    }
    
    return (
      <div id="zajuna-calendar-popup" className="zajuna-cal" style={{ position: 'fixed', left, top, width: w, height: h, zIndex: 9999 }}>
        <div className="zajuna-cal__header">
          <button type="button" className="zajuna-cal__nav" onClick={prevMonthFn} aria-label="Mes anterior">◀</button>
          <div className="zajuna-cal__title">{`${['January','February','March','April','May','June','July','August','September','October','November','December'][month]} ${year}`}</div>
          <button type="button" className="zajuna-cal__nav" onClick={nextMonthFn} aria-label="Mes siguiente">▶</button>
        </div>
        <div className="zajuna-cal__weekdays">{weekdayLabels.map((w) => <div key={w} className="zajuna-cal__weekday">{w}</div>)}</div>
        <div className="zajuna-cal__grid">
          {cells.map((c, idx) => {
            const isDisabled = !c.inMonth;
            const isToday = c.inMonth && todayDay === c.d && todayMonth === month && todayYear === year;
            const isSelected = c.inMonth && selectedDay === c.d && selectedMonth === month && selectedYear === year;
            let cellClass = `zajuna-cal__cell`;
            if (isDisabled) cellClass += ' zajuna-cal__cell--muted';
            if (isToday) cellClass += ' zajuna-cal__cell--today';
            if (isSelected && !isToday) cellClass += ' zajuna-cal__cell--selected';
            return (
              <button key={idx} type="button" onClick={() => handleCalendarSelect(state.which, year, month, c.d)} disabled={isDisabled} className={cellClass} aria-disabled={isDisabled}>{c.d}</button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="moodle-userform course-create-page">
      <div className="mform-user-title" style={{ paddingLeft: '0px', paddingTop: '0px' }}>
        <h2 style={{ margin: 0, fontSize: 30, fontWeight: 400 }}>Crear un nuevo curso</h2>
      </div>

      <div className="mform-topbar" style={{paddingRight: 0}}>
        <div className="mform-topbar-right">
          <button type="button" className="link-btn" onClick={toggleAll}>
            {collapsedAll ? 'Expandir todo' : 'Colapsar todo'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="mform-body" autoComplete="off" style={{paddingLeft: '0px', paddingRight: '0px', paddingTop: '0px'}}>
        {/* General section */}
        <div className="mform-section-row">
            <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('general')}
            aria-expanded={!sectionsCollapsed.general}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.general ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">General</h3>
          </button>
        </div>

        {!sectionsCollapsed.general && (
          <div className="general-section">
            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label"><span>Nombre completo del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons">
                  <span className="field-icons">
                    <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                    <span className="help-icon before-input" title="Ayuda con Nombre completo del curso">
                      <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Nombre completo del curso" role="img" aria-label="Ayuda con Nombre completo del curso" size={16} />
                    </span>
                  </span>
                  <input
                    type="text"
                    className="mform-input"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    placeholder=""
                    style={{ width: '488px', height: '36.5px', maxWidth: '100%' }}
                  />
                </div>
              </div>
            </div>

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label"><span>Nombre corto del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons">
                  <span className="field-icons">
                    <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                    <span className="help-icon before-input" title="Ayuda con Nombre corto del curso">
                      <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Nombre corto del curso" role="img" aria-label="Ayuda con Nombre corto del curso" size={16} />
                    </span>
                  </span>
                  <input type="text" className="mform-input" value={shortname} onChange={(e) => setShortname(e.target.value)} style={{ width: 218, height: 36.5 }} />
                </div>
              </div>
            </div>

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{ gap: 2 }}>
                <span>Categoría de cursos</span>
              </label>
              <div className="mform-field">
                <div className="field-with-icons">
                    <span className="field-icons">
                      <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                      <span className="help-icon before-input" title="Ayuda con Categoría de cursos">
                        <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Categoría de cursos" role="img" aria-label="Ayuda con Categoría de cursos" size={16} />
                      </span>
                    </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                        {category ? (
                          <div className="category-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                            <button type="button" aria-label="Eliminar categoría" onClick={() => { setCategory(''); setParentError('Debe suministrar un valor aquí'); }} style={{ background: 'transparent', border: 'none', color: '#000', fontWeight: 400, cursor: 'pointer', padding: 0, margin: 0 }}>×</button>
                            <span className="category-pill-label">{selectedName || category}</span>
                          </div>
                        ) : null}
                      </div>
                    </div>
                    {parentError ? (
                      <div style={{ marginBottom: 6 }}>
                        <div style={{ color: '#b00020', fontWeight: 400, fontSize: '13px' }}>- {parentError}</div>
                        <div style={{ color: '#666', marginTop: 6, fontSize: '12px' }}>No hay selección</div>
                      </div>
                    ) : null}
                  
                    <div className="select-wrapper">
                      <select
                        className="mform-select"
                        value={selectValue}
                        onChange={(e) => {
                          const v = String(e.target.value);
                          setCategory(v);
                          setSelectValue('');
                          if (v) setParentError('');
                        }}
                        style={{ width: 218, height: 36.5, color: '#777' }}
                      >
                        <option value="" hidden>Buscar</option>
                        {String(category) !== '0' && <option value="0" style={{ color: '#000' }}>Superior</option>}
                        {(categories || []).filter((c) => String(c.id) !== String(category)).map((c) => (
                          <option key={c.id} value={String(c.id)} style={{ color: '#000' }}>{c.name || c.fullname || c.text}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{width: 264}}><span>Visibilidad del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons" style={{gap: 10}}>
                  <span className="field-icons"><FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Visibilidad del curso" role="img" aria-label="Ayuda con Visibilidad del curso" size={16} /></span>
                  <div className="select-wrap form-inline bulk-caret">
                    <select className="mform-select moodle-select" style={{ width: 92.8833, height: 36.5, borderRadius: 12 }}>
                      <option>Mostrar</option>
                      <option>Ocultar</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{width: 264}}><span>Fecha de inicio del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons" style={{gap: 10}}>
                  <span className="field-icons"><FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Visibilidad del curso" role="img" aria-label="Ayuda con Visibilidad del curso" size={16} /></span>  
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 58.7167 }} value={startDay} onChange={(e) => setStartDay(e.target.value)}>
                        {Array.from({ length: 31 }, (_, i) => <option key={i+1} value={String(i+1)}>{i+1}</option>)}
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 116.267 }} value={startMonth} onChange={(e) => setStartMonth(e.target.value)}>
                        <option value="enero">enero</option>
                        <option value="febrero">febrero</option>
                        <option value="marzo">marzo</option>
                        <option value="abril">abril</option>
                        <option value="mayo">mayo</option>
                        <option value="junio">junio</option>
                        <option value="julio">julio</option>
                        <option value="agosto">agosto</option>
                        <option value="septiembre">septiembre</option>
                        <option value="octubre">octubre</option>
                        <option value="noviembre">noviembre</option>
                        <option value="diciembre">diciembre</option>
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 75.4167 }} value={startYear} onChange={(e) => setStartYear(e.target.value)}>
                        {Array.from({ length: 2050 - 1900 + 1 }, (_, i) => {
                          const y = 1900 + i;
                          return <option key={y} value={String(y)}>{y}</option>;
                        })}
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 58.7167 }} value={startHour} onChange={(e) => setStartHour(e.target.value)}>
                        {Array.from({ length: 24 }, (_, i) => {
                          const h = String(i).padStart(2, '0');
                          return <option key={h} value={h}>{h}</option>;
                        })}
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 58.7167 }} value={startMinute} onChange={(e) => setStartMinute(e.target.value)}>
                        {Array.from({ length: 60 }, (_, i) => {
                          const m = String(i).padStart(2, '0');
                          return <option key={m} value={m}>{m}</option>;
                        })}
                      </select>
                    </div>
                    <button type="button" ref={startCalendarIconRef} onClick={() => openCalendarFor('start')} style={{ marginLeft: 6, border: 'none', background: 'transparent', cursor: 'pointer' }} aria-label="Abrir calendario">
                      <FaCalendarAlt color="#3fa236" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{width: 264}}><span>Fecha de finalización del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons" style={{gap: 10}}>
                  <span className="field-icons"><FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Visibilidad del curso" role="img" aria-label="Ayuda con Visibilidad del curso" size={16} /></span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <input type="checkbox" style={{width: 14, height: 14}} checked={endEnabled} onChange={(e) => setEndEnabled(e.target.checked)} /> Habilitar
                    </label>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 58.7167 }} value={endDay} onChange={(e) => setEndDay(e.target.value)} disabled={!endEnabled}>
                        {Array.from({ length: 31 }, (_, i) => <option key={i+1} value={String(i+1)}>{i+1}</option>)}
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 116.267 }} value={endMonth} onChange={(e) => setEndMonth(e.target.value)} disabled={!endEnabled}>
                        <option value="1">enero</option>
                        <option value="2">febrero</option>
                        <option value="3">marzo</option>
                        <option value="4">abril</option>
                        <option value="5">mayo</option>
                        <option value="6">junio</option>
                        <option value="7">julio</option>
                        <option value="8">agosto</option>
                        <option value="9">septiembre</option>
                        <option value="10">octubre</option>
                        <option value="11">noviembre</option>
                        <option value="12">diciembre</option>
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 75.4167 }} value={endYear} onChange={(e) => setEndYear(e.target.value)} disabled={!endEnabled}>
                        {Array.from({ length: 2050 - 1900 + 1 }, (_, i) => {
                          const y = 1900 + i;
                          return <option key={y} value={String(y)}>{y}</option>;
                        })}
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 58.7167 }} value={endHour || '00'} onChange={(e) => setEndHour(e.target.value)} disabled={!endEnabled}>
                        {Array.from({ length: 24 }, (_, i) => {
                          const h = String(i).padStart(2, '0');
                          return <option key={h} value={h}>{h}</option>;
                        })}
                      </select>
                    </div>
                    <div className="select-wrap form-inline bulk-caret">
                      <select className="mform-select moodle-select" style={{ width: 58.7167 }} value={endMinute || '00'} onChange={(e) => setEndMinute(e.target.value)} disabled={!endEnabled}>
                        {Array.from({ length: 60 }, (_, i) => {
                          const m = String(i).padStart(2, '0');
                          return <option key={m} value={m}>{m}</option>;
                        })}
                      </select>
                    </div>
                    <button type="button" ref={endCalendarIconRef} onClick={() => openCalendarFor('end')} style={{ marginLeft: 6, border: 'none', background: 'transparent', cursor: 'pointer' }} disabled={!endEnabled} aria-label="Abrir calendario">
                      <FaCalendarAlt color={endEnabled ? '#3fa236' : '#6a737b'} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <CalendarPopup state={calendarState} />

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{width: 264}}><span>Número ID del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons" style={{gap: 10}}>
                  <span className="field-icons"><FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Visibilidad del curso" role="img" aria-label="Ayuda con Visibilidad del curso" size={16} /></span>
                  <input type="text" className="mform-input" style={{ width: 128, height: 36.5 }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Divider between General and Description */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />

        {/* Description */}
        <div className="mform-section-row" style={{ marginTop: 18 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('description')} aria-expanded={!sectionsCollapsed.description}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.description ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Descripción</h3>
          </button>
        </div>

        {!sectionsCollapsed.description && (
          <>
            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{width: 240}}><span>Resumen del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons atto-field-icons" style={{gap: 10}}>
                  <span className="field-icons"><FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Visibilidad del curso" role="img" aria-label="Ayuda con Visibilidad del curso" size={16} /></span>
                  <AttoToolbar value={summary} onChange={(v) => setSummary(v)} />
                </div>
              </div>
            </div>

            <div className="mform-row" style={{paddingLeft: 26}}>
              <label className="mform-label" style={{width: 240}}><span>Archivos del resumen del curso</span></label>
              <div className="mform-field">
                <div className="field-with-icons filemanager-field-with-icons" style={{gap: 10, width: '100%'}}>
                  <span className="field-icons">
                    <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ayuda con Archivos del resumen del curso" role="img" aria-label="Ayuda con Archivos del resumen del curso" size={16} />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="filemanager-meta" style={{ fontSize: '15px' }}>Tamaño máximo de archivo: Sin límite, número máximo de archivos: 1</div>
                    <div className="filemanager-top-container" style={{ height: '60.1833px', position: 'relative' }}>
                      <a role="button" title="Agregar..." className="btn btn-secondary btn-sm" href="#" style={{ position: 'absolute', top: '3px', left: '10px' }}>
                        <i className="icon fa fa-file-o fa-fw" aria-hidden="true"></i>
                      </a>
                      <span className="fp-path-folder" style={{ position: 'absolute', bottom: '10px', left: '10px' }}>
                        <a className="fp-path-folder-name aalink" href="#">Archivos</a>
                      </span>
                      <div className="fp-viewbar btn-group float-sm-right" style={{ position: 'absolute', top: '3px', right: '10px' }}>
                        <a title="Mostrar la carpeta con los iconos de los archivos" className="fp-vb-icons btn btn-secondary btn-sm" href="#">
                          <i className="icon fa fa-th fa-fw" aria-hidden="true"></i>
                        </a>
                        <a title="Mostrar la carpeta con el detalle de los archivos" className="fp-vb-details btn btn-secondary btn-sm checked" href="#">
                          <i className="icon fa fa-list fa-fw" aria-hidden="true"></i>
                        </a>
                        <a title="Mostrar la carpeta en forma de árbol de archivos" className="fp-vb-tree btn btn-secondary btn-sm" href="#">
                          <i className="icon fa fa-folder fa-fw" aria-hidden="true"></i>
                        </a>
                      </div>
                    </div>
                    <div className="filemanager-container card">
                      <div className="fm-content-wrapper">
                        <div className="fp-content" tabIndex="0"></div>
                        <div className="fm-empty-container">
                          <div className="dndupload-arrow d-flex">
                            <i className="fa fa-arrow-circle-o-down fa-3x m-auto"></i>
                          </div>
                          <div className="dndupload-message">
                            Puede arrastrar y soltar archivos aquí para añadirlos
                          </div>
                        </div>
                        <div className="dndupload-target">
                          Suelte los archivos a subir aquí<br />
                          <div className="dndupload-arrow d-flex" style={{marginBottom: 10, marginTop: 0}}>
                            <i className="fa fa-arrow-circle-o-down fa-3x m-auto"></i>
                          </div>
                        </div>
                        <div className="dndupload-progressbars"></div>
                        <div className="dndupload-uploadinprogress">
                          <i className="icon fa fa-circle-o-notch fa-spin fa-fw" aria-hidden="true"></i>
                          <span className="sr-only">Cargando...</span>
                        </div>
                      </div>
                      <div className="filemanager-updating">
                        <i className="icon fa fa-circle-o-notch fa-spin fa-fw" aria-hidden="true"></i>
                        <span className="sr-only">Cargando...</span>
                      </div>
                    </div>
                    <div style={{ fontSize: '15px' }}>
                      <div style={{marginBottom: 16}}><p>Tipos de archivo aceptados:</p></div>
                      <div>Formatos de imagen usados para web .gif .jpe .jpeg .jpg .png .svg .svgz</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Divider between Description and Format */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />

        {/* Format */}
        <div className="mform-section-row" style={{ marginTop: 18 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('format')} aria-expanded={!sectionsCollapsed.format}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.format ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Formato de curso</h3>
          </button>
        </div>

        {!sectionsCollapsed.format && (
          <div className="mform-row">
            <label className="mform-label"><span>Formato</span></label>
            <div className="mform-field">
              <select className="mform-select"><option>Formato de Secciones Flexibles</option></select>
            </div>
          </div>
        )}

        <div style={{ height: 12 }} />

        {/* Divider */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '16px 0' }} />

        {/* Apariencia */}
        <div className="mform-section-row" style={{ marginTop: 6 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('appearance')} aria-expanded={!sectionsCollapsed.appearance}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.appearance ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Apariencia</h3>
          </button>
        </div>

        {!sectionsCollapsed.appearance && (
          <>
            <div className="mform-row">
              <label className="mform-label"><span>Forzar idioma</span></label>
              <div className="mform-field">
                <select className="mform-select"><option>No forzar</option><option>Español</option></select>
              </div>
            </div>

            <div className="mform-row">
              <label className="mform-label"><span>Número de anuncios</span></label>
              <div className="mform-field">
                <input type="number" className="mform-input" defaultValue={5} />
              </div>
            </div>
          </>
        )}

        <div style={{ borderTop: '1px solid #e6e6e6', margin: '16px 0' }} />

        {/* Archivos y subida */}
        <div className="mform-section-row" style={{ marginTop: 6 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('files')} aria-expanded={!sectionsCollapsed.files}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.files ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Archivos y subida</h3>
          </button>
        </div>

        {!sectionsCollapsed.files && (
          <div className="mform-row">
            <label className="mform-label"><span>Tamaño máximo para archivos cargados por usuarios</span></label>
            <div className="mform-field">
              <select className="mform-select"><option>Sitio límite de subida (1 GB)</option></select>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid #e6e6e6', margin: '16px 0' }} />

        {/* Rastreo de finalización */}
        <div className="mform-section-row" style={{ marginTop: 6 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('completion')} aria-expanded={!sectionsCollapsed.completion}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.completion ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Rastreo de finalización</h3>
          </button>
        </div>

        {!sectionsCollapsed.completion && (
          <div className="mform-row">
            <label className="mform-label"><span>Habilitar seguimiento del grado de finalización</span></label>
            <div className="mform-field">
              <select className="mform-select"><option>Sí</option><option>No</option></select>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid #e6e6e6', margin: '16px 0' }} />

        {/* Grupos */}
        <div className="mform-section-row" style={{ marginTop: 6 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('groups')} aria-expanded={!sectionsCollapsed.groups}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.groups ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Grupos</h3>
          </button>
        </div>

        {!sectionsCollapsed.groups && (
          <>
            <div className="mform-row">
              <label className="mform-label"><span>Modo de grupo</span></label>
              <div className="mform-field">
                <select className="mform-select"><option>No hay grupos</option></select>
              </div>
            </div>

            <div className="mform-row">
              <label className="mform-label"><span>Forzar el modo de grupo</span></label>
              <div className="mform-field">
                <select className="mform-select"><option>No</option><option>Sí</option></select>
              </div>
            </div>
          </>
        )}

        <div style={{ borderTop: '1px solid #e6e6e6', margin: '16px 0' }} />

        {/* Marcas */}
        <div className="mform-section-row" style={{ marginTop: 6 }}>
            <button type="button" className="mform-section-toggle" onClick={() => toggleSection('tags')} aria-expanded={!sectionsCollapsed.tags}>
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.tags ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <h3 className="section-title">Marcas</h3>
          </button>
        </div>

        {!sectionsCollapsed.tags && (
          <div className="mform-row">
            <label className="mform-label"><span>Marcas</span></label>
            <div className="mform-field">
              <div style={{ color: '#2e8b35', marginBottom: 6 }}>Administrar marcas estándar</div>
              <input type="text" className="mform-input" placeholder="Introduzca etiquetas..." />
            </div>
          </div>
        )}

        {/* Divider between Marcas and Actions */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '16px 0' }} />

        {/* Actions */}
        <div className="mform-row" style={{ marginTop: 24 }}>
          <div className="mform-label" />
          <div className="mform-field">
            <div className="mform-actions">
              <button type="submit" className="btn-primary" style={{ background: 'var(--moodle-green)', borderColor: 'var(--moodle-green)' }}>Guardar y volver</button>
              <button type="button" className="btn-primary" onClick={handleSave} style={{ background: 'var(--moodle-green)', borderColor: 'var(--moodle-green)' }}>Guardar cambios y mostrar</button>
              <button type="button" className="btn-secondary" onClick={() => navigate('/courses/manage')}>Cancelar</button>
            </div>
          </div>
        </div>

        <div className="fdescription required" style={{ marginTop: 12 }}>
          <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} /> Requerido
        </div>
      </form>
    </div>
  );
}
