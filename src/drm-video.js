// DRM Video Download via Screen Capture
// Uses MediaRecorder API to capture video playback

let recording = false;
let mediaRecorder = null;
let recordedChunks = [];

async function downloadDRMVideo(videoElement, filename) {
    console.log('[personal-downloader] Starting DRM video capture...');
    
    // Create a canvas to draw video frames
    const canvas = document.createElement('canvas');
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;
    const ctx = canvas.getContext('2d');
    
    // Start recording
    const stream = canvas.captureStream(30); // 30 FPS
    mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm',
        videoBitsPerSecond: 5000000
    });
    
    recordedChunks = [];
    
    mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };
    
    mediaRecorder.onstop = async () => {
        console.log('[personal-downloader] Recording stopped, saving...');
        const blob = new Blob(recordedChunks, { type: 'video/webm' });
        await saveBlob(blob, filename);
        cleanup();
    };
    
    mediaRecorder.start(100); // Collect data every 100ms
    recording = true;
    
    // Draw video frames to canvas
    const drawFrame = () => {
        if (!recording || videoElement.paused || videoElement.ended) return;
        
        ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
        requestAnimationFrame(drawFrame);
    };
    
    // Play the video and start drawing frames
    videoElement.play();
    drawFrame();
    
    // Stop recording when video ends
    videoElement.onended = () => {
        console.log('[personal-downloader] Video ended, stopping recording...');
        mediaRecorder.stop();
        recording = false;
    };
    
    return new Promise((resolve) => {
        mediaRecorder.onstop = async () => {
            const blob = new Blob(recordedChunks, { type: 'video/webm' });
            await saveBlob(blob, filename);
            cleanup();
            resolve();
        };
    });
}

function cleanup() {
    if (mediaRecorder) {
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
        mediaRecorder = null;
    }
}

async function saveBlob(blob, filename) {
    // Convert blob to base64 for service worker download
    const arrayBuffer = await blob.arrayBuffer();
    const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
    
    // Send to background service worker
    chrome.runtime.sendMessage({
        type: 'save-file',
        filename: filename,
        content: base64,
        type: 'video/webm'
    });
}

// Export for use
export { downloadDRMVideo };
