import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_PREDICT;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout for model inference
});

/**
 * Mengirimkan gambar X-Ray ke backend untuk prediksi pneumonia.
 * @param {File} imageFile - File gambar X-Ray (.png, .jpg, .jpeg)
 * @returns {Promise<{label: string, confidence: number}>} Hasil prediksi
 */
export async function predictImage(imageFile) {
  const formData = new FormData();
  formData.append('file', imageFile);

  try {
    const response = await apiClient.post("", formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.detail || 'Terjadi kesalahan pada server.';
      throw new Error(message);
    } else if (error.request) {
      // No response received
      throw new Error(
        'Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.'
      );
    } else {
      throw new Error('Terjadi kesalahan. Silakan coba lagi.');
    }
  }
}
