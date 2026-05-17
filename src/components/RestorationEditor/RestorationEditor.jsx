import { useEffect, useState } from 'react';
import { LoaderCircle, Upload } from 'lucide-react';
import { segmentPetroglyph } from '../../api/imageApi';

const DEFAULT_FORM = {
  threshold: '0.5',
  minArea: '150',
  lineWidth: '2',
  includePreviews: 'true',
};

function toBase64Image(base64) {
  return `data:image/png;base64,${base64}`;
}

export default function RestorationEditor() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [formValues, setFormValues] = useState(DEFAULT_FORM);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl('');
      return undefined;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
    setResult(null);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError('Selecciona una imagen antes de procesar.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await segmentPetroglyph({
        file: selectedFile,
        threshold: formValues.threshold,
        min_area: formValues.minArea,
        line_width: formValues.lineWidth,
        include_previews: formValues.includePreviews,
      });
      setResult(data);
    } catch (submitError) {
      setResult(null);
      setError(submitError.message || 'Ocurrio un error al procesar la imagen.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="restoration-panel">
      <form className="segmentation-form" onSubmit={handleSubmit}>
        <div className="segmentation-upload">
          <label className="control-label" htmlFor="petroglyph-file">
            Imagen
          </label>
          <label className="file-dropzone" htmlFor="petroglyph-file">
            <Upload size={22} />
            <span>{selectedFile ? selectedFile.name : 'Selecciona una imagen para segmentar'}</span>
            <small>Formatos sugeridos: PNG, JPG o JPEG</small>
          </label>
          <input
            id="petroglyph-file"
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            className="file-input"
            onChange={handleFileChange}
          />
        </div>

        <div className="controls-grid segmentation-controls">
          <div className="control-group">
            <label className="control-label" htmlFor="threshold">
              Threshold
            </label>
            <input
              id="threshold"
              name="threshold"
              type="text"
              value={formValues.threshold}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="control-group">
            <label className="control-label" htmlFor="minArea">
              Min area
            </label>
            <input
              id="minArea"
              name="minArea"
              type="text"
              value={formValues.minArea}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="control-group">
            <label className="control-label" htmlFor="lineWidth">
              Line width
            </label>
            <input
              id="lineWidth"
              name="lineWidth"
              type="text"
              value={formValues.lineWidth}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="control-group">
            <label className="control-label" htmlFor="includePreviews">
              Include previews
            </label>
            <select
              id="includePreviews"
              name="includePreviews"
              value={formValues.includePreviews}
              onChange={handleChange}
              className="input-field"
            >
              <option value="true">true</option>
              <option value="false">false</option>
            </select>
          </div>
        </div>

        <button type="submit" className="generate-btn" disabled={loading}>
          {loading ? (
            <>
              <LoaderCircle size={20} className="spinning" />
              Procesando...
            </>
          ) : (
            'Procesar imagen'
          )}
        </button>

        {error && <div className="error-message">Error: {error}</div>}
      </form>

      <div className="segmentation-results">
        <div className="segmentation-summary">
          <div className="summary-card">
            <span className="summary-label">Fondo usado</span>
            <strong>{result?.background_name || 'Sin procesar'}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-label">Area segmentada</span>
            <strong>
              {typeof result?.area_percent === 'number'
                ? `${result.area_percent.toFixed(2)}%`
                : 'Sin datos'}
            </strong>
          </div>
        </div>

        <div className="preview-grid">
          <div className="preview-card preview-card--wide">
            <h3>Resultado final</h3>
            {result?.result_image ? (
              <img
                src={toBase64Image(result.result_image)}
                alt="Resultado final segmentado"
                className="preview-image preview-image--result"
              />
            ) : previewUrl ? (
              <img
                src={previewUrl}
                alt="Vista previa de la imagen cargada"
                className="preview-image preview-image--result"
              />
            ) : (
              <div className="preview-placeholder">Aqui veras el resultado final.</div>
            )}
          </div>

          <div className="preview-card">
            <h3>Original</h3>
            {result?.original_image ? (
              <img
                src={toBase64Image(result.original_image)}
                alt="Imagen original"
                className="preview-image"
              />
            ) : previewUrl ? (
              <img src={previewUrl} alt="Imagen original cargada" className="preview-image" />
            ) : (
              <div className="preview-placeholder">Sin imagen original.</div>
            )}
          </div>

          <div className="preview-card">
            <h3>Mascara</h3>
            {result?.mask_image ? (
              <img
                src={toBase64Image(result.mask_image)}
                alt="Mascara segmentada"
                className="preview-image"
              />
            ) : (
              <div className="preview-placeholder">
                La mascara aparecera despues del procesamiento.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
