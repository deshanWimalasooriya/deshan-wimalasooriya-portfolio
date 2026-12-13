const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const isCloudinaryConfigured = Boolean(
  cloudName && uploadPreset && !String(cloudName).startsWith('your-')
);

export function validateImageFile(file) {
  if (!file) {
    return 'Please select an image file.';
  }
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Unsupported format. Please upload a JPG, PNG, WebP, or GIF image.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'Image exceeds the 5 MB size limit.';
  }
  return null;
}

/**
 * Uploads an image file directly to Cloudinary using an unsigned upload preset.
 * Returns the optimized `secure_url`.
 */
export function uploadImageToCloudinary(file, onProgress) {
  return new Promise((resolve, reject) => {
    const validationError = validateImageFile(file);
    if (validationError) {
      reject(new Error(validationError));
      return;
    }

    if (!isCloudinaryConfigured) {
      reject(
        new Error(
          'Cloudinary environment variables are not configured. Use the image URL input instead.'
        )
      );
      return;
    }

    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
      cloudName
    )}/image/upload`;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && typeof onProgress === 'function') {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    });

    xhr.addEventListener('load', () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) {
          resolve(data.secure_url);
        } else {
          reject(
            new Error(
              data?.error?.message ||
                `Cloudinary upload failed (HTTP ${xhr.status}).`
            )
          );
        }
      } catch {
        reject(new Error('Invalid response from Cloudinary.'));
      }
    });

    xhr.addEventListener('error', () => {
      reject(new Error('Network error while uploading image to Cloudinary.'));
    });

    xhr.send(formData);
  });
}
