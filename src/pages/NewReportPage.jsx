import { useEffect, useState } from 'react';
import { api } from '../api.js';

const EMPTY = { address: '', description: '', severity: 'medium', reporterPhone: '' };

export default function NewReportPage({ onCreated }) {
  const [form, setForm] = useState(EMPTY);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!photo) return setPreview('');
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!photo) {
      setError('La foto de la fuga es obligatoria.');
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    formData.append('photo', photo);

    setLoading(true);
    try {
      await api.createReport(formData);
      setForm(EMPTY);
      setPhoto(null);
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="section-head">
        <h1>Nuevo reporte</h1>
        <p className="muted">La foto se sube a S3 y mantenimiento recibe un correo.</p>
      </div>

      <form className="card report-form" onSubmit={handleSubmit}>
        <div className="fields">
          <label>
            Dirección
            <input value={form.address} onChange={update('address')} required />
          </label>
          <label>
            Descripción
            <textarea
              rows={4}
              value={form.description}
              onChange={update('description')}
              required
            />
          </label>
          <div className="row">
            <label>
              Severidad
              <select value={form.severity} onChange={update('severity')}>
                <option value="low">Baja</option>
                <option value="medium">Media</option>
                <option value="high">Alta</option>
              </select>
            </label>
            <label>
              Teléfono de contacto
              <input
                type="tel"
                value={form.reporterPhone}
                onChange={update('reporterPhone')}
                required
              />
            </label>
          </div>
        </div>

        <label className="dropzone">
          {preview ? (
            <img src={preview} alt="Vista previa de la foto" />
          ) : (
            <span>
              <strong>Elige una foto</strong>
              <br />
              JPG o PNG de la fuga
            </span>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
          />
        </label>

        {error && <p className="alert error">{error}</p>}

        <button className="primary" disabled={loading}>
          {loading ? 'Subiendo…' : 'Enviar reporte'}
        </button>
      </form>
    </section>
  );
}
