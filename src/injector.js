// Auth injector - hooks browser APIs to capture auth tokens
// Based on StreamFork's mix.js approach

let authState = {
  onlyfans: null,
  fansly: null,
  privacy: null
};

// Hook XMLHttpRequest to capture requests
const origOpen = XMLHttpRequest.prototype.open;
XMLHttpRequest.prototype.open = function(method, url) {
  this.addEventListener('load', function() {
    captureRequest(method, url, this);
  });
  return origOpen.apply(this, arguments);
};

// Hook fetch
const origFetch = window.fetch;
window.fetch = function(url, options) {
  return origFetch(url, options).then(response => {
    const method = (options && options.method) || 'GET';
    captureRequest(method, url, response);
    return response;
  });
};

function captureRequest(method, url, response) {
  // Capture OnlyFans auth
  if (url.includes('onlyfans.com') && method === 'GET') {
    const cookies = document.cookie;
    if (cookies && !authState.onlyfans) {
      authState.onlyfans = cookies;
      notifyAuth('onlyfans');
    }
  }
  
  // Capture Fansly auth
  if (url.includes('fansly.com')) {
    const cookies = document.cookie;
    if (cookies && !authState.fansly) {
      authState.fansly = cookies;
      notifyAuth('fansly');
    }
  }
  
  // Capture Privacy auth token
  if (url.includes('privacy.com.br') || url.includes('justforfans.app')) {
    const token = extractPrivacyToken(response);
    if (token) {
      authState.privacy = token;
      notifyAuth('privacy');
    }
  }
}

function extractPrivacyToken(response) {
  // Privacy.com.br tokens are typically in response headers or data
  if (response.headers) {
    const token = response.headers.get('x-authorization-token');
    if (token) return token;
  }
  return null;
}

function notifyAuth(platform) {
  chrome.runtime.sendMessage({
    action: 'auth-captured',
    platform: platform
  });
}

// Periodic auth sync (every 5 seconds like the original)
setInterval(() => {
  chrome.runtime.sendMessage({
    action: 'auth-sync'
  });
}, 5000);
