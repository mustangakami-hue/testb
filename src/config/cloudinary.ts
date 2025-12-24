export const CLOUDINARY_CONFIG = {
  cloud_name: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dpmoq890w',
  api_key: import.meta.env.VITE_CLOUDINARY_API_KEY || '374128771835538',
  upload_preset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'iru_voyage',
};

console.log('🔵 Cloudinary Config:', {
  cloud_name: CLOUDINARY_CONFIG.cloud_name,
  upload_preset: CLOUDINARY_CONFIG.upload_preset,
  api_key: CLOUDINARY_CONFIG.api_key ? 'SET' : 'NOT SET',
});

export async function uploadToCloudinary(file: File, folder: string = 'iru-voyage/photos'): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  
  // Try with upload preset first, then fallback to unsigned upload
  const uploadPreset = CLOUDINARY_CONFIG.upload_preset;
  if (uploadPreset && uploadPreset !== 'undefined') {
    formData.append('upload_preset', uploadPreset);
  }

  console.log('📤 Uploading to Cloudinary:', {
    file: file.name,
    folder: folder,
    preset: uploadPreset || 'UNSIGNED',
    cloudName: CLOUDINARY_CONFIG.cloud_name,
  });

  try {
    const uploadUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloud_name}/image/upload`;
    console.log('🌐 Upload URL:', uploadUrl);

    const response = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
    });

    console.log('📥 Cloudinary Response Status:', response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ Cloudinary error response:', error);
      
      // If preset not found, provide helpful message
      if (error.error?.message?.includes('Upload preset')) {
        throw new Error(`Upload preset "${uploadPreset}" not found in Cloudinary. Create it in your Cloudinary dashboard or update VITE_CLOUDINARY_UPLOAD_PRESET in .env.local`);
      }
      throw new Error(error.error?.message || `Upload failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!data.secure_url) {
      throw new Error('No URL returned from Cloudinary');
    }
    console.log('✅ Image uploaded to Cloudinary:', data.secure_url);
    return data.secure_url;
  } catch (error) {
    console.error('❌ Cloudinary upload error:', error);
    if (error instanceof Error) {
      throw new Error(`Upload failed: ${error.message}`);
    }
    throw new Error('Failed to upload image to cloud storage');
  }
}
