// ============================================================
// CASO DE ESTUDIO: SISTEMA DE GESTIÓN DE BIBLIOTECA
// Motor: MongoDB
// COLECCIÓN: PRÉSTAMOS
// ============================================================

use("Biblioteca");

// ============================================================
// INSERCIÓN
// ============================================================

db.Prestamos.insertMany([
  {
    _id: 1,
    usuario_id: 1,
    libro_id: 1,
    fecha_prestamo: "2026-03-01",
    fecha_limite_devolucion: "2026-03-15"
  },
  {
    _id: 2,
    usuario_id: 1,
    libro_id: 2,
    fecha_prestamo: "2026-03-05",
    fecha_limite_devolucion: "2026-03-19"
  },
  {
    _id: 3,
    usuario_id: 2,
    libro_id: 3,
    fecha_prestamo: "2026-03-08",
    fecha_limite_devolucion: "2026-03-22"
  },
  {
    _id: 4,
    usuario_id: 4,
    libro_id: 5,
    fecha_prestamo: "2026-03-10",
    fecha_limite_devolucion: "2026-03-24"
  },
  {
    _id: 5,
    usuario_id: 5,
    libro_id: 6,
    fecha_prestamo: "2026-03-12",
    fecha_limite_devolucion: "2026-03-26"
  },
  {
    _id: 6,
    usuario_id: 5,
    libro_id: 7,
    fecha_prestamo: "2026-03-12",
    fecha_limite_devolucion: "2026-03-26"
  },
  {
    _id: 7,
    usuario_id: 7,
    libro_id: 4,
    fecha_prestamo: "2026-03-14",
    fecha_limite_devolucion: "2026-03-28"
  },
  {
    _id: 8,
    usuario_id: 9,
    libro_id: 8,
    fecha_prestamo: "2026-03-15",
    fecha_limite_devolucion: "2026-03-29"
  },
  {
    _id: 9,
    usuario_id: 3,
    libro_id: 1,
    fecha_prestamo: "2026-02-20",
    fecha_limite_devolucion: "2026-03-06"
  },
  {
    _id: 10,
    usuario_id: 6,
    libro_id: 3,
    fecha_prestamo: "2026-02-25",
    fecha_limite_devolucion: "2026-03-11"
  }
]);

// ============================================================
// ACTUALIZACIÓN
// ============================================================

// Registrar la devolución de un préstamo
db.Prestamos.updateOne({ _id: 9 }, { $set: { devuelto: true, fecha_devolucion: "2026-03-06" } });

// Extender la fecha límite de devolución de un préstamo
db.Prestamos.updateOne({ _id: 3 }, { $set: { fecha_limite_devolucion: "2026-04-05" } });

// Registrar un préstamo como devuelto con retraso
db.Prestamos.updateOne({ _id: 10 }, { $set: { devuelto: true, fecha_devolucion: "2026-03-18", con_retraso: true } });

// Agregar una observación a un préstamo
db.Prestamos.updateOne({ _id: 5 }, { $set: { observacion: "Usuario solicitó renovación" } });

// Marcar un préstamo como en proceso de devolución
db.Prestamos.updateOne({ _id: 8 }, { $set: { estado: "En proceso de devolución" } });

// ============================================================
// ELIMINACIÓN
// ============================================================

// Eliminar registros de préstamos que ya cerraron, porque los libros fueron devueltos
db.Prestamos.deleteOne({ _id: 9 });
db.Prestamos.deleteOne({ _id: 10 });

// ============================================================
// LECTURA
// ============================================================

// Todos los préstamos
db.Prestamos.find().pretty();

// Préstamos activos (los libros no han sido devueltos)
db.Prestamos.find({ devuelto: { $exists: false } }, { usuario_id: 1, libro_id: 1, fecha_prestamo: 1, fecha_limite_devolucion: 1 }).pretty();

// Préstamos devueltos
db.Prestamos.find({ devuelto: true }, { usuario_id: 1, libro_id: 1, fecha_devolucion: 1 }).pretty();

// Préstamos realizados en marzo de 2026
db.Prestamos.find({ fecha_prestamo: { $gte: "2026-03-01", $lte: "2026-03-31" } }, { usuario_id: 1, libro_id: 1, fecha_prestamo: 1 }).pretty();

// Préstamos que tienen un retraso en la devolución
db.Prestamos.find({ con_retraso: true }, { usuario_id: 1, libro_id: 1, fecha_limite_devolucion: 1, fecha_devolucion: 1 }).pretty();