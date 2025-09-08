import React, { useState, useContext } from 'react';
import { Button, TextField, Grid, Paper } from '@mui/material';
import AppContext from './AppContext';
import { generateShortcode } from './utils/generateShortcode';

const isValidUrl = url => /^https?:\/\/[^\s$.?#].[^\s]*$/.test(url);

function UrlShortener() {
  const { data, handleAction } = useContext(AppContext);
  const [inputs, setInputs] = useState([
    { longUrl: '', validity: 30, shortcode: '' },
    { longUrl: '', validity: 30, shortcode: '' },
    { longUrl: '', validity: 30, shortcode: '' },
    { longUrl: '', validity: 30, shortcode: '' },
    { longUrl: '', validity: 30, shortcode: '' }
  ]);
  const [errors, setErrors] = useState([null, null, null, null, null]);

  const handleInput = (idx, field, value) => {
    const newInputs = [...inputs];
    newInputs[idx][field] = value;
    setInputs(newInputs);
  };

  const handleSubmit = () => {
    let errArray = [];
    let usedCodes = data.urls.map(u => u.shortcode);
    inputs.forEach((input, i) => {
      let err = null;
      if (!input.longUrl) return;
      if (!isValidUrl(input.longUrl)) err = 'Invalid URL format.';
      if (input.shortcode && usedCodes.includes(input.shortcode)) err = 'Shortcode not unique!';
      if (!input.shortcode) input.shortcode = generateShortcode(usedCodes);
      usedCodes.push(input.shortcode);
      if (!err) {
        handleAction('CREATE_URL', {
          longUrl: input.longUrl,
          shortcode: input.shortcode,
          validity: parseInt(input.validity) || 30,
          createdAt: Date.now(),
          expiresAt: Date.now() + ((parseInt(input.validity) || 30) * 60000),
          clicks: 0
        });
      }
      errArray[i] = err;
    });
    setErrors(errArray);
  };

  return (
    <Paper sx={{ p: 2, mt: 2 }}>
      <Grid container spacing={2}>
        {inputs.map((input, idx) => (
          <Grid item xs={12} key={idx}>
            <Grid container spacing={2}>
              <Grid item xs={5}>
                <TextField
                  label="Long URL"
                  fullWidth
                  value={input.longUrl}
                  onChange={e => handleInput(idx, 'longUrl', e.target.value)}
                  error={!!errors[idx]}
                  helperText={errors[idx]}
                />
              </Grid>
              <Grid item xs={3}>
                <TextField
                  label="Validity (min)"
                  type="number"
                  fullWidth
                  value={input.validity}
                  onChange={e => handleInput(idx, 'validity', e.target.value)}
                />
              </Grid>
              <Grid item xs={3}>
                <TextField
                  label="Custom Shortcode"
                  fullWidth
                  value={input.shortcode}
                  onChange={e => handleInput(idx, 'shortcode', e.target.value)}
                />
              </Grid>
            </Grid>
          </Grid>
        ))}
        <Grid item xs={12}>
          <Button variant="contained" onClick={handleSubmit}>Shorten URLs</Button>
        </Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mt: 4 }}>
        {data.urls.map((url, idx) => (
          <Grid item xs={12} key={idx}>
            <Paper sx={{ p: 2 }}>
              <b>Short URL: </b> {`http://localhost:3000/${url.shortcode}`} <br/>
              <b>Original:</b> {url.longUrl} <br/>
              <b>Expires:</b> {new Date(url.expiresAt).toLocaleString()}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}

export default UrlShortener;
