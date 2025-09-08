import React, { useContext } from 'react';
import AppContext from './AppContext';
import { Table, TableHead, TableBody, TableCell, TableRow, Paper } from '@mui/material';

function Statistics() {
  const { data } = useContext(AppContext);
  return (
    <Paper sx={{ p:2, mt:2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Created At</TableCell>
            <TableCell>Expires At</TableCell>
            <TableCell>Clicks</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.urls.map((url, idx) => (
            <TableRow key={idx}>
              <TableCell>{`http://localhost:3000/${url.shortcode}`}</TableCell>
              <TableCell>{url.longUrl}</TableCell>
              <TableCell>{new Date(url.createdAt).toLocaleString()}</TableCell>
              <TableCell>{new Date(url.expiresAt).toLocaleString()}</TableCell>
              <TableCell>{url.clicks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

export default Statistics;
