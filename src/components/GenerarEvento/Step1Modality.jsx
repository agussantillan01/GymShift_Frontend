import React, { useState, useEffect, useCallback } from "react";
import "../../assets/styles/GenerarEvento/Step1Modalidad.css";
import { GetDeportesXusuario } from "../../api/TipoEventoService";
import { GetModalidades } from "../../api/ModalidadesService";

const Step1Modality = ({ formData, handleChange }) => {
  const [activities, setActivities] = useState([]);
  const [modalities, setModality] = useState([]);

  const fetchActivities = useCallback(async () => {
    try {
      const data = await GetDeportesXusuario();
      setActivities(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Error al obtener los tipos de eventos:", error);
    }
  }, []);

  const fetchModality = useCallback(async () => {
    try {
      const data = await GetModalidades();
      setModality(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error al obtener los tipos de modalidades:", error);
    }
  }, []);

  useEffect(() => {
    fetchActivities();
    fetchModality();
  }, [fetchActivities, fetchModality]);

  useEffect(() => {
  }, [formData.activity]);

  return (
    <div className="step step1-modalidad">
      <div className="custom-select">
        <h3>Paso 1: Selecciona la modalidad y la actividad</h3>
        <label className="title-lbl">Modalidad: </label>
        <select
          name="modality"
          value={formData.modality}
          onChange={handleChange}
        >
          <option value="">Selecciona una modalidad</option>
          {modalities.map((modality) => (
            <option key={modality.id} value={modality.id}>
              {modality.modality}
            </option>
          ))}
        </select>
      </div>

      <div className="custom-select">
        <label className="title-lbl">Actividad: </label>
        <select
          name="activity"
          value={formData.activity}
          onChange={handleChange}
        >
          <option value="">Selecciona una actividad</option>
          {activities.map((activity) => (
            <option key={activity.id} value={activity.id}>
              {activity.activity}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Step1Modality;
