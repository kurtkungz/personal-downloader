// DRM decryption module - AES decryption for Privacy.com.br videos
// Uses Web Crypto API as a simplified alternative to the original's WASM AES module

export async function decryptDRM(videoUrl, audioUrl, key, filename) {
  console.log('[personal-downloader] Decrypting DRM content...');
  
  // Fetch encrypted video and audio
  const [videoResp, audioResp] = await Promise.all([
    fetch(videoUrl, { credentials: 'include' }),
    fetch(audioUrl, { credentials: 'include' })
  ]);
  
  const videoBuffer = await videoResp.arrayBuffer();
  const audioBuffer = await audioResp.arrayBuffer();
  
  // Decrypt using AES-CBC
  const keyBytes = keyToBytes(key);
  const iv = new Uint8Array(16);
  
  const decryptedVideo = await aesDecrypt(keyBytes, iv, videoBuffer);
  const decryptedAudio = await aesDecrypt(keyBytes, iv, audioBuffer);
  
  // Mux video and audio (simplified - would use mediabunny in production)
  const muxed = await muxVideoAudio(decryptedVideo, decryptedAudio);
  
  // Trigger download
  downloadBlob(muxed, filename || 'decrypted-video.mp4');
}

function keyToBytes(key) {
  // Convert hex key string to bytes
  const bytes = new Uint8Array(key.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(key.substr(i * 2, 2), 16);
  }
  return bytes;
}

async function aesDecrypt(keyBytes, iv, data) {
  // Import AES key
  const key = await crypto.subtle.importKey(
    'raw',
    keyBytes.buffer,
    'AES-CBC',
    false,
    ['decrypt']
  );
  
  // Decrypt
  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-CBC', iv: iv.buffer },
    key,
    data
  );
  
  return decrypted;
}

async function muxVideoAudio(video, audio) {
  // Simplified muxing - in production would use mediabunny or similar
  // Just concatenate for now (simplified approach)
  
  const combined = new Uint8Array(video.byteLength + audio.byteLength);
  combined.set(new Uint8Array(video), 0);
  combined.set(new Uint8Array(audio), video.byteLength);
  
  return new Blob([combined], { type: 'video/mp4' });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
