import React, { useMemo, useState, useRef } from "react";
import { FaQuestionCircle, FaExclamationCircle, FaEye, FaEyeSlash } from "react-icons/fa";
import { createUser, updateUser } from "../services/usersService";
import AttoToolbar from "../components/AttoToolbar/AttoToolbar";
import "../styles/moodle-theme.css";

export default function UserForm({ user = null, onSuccess, onCancel }) {
  const isEdit = Boolean(user);
  const [collapsedAll, setCollapsedAll] = useState(true);
  const [sectionsCollapsed, setSectionsCollapsed] = useState({
    general: false,
    imagen: false,
    nombres: true,
    intereses: true,
    opcional: true,
    profesional: true,
    otros: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(
    user ? {
      id: user.id,
      username: user.username || "",
      auth: user.auth || "manual",
      suspended: Boolean(user.suspended),
      createpassword: false,
      forcepasswordchange: Boolean(user.forcepasswordchange),
      password: "",
      firstname: user.firstname || "",
      lastname: user.lastname || "",
      email: user.email || "",
      maildisplay: user.maildisplay ?? 2,
      city: user.city || "",
      country: user.country || "",
      timezone: user.timezone || "99",
      lang: user.lang || "es",
      description: user.description || "",
      deleteImage: false,
      imageDescription: user.imageDescription || "",
      firstnamephonetic: user.firstnamephonetic || "",
      lastnamephonetic: user.lastnamephonetic || "",
      middlename: user.middlename || "",
      alternatename: user.alternatename || "",
      interests: user.interests || "",
      idnumber: user.idnumber || "",
      institution: user.institution || "",
      department: user.department || "",
      phone1: user.phone1 || "",
      phone2: user.phone2 || "",
      address: user.address || "",
      profession: user.profession || "",
      professional_experience: user.professional_experience || "",
      about_me: user.about_me || "",
    } : {
      username: "",
      auth: "manual",
      suspended: false,
      createpassword: false,
      forcepasswordchange: false,
      password: "",
      firstname: "",
      lastname: "",
      email: "",
      maildisplay: 2,
      city: "",
      country: "",
      timezone: "99",
      lang: "es",
      description: "",
      deleteImage: false,
      imageDescription: "",
      firstnamephonetic: "",
      lastnamephonetic: "",
      middlename: "",
      alternatename: "",
      interests: "",
      idnumber: "",
      institution: "",
      department: "",
      phone1: "",
      phone2: "",
      address: "",
      profession: "",
      professional_experience: "",
      about_me: "",
    }
  );
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [interestsInput, setInterestsInput] = useState("");
  const [interestsTags, setInterestsTags] = useState([]);
  const interestsInputRef = useRef(null);

  const requiredInvalid = useMemo(() => {
    const errs = {};
    if (!formData.username?.trim()) errs.username = true;
    if (!formData.firstname?.trim()) errs.firstname = true;
    if (!formData.lastname?.trim()) errs.lastname = true;
    if (!formData.email?.trim()) errs.email = true;
    if (!isEdit && !formData.createpassword && !formData.password?.trim()) errs.password = true;
    return errs;
  }, [formData, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const hasErrors = Object.keys(requiredInvalid).length > 0;
    if (hasErrors) {
      setError("Por favor complete los campos requeridos.");
      return;
    }

    try {
      const payload = { ...formData };
      // Moodle acepta 0/1; enviamos booleanos o enteros según corresponda
      payload.suspended = formData.suspended ? 1 : 0;
      payload.createpassword = formData.createpassword ? 1 : 0;
      payload.forcepasswordchange = formData.forcepasswordchange ? 1 : 0;
      if (formData.createpassword) {
        delete payload.password;
      }

      if (isEdit) {
        await updateUser(payload);
        setSuccess("Usuario actualizado correctamente");
      } else {
        await createUser(payload);
        setSuccess("Usuario creado correctamente");
        setFormData({
          username: "",
          auth: "manual",
          suspended: false,
          createpassword: false,
          forcepasswordchange: false,
          password: "",
          firstname: "",
          lastname: "",
          email: "",
          maildisplay: 2,
          city: "",
          country: "CO",
        });
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      setError("Error al guardar el usuario");
    }
  };

  const toggleSection = (key) => setSectionsCollapsed((s) => ({ ...s, [key]: !s[key] }));
  const toggleAll = () => {
    const next = !collapsedAll;
    setCollapsedAll(next);
    setSectionsCollapsed((prev) => Object.keys(prev).reduce((acc, k) => ({ ...acc, [k]: next }), {}));
  };

  return (
    <div className="moodle-userform user-form">
      {isEdit && (
        <div className="mform-user-title" style={{ paddingLeft: 0, paddingRight: 0}}>
          <h2 style={{ fontSize: 30}}>{formData.firstname} {formData.lastname}</h2>
        </div>
      )}
      <div className="mform-topbar" style={{paddingLeft: 0, paddingRight: 0, paddingBottom: 0}}>
        <div className="mform-topbar-right">
          <button style={{ paddingRight: 0 }} type="button" className="link-btn" onClick={toggleAll}>
            {collapsedAll ? "Expandir todo" : "Colapsar todo"}
          </button>
        </div>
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
            <span className="section-title">General</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mform-body" autoComplete="off" style={{paddingLeft: 0, paddingRight: 0, paddingTop: 0}}>
        {!sectionsCollapsed.general && (
          <div className="section-content">
          <>
          <div className="mform-row">
            <label className="mform-label">
              <span>Nombre de usuario</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ingrese el nombre de usuario asignado." role="img" aria-label="Ayuda sobre nombre de usuario" size={16} />
                </span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={`mform-input ${requiredInvalid.username ? "invalid" : ""}`}
                  disabled={isEdit}
                  style={{ width: 218, height: 36.5 }}
                />
              </div>
            </div>
          </div>

          {/* Método de identificación (auth) */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Escoger un método de identificación:</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Seleccione el método de autenticación del usuario." role="img" aria-label="Seleccione el método de autenticación del usuario." size={16} />
                </span>
                <div className="select-wrap form-inline bulk-caret">
                  <select
                    name="auth"
                    value={formData.auth}
                    onChange={handleChange}
                    className="mform-select"
                    style={{ width: 379.767, height: 36.5, borderRadius: 12 }}
                  >
                    <optgroup label="Habilitado">
                      <option value="email">Identificación basada en Email</option>
                      <option value="manual">Cuentas manuales</option>
                      <option value="nologin">No hay sesión</option>
                      <option value="oidc">Conexión OpenID</option>
                    </optgroup>
                    <optgroup label="Deshabilitado">
                      <option value="cas">Usar un servidor CAS (SSO)</option>
                      <option value="db">Usar una base de datos externa</option>
                      <option value="ldap">Usar un servidor LDAP</option>
                      <option value="lti">LTI</option>
                      <option value="mnet">Identificación de la Red Moodle ('Moodle Network')</option>
                      <option value="none">Sin identificación</option>
                      <option value="oauth2">OAuth 2</option>
                      <option value="shibboleth">Shibboleth</option>
                      <option value="webservice">Identificación de Servicios Web ('Web Services')</option>
                    </optgroup>
                  </select>
                </div>
              </div>
              <div className="mform-check">
                <label className="checkbox" onClick={(e) => {
                  if (e.target !== e.currentTarget.querySelector('input[type="checkbox"]')) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}>
                  <div className="field-with-icons">
                    <span className="field-icons" aria-hidden="true"></span>
                    <input type="checkbox" name="suspended" checked={!!formData.suspended} onChange={handleChange} />
                    <span>Cuenta suspendida</span>
                    <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Suspender una cuenta evita que el usuario inicie sesión pero conserva su información." role="img" aria-label="Ayuda sobre cuenta suspendida" size={16} style={{marginLeft: 6}} />
                  </div>
                  
                </label>
              </div>
              <div className="mform-check">
                <label className="checkbox" onClick={(e) => {
                  if (e.target !== e.currentTarget.querySelector('input[type="checkbox"]')) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}>
                  <div className="field-with-icons">
                    <span className="field-icons" aria-hidden="true"></span>
                    <input
                      type="checkbox"
                      name="createpassword"
                      checked={!!formData.createpassword}
                      onChange={(e) => {
                        handleChange(e);
                        if (e.target.checked) {
                          setFormData((prev) => ({ ...prev, forcepasswordchange: false }));
                        }
                      }}
                    />
                    <span>Generar contraseña y notificar al usuario</span>
                  </div>
                  
                </label>
              </div>
              <div className="mform-hint field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <span>
                  La contraseña debería tener al menos 8 carácter(es), al menos 1 dígito(s), al menos 1 minúscula(s), al menos 1 mayúscula(s), al menos 1 carácter(es) especial(es) como *, -, o #
                </span>
              </div>
            </div>
          </div>

          {/* Nueva contraseña */}
          {!isEdit && (
            <div className="mform-row">
              <label className="mform-label">
                <span>Nueva contraseña</span>
              </label>
              <div className="mform-field password-field">
                <div className="password-input-row">
                  <div className="field-with-icons">
                    <span className="field-icons">
                      <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Defina o revele la contraseña del usuario." role="img" aria-label="Ayuda sobre la contraseña" size={16} />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`mform-input ${requiredInvalid.password ? "invalid" : ""}`}
                      placeholder="Haz click para insertar texto"
                      disabled={!!formData.createpassword}
                    />
                  </div>
                  <button
                    type="button"
                    className="icon-btn eye"
                    onClick={() => setShowPassword((v) => !v)}
                    disabled={!!formData.createpassword}
                    aria-label={showPassword ? "Ocultar contraseña" : "Revelar contraseña"}
                    title={showPassword ? "Ocultar" : "Revelar"}
                  >
                    <i className="icon fa fa-eye fa-fw" title={showPassword ? "Ocultar" : "Revelar"} aria-label={showPassword ? "Ocultar" : "Revelar"}></i>
                  </button>
                </div>
                <div className="mform-check">
                  <label className="checkbox" onClick={(e) => {
                    if (e.target !== e.currentTarget.querySelector('input[type="checkbox"]')) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}>
                    <div className="field-with-icons">
                      <span className="field-icons" aria-hidden="true"></span>
                      <input
                        type="checkbox"
                        name="forcepasswordchange"
                        checked={!!formData.forcepasswordchange}
                        onChange={handleChange}
                        disabled={!!formData.createpassword}
                      />
                      <span>Forzar cambio de contraseña</span>
                      <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Obligar al usuario a cambiar su contraseña en el próximo inicio de sesión." role="img" aria-label="Ayuda sobre forzar cambio de contraseña" size={16} style={{marginLeft: 6}} />
                    </div>
                    
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Nombre */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Nombre</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                </span>
                <input
                  type="text"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleChange}
                  className={`mform-input ${requiredInvalid.firstname ? "invalid" : ""}`}
                />
              </div>
            </div>
          </div>

          {/* Apellido(s) */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Apellido(s)</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                </span>
                <input
                  type="text"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                  className={`mform-input ${requiredInvalid.lastname ? "invalid" : ""}`}
                />
              </div>
            </div>
          </div>

          {/* Dirección de correo */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Dirección de correo</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} />
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`mform-input ${requiredInvalid.email ? "invalid" : ""}`}
                />
              </div>
            </div>
          </div>

          {/* Visibilidad del correo electrónico */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Visibilidad del correo electrónico</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Controla quién puede ver la dirección de correo." role="img" aria-label="Controla quién puede ver la dirección de correo." size={16} />
                </span>
                <div className="select-wrap form-inline bulk-caret">
                  <select
                    name="maildisplay"
                    value={formData.maildisplay}
                    onChange={handleChange}
                    className="mform-select custom-select"
                    style={{ width: 310.367, height: 36.5, borderRadius: 12 }}
                  >
                    <option value={0}>Oculto</option>
                    <option value={1}>Visible para todos</option>
                    <option value={2}>Visible para los participantes en el curso</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* ID perfil MoodleNet */}
          <div className="mform-row">
            <label className="mform-label">
              <span>ID perfil MoodleNet</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ingrese el identificador de su perfil en MoodleNet (opcional)." role="img" aria-label="Ayuda sobre ID perfil MoodleNet" size={16} />
                </span>
                <input
                  type="text"
                  name="moodlenetprofileid"
                  value={formData.moodlenetprofileid || ""}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: 308, height: 36.5 }}
                />
              </div>
            </div>
          </div>

          {/* Ciudad/Pueblo */}
          <div className="mform-row">
            <label className="mform-label"><span>Ciudad</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className="mform-input" />
              </div>
            </div>
          </div>

          {/* País */}
          <div className="mform-row">
            <label className="mform-label"><span>Seleccione su país</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <div className="select-wrap form-inline bulk-caret">
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="mform-select custom-select"
                    style={{ width: 343.133, height: 36.5, borderRadius: 12 }}
                  >
                    <option value="">Seleccione su país...</option>
                    <option value="AF">Afganistán</option>
                    <option value="AL">Albania</option>
                    <option value="DE">Alemania</option>
                    <option value="AD">Andorra</option>
                    <option value="AO">Angola</option>
                    <option value="AI">Anguila</option>
                    <option value="AQ">Antártida</option>
                    <option value="AG">Antigua y Barbuda</option>
                    <option value="SA">Arabia Saudita</option>
                    <option value="DZ">Argelia</option>
                    <option value="AR">Argentina</option>
                    <option value="AM">Armenia</option>
                    <option value="AW">Aruba</option>
                    <option value="AU">Australia</option>
                    <option value="AT">Austria</option>
                    <option value="AZ">Azerbaiyán</option>
                    <option value="BS">Bahamas</option>
                    <option value="BH">Bahrein</option>
                    <option value="BD">Bangladesh</option>
                    <option value="BB">Barbados</option>
                    <option value="BE">Bélgica</option>
                    <option value="BZ">Belice</option>
                    <option value="BJ">Benin</option>
                    <option value="BM">Bermuda</option>
                    <option value="BY">Bielorrusia</option>
                    <option value="BO">Bolivia (Estado Plurinacional de)</option>
                    <option value="BQ">Bonaire, San Eustaquio y Saba</option>
                    <option value="BA">Bosnia y Herzegovina</option>
                    <option value="BW">Botswana</option>
                    <option value="BR">Brasil</option>
                    <option value="BN">Brunei Darussalam</option>
                    <option value="BG">Bulgaria</option>
                    <option value="BF">Burkina Faso</option>
                    <option value="BI">Burundi</option>
                    <option value="BT">Bután</option>
                    <option value="CV">Cabo Verde</option>
                    <option value="KH">Camboya</option>
                    <option value="CM">Camerún</option>
                    <option value="CA">Canadá</option>
                    <option value="TD">Chad</option>
                    <option value="CL">Chile</option>
                    <option value="CN">China</option>
                    <option value="CY">Chipre</option>
                    <option value="CO">Colombia</option>
                    <option value="KM">Comoras</option>
                    <option value="CG">Congo</option>
                    <option value="CD">Congo (República Democrática del)</option>
                    <option value="KR">Corea (República de)</option>
                    <option value="KP">Corea (República Popular Democrática de)</option>
                    <option value="CI">Costa de Marfil</option>
                    <option value="CR">Costa Rica</option>
                    <option value="HR">Croacia</option>
                    <option value="CU">Cuba</option>
                    <option value="CW">Curazao</option>
                    <option value="DK">Dinamarca</option>
                    <option value="DJ">Djibouti</option>
                    <option value="DM">Dominica</option>
                    <option value="EC">Ecuador</option>
                    <option value="EG">Egipto</option>
                    <option value="SV">El Salvador</option>
                    <option value="VA">El Vaticano</option>
                    <option value="AE">Emiratos Árabes Unidos</option>
                    <option value="ER">Eritrea</option>
                    <option value="SK">Eslovaquia</option>
                    <option value="SI">Eslovenia</option>
                    <option value="ES">España</option>
                    <option value="US">Estados Unidos</option>
                    <option value="EE">Estonia</option>
                    <option value="ET">Etiopía</option>
                    <option value="RU">Federación Rusa</option>
                    <option value="FJ">Fiji</option>
                    <option value="PH">Filipinas</option>
                    <option value="FI">Finlandia</option>
                    <option value="FR">Francia</option>
                    <option value="GA">Gabón</option>
                    <option value="GM">Gambia</option>
                    <option value="GE">Georgia</option>
                    <option value="GS">Georgia del Sur y Las Islas Sandwich del Sur</option>
                    <option value="GH">Ghana</option>
                    <option value="GI">Gibraltar</option>
                    <option value="GD">Granada</option>
                    <option value="GR">Grecia</option>
                    <option value="GL">Groenlandia</option>
                    <option value="GP">Guadalupe</option>
                    <option value="GU">Guam</option>
                    <option value="GT">Guatemala</option>
                    <option value="GG">Guernsey</option>
                    <option value="GN">Guinea</option>
                    <option value="GQ">Guinea Ecuatorial</option>
                    <option value="GW">Guinea-Bissau</option>
                    <option value="GY">Guyana</option>
                    <option value="GF">Guyana Francesa</option>
                    <option value="HT">Haití</option>
                    <option value="NL">Holanda</option>
                    <option value="HN">Honduras</option>
                    <option value="HK">Hong Kong</option>
                    <option value="HU">Hungría</option>
                    <option value="IN">India</option>
                    <option value="ID">Indonesia</option>
                    <option value="IQ">Irak</option>
                    <option value="IR">Irán (República Islámica de)</option>
                    <option value="IE">Irlanda</option>
                    <option value="IM">Isla de Man</option>
                    <option value="HM">Isla Heard e Islas  McDonald</option>
                    <option value="IS">Islandia</option>
                    <option value="AX">Islas Åland</option>
                    <option value="BV">Islas Bouvet</option>
                    <option value="KY">Islas Caimán</option>
                    <option value="CC">Islas Cocos</option>
                    <option value="CK">Islas Cook</option>
                    <option value="CX">Islas de Navidad</option>
                    <option value="FO">Islas Faroe</option>
                    <option value="FK">Islas Malvinas</option>
                    <option value="MP">Islas Marianas del Norte</option>
                    <option value="MH">Islas Marshall</option>
                    <option value="NF">Islas Norfolk</option>
                    <option value="SB">Islas Salomón</option>
                    <option value="SJ">Islas Svalbard y Jan Mayen</option>
                    <option value="TC">Islas Turcas y Caicos</option>
                    <option value="VI">Islas Vírgenes (Americanas)</option>
                    <option value="VG">Islas Vírgenes (Británicas)</option>
                    <option value="WF">Islas Wallis y Futuna</option>
                    <option value="IL">Israel</option>
                    <option value="IT">Italia</option>
                    <option value="JM">Jamaica</option>
                    <option value="JP">Japón</option>
                    <option value="JE">Jersey</option>
                    <option value="JO">Jordania</option>
                    <option value="KZ">Kazajstán</option>
                    <option value="KE">Kenia</option>
                    <option value="KG">Kirguistán</option>
                    <option value="KI">Kiribati</option>
                    <option value="KW">Kuwait</option>
                    <option value="LA">Laos</option>
                    <option value="LV">Latvia</option>
                    <option value="LS">Lesotho</option>
                    <option value="LB">Líbano</option>
                    <option value="LR">Liberia</option>
                    <option value="LY">Libia</option>
                    <option value="LI">Liechtenstein</option>
                    <option value="LT">Lituania</option>
                    <option value="LU">Luxemburgo</option>
                    <option value="MO">Macao</option>
                    <option value="MK">Macedonia del Norte</option>
                    <option value="MG">Madagascar</option>
                    <option value="MY">Malasia</option>
                    <option value="MW">Malawi</option>
                    <option value="MV">Maldivas</option>
                    <option value="ML">Mali</option>
                    <option value="MT">Malta</option>
                    <option value="MA">Marruecos</option>
                    <option value="MQ">Martinica</option>
                    <option value="MU">Mauricio</option>
                    <option value="MR">Mauritania</option>
                    <option value="YT">Mayotte</option>
                    <option value="MX">México</option>
                    <option value="FM">Micronesia ( Estados Federados de)</option>
                    <option value="MD">Moldavia (República de Moldavia)</option>
                    <option value="MC">Mónaco</option>
                    <option value="MN">Mongolia</option>
                    <option value="ME">Montenegro</option>
                    <option value="MS">Montserrat</option>
                    <option value="MZ">Mozambique</option>
                    <option value="MM">Myanmar</option>
                    <option value="NA">Namibia</option>
                    <option value="NR">Naurú</option>
                    <option value="NP">Nepal</option>
                    <option value="NI">Nicaragua</option>
                    <option value="NE">Níger</option>
                    <option value="NG">Nigeria</option>
                    <option value="NU">Niue</option>
                    <option value="NO">Noruega</option>
                    <option value="NC">Nueva Caledonia</option>
                    <option value="NZ">Nueva Zelandia</option>
                    <option value="OM">Omán</option>
                    <option value="PK">Pakistán</option>
                    <option value="PW">Palau</option>
                    <option value="PS">Palestina, Estado de</option>
                    <option value="PA">Panamá</option>
                    <option value="PG">Papúa Nueva Guinea</option>
                    <option value="PY">Paraguay</option>
                    <option value="PE">Perú</option>
                    <option value="PN">Pitcairn</option>
                    <option value="PF">Polinesia Francesa</option>
                    <option value="PL">Polonia</option>
                    <option value="PT">Portugal</option>
                    <option value="PR">Puerto Rico</option>
                    <option value="QA">Qatar</option>
                    <option value="GB">Reino Unido</option>
                    <option value="CF">República Centroafricana</option>
                    <option value="CZ">República Checa</option>
                    <option value="DO">República Dominicana</option>
                    <option value="RE">Reunión</option>
                    <option value="RW">Ruanda</option>
                    <option value="RO">Rumania</option>
                    <option value="EH">Sahara Occidental</option>
                    <option value="BL">Saint Barthélemy</option>
                    <option value="WS">Samoa</option>
                    <option value="AS">Samoa Americana</option>
                    <option value="KN">San Cristóbal y Nevis</option>
                    <option value="SM">San Marino</option>
                    <option value="SX">San Martín (Parte Holandesa)</option>
                    <option value="MF">San Martín (zona Francesa)</option>
                    <option value="PM">San Pedro y Miquelon</option>
                    <option value="VC">San Vincente y Las Granadinas</option>
                    <option value="SH">Santa Elena, Ascensión y Tristán de Acuña</option>
                    <option value="LC">Santa Lucía</option>
                    <option value="ST">Santo Tomé y Príncipe</option>
                    <option value="SN">Senegal</option>
                    <option value="RS">Serbia</option>
                    <option value="SC">Seychelles</option>
                    <option value="SL">Sierra Leonea</option>
                    <option value="SG">Singapur</option>
                    <option value="SY">Siria</option>
                    <option value="SO">Somalía</option>
                    <option value="LK">Sri Lanka</option>
                    <option value="ZA">Sudáfrica</option>
                    <option value="SD">Sudán</option>
                    <option value="SS">Sudán del Sur</option>
                    <option value="SE">Suecia</option>
                    <option value="CH">Suiza</option>
                    <option value="SR">Surinam</option>
                    <option value="SZ">Swazilandia</option>
                    <option value="TH">Tailandia</option>
                    <option value="TW">Taiwán</option>
                    <option value="TZ">Tanzania, República Unida de</option>
                    <option value="TJ">Tayikistán</option>
                    <option value="IO">Territorio Británico del Océano Índico</option>
                    <option value="TF">Territorios Franceses del Sur</option>
                    <option value="TL">Timor-Leste</option>
                    <option value="TG">Togo</option>
                    <option value="TK">Tokelau</option>
                    <option value="TO">Tonga</option>
                    <option value="TT">Trinidad y Tobago</option>
                    <option value="TN">Túnez</option>
                    <option value="TM">Turkmenistán</option>
                    <option value="TR">Turquía</option>
                    <option value="TV">Tuvalu</option>
                    <option value="UA">Ucrania</option>
                    <option value="UG">Uganda</option>
                    <option value="UM">United States Minor Outlying Islands</option>
                    <option value="UY">Uruguay</option>
                    <option value="UZ">Uzbekistan</option>
                    <option value="VU">Vanuatu</option>
                    <option value="VE">Venezuela (República Bolivariana de)</option>
                    <option value="VN">Vietnam</option>
                    <option value="YE">Yemen</option>
                    <option value="ZM">Zambia</option>
                    <option value="ZW">Zimbawe</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Zona horaria */}
          <div className="mform-row">
            <label className="mform-label"><span>Zona horaria</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <div className="select-wrap form-inline bulk-caret">
                  <select
                    name="timezone"
                    value={formData.timezone}
                    onChange={handleChange}
                    className="mform-select custom-select"
                    style={{ width: 329.817, height: 36.5, borderRadius: 12 }}
                  >
                    <option value="Africa/Abidjan">África/Abidján</option>
                    <option value="Africa/Accra">África/Accra</option>
                    <option value="Africa/Addis_Ababa">África/Addis_Abeba</option>
                    <option value="Africa/Algiers">África/Argelia</option>
                    <option value="Africa/Asmara">África/Asmara</option>
                    <option value="Africa/Bamako">África/Bamako</option>
                    <option value="Africa/Bangui">África/Bangui</option>
                    <option value="Africa/Banjul">África/Banjul</option>
                    <option value="Africa/Bissau">África/Bissau</option>
                    <option value="Africa/Blantyre">África/Blantyre</option>
                    <option value="Africa/Brazzaville">África/Brazzaville</option>
                    <option value="Africa/Bujumbura">África/Bujumbura</option>
                    <option value="Africa/Cairo">África/Cairo</option>
                    <option value="Africa/Casablanca">África/Casablanca</option>
                    <option value="Africa/Ceuta">África/Ceuta</option>
                    <option value="Africa/Conakry">África/Conakry</option>
                    <option value="Africa/Dakar">África/Dakar</option>
                    <option value="Africa/Dar_es_Salaam">África/Dar_es_Salaam</option>
                    <option value="Africa/Djibouti">África/Djibouti</option>
                    <option value="Africa/Douala">África/Douala</option>
                    <option value="Africa/El_Aaiun">África/El_Aaiún</option>
                    <option value="Africa/Freetown">África/Freetown</option>
                    <option value="Africa/Gaborone">África/Gaborone</option>
                    <option value="Africa/Harare">África/Harare</option>
                    <option value="Africa/Johannesburg">África/Johannesburg</option>
                    <option value="Africa/Juba">África/Juba</option>
                    <option value="Africa/Kampala">África/Kampala</option>
                    <option value="Africa/Khartoum">África/Khartoum</option>
                    <option value="Africa/Kigali">África/Kigali</option>
                    <option value="Africa/Kinshasa">África/Kinshasa</option>
                    <option value="Africa/Lagos">África/Lagos</option>
                    <option value="Africa/Libreville">África/Libreville</option>
                    <option value="Africa/Lome">África/Lome</option>
                    <option value="Africa/Luanda">África/Luanda</option>
                    <option value="Africa/Lubumbashi">África/Lubumbashi</option>
                    <option value="Africa/Lusaka">África/Lusaka</option>
                    <option value="Africa/Malabo">África/Malabo</option>
                    <option value="Africa/Maputo">África/Maputo</option>
                    <option value="Africa/Maseru">África/Maseru</option>
                    <option value="Africa/Mbabane">África/Mbabane</option>
                    <option value="Africa/Mogadishu">África/Mogadiscio</option>
                    <option value="Africa/Monrovia">África/Monrovia</option>
                    <option value="Africa/Nairobi">África/Nairobi</option>
                    <option value="Africa/Ndjamena">África/Ndjamena</option>
                    <option value="Africa/Niamey">África/Niamey</option>
                    <option value="Africa/Nouakchott">África/Nouakchott</option>
                    <option value="Africa/Ouagadougou">África/Ouagadougou</option>
                    <option value="Africa/Porto-Novo">África/Porto-Novo</option>
                    <option value="Africa/Sao_Tome">África/Sao_Tome</option>
                    <option value="Africa/Tripoli">África/Trípoli</option>
                    <option value="Africa/Tunis">África/Tunez</option>
                    <option value="Africa/Windhoek">África/Windhoek</option>
                    <option value="America/Adak">América/Adak</option>
                    <option value="America/Anchorage">América/Anchorage</option>
                    <option value="America/Anguilla">América/Anguilla</option>
                    <option value="America/Antigua">América/Antigua</option>
                    <option value="America/Araguaina">América/Araguaina</option>
                    <option value="America/Argentina/Buenos_Aires">América/Argentina/Buenos_Aires</option>
                    <option value="America/Argentina/Catamarca">América/Argentina/Catamarca</option>
                    <option value="America/Argentina/Cordoba">América/Argentina/Córdoba</option>
                    <option value="America/Argentina/Jujuy">América/Argentina/Jujuy</option>
                    <option value="America/Argentina/La_Rioja">América/Argentina/La_Rioja</option>
                    <option value="America/Argentina/Mendoza">América/Argentina/Mendoza</option>
                    <option value="America/Argentina/Rio_Gallegos">América/Argentina/Río_Gallegos</option>
                    <option value="America/Argentina/Salta">America/Argentina/Salta</option>
                    <option value="America/Argentina/San_Juan">América/Argentina/San_Juan</option>
                    <option value="America/Argentina/San_Luis">America/Argentina/San_Luis</option>
                    <option value="America/Argentina/Tucuman">América/Argentina/Tucuman</option>
                    <option value="America/Argentina/Ushuaia">América/Argentina/Ushuaia</option>
                    <option value="America/Aruba">América/Aruba</option>
                    <option value="America/Asuncion">América/Asunción</option>
                    <option value="America/Atikokan">América/Atikokan</option>
                    <option value="America/Bahia">América/Bahía</option>
                    <option value="America/Bahia_Banderas">América/Bahía_de_Banderas</option>
                    <option value="America/Barbados">América/Barbados</option>
                    <option value="America/Belem">América/Belem</option>
                    <option value="America/Belize">América/Belize</option>
                    <option value="America/Blanc-Sablon">América/Blanc-Sablon</option>
                    <option value="America/Boa_Vista">América/Boa_Vista</option>
                    <option value="America/Bogota">América/Bogotá</option>
                    <option value="America/Boise">América/Boise</option>
                    <option value="America/Cayman">América/Caimán</option>
                    <option value="America/Cambridge_Bay">América/Cambridge_Bay</option>
                    <option value="America/Campo_Grande">América/Campo_Grande</option>
                    <option value="America/Cancun">América/Cancún</option>
                    <option value="America/Caracas">América/Caracas</option>
                    <option value="America/Cayenne">América/Cayena</option>
                    <option value="America/Chicago">América/Chicago</option>
                    <option value="America/Chihuahua">América/Chihuahua</option>
                    <option value="America/Ciudad_Juarez">América/Ciudad_Juárez</option>
                    <option value="America/Costa_Rica">América/Costa_Rica</option>
                    <option value="America/Coyhaique">America/Coyhaique</option>
                    <option value="America/Creston">América/Creston</option>
                    <option value="America/Cuiaba">América/Cuiaba</option>
                    <option value="America/Curacao">América/Curaçao</option>
                    <option value="America/North_Dakota/Beulah">América/Dakota_del_Norte/Beulah</option>
                    <option value="America/North_Dakota/Center">América/Dakota_del_Norte/Centro</option>
                    <option value="America/North_Dakota/New_Salem">América/Dakota_del_Norte/New_Salem</option>
                    <option value="America/Danmarkshavn">América/Danmarkshavn</option>
                    <option value="America/Dawson">América/Dawson</option>
                    <option value="America/Dawson_Creek">América/Dawson_Creek</option>
                    <option value="America/Denver">América/Denver</option>
                    <option value="America/Detroit">América/Detroit</option>
                    <option value="America/Dominica">América/Dominica</option>
                    <option value="America/Edmonton">América/Edmonton</option>
                    <option value="America/Eirunepe">América/Eirunepe</option>
                    <option value="America/El_Salvador">América/El_Salvador</option>
                    <option value="America/Fort_Nelson">América/Fort_Nelson</option>
                    <option value="America/Fortaleza">América/Fortaleza</option>
                    <option value="America/Glace_Bay">América/Glace_Bay</option>
                    <option value="America/Goose_Bay">América/Goose_Bay</option>
                    <option value="America/Grenada">América/Granada</option>
                    <option value="America/Grand_Turk">América/Grand_Turk</option>
                    <option value="America/Guadeloupe">América/Guadeloupe</option>
                    <option value="America/Guatemala">América/Guatemala</option>
                    <option value="America/Guayaquil">América/Guayaquil</option>
                    <option value="America/Guyana">América/Guyana</option>
                    <option value="America/Halifax">América/Halifax</option>
                    <option value="America/Hermosillo">América/Hermosillo</option>
                    <option value="America/Indiana/Indianapolis">América/Indiana/Indianapolis</option>
                    <option value="America/Indiana/Knox">América/Indiana/Knox</option>
                    <option value="America/Indiana/Marengo">América/Indiana/Marengo</option>
                    <option value="America/Indiana/Petersburg">América/Indiana/Petersburg</option>
                    <option value="America/Indiana/Tell_City">América/Indiana/Tell_City</option>
                    <option value="America/Indiana/Vevay">América/Indiana/Vevay</option>
                    <option value="America/Indiana/Vincennes">América/Indiana/Vincennes</option>
                    <option value="America/Indiana/Winamac">América/Indiana/Winamac</option>
                    <option value="America/Inuvik">América/Inuvik</option>
                    <option value="America/Iqaluit">América/Iqaluit</option>
                    <option value="America/Jamaica">América/Jamaica</option>
                    <option value="America/Juneau">América/Juneau</option>
                    <option value="America/Kentucky/Louisville">América/Kentucky/Louisville</option>
                    <option value="America/Kentucky/Monticello">América/Kentucky/Monticello</option>
                    <option value="America/Kralendijk">América/Kralendijk</option>
                    <option value="America/Havana">América/La Habana</option>
                    <option value="America/La_Paz">América/La_Paz</option>
                    <option value="America/Lima">América/Lima</option>
                    <option value="America/Los_Angeles">América/Los_Ángeles</option>
                    <option value="America/Lower_Princes">América/Lower_Princes</option>
                    <option value="America/Maceio">América/Maceio</option>
                    <option value="America/Managua">América/Managua</option>
                    <option value="America/Manaus">América/Manaos</option>
                    <option value="America/Marigot">América/Marigot</option>
                    <option value="America/Martinique">América/Martinica</option>
                    <option value="America/Matamoros">América/Matamoro</option>
                    <option value="America/Mazatlan">América/Mazatlán</option>
                    <option value="America/Menominee">América/Menominée</option>
                    <option value="America/Merida">América/Mérida</option>
                    <option value="America/Metlakatla">América/Metlakatla</option>
                    <option value="America/Mexico_City">América/México_DF</option>
                    <option value="America/Miquelon">América/Miquelon</option>
                    <option value="America/Moncton">América/Moncton</option>
                    <option value="America/Monterrey">América/Monterrey</option>
                    <option value="America/Montevideo">América/Montevideo</option>
                    <option value="America/Montserrat">América/Montserrat</option>
                    <option value="America/Nassau">América/Nassau</option>
                    <option value="America/Nome">América/Nome</option>
                    <option value="America/Noronha">América/Noronha</option>
                    <option value="America/New_York">América/Nueva_York</option>
                    <option value="America/Nuuk">América/Nuuk</option>
                    <option value="America/Ojinaga">América/Ojinaga</option>
                    <option value="America/Panama">América/Panamá</option>
                    <option value="America/Paramaribo">América/Paramaribo</option>
                    <option value="America/Phoenix">América/Phoenix</option>
                    <option value="America/Port_of_Spain">América/Port_of_Spain</option>
                    <option value="America/Port-au-Prince">América/Port-au-Prince</option>
                    <option value="America/Porto_Velho">América/Porto_Velho</option>
                    <option value="America/Puerto_Rico">América/Puerto_Rico</option>
                    <option value="America/Punta_Arenas">América/Punta_Arenas</option>
                    <option value="America/Rankin_Inlet">América/Rankin_Inlet</option>
                    <option value="America/Recife">América/Recife</option>
                    <option value="America/Regina">América/Regina</option>
                    <option value="America/Resolute">América/Resolute</option>
                    <option value="America/Rio_Branco">América/Rio_Branco</option>
                    <option value="America/Santarem">América/Santarem</option>
                    <option value="America/Santiago">América/Santiago</option>
                    <option value="America/Santo_Domingo">América/Santo_Domingo</option>
                    <option value="America/Sao_Paulo">América/Sao_Paulo</option>
                    <option value="America/Scoresbysund">América/Scoresbysund</option>
                    <option value="America/St_Barthelemy">América/St_Barthelemy</option>
                    <option value="America/St_Johns">América/St_Johns</option>
                    <option value="America/St_Kitts">América/St_Kitts</option>
                    <option value="America/St_Lucia">América/St_Lucia</option>
                    <option value="America/St_Thomas">América/St_Thomas</option>
                    <option value="America/St_Vincent">América/St_Vincent</option>
                    <option value="America/Sitka">América/Stikla</option>
                    <option value="America/Swift_Current">América/Swift_Current</option>
                    <option value="America/Tegucigalpa">América/Tegucigalpa</option>
                    <option value="America/Thule">América/Thule</option>
                    <option value="America/Tijuana">América/Tijuana</option>
                    <option value="America/Toronto">América/Toronto</option>
                    <option value="America/Tortola">América/Tortola</option>
                    <option value="America/Vancouver">América/Vancouver</option>
                    <option value="America/Whitehorse">América/Whitehorse</option>
                    <option value="America/Winnipeg">América/Winnipeg</option>
                    <option value="America/Yakutat">América/Yakutat</option>
                    <option value="Antarctica/Casey">Antarctica/Casey</option>
                    <option value="Antarctica/Davis">Antarctica/Davis</option>
                    <option value="Antarctica/DumontDUrville">Antarctica/DumontDUrville</option>
                    <option value="Antarctica/Macquarie">Antarctica/Macquarie</option>
                    <option value="Antarctica/Mawson">Antarctica/Mawson</option>
                    <option value="Antarctica/McMurdo">Antarctica/McMurdo</option>
                    <option value="Antarctica/Palmer">Antarctica/Palmer</option>
                    <option value="Antarctica/Rothera">Antarctica/Rothera</option>
                    <option value="Antarctica/Syowa">Antarctica/Syowa</option>
                    <option value="Antarctica/Troll">Antarctica/Troll</option>
                    <option value="Antarctica/Vostok">Antarctica/Vostok</option>
                    <option value="Arctic/Longyearbyen">Arctic/Longyearbyen</option>
                    <option value="Asia/Aden">Asia/Adén</option>
                    <option value="Asia/Almaty">Asia/Almaty</option>
                    <option value="Asia/Amman">Asia/Amman</option>
                    <option value="Asia/Anadyr">Asia/Anadyr</option>
                    <option value="Asia/Aqtau">Asia/Aqtau</option>
                    <option value="Asia/Aqtobe">Asia/Aqtobe</option>
                    <option value="Asia/Ashgabat">Asia/Ashgabat</option>
                    <option value="Asia/Atyrau">Asia/Atyrau</option>
                    <option value="Asia/Baghdad">Asia/Baghdad</option>
                    <option value="Asia/Bahrain">Asia/Bahrain</option>
                    <option value="Asia/Baku">Asia/Baku</option>
                    <option value="Asia/Bangkok">Asia/Bangkok</option>
                    <option value="Asia/Barnaul">Asia/Barnaul</option>
                    <option value="Asia/Beirut">Asia/Beirut</option>
                    <option value="Asia/Bishkek">Asia/Bishkek</option>
                    <option value="Asia/Brunei">Asia/Brunei</option>
                    <option value="Asia/Chita">Asia/Chita</option>
                    <option value="Asia/Colombo">Asia/Colombo</option>
                    <option value="Asia/Damascus">Asia/Damasco</option>
                    <option value="Asia/Dhaka">Asia/Dhaka</option>
                    <option value="Asia/Dili">Asia/Dili</option>
                    <option value="Asia/Dubai">Asia/Dubai</option>
                    <option value="Asia/Dushanbe">Asia/Dushanbe</option>
                    <option value="Asia/Famagusta">Asia/Famagusta</option>
                    <option value="Asia/Gaza">Asia/Gaza</option>
                    <option value="Asia/Hebron">Asia/Hebron</option>
                    <option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh</option>
                    <option value="Asia/Hong_Kong">Asia/Hong_Kong</option>
                    <option value="Asia/Hovd">Asia/Hovd</option>
                    <option value="Asia/Irkutsk">Asia/Irkutsk</option>
                    <option value="Asia/Jakarta">Asia/Jakarta</option>
                    <option value="Asia/Jayapura">Asia/Jayapura</option>
                    <option value="Asia/Jerusalem">Asia/Jerusalén</option>
                    <option value="Asia/Kabul">Asia/Kabul</option>
                    <option value="Asia/Kamchatka">Asia/Kamchatka</option>
                    <option value="Asia/Karachi">Asia/Karachi</option>
                    <option value="Asia/Kathmandu">Asia/Kathmandu</option>
                    <option value="Asia/Khandyga">Asia/Khandyga</option>
                    <option value="Asia/Kolkata">Asia/Kolkata</option>
                    <option value="Asia/Krasnoyarsk">Asia/Krasnoyarsk</option>
                    <option value="Asia/Kuala_Lumpur">Asia/Kuala_Lumpur</option>
                    <option value="Asia/Kuching">Asia/Kuching</option>
                    <option value="Asia/Kuwait">Asia/Kuwait</option>
                    <option value="Asia/Macau">Asia/Macau</option>
                    <option value="Asia/Magadan">Asia/Magadan</option>
                    <option value="Asia/Makassar">Asia/Makassar</option>
                    <option value="Asia/Manila">Asia/Manila</option>
                    <option value="Asia/Muscat">Asia/Muscat</option>
                    <option value="Asia/Nicosia">Asia/Nicosia</option>
                    <option value="Asia/Novokuznetsk">Asia/Novokuznetsk</option>
                    <option value="Asia/Novosibirsk">Asia/Novosibirsk</option>
                    <option value="Asia/Omsk">Asia/Omsk</option>
                    <option value="Asia/Oral">Asia/Oral</option>
                    <option value="Asia/Phnom_Penh">Asia/Phnom_Penh</option>
                    <option value="Asia/Pontianak">Asia/Pontianak</option>
                    <option value="Asia/Pyongyang">Asia/Pyongyang</option>
                    <option value="Asia/Qatar">Asia/Qatar</option>
                    <option value="Asia/Qostanay">Asia/Qostanay</option>
                    <option value="Asia/Qyzylorda">Asia/Qyzylorda</option>
                    <option value="Asia/Riyadh">Asia/Riyadh</option>
                    <option value="Asia/Sakhalin">Asia/Sakhalin</option>
                    <option value="Asia/Samarkand">Asia/Samarkanda</option>
                    <option value="Asia/Seoul">Asia/Seoul</option>
                    <option value="Asia/Shanghai">Asia/Shanghai</option>
                    <option value="Asia/Singapore">Asia/Singapur</option>
                    <option value="Asia/Srednekolymsk">Asia/Srednekolymsk</option>
                    <option value="Asia/Taipei">Asia/Taipei</option>
                    <option value="Asia/Tashkent">Asia/Tashkent</option>
                    <option value="Asia/Tbilisi">Asia/Tbilisi</option>
                    <option value="Asia/Tehran">Asia/Tehran</option>
                    <option value="Asia/Thimphu">Asia/Thimphu</option>
                    <option value="Asia/Tokyo">Asia/Tokyo</option>
                    <option value="Asia/Tomsk">Asia/Tomsk</option>
                    <option value="Asia/Ulaanbaatar">Asia/Ulaanbaatar</option>
                    <option value="Asia/Urumqi">Asia/Urumqi</option>
                    <option value="Asia/Ust-Nera">Asia/Ust-Nera</option>
                    <option value="Asia/Vientiane">Asia/Vientiane</option>
                    <option value="Asia/Vladivostok">Asia/Vladivostok</option>
                    <option value="Asia/Yakutsk">Asia/Yakutsk</option>
                    <option value="Asia/Yangon">Asia/Yangon</option>
                    <option value="Asia/Yekaterinburg">Asia/Yekaterinburg</option>
                    <option value="Asia/Yerevan">Asia/Yerevan</option>
                    <option value="Atlantic/Faroe">Atlantic/Faroe</option>
                    <option value="Atlantic/Azores">Atlántico/Azores</option>
                    <option value="Atlantic/Bermuda">Atlántico/Bermuda</option>
                    <option value="Atlantic/Cape_Verde">Atlántico/Cabo_Verde</option>
                    <option value="Atlantic/Canary">Atlántico/Canarias</option>
                    <option value="Atlantic/Madeira">Atlántico/Madeira</option>
                    <option value="Atlantic/Reykjavik">Atlántico/Reykjavik</option>
                    <option value="Atlantic/South_Georgia">Atlántico/South_Georgia</option>
                    <option value="Atlantic/St_Helena">Atlántico/St_Helena</option>
                    <option value="Atlantic/Stanley">Atlántico/Stanley</option>
                    <option value="Australia/Adelaide">Australia/Adelaida</option>
                    <option value="Australia/Brisbane">Australia/Brisbane</option>
                    <option value="Australia/Broken_Hill">Australia/Broken_Hill</option>
                    <option value="Australia/Darwin">Australia/Darwin</option>
                    <option value="Australia/Eucla">Australia/Eucla</option>
                    <option value="Australia/Hobart">Australia/Hobart</option>
                    <option value="Australia/Lindeman">Australia/Lindeman</option>
                    <option value="Australia/Lord_Howe">Australia/Lord_Howe</option>
                    <option value="Australia/Melbourne">Australia/Melbourne</option>
                    <option value="Australia/Perth">Australia/Perth</option>
                    <option value="Australia/Sydney">Australia/Sydney</option>
                    <option value="Europe/Amsterdam">Europa/Amsterdam</option>
                    <option value="Europe/Andorra">Europa/Andorra</option>
                    <option value="Europe/Athens">Europa/Atenas</option>
                    <option value="Europe/Belgrade">Europa/Belgrado</option>
                    <option value="Europe/Berlin">Europa/Berlín</option>
                    <option value="Europe/Bratislava">Europa/Bratislava</option>
                    <option value="Europe/Brussels">Europa/Brussels</option>
                    <option value="Europe/Bucharest">Europa/Bucarest</option>
                    <option value="Europe/Budapest">Europa/Budapest</option>
                    <option value="Europe/Busingen">Europa/Busingen</option>
                    <option value="Europe/Chisinau">Europa/Chisinau</option>
                    <option value="Europe/Copenhagen">Europa/Copenhagen</option>
                    <option value="Europe/Dublin">Europa/Dublín</option>
                    <option value="Europe/Istanbul">Europa/Estambul</option>
                    <option value="Europe/Stockholm">Europa/Estocolmo</option>
                    <option value="Europe/Gibraltar">Europa/Gibraltar</option>
                    <option value="Europe/Guernsey">Europa/Guernsey</option>
                    <option value="Europe/Helsinki">Europa/Helsinki</option>
                    <option value="Europe/Isle_of_Man">Europa/Isla de Man</option>
                    <option value="Europe/Jersey">Europa/Jersey</option>
                    <option value="Europe/Kaliningrad">Europa/Kaliningrado</option>
                    <option value="Europe/Kyiv">Europa/Kiev</option>
                    <option value="Europe/Kirov">Europa/Kirov</option>
                    <option value="Europe/Lisbon">Europa/Lisboa</option>
                    <option value="Europe/Ljubljana">Europa/Ljubljana</option>
                    <option value="Europe/London">Europa/Londres</option>
                    <option value="Europe/Luxembourg">Europa/Luxemburgo</option>
                    <option value="Europe/Madrid">Europa/Madrid</option>
                    <option value="Europe/Malta">Europa/Malta</option>
                    <option value="Europe/Mariehamn">Europa/Mariehamn</option>
                    <option value="Europe/Minsk">Europa/Minsk</option>
                    <option value="Europe/Monaco">Europa/Mónaco</option>
                    <option value="Europe/Moscow">Europa/Moscú</option>
                    <option value="Europe/Oslo">Europa/Oslo</option>
                    <option value="Europe/Paris">Europa/París</option>
                    <option value="Europe/Podgorica">Europa/Podgorica</option>
                    <option value="Europe/Prague">Europa/Praga</option>
                    <option value="Europe/Riga">Europa/Riga</option>
                    <option value="Europe/Rome">Europa/Roma</option>
                    <option value="Europe/Samara">Europa/Samara</option>
                    <option value="Europe/San_Marino">Europa/San_Marino</option>
                    <option value="Europe/Sarajevo">Europa/Sarajevo</option>
                    <option value="Europe/Saratov">Europa/Saratov</option>
                    <option value="Europe/Simferopol">Europa/Simferopol</option>
                    <option value="Europe/Skopje">Europa/Skopje</option>
                    <option value="Europe/Sofia">Europa/Sofía</option>
                    <option value="Europe/Tallinn">Europa/Tallinn</option>
                    <option value="Europe/Tirane">Europa/Tirana</option>
                    <option value="Europe/Vaduz">Europa/Vaduz</option>
                    <option value="Europe/Warsaw">Europa/Varsovia</option>
                    <option value="Europe/Vatican">Europa/Vaticano</option>
                    <option value="Europe/Vienna">Europa/Viena</option>
                    <option value="Europe/Vilnius">Europa/Vilnius</option>
                    <option value="Europe/Zagreb">Europa/Zagreb</option>
                    <option value="Europe/Zurich">Europa/Zurich</option>
                    <option value="Europe/Astrakhan">Europe/Astrakhan</option>
                    <option value="Europe/Ulyanovsk">Europe/Ulyanovsk</option>
                    <option value="Europe/Volgograd">Europe/Volgograd</option>
                    <option value="Indian/Antananarivo">India/Antananarivo</option>
                    <option value="Indian/Chagos">India/Chagos</option>
                    <option value="Indian/Christmas">India/Christmas</option>
                    <option value="Indian/Comoro">India/Comoro</option>
                    <option value="Indian/Kerguelen">India/Kerguelen</option>
                    <option value="Indian/Mahe">India/Mahe</option>
                    <option value="Indian/Maldives">India/Maldivas</option>
                    <option value="Indian/Mauritius">India/Mauritius</option>
                    <option value="Indian/Mayotte">India/Mayotte</option>
                    <option value="Indian/Reunion">India/Reunión</option>
                    <option value="Indian/Cocos">Indian/Cocos</option>
                    <option value="Pacific/Chuuk">Pacific/Chuuk</option>
                    <option value="Pacific/Pohnpei">Pacific/Pohnpei</option>
                    <option value="Pacific/Apia">Pacífico/Apia</option>
                    <option value="Pacific/Auckland">Pacífico/Auckland</option>
                    <option value="Pacific/Bougainville">Pacifico/Bougainville</option>
                    <option value="Pacific/Chatham">Pacífico/Chatham</option>
                    <option value="Pacific/Easter">Pacífico/Easter</option>
                    <option value="Pacific/Efate">Pacífico/Efate</option>
                    <option value="Pacific/Fakaofo">Pacífico/Fakaofo</option>
                    <option value="Pacific/Fiji">Pacífico/Fidji</option>
                    <option value="Pacific/Funafuti">Pacífico/Funafuti</option>
                    <option value="Pacific/Galapagos">Pacífico/Galápagos</option>
                    <option value="Pacific/Gambier">Pacífico/Gambier</option>
                    <option value="Pacific/Guadalcanal">Pacífico/Guadalcanal</option>
                    <option value="Pacific/Guam">Pacífico/Guam</option>
                    <option value="Pacific/Honolulu">Pacífico/Honolulu</option>
                    <option value="Pacific/Kanton">Pacífico/Kantón</option>
                    <option value="Pacific/Kiritimati">Pacífico/Kiritimati</option>
                    <option value="Pacific/Kosrae">Pacífico/Kosrae</option>
                    <option value="Pacific/Kwajalein">Pacífico/Kwajalein</option>
                    <option value="Pacific/Majuro">Pacífico/Majuro</option>
                    <option value="Pacific/Marquesas">Pacífico/Marquesas</option>
                    <option value="Pacific/Midway">Pacífico/Midway</option>
                    <option value="Pacific/Nauru">Pacífico/Nauru</option>
                    <option value="Pacific/Niue">Pacífico/Niue</option>
                    <option value="Pacific/Norfolk">Pacífico/Norfolk</option>
                    <option value="Pacific/Noumea">Pacífico/Noumea</option>
                    <option value="Pacific/Pago_Pago">Pacífico/Pago_Pago</option>
                    <option value="Pacific/Palau">Pacífico/Palau</option>
                    <option value="Pacific/Pitcairn">Pacífico/Pitcairn</option>
                    <option value="Pacific/Port_Moresby">Pacífico/Port_Moresby</option>
                    <option value="Pacific/Rarotonga">Pacífico/Rarotonga</option>
                    <option value="Pacific/Saipan">Pacífico/Saipan</option>
                    <option value="Pacific/Tahiti">Pacífico/Tahiti</option>
                    <option value="Pacific/Tarawa">Pacífico/Tarawa</option>
                    <option value="Pacific/Tongatapu">Pacífico/Tongatapu</option>
                    <option value="Pacific/Wake">Pacífico/Wake</option>
                    <option value="Pacific/Wallis">Pacífico/Wallis</option>
                    <option value="UTC">UTC</option>
                    <option value="99">Zona horaria del servidor (América/Bogotá)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Idioma preferido */}
          <div className="mform-row">
            <label className="mform-label"><span>Idioma preferido</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <div className="select-wrap form-inline bulk-caret">
                  <select
                    name="lang"
                    value={formData.lang}
                    onChange={handleChange}
                    className="mform-select custom-select"
                    style={{ width: 225.55, height: 36.5, borderRadius: 12 }}
                  >
                    <option value="en">English ‎(en)‎</option>
                    <option value="es">Español - Internacional ‎(es)‎</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Descripción */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Descripción</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons atto-field-icons">
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Escribe una breve descripción del usuario." role="img" aria-label="Ayuda sobre descripción" size={16} />
                </span>
                <div style={{ width: '100%' }}>
                  <AttoToolbar 
                    value={formData.description} 
                    onChange={(html) => setFormData((prev) => ({ ...prev, description: html }))} 
                    placeholder="Escribe la descripción del usuario..." 
                  />
                </div>
              </div>
            </div>
          </div>

          </>
          </div>
        )}

        {/* Imagen del Usuario */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />
        <div className="mform-section-row">
          <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('imagen')}
            aria-expanded={!sectionsCollapsed.imagen}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.imagen ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="section-title">Imagen del usuario</span>
          </button>
        </div>
        {!sectionsCollapsed.imagen && (
          <div className="section-content">
          <>
          {/* Imagen actual */}
          <div className="mform-row" style={{paddingBottom: 26}}>
            <label className="mform-label"><span>Imagen actual</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <span style={{ fontSize: '15px' }}>Ninguno</span>
              </div>
              <div className="mform-check" style={{ marginTop: '8px' }}>
                <label className="checkbox" onClick={(e) => {
                  if (e.target !== e.currentTarget.querySelector('input[type="checkbox"]')) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}>
                  <div className="field-with-icons">
                    <span className="field-icons" aria-hidden="true"></span>
                    <input
                      type="checkbox"
                      name="deleteImage"
                      checked={!!formData.deleteImage}
                      onChange={handleChange}
                    />
                    <span>Borrar</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Imagen nueva */}
          <div className="mform-row" style={{paddingBottom: 26}}>
            <label className="mform-label"><span>Imagen nueva</span></label>
            <div className="mform-field">
              <div className="field-with-icons filemanager-field-with-icons" style={{gap: 10, width: '100%'}}>
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Suba una nueva imagen de perfil" role="img" aria-label="Ayuda con imagen nueva" size={16} />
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
                    <div style={{marginBottom: 8}}><p>Tipos de archivo aceptados:</p></div>
                    <div>Archivos de imágenes a ser optimizados, como por ejemplo insignias .gif .jpe .jpeg .jpg .png</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Descripción de la imagen */}
          <div className="mform-row">
            <label className="mform-label"><span>Descripción de la imagen</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="imageDescription"
                  value={formData.imageDescription}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>
          </>
          </div>
        )}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />
        <div className="mform-section-row">
          <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('nombres')}
            aria-expanded={!sectionsCollapsed.nombres}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.nombres ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="section-title">Nombres adicionales</span>
          </button>
        </div>
        {!sectionsCollapsed.nombres && (
          <div className="section-content">
          {/* Nombre - fonético */}
          <div className="mform-row">
            <label className="mform-label"><span>Nombre - fonético</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="firstnamephonetic"
                  value={formData.firstnamephonetic}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Apellido(s) - fonético */}
          <div className="mform-row">
            <label className="mform-label"><span>Apellido(s) - fonético</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="lastnamephonetic"
                  value={formData.lastnamephonetic}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Nombre intermedio */}
          <div className="mform-row">
            <label className="mform-label"><span>Nombre intermedio</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="middlename"
                  value={formData.middlename}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Nombre alternativo */}
          <div className="mform-row">
            <label className="mform-label"><span>Nombre alternativo</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="alternatename"
                  value={formData.alternatename}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>
          </div>
        )}

        {/* Intereses */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />
        <div className="mform-section-row">
          <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('intereses')}
            aria-expanded={!sectionsCollapsed.intereses}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.intereses ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="section-title">Intereses</span>
          </button>
        </div>
        {!sectionsCollapsed.intereses && (
          <div className="section-content">
          {/* Lista de intereses */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Lista de intereses</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons" style={{ alignItems: 'flex-start' }}>
                <span className="field-icons">
                  <FaQuestionCircle className="icon fa fa-question-circle text-info fa-fw" title="Ingrese las etiquetas de intereses separadas por comas." role="img" aria-label="Ayuda sobre lista de intereses" size={16} />
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {interestsTags.length === 0 ? (
                    <span style={{ fontSize: '15px', color: '#1d2125' }}>No hay selección</span>
                  ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {interestsTags.map((tag, index) => (
                        <div key={index} className="category-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <button
                            type="button"
                            aria-label={`Eliminar etiqueta ${tag}`}
                            onClick={() => setInterestsTags(interestsTags.filter((_, i) => i !== index))}
                            style={{ background: 'transparent', border: 'none', color: '#000', fontWeight: 400, cursor: 'pointer', padding: 0, margin: 0 }}
                          >
                            ×
                          </button>
                          <span className="category-pill-label">{tag}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <input
                    ref={interestsInputRef}
                    type="text"
                    name="interests"
                    value={interestsInput}
                    onChange={(e) => setInterestsInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const v = interestsInput.trim();
                        if (v) {
                          setInterestsTags([...interestsTags, v]);
                          setInterestsInput('');
                        }
                      }
                    }}
                    placeholder="Introduzca etiquetas..."
                    className="mform-input"
                    style={{ width: '218px', height: '36.5px' }}
                  />
                </div>
              </div>
            </div>
          </div>
          </div>
        )}

        {/* Opcional */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />
        <div className="mform-section-row">
          <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('opcional')}
            aria-expanded={!sectionsCollapsed.opcional}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.opcional ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="section-title">Opcional</span>
          </button>
        </div>
        {!sectionsCollapsed.opcional && (
          <div className="section-content">
          {/* Número de ID */}
          <div className="mform-row">
            <label className="mform-label"><span>Número de ID</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="idnumber"
                  value={formData.idnumber}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Institución */}
          <div className="mform-row">
            <label className="mform-label"><span>Institución</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="institution"
                  value={formData.institution}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Departamento */}
          <div className="mform-row">
            <label className="mform-label"><span>Departamento</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Teléfono */}
          <div className="mform-row">
            <label className="mform-label"><span>Teléfono</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="phone1"
                  value={formData.phone1}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Teléfono móvil */}
          <div className="mform-row">
            <label className="mform-label"><span>Teléfono móvil</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="phone2"
                  value={formData.phone2}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Dirección */}
          <div className="mform-row">
            <label className="mform-label"><span>Dirección</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>
          </div>
        )}

        {/* Información Profesional */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />
        <div className="mform-section-row">
          <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('profesional')}
            aria-expanded={!sectionsCollapsed.profesional}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.profesional ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="section-title">Información Profesional</span>
          </button>
        </div>
        {!sectionsCollapsed.profesional && (
          <div className="section-content">
          {/* Profesión */}
          <div className="mform-row">
            <label className="mform-label"><span>Profesión</span></label>
            <div className="mform-field">
              <div className="field-with-icons">
                <span className="field-icons" aria-hidden="true"></span>
                <input
                  type="text"
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  className="mform-input"
                  style={{ width: '308px', height: '36.5px' }}
                />
              </div>
            </div>
          </div>

          {/* Experiencia Profesional */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Experiencia Profesional</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons atto-field-icons">
                <span className="field-icons"></span>
                <div style={{ width: '100%' }}>
                  <AttoToolbar 
                    value={formData.professional_experience} 
                    onChange={(html) => setFormData((prev) => ({ ...prev, professional_experience: html }))} 
                    placeholder="Escribe la experiencia profesional del usuario..." 
                  />
                </div>
              </div>
            </div>
          </div>
          </div>
        )}

        {/* Otros campos */}
        <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0' }} />
        <div className="mform-section-row">
          <button
            type="button"
            className="mform-section-toggle"
            onClick={() => toggleSection('otros')}
            aria-expanded={!sectionsCollapsed.otros}
          >
            <span className="moodle-chevron-circle">
              <svg className="chevron" width="30" height="30" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: sectionsCollapsed.otros ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="section-title">Otros campos</span>
          </button>
        </div>
        {!sectionsCollapsed.otros && (
          <div className="section-content">
          {/* Acerca de mi */}
          <div className="mform-row">
            <label className="mform-label">
              <span>Acerca de mi</span>
            </label>
            <div className="mform-field">
              <div className="field-with-icons atto-field-icons">
                <span className="field-icons"></span>
                <div style={{ width: '100%' }}>
                  <AttoToolbar 
                    value={formData.about_me} 
                    onChange={(html) => setFormData((prev) => ({ ...prev, about_me: html }))} 
                    placeholder="Escribe información sobre ti..." 
                  />
                </div>
              </div>
            </div>
          </div>
          </div>
        )}
          {error && (
            <div className="mform-alert error">{error}</div>
          )}
          {success && (
            <div className="mform-alert success">{success}</div>
          )}
          {/* Actions - Always visible */}
          <div style={{ borderTop: '1px solid #e6e6e6', margin: '12px 0px 0px 0px' }} />
          <div className="mform-row" style={{ paddingTop: 0 }}>
            <div className="mform-label" />
            <div className="mform-field">
              <div className="mform-actions" style={{ paddingLeft: 67 }}>
                <button
                  type="submit"
                  className={`btn-primary ${isEdit ? 'update-mode' : ''}`}
                >
                  {isEdit ? "Actualizar información personal" : "Crear usuario"}
                </button>
                <button type="button" className="btn-secondary" onClick={onCancel}>Cancelar</button>
              </div>
            </div>
          </div>
          <div className="fdescription required" style={{ marginTop: 12, fontSize: '15px' }}>
            <FaExclamationCircle className="icon fa fa-exclamation-circle text-danger fa-fw" title="Obligatorio" role="img" aria-label="Obligatorio" size={16} /> Requerido
          </div>
        </form>
    </div>
  );
}
