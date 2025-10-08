const { supabase } = require('./config');

// ID del usuario de emergencia hardcoded
const emergencyUserId = '750b4f1d-3912-4802-8df2-e6544ba860fd';

// Obtener todas las reservas (Admin)
async function getReservas(req, res) {
  const { data, error } = await supabase
    .from('reservas')
    .select(`
      id,
      fecha,
      estado,
      created_at,
      cliente:cliente_id (
        id,
        nombre,
        correo,
        telefono
      ),
      mascota:mascota_id (
        id,
        nombre,
        especie
      ),
      servicio:servicio_id (
        id,
        nombre,
        descripcion
      ),
      veterinario:veterinario_id (
        id,
        nombre
      )
    `)
    .order('fecha', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  const formateadas = data.map((r) => ({
    id: r.id,
    cliente: r.cliente || { nombre: "Sin nombre", id: "", correo: "", telefono: "" },
    mascota: r.mascota || { nombre: "Sin nombre", id: "", especie: "" },
    servicio: r.servicio || { nombre: "Sin servicio", id: "", descripcion: "" },
    veterinario: r.veterinario || { nombre: "Sin veterinario", id: "" },
    fecha: r.fecha,
    estado: r.estado,
    created_at: r.created_at,
  }));
  res.json(formateadas);
}

// Obtener citas
async function getcita(req, res) {
  const { data, error } = await supabase.from('citas').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

async function eliminarcita(req, res) {
  const id = req.params.id;
  const { error } = await supabase.from('citas').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: '✅ Cita eliminada' });
}

async function crearcita(req, res) {
  const { nombre, correo, telefono, fecha } = req.body;
  const { data, error } = await supabase
    .from('citas')
    .insert([{ nombre, correo, telefono, fecha, estado: 'pendiente' }]);
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ message: '✅ Reserva creada correctamente', data });
}

// Obtener reservas de un veterinario
async function getReservasPorVeterinario(req, res) {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('reservas')
    .select(`
      id,
      fecha,
      estado,
      created_at,
      cliente:cliente_id (
        id,
        nombre,
        correo,
        telefono
      ),
      mascota:mascota_id (
        id,
        nombre,
        especie,
        raza,
        edad,
        sexo
      ),
      servicio:servicio_id (
        id,
        nombre,
        descripcion,
        precio,
        duracion_minutos
      )
    `)
    .eq('veterinario_id', id)
    .order('fecha', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

// Obtener reservas de un usuario (Cliente)
async function getReservasPorUsuario(req, res) {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('reservas')
    .select(`
      id,
      fecha,
      estado,
      created_at,
      cliente:cliente_id (
        id,
        nombre
      ),
      mascota:mascota_id (
        id,
        nombre
      ),
      servicio:servicio_id (
        id,
        nombre
      )
    `)
    .eq('cliente_id', id)
    .order('fecha', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

// Crear una nueva reserva (Usuario)
async function crearReserva(req, res) {
  const { cliente_id, mascota_id, veterinario_id, servicio_id, fecha } = req.body;
  const { data, error } = await supabase
    .from('reservas')
    .insert([{ cliente_id, mascota_id, veterinario_id, servicio_id, fecha, estado: 'pendiente' }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ message: '✅ Reserva creada correctamente', data });
}

// Actualizar estado de reserva (Admin / Veterinario)
async function actualizarReserva(req, res) {
  const { id } = req.params;
  const { estado } = req.body;
  const { data, error } = await supabase
    .from('reservas')
    .update({ estado })
    .eq('id', id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: '✅ Reserva actualizada', data });
}

// Eliminar reserva (Admin)
async function eliminarReserva(req, res) {
  const { id } = req.params;
  const { error } = await supabase.from('reservas').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: '✅ Reserva eliminada' });
}

// Obtener todos los servicios
async function getServicios(req, res) {
  const { data, error } = await supabase
    .from('servicios_veterinarios')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

// CRUD Solicitudes
async function getSolicitudes(req, res) {
  const { data, error } = await supabase
    .from('solicitudes')
    .select(`
      id,
      motivo,
      estado,
      created_at,
      mascota:mascota_id (
        id,
        nombre
      ),
      usuario:usuario_id (
        id,
        nombre
      ),
      veterinario:veterinario_id (
        id,
        nombre
      )
    `)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  const formateadas = data.map((s) => ({
    id: s.id,
    motivo: s.motivo,
    estado: s.estado,
    created_at: s.created_at,
    mascota_nombre: s.mascota?.nombre || "N/D",
    usuario_nombre: s.usuario?.nombre || "N/D",
    veterinario_nombre: s.veterinario?.nombre || "N/D",
  }));
  res.json(formateadas);
}

async function getSolicitudesPorUsuario(req, res) {
  const { id } = req.params;
  const { data, error } = await supabase.from('solicitudes').select('*').eq('usuario_id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}

async function crearSolicitud(req, res) {
  const { usuario_id, mascota_id, veterinario_id, motivo, estado } = req.body;
  const { data, error } = await supabase
    .from('solicitudes')
    .insert([{ usuario_id, mascota_id, veterinario_id, motivo, estado: 'pendiente' }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ message: '✅ Solicitud creada', data });
}

async function actualizarSolicitud(req, res) {
  const { id } = req.params;
  const { estado } = req.body;
  const { data, error } = await supabase
    .from('solicitudes')
    .update({ estado })
    .eq('id', id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: '✅ Solicitud actualizada', data });
}

async function eliminarSolicitud(req, res) {
  const { id } = req.params;
  const { error } = await supabase.from('solicitudes').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: '✅ Solicitud eliminada' });
}

// Crear servicio
async function crearServicio(req, res) {
  const { nombre, descripcion, precio, duracion_minutos } = req.body;
  if (!nombre) return res.status(400).json({ error: "El nombre es obligatorio" });
  const { data, error } = await supabase
    .from('servicios_veterinarios')
    .insert([{ nombre, descripcion, precio, duracion_minutos }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ message: "✅ Servicio creado correctamente", data });
}

// Actualizar servicio
async function actualizarServicio(req, res) {
  const { id } = req.params;
  const { nombre, descripcion, precio, duracion_minutos } = req.body;
  const { data, error } = await supabase
    .from('servicios_veterinarios')
    .update({ nombre, descripcion, precio, duracion_minutos })
    .eq('id', id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "✅ Servicio actualizado", data });
}

