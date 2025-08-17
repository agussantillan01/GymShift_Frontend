import "../../assets/styles/GenerarEvento/Step3DiasDescripcion.css";
import React, { useState } from 'react';

export default function Step3DiasDescripcion({ formData, handleChange }) {
  const daysWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  const [daysSelects, setDaysSelect] = useState(formData.days || []);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const handleDiaClick = (day) => {
    const updateDays = daysSelects.includes(day)
      ? daysSelects.filter(d => d !== day)
      : [...daysSelects, day];

    setDaysSelect(updateDays);

    handleChange({
      target: {
        name: 'dias',
        value: updatedDias,
      },
    });
  };

  const toggleDropdown = () => {
    setDropdownOpen((prevState) => !prevState);
  };

  return (
    <div className="step">
      <h3>Paso 3: Días y descripción</h3>

      <label className="form-label">
        Selecciona los días:
        <div className="dias-dropdown">
          <button className="dropdown-toggle" onClick={toggleDropdown}>
            {isDropdownOpen ? 'Cerrar días' : 'Abrir días'}
          </button>

          {isDropdownOpen && (
            <div className="dias-list">
              {daysWeek.map((day) => (
                <div
                  key={day}
                  className={`dias-item ${daysWeek.includes(day) ? 'selected' : ''}`}
                  onClick={() => handleDiaClick(dia)}
                >
                  {day}
                </div>
              ))}
            </div>
          )}
        </div>
      </label>

      <div className="desciption">
        <label>Descripción</label>
        <textarea
          name="description"
          placeholder="Descripción del evento"
          value={formData.description}
          onChange={handleChange}
          className="descripcion-input"
        />
      </div>
    </div>
  );
}
