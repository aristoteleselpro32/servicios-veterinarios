const express = require('express');
const {
  getReservas,
  getReservasPorVeterinario,
  getReservasPorUsuario,
  crearReserva,
  actualizarReserva,
  eliminarReserva,
  getcita,
  crearcita,
  eliminarcita,
  getServicios,
  getSolicitudes,
  getSolicitudesPorUsuario,
  crearSolicitud,
  actualizarSolicitud,
  eliminarSolicitud,
  crearServicio,
  actualizarServicio,
  eliminarServicio,
  getLlamadasEmergencia,
  getLlamadasNormalesPorVeterinario,
  getLlamadasEmergenciaPorVeterinario,
  getLlamadasPorUsuario,
  pagarLlamada,
} = require('./controllers');

const router = express.Router();
router.put('/llamadas/:id/pagar', pagarLlamada);
router.get('/reservas', getReservas);
router.get('/reservas/veterinario/:id', getReservasPorVeterinario);
router.get('/reservas/usuario/:id', getReservasPorUsuario);
router.post('/reservas', crearReserva);
router.put('/reservas/:id', actualizarReserva);
router.delete('/reservas/:id', eliminarReserva);
router.post('/citas', crearcita);
router.get('/citas', getcita);
router.delete('/citas/:id', eliminarcita);
router.get('/servicios', getServicios);
router.get('/solicitudes', getSolicitudes);
router.get('/solicitudes/usuario/:id', getSolicitudesPorUsuario);
router.post('/solicitudes', crearSolicitud);
router.put('/solicitudes/:id', actualizarSolicitud);
router.delete('/solicitudes/:id', eliminarSolicitud);
router.post('/servicios', crearServicio);
router.put('/servicios/:id', actualizarServicio);
router.delete('/servicios/:id', eliminarServicio);

// Nuevo endpoint para llamadas de emergencia
router.get('/llamadas/emergencias/veterinario/:id', getLlamadasEmergenciaPorVeterinario);
router.get('/llamadas/emergencias', getLlamadasEmergencia);
router.get('/llamadas/normales/veterinario/:id', getLlamadasNormalesPorVeterinario);
router.get('/llamadas/usuario/:id', getLlamadasPorUsuario);

module.exports = router;