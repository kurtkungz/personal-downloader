import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Switch, FormControlLabel, Button, Divider } from '@mui/material';

export default function Options() {
  const [config, setConfig] = useState({
    downloadFolder: '',
    useOriginalNames: true,
    downloadMetadata: false,
    maxResolution: 'original',
    downloadAudio: true,
    downloadThumbnails: false
  });

  useEffect(() => {
    loadConfig();
  }, []);

  async function loadConfig() {
    try {
      const result = await chrome.storage.sync.get(null);
      if (result) setConfig({ ...config, ...result });
    } catch (e) {
      console.error('Failed to load config:', e);
    }
  }

  async function saveConfig() {
    try {
      await chrome.storage.sync.set(config);
      alert('Settings saved!');
    } catch (e) {
      console.error('Failed to save config:', e);
    }
  }

  function handleChange(field, value) {
    setConfig({ ...config, [field]: value });
  }

  return (
    <Box sx={{ maxWidth: 600, margin: '40px auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Personal Media Downloader - Settings
      </Typography>

      <TextField
        label="Download Folder Name"
        value={config.downloadFolder}
        onChange={(e) => handleChange('downloadFolder', e.target.value)}
        fullWidth
        margin="normal"
        placeholder="Downloads"
      />

      <FormControlLabel
        control={
          <Switch
            checked={config.useOriginalNames}
            onChange={(e) => handleChange('useOriginalNames', e.target.checked)}
          />
        }
        label="Use Original Filenames"
      />

      <FormControlLabel
        control={
          <Switch
            checked={config.downloadMetadata}
            onChange={(e) => handleChange('downloadMetadata', e.target.checked)}
          />
        }
        label="Download Metadata (JSON)"
      />

      <FormControlLabel
        control={
          <Switch
            checked={config.downloadAudio}
            onChange={(e) => handleChange('downloadAudio', e.target.checked)}
          />
        }
        label="Download Video Audio Tracks"
      />

      <FormControlLabel
        control={
          <Switch
            checked={config.downloadThumbnails}
            onChange={(e) => handleChange('downloadThumbnails', e.target.checked)}
          />
        }
        label="Download Thumbnails"
      />

      <Divider sx={{ my: 2 }} />

      <Button variant="contained" onClick={saveConfig}>
        Save Settings
      </Button>
    </Box>
  );
}