// Eliminar servicio
async function eliminarServicio(req, res) {
  const { id } = req.params;
  const { error } = await supabase.from('servicios_veterinarios').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "🗑 Servicio eliminado" });
}

// Obtener todas las llamadas de emergencia (solo del usuario de emergencia)
async function getLlamadasEmergencia(req, res) {
  const { data, error } = await supabase
    .from('llamadas')
    .select(`
      id,
      estado,
      pagado,
      motivo,
      created_at,
      accepted_at,
      ended_at,
      duracion_minutos,
      duracion_segundos,
      duracion_formato,
      precio,
      cliente_telefono,
      cliente_nombre,
      cliente_localizacion,
      cliente:caller_id (
        nombre
      ),
      veterinario:vet_id (
        nombre
      )
    `)
    .eq('caller_id', emergencyUserId)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  const formateadas = data.map((llamada) => ({
    id: llamada.id,
    cliente_nombre: llamada.cliente?.nombre || llamada.cliente_nombre || "N/D",
    veterinario_nombre: llamada.veterinario?.nombre || "N/D",
    duracion_formato: llamada.duracion_formato || "N/D",
    created_at: llamada.created_at,
    accepted_at: llamada.accepted_at,
    ended_at: llamada.ended_at,
    cliente_telefono: llamada.cliente_telefono || "N/D",
    motivo: llamada.motivo || "N/D",
    precio: llamada.precio,
    cliente_localizacion: llamada.cliente_localizacion || "N/D",
    estado: llamada.estado || "pendiente",
    pagado: llamada.pagado || false,
  }));
  res.json(formateadas);
}

