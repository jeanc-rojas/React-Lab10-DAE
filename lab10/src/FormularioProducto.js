import React, { useState } from 'react';
import { TextField, Button, Box, Paper, Typography } from '@mui/material';

function FormularioProducto({ onProductoAgregado }) {
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Evita recargar la página

    fetch('http://localhost:8000/api/productos/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        descripcion: descripcion,
        precio: parseFloat(precio)
      })
    })
      .then((response) => {
        if (!response.ok) throw new Error('Error al guardar');
        return response.json();
      })
      .then((nuevoProducto) => {
        onProductoAgregado(nuevoProducto); // Comunica el nuevo dato al padre vía props
        setDescripcion(''); // Limpia los inputs
        setPrecio('');
      })
      .catch((error) => console.error('Error:', error));
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h6" gutterBottom>
        Registrar Nuevo Producto
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          label="Descripción"
          variant="outlined"
          size="small"
          required
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <TextField
          label="Precio (S/)"
          type="number"
          inputProps={{ step: '0.01' }}
          variant="outlined"
          size="small"
          required
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <Button type="submit" variant="contained" color="primary">
            Agregar
        </Button>
      </Box>
    </Paper>
  );
}

export default FormularioProducto;
