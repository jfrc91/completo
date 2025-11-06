import React, { useEffect, useState } from "react";
import { Container, CircularProgress, Alert, Dialog, DialogTitle, DialogContent } from "@mui/material";
import { FaEye, FaCog, FaGripLines, FaSearch } from "react-icons/fa";
import { coursesService } from "../services/coursesService";

export default function CoursesView() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrolledUsers, setEnrolledUsers] = useState([]);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [coursesInCategory, setCoursesInCategory] = useState([]);
  const [loadingCategoryCourses, setLoadingCategoryCourses] = useState(false);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const res = await coursesService.getCategories();
        const cats = res.items || res.categories || [];
        setCategories(cats);
        if (cats.length > 0) setSelectedCategory((prev) => prev || cats[0].id);
      } catch (e) {
        setError("No se pudieron cargar las categorías");
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  useEffect(() => {
    const load = async () => {
      if (!selectedCategory) {
        setCoursesInCategory([]);
        return;
      }
      setLoadingCategoryCourses(true);
      try {
        const res = await coursesService.getCoursesByField("category", selectedCategory);
        const list = res.items || res.courses || res || [];
        setCoursesInCategory(list);
      } catch (e) {
        setCoursesInCategory([]);
      } finally {
        setLoadingCategoryCourses(false);
      }
    };
    load();
  }, [selectedCategory]);

  const handleShowEnrolled = async (course) => {
    try {
      setSelectedCourse(course);
      const data = await coursesService.getEnrolledUsers(course.id);
      setEnrolledUsers(data.items || data.users || []);
    } catch (e) {
      setEnrolledUsers([]);
    }
  };

  const getCategoryCount = (cat) => {
    return (
      cat.coursecount || cat.count || cat.numcourses || cat.numbercourses || (cat.courses && cat.courses.length) || cat.coursescount || "-"
    );
  };

  const filteredCategories = categories.filter((cat) => {
    if (!searchValue) return true;
    const name = (cat.name || cat.fullname || cat.text || "").toLowerCase();
    return name.includes(searchValue.toLowerCase());
  });

  return (
    <Container maxWidth="lg" sx={{ mt: 0, pt: 0 }}>
      <div className="courses-manage-top" style={{ marginBottom: 12 }}>
        <select
          className="moodle-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">-- Todas las categorías --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name || cat.text || cat.fullname}</option>
          ))}
        </select>

        <div className="search-wrapper">
          <input
            className="moodle-search-input"
            placeholder="Buscar cursos"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button className="moodle-search-btn" title="Buscar">
            <FaSearch />
          </button>
        </div>
      </div>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <>
          <div className="manage-two-col">
            <div className="left-panel">
              <div className="panel-title">Categorías de curso</div>
              <div className="panel-body categories-panel">
                {filteredCategories.length === 0 ? (
                  <div className="courses-empty">No hay categorías en esta vista</div>
                ) : (
                  filteredCategories.map((cat) => (
                    <div
                      className={`courses-row category-row ${String(cat.id) === String(selectedCategory) ? 'selected' : ''}`}
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="row-left">
                        <input type="checkbox" onClick={(e) => e.stopPropagation()} />
                        <a className="course-link" href={`#/courses?category=${cat.id}`}>{cat.name || cat.fullname || cat.text}</a>
                      </div>
                      <div className="row-right">
                        <span className="course-count">{getCategoryCount(cat)}</span>
                        <button className="icon-btn" title="Ver" onClick={(e) => { e.stopPropagation(); handleShowEnrolled(cat); }}><FaEye /></button>
                        <button className="icon-btn" title="Editar"><FaCog /></button>
                        <button className="icon-grip" title="Mover"><FaGripLines /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="right-panel left-panel">
              <div className="panel-title">{categories.find(c => String(c.id) === String(selectedCategory))?.name || 'Cursos'}</div>
              <div className="panel-body courses-panel">
                {loadingCategoryCourses ? (
                  <div>Loading...</div>
                ) : coursesInCategory.length === 0 ? (
                  <div className="courses-empty">No hay cursos en esta categoría</div>
                  ) : (
                  coursesInCategory.map((course) => (
                    <div className="courses-row course-row" key={course.id}>
                      <div className="row-left">
                        <button className="drag-handle" title="Mover"><FaGripLines /></button>
                        <input type="checkbox" />
                        <a className="course-link" href={`#/course/${course.id}`}>{course.fullname || course.displayname || course.idnumber || course.shortname}</a>
                      </div>
                      <div className="row-right">
                        <div className="course-shortname">{course.idnumber || ''}</div>
                        <button className="icon-btn" title="Editar"><FaCog /></button>
                        <button className="icon-btn" title="Ver" onClick={(e) => { e.stopPropagation(); handleShowEnrolled(course); }}><FaEye /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}

      <Dialog open={!!selectedCourse} onClose={() => setSelectedCourse(null)}>
        <DialogTitle>
          Usuarios matriculados en: {selectedCourse?.fullname}
        </DialogTitle>
        <DialogContent>
          {enrolledUsers.length === 0 ? (
            <div style={{ padding: 8 }}>No hay usuarios matriculados</div>
          ) : (
            <ul>
              {enrolledUsers.map((u) => (
                <li key={u.id}>{u.firstname} {u.lastname} — {u.email}</li>
              ))}
            </ul>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
}
