import React, { useMemo, useState } from 'react';
import { Box, Button, Card, CardContent, Grid, TextField, Typography, Alert } from '@mui/material';
import { shortenUrl, Log } from '../services/api';

const emptyRow = () => ({ url: '', minutes: '30', code: '', error: null, result: null, loading: false });

const URLShortenerPage = () => {
  const [rows, setRows] = useState(Array.from({ length: 5 }, emptyRow));
  const [globalError, setGlobalError] = useState('');

  const isValidUrl = (value) => {
    try { new URL(value); return true; } catch { return false; }
  };
  const isValidMinutes = (value) => Number.isInteger(Number(value)) && Number(value) > 0;

  const handleChange = (index, field, value) => {
    setRows((prev) => prev.map((r, i) => (i === index ? { ...r, [field]: value, error: null } : r)));
  };

  const anyLoading = useMemo(() => rows.some(r => r.loading), [rows]);

  const submitRow = async (index) => {
    const row = rows[index];
    const minutes = row.minutes?.toString().trim() === '' ? '30' : row.minutes;
    if (!isValidUrl(row.url)) {
      setRows((prev) => prev.map((r, i) => (i === index ? { ...r, error: 'Enter a valid URL' } : r)));
      Log('frontend','error','validation','Invalid URL input');
      return;
    }
    if (!isValidMinutes(minutes)) {
      setRows((prev) => prev.map((r, i) => (i === index ? { ...r, error: 'Minutes must be a positive integer' } : r)));
      Log('frontend','error','validation','Invalid minutes input');
      return;
    }

    try {
      setGlobalError('');
      setRows((prev) => prev.map((r, i) => (i === index ? { ...r, loading: true, error: null } : r)));
      const res = await shortenUrl(row.url, Number(minutes), row.code || null);
      await Log('frontend','info','shorten',`Shortened ${row.url}`);
      setRows((prev) => prev.map((r, i) => (i === index ? { ...r, result: res, loading: false } : r)));
    } catch (e) {
      setRows((prev) => prev.map((r, i) => (i === index ? { ...r, loading: false, error: e.message || 'Failed to shorten URL' } : r)));
      setGlobalError('One or more requests failed. Please try again.');
    }
  };

  const submitAll = async () => {
    // Trigger only valid, non-empty rows
    await Promise.all(rows.map(async (r, i) => {
      if (r.url.trim() !== '') {
        await submitRow(i);
      }
    }));
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>URL Shortener</Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>Enter up to 5 URLs, choose optional validity (minutes) and preferred shortcode.</Typography>

      {globalError && (
        <Alert severity="error" sx={{ mb: 2 }}>{globalError}</Alert>
      )}

      <Grid container spacing={2}>
        {rows.map((row, index) => (
          <Grid item xs={12} key={index}>
            <Card variant="outlined">
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Original URL"
                      placeholder="https://example.com/very/long/url"
                      fullWidth
                      value={row.url}
                      onChange={(e) => handleChange(index, 'url', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={6} md={2}>
                    <TextField
                      label="Validity (min)"
                      type="number"
                      fullWidth
                      value={row.minutes}
                      onChange={(e) => handleChange(index, 'minutes', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={6} md={2}>
                    <TextField
                      label="Preferred shortcode"
                      fullWidth
                      value={row.code}
                      onChange={(e) => handleChange(index, 'code', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Button fullWidth variant="contained" disabled={row.loading} onClick={() => submitRow(index)}>
                      {row.loading ? 'Submitting...' : 'Shorten'}
                    </Button>
                  </Grid>
                </Grid>
                {row.error && <Alert severity="error" sx={{ mt: 2 }}>{row.error}</Alert>}
                {row.result && (
                  <Alert severity="success" sx={{ mt: 2 }}>
                    <Box>
                      <Typography variant="subtitle2">Short URL</Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>{row.result.shortUrl || row.result.shortcode || 'N/A'}</Typography>
                      <Typography variant="subtitle2">Expires</Typography>
                      <Typography variant="body2">
                        {row.result.expiresAt ? new Date(row.result.expiresAt).toLocaleString() : 'Computed from validity'}
                      </Typography>
                    </Box>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
        <Button variant="outlined" onClick={() => setRows(Array.from({ length: 5 }, emptyRow))} disabled={anyLoading}>Clear</Button>
        <Button variant="contained" onClick={submitAll} disabled={anyLoading}>Shorten All</Button>
      </Box>
    </Box>
  );
};

export default URLShortenerPage;


