// ============================================================
// CASO DE ESTUDIO: SISTEMA DE GESTIÓN DE BIBLIOTECA
// Motor: MongoDB
// COLECCIÓN: USUARIOS
// ============================================================

use("Biblioteca");

// ============================================================
// INSERCIÓN
// ============================================================

db.Usuarios.insertMany([
  {
    _id: 1,
    nombre: "Sofía Martínez",
    correo: "sofia.martinez@email.com",
    telefono: "3101234567",
    direccion: "Calle 45 #12-34, Medellín",
    libros_prestados: [1, 2]
  },
  {
    _id: 2,
    nombre: "Andrés López",
    correo: "andres.lopez@email.com",
    telefono: "3209876543",
    direccion: "Carrera 70 #55-20, Bogotá",
    libros_prestados: [3]
  },
  {
    _id: 3,
    nombre: "Valentina Gómez",
    correo: "valentina.gomez@email.com",
    telefono: "3154567890",
    direccion: "Avenida 80 #30-15, Cali",
    libros_prestados: []
  },
  {
    _id: 4,
    nombre: "Carlos Herrera",
    correo: "carlos.herrera@email.com",
    telefono: "3007654321",
    direccion: "Calle 10 #5-67, Barranquilla",
    libros_prestados: [5]
  },
  {
    _id: 5,
    nombre: "Laura Díaz",
    correo: "laura.diaz@email.com",
    telefono: "3113456789",
    direccion: "Carrera 15 #22-08, Medellín",
    libros_prestados: [6, 7]
  },
  {
    _id: 6,
    nombre: "Juan Pérez",
    correo: "juan.perez@email.com",
    telefono: "3228765432",
    direccion: "Calle 93 #45-12, Bogotá",
    libros_prestados: []
  },
  {
    _id: 7,
    nombre: "Mariana Torres",
    correo: "mariana.torres@email.com",
    telefono: "3169012345",
    direccion: "Diagonal 40 #18-55, Bucaramanga",
    libros_prestados: [4]
  },
  {
    _id: 8,
    nombre: "Felipe Ramírez",
    correo: "felipe.ramirez@email.com",
    telefono: "3056789012",
    direccion: "Transversal 33 #60-90, Manizales",
    libros_prestados: []
  },
  {
    _id: 9,
    nombre: "Daniela Castro",
    correo: "daniela.castro@email.com",
    telefono: "3184321098",
    direccion: "Calle 72 #8-24, Pereira",
    libros_prestados: [8]
  },
  {
    _id: 10,
    nombre: "Santiago Vargas",
    correo: "santiago.vargas@email.com",
    telefono: "3012345678",
    direccion: "Carrera 50 #10-33, Cartagena",
    libros_prestados: []
  }
]);


// ============================================================
// ACTUALIZACIÓN
// ============================================================

// Actualizar el correo electrónico
db.Usuarios.updateOne({ _id: 1 }, { $set: { correo: "sofia.martinez2025@email.com" } });

// Agregar un libro prestado al historial de préstamos de un usuario
db.Usuarios.updateOne({ _id: 3 }, { $push: { libros_prestados: 2 } });

// Actualizar la dirección
db.Usuarios.updateOne({ _id: 5 }, { $set: { direccion: "Carrera 30 #48-17, Medellín" } });

// Actualizar el teléfono
db.Usuarios.updateOne({ _id: 7 }, { $set: { telefono: "3175556677" } });

// Marcar un usuario como suspendido
db.Usuarios.updateOne({ _id: 9 }, { $set: { suspendido: true, motivo_suspension: "Devolución tardía" } });


// ============================================================
// ELIMINACIÓN
// ============================================================

db.Usuarios.deleteOne({ _id: 3 });
db.Usuarios.deleteOne({ _id: 10 });


// ============================================================
// LECTURA
// ============================================================

// Todos los usuarios
db.Usuarios.find().pretty();

// Usuarios con libros prestados actualmente
db.Usuarios.find({ libros_prestados: { $not: { $size: 0 } } }, { nombre: 1, correo: 1, libros_prestados: 1 }).pretty();

// Usuarios suspendidos
db.Usuarios.find({ suspendido: true }, { nombre: 1, correo: 1, motivo_suspension: 1 }).pretty();

// Usuarios de Medellín
db.Usuarios.find({ direccion: { $regex: "Medellín", $options: "i" } }, { nombre: 1, direccion: 1 }).pretty();

// Usuarios sin libros prestados actualmente
db.Usuarios.find({ libros_prestados: { $size: 0 } }, { nombre: 1, correo: 1 }).pretty();