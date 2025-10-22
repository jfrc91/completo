import api from "../api/apiClientUsers";

// Buscar usuarios con query y paginación + filtro deleted
export const getUsers = async (q = "", page = 1, perPage = 10, deleted = 0) => {
  const res = await api.get("/api/core_user_get_users", {
    params: { q, page, per_page: perPage, deleted },
  });
  return res.data;
};

// Buscar usuarios por campo (ejemplo: email o username)
export const getUsersByField = async (field, values) => {
  const res = await api.get("/api/core_user_get_users_by_field", {
    params: { field, values }, // values puede ser string o array
  });
  return res.data;
};

// Obtener un usuario por ID (helper)
// Moodle no soporta búsqueda por campo 'id', así que hacemos búsqueda general y filtramos
export const getUserById = async (id) => {
  console.log('getUserById llamado con id:', id);
  
  try {
    // Intentar buscar usando username, email o hacer búsqueda amplia
    // La mejor opción es buscar todos y filtrar localmente
    const raw = await getUsers("", 1, 1000, 0); // obtener muchos usuarios
    console.log('Respuesta raw de getUsers:', raw);
    
    // Normalizar la lista
    const list = Array.isArray(raw)
      ? raw
      : raw?.users || raw?.items || raw?.data || raw?.result || [];
    
    console.log('Lista normalizada:', list);
    
    // Buscar el usuario por ID
    const user = Array.isArray(list) 
      ? list.find(u => u.id == id || u.userid == id) 
      : null;
    
    console.log('Usuario encontrado:', user);
    return user || null;
  } catch (error) {
    console.error('Error en getUserById:', error);
    throw error;
  }
};

// Crear nuevo usuario
export const createUser = async (user) => {
  const res = await api.post("/api/core_user_create_users", { users: [user] });
  return res.data;
};

// Actualizar usuario existente
export const updateUser = async (user) => {
  const res = await api.put("/api/core_user_update_users", { users: [user] });
  return res.data;
};

// Eliminar usuario(s)
export const deleteUsers = async (ids) => {
  const res = await api.delete("/api/core_user_delete_users", {
    data: { userids: ids },
  });
  return res.data;
};

// Restaurar usuarios eliminados (deleted = 0)
export const undeleteUsers = async (userids = []) => {
  const res = await api.patch("/api/core_user_undelete_users", { userids });
  return res.data;
};