// Obtener llamadas normales por veterinario (excluyendo emergencia)
async function getLlamadasNormalesPorVeterinario(req, res) {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('llamadas')
    .select(`
      id,
      estado,
      pagado,
      motivo,
      created_at,
      accepted_at,
      ended_at,
      duracion_minutos,
      duracion_segundos,
      duracion_formato,
      precio,
      cliente_telefono,
      cliente_nombre,
      cliente_localizacion,
      cliente:caller_id (
        nombre
      ),
      veterinario:vet_id (
        nombre
      )
    `)
    .eq('vet_id', id)
    .neq('caller_id', emergencyUserId)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  const formateadas = data.map((llamada) => ({
    id: llamada.id,
    cliente_nombre: llamada.cliente?.nombre || llamada.cliente_nombre || "N/D",
    veterinario_nombre: llamada.veterinario?.nombre || "N/D",
    duracion_formato: llamada.duracion_formato || "N/D",
    created_at: llamada.created_at,
    accepted_at: llamada.accepted_at,
    ended_at: llamada.ended_at,
    cliente_telefono: llamada.cliente_telefono || "N/D",
    motivo: llamada.motivo || "N/D",
    precio: llamada.precio,
    cliente_localizacion: llamada.cliente_localizacion || "N/D",
    estado: llamada.estado || "pendiente",
    pagado: llamada.pagado || false,
  }));
  res.json(formateadas);
}

// Obtener llamadas de emergencia por veterinario (solo emergencia)
// Obtener llamadas de emergencia por veterinario (solo emergencia)
async function getLlamadasEmergenciaPorVeterinario(req, res) {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('llamadas')
    .select(`
      id,
      estado,
      pagado,
      motivo,
      created_at,
      accepted_at,
      ended_at,
      duracion_minutos,
      duracion_segundos,
      duracion_formato,
      precio,
      cliente_telefono,
      nombre,
      cliente_localizacion,
      cliente:caller_id (
        nombre
      ),
      veterinario:vet_id (
        nombre
      )
    `)
    .eq('vet_id', id)
    .eq('caller_id', emergencyUserId)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  const formateadas = data.map((llamada) => ({
    id: llamada.id,
    cliente_nombre: llamada.nombre || "N/D", // Prioriza el campo `nombre` de la tabla `llamadas`
    veterinario_nombre: llamada.veterinario?.nombre || "N/D",
    duracion_formato: llamada.duracion_formato || "N/D",
    created_at: llamada.created_at,
    accepted_at: llamada.accepted_at,
    ended_at: llamada.ended_at,
    cliente_telefono: llamada.cliente_telefono || "N/D",
    motivo: llamada.motivo || "N/D",
    precio: llamada.precio,
    cliente_localizacion: llamada.cliente_localizacion || "N/D",
    estado: llamada.estado || "pendiente",
    pagado: llamada.pagado || false,
  }));
  res.json(formateadas);
}

// Nueva función para obtener llamadas por usuario (caller_id)
async function getLlamadasPorUsuario(req, res) {
  const { id } = req.params; // id es el caller_id
  const { data, error } = await supabase
    .from('llamadas')
    .select(`
      id,
      estado,
      pagado,
      motivo,
      created_at,
      accepted_at,
      ended_at,
      duracion_minutos,
      duracion_segundos,
      duracion_formato,
      precio,
      cliente_telefono,
      cliente_nombre,
      cliente_localizacion,
      cliente:caller_id (
        nombre
      ),
      veterinario:vet_id (
        nombre
      )
    `)
    .eq('caller_id', id)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  const formateadas = data.map((llamada) => ({
    id: llamada.id,
    cliente_nombre: llamada.cliente?.nombre || llamada.cliente_nombre || "N/D",
    veterinario_nombre: llamada.veterinario?.nombre || "N/D",
    duracion_formato: llamada.duracion_formato || "N/D",
    created_at: llamada.created_at,
    accepted_at: llamada.accepted_at,
    ended_at: llamada.ended_at,
    cliente_telefono: llamada.cliente_telefono || "N/D",
    motivo: llamada.motivo || "N/D",
    precio: llamada.precio,
    cliente_localizacion: llamada.cliente_localizacion || "N/D",
    estado: llamada.estado || "pendiente",
    pagado: llamada.pagado || false,
  }));
  res.json(formateadas);
}

// Pagar llamada (actualiza el campo pagado)
async function pagarLlamada(req, res) {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('llamadas')
    .update({ pagado: true })
    .eq('id', id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: '✅ Llamada pagada correctamente', data });
}

module.exports = {
  getReservas,
  getcita,
  eliminarcita,
  crearcita,
  getReservasPorVeterinario,
  getReservasPorUsuario,
  crearReserva,
  actualizarReserva,
  eliminarReserva,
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
  pagarLlamada
};