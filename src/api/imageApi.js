import { API_URL } from '../constants/config';

async function parseErrorResponse(response, fallbackMessage) {
  try {
    const data = await response.json();
    if (typeof data?.detail === 'string' && data.detail.trim() !== '') {
      return data.detail;
    }
  } catch {
    // Si la respuesta no es JSON valido, usamos el mensaje por defecto.
  }

  return fallbackMessage;
}

export async function generateSingleImage({ seed, truncation_psi, noise_mode }) {
  const response = await fetch(`${API_URL}/generateSingle`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seed, truncation_psi, noise_mode }),
  });

  if (!response.ok) {
    throw new Error(await parseErrorResponse(response, 'Error al generar la imagen'));
  }

  return response.json();
}

export async function generateMultipleImages({ truncation_psi, noise_mode, number }) {
  const response = await fetch(`${API_URL}/generateSeveral`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ truncation_psi, noise_mode, number }),
  });

  if (!response.ok) {
    throw new Error(await parseErrorResponse(response, 'Error al generar las imagenes'));
  }

  return response.json();
}

export async function segmentPetroglyph({
  file,
  threshold = '0.5',
  min_area = '150',
  line_width = '2',
  include_previews = 'true',
}) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('threshold', threshold);
  formData.append('min_area', min_area);
  formData.append('line_width', line_width);
  formData.append('include_previews', include_previews);

  const response = await fetch(`${API_URL}/segmentPetroglyph`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorResponse(response, 'Error al procesar la segmentacion del petroglifo')
    );
  }

  return response.json();
}
