import React from 'react';
import { Button, Typography, Box, List, ListItem, ListItemText, Chip, CircularProgress } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';

export default function Popup() {
  const [media, setMedia] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [cookies, setCookies] = React.useState('');

  React.useEffect(() => {
    loadPageData();
  }, []);

  async function loadPageData() {
    setLoading(true);
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tabs[0]) {
        const [mediaResp, cookieResp] = await Promise.allSettled([
          chrome.tabs.sendMessage(tabs[0].id, { action: 'get-media' }),
          chrome.tabs.sendMessage(tabs[0].id, { action: 'get-cookies' })
        ]);
        if (mediaResp.status === 'fulfilled' && mediaResp.value?.media) {
          setMedia(mediaResp.value.media);
        }
        if (cookieResp.status === 'fulfilled' && cookieResp.value?.cookies) {
          setCookies(cookieResp.value.cookies);
        }
      }
    } catch (e) {
      console.error('Failed to load page data:', e);
    } finally {
      setLoading(false);
    }
  }

  async function downloadItem(url, index) {
    const ext = url.split('.').pop() || 'jpg';
    const filename = `media-${index}.${ext}`;
    chrome.runtime.sendMessage({
      action: 'download',
      url,
      filename,
      cookies: cookies
    });
  }

  async function downloadAll() {
    media.forEach((item, i) => downloadItem(item.url, i));
  }

  return (
    <Box sx={{ width: 350, p: 2 }}>
      <Box display="flex" alignItems="center" mb={2}>
        <DownloadIcon sx={{ mr: 1 }} />
        <Typography variant="h6">Personal Downloader</Typography>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" p={2}>
          <CircularProgress />
        </Box>
      ) : media.length === 0 ? (
        <Typography color="text.secondary">No media found on this page.</Typography>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" mb={1}>
            Found {media.length} items
          </Typography>
          <List dense>
            {media.slice(0, 10).map((item, i) => (
              <ListItem key={i} button onClick={() => downloadItem(item.url, i)}>
                <ListItemText
                  primary={`Item ${i + 1}`}
                  secondary={item.type}
                />
                <Chip label={item.type} size="small" />
              </ListItem>
            ))}
          </List>
          <Button
            fullWidth
            variant="contained"
            onClick={downloadAll}
            sx={{ mt: 2 }}
          >
            Download All ({media.length})
          </Button>
        </>
      )}
    </Box>
  );
}
