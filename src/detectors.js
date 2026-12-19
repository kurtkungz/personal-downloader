// Platform-specific media detectors for OnlyFans, Fansly, JustForFans

export function detectOnlyFansMedia() {
  const media = [];
  
  // Detect photos in posts
  document.querySelectorAll('.of-photo, [data-media]').forEach(el => {
    const img = el.querySelector('img');
    if (img && img.src) {
      media.push({
        type: 'photo',
        url: img.src,
        element: el,
        platform: 'onlyfans'
      });
    }
  });
  
  // Detect videos
  document.querySelectorAll('video').forEach(el => {
    if (el.src && !media.some(m => m.url === el.src)) {
      media.push({
        type: 'video',
        url: el.src,
        element: el,
        platform: 'onlyfans'
      });
    }
  });
  
  return media;
}

export function detectFanslyMedia() {
  const media = [];
  
  // Fansly uses different class names
  document.querySelectorAll('.post-media, .media-container').forEach(el => {
    el.querySelectorAll('img, video').forEach(m => {
      if (m.tagName === 'IMG' && m.src) {
        media.push({
          type: 'photo',
          url: m.src,
          element: m,
          platform: 'fansly'
        });
      } else if (m.tagName === 'VIDEO' && m.src) {
        media.push({
          type: 'video',
          url: m.src,
          element: m,
          platform: 'fansly'
        });
      }
    });
  });
  
  return media;
}

export function detectJustForFansMedia() {
  const media = [];
  
  // JustForFans/Privacy uses similar structure
  document.querySelectorAll('.media-item, .post-photo').forEach(el => {
    const img = el.querySelector('img');
    if (img && img.src) {
      media.push({
        type: 'photo',
        url: img.src,
        element: el,
        platform: 'justforfans'
      });
    }
  });
  
  document.querySelectorAll('video').forEach(el => {
    if (el.src && !media.some(m => m.url === el.src)) {
      media.push({
        type: 'video',
        url: el.src,
        element: el,
        platform: 'justforfans'
      });
    }
  });
  
  return media;
}

export function getDetectorForPlatform(hostname) {
  if (hostname.includes('onlyfans')) {
    return detectOnlyFansMedia;
  } else if (hostname.includes('fansly')) {
    return detectFanslyMedia;
  } else if (hostname.includes('justforfans') || hostname.includes('privacy')) {
    return detectJustForFansMedia;
  }
  return detectOnlyFansMedia; // Default
}
