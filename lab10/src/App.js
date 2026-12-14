import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, CircularProgress, Box
} from '@mui/material';
import FormularioProducto from './FormularioProducto';

function App() {
  const [productos, setProductos] = useState([]);
  const [recuperado, setRecuperado] = useState(false);

  useEffect(() => {
    fetch('http://localhost:8000/api/productos/')
      .then((response) => response.json())
      .then((prod) => {
        setProductos(prod);
        setRecuperado(true);
      })
      .catch((err) => console.error(err));
  }, []);

  // Función pasada por props para actualizar la tabla al instante sin recargar
  const agregarProductoALista = (nuevoProducto) => {
    setProductos([...productos, nuevoProducto]);
  };

  if (!recuperado) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10, gap: 2 }}>
        <CircularProgress />
        <Typography variant="h6">Recuperando datos...</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Gestión de Productos
      </Typography>

      <FormularioProducto onProductoAgregado={agregarProductoALista} />

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: '#1976d2' }}>
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Código</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Descripción</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Precio</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productos.map((prod) => (
              <TableRow key={prod.codigo} hover>
                <TableCell>{prod.codigo}</TableCell>
                <TableCell>{prod.descripcion}</TableCell>
                <TableCell>S/ {Number(prod.precio).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default App;