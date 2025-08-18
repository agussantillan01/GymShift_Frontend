import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { GetActivities } from "../api/TipoEventoService";
import { RegiserAsync } from "../api/AuthService";
import "../assets/styles/UserGenerate.css";

const UserGenerate = () => {
  const { user } = useAuth();
  const rolUsuarioLogueado = user?.role[0];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [tipoUsuario, setTipoUsuario] = useState("");

  const [Classes, setClassses] = useState([]);
  const [activitiesSelected, setActivitiesSelected] = useState([]);
  const [mostrarDesplegable, setMostrarDesplegable] = useState(false);

  const fetchClasses = async () => {
    try {
      const data = await GetActivities();
      setClassses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error al obtener los tipos de eventos:", error);
      setClassses([]);
    }
  };

  useEffect(() => {
    if (
      (rolUsuarioLogueado === "ADMIN" && tipoUsuario === "Coach") ||
      rolUsuarioLogueado === "RECEPCIONISTA"
    ) {
      fetchClasses();
      if(rolUsuarioLogueado === "RECEPCIONISTA"){ 
        setTipoUsuario("COACH");
      }
    } else {
      setClassses([]);
    }
  }, [tipoUsuario, rolUsuarioLogueado]);
  

  const handleSelectActivity = (activity) => {
    if (!activitiesSelected.some((e) => e.id === activity.id)) {
      setActivitiesSelected([...activitiesSelected, activity]);
    }
    setMostrarDesplegable(false);
  };

  const handleEliminarActividad = (activityId) => {
    setActivitiesSelected(activitiesSelected.filter((e) => e.id !== activityId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFirstName("");
    setLastName("");
    setEmail("");
    setTipoUsuario("");
    setActivitiesSelected([]);
  };

  const handleBtnCreate = async () => {
    let evSelec = activitiesSelected.map((activity) => activity.activity);

    const data = await RegiserAsync(firstName, lastName, email, tipoUsuario, activitiesSelected);
  };

  return (
    <div className="user-generate-container">
      <h2 className="user-generate-title">Generar Usuario</h2>
      <form onSubmit={handleSubmit} className="user-generate-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nombre" className="form-label">
              Nombre:
            </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName" className="form-label">
              Apellido:
            </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email:
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>

        {rolUsuarioLogueado === "ADMIN" && (
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tipoUsuario" className="form-label">
                Tipo de usuario:
              </label>
              <select
                id="tipoUsuario"
                value={tipoUsuario}
                onChange={(e) => setTipoUsuario(e.target.value)}
                className="form-input"
                required
              >
                <option value="">Seleccione un tipo</option>
                <option value="Coach">Coach</option>
                <option value="Recepcionista">Recepcionista</option>
                <option value="Alumno">Alumno</option>
              </select>
            </div>
          </div>
        )}

        {(rolUsuarioLogueado === "ADMIN" && tipoUsuario === "Coach") ||
        rolUsuarioLogueado === "RECEPCIONISTA" ? (
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Actividades:</label>
              <div className="actividades-container">
                <div className="desplegable-container">
                  <button
                    type="button"
                    className="desplegable-button"
                    onClick={() => setMostrarDesplegable(!mostrarDesplegable)}
                  >
                    Seleccionar actividades
                  </button>
                  {mostrarDesplegable && Classes.length === 0 ? (
                    <p>No se han encontrado actividades.</p>
                  ) : (
                    mostrarDesplegable && (
                      <div className="desplegable-lista">
                        {Classes.map((activity) => (
                          <div
                            key={activity.id}
                            className="desplegable-item"
                            onClick={() => handleSelectActivity(activity)}
                          >
                            {activity.activity}
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>

                <div className="tarjetas-container">
                  {activitiesSelected.map((activity) => (
                    <div key={activity.id} className="tarjeta-actividad">
                      <span>{activity.activity}</span>
                      <button
                        type="button"
                        className="eliminar-button"
                        onClick={() => handleEliminarActividad(activity.id)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <button type="submit" className="form-button" onClick={handleBtnCreate}>
          Generar Usuario
        </button>
      </form>
    </div>
  );
};

export default UserGenerate;
