// ============================================================
// CASO DE ESTUDIO: SISTEMA DE GESTIÓN DE BIBLIOTECA
// Motor: MongoDB
// COLECCIÓN: LIBROS
// ============================================================

use("Biblioteca");

// ============================================================
// INSERCIÓN
// ============================================================

db.Libros.insertMany([
  { 
    _id: 1,
    titulo: "Cien años de soledad",
    autor_id: 1,
    genero: "Realismo mágico",
    disponible: true,
    año: 1967 
  },
  { 
    _id: 2,
    titulo: "El amor en los tiempos del cólera",
    autor_id: 1,
    genero: "Romance",
    disponible: false,
    año: 1985 
  },
  { 
    _id: 3,
    titulo: "Ficciones",
    autor_id: 2,
    genero: "Ficción",
    disponible: true,
    año: 1944
  },
  { 
    _id: 4,
    titulo: "El Aleph",
    autor_id: 2,
    genero: "Ficción",
    disponible: true,
    año: 1949
  },
  { 
    _id: 5,
    titulo: "La casa de los espíritus",
    autor_id: 3,
    genero: "Realismo mágico",
    disponible: false,
    año: 1982
  },
  { 
    _id: 6,
    titulo: "Rayuela",
    autor_id: 5,
    genero: "Novela experimental",
    disponible: true,
    año: 1963
  },
  { 
    _id: 7,
    titulo: "La ciudad y los perros",
    autor_id: 4,
    genero: "Novela",
    disponible: true,
    año: 1963
  },
  { 
    _id: 8,
    titulo: "El túnel",
    autor_id: 9,
    genero: "Novela psicológica",
    disponible: false,
    año: 1948
  },
  { 
    _id: 9,
    titulo: "El reino de este mundo",
    autor_id: 10,
    genero: "Realismo mágico",
    disponible: true,
    año: 1949
  },
  { 
    _id: 10,
    titulo: "El laberinto de la soledad",
    autor_id: 7,
    genero: "Ensayo",
    disponible: true,
    año: 1950
  }
]);

// ============================================================
// ACTUALIZACIÓN
// ============================================================

db.Libros.updateOne({ _id: 2 }, { $set: { disponible: true } });
db.Libros.updateOne({ _id: 1 }, { $set: { paginas: 471 } });
db.Libros.updateOne({ _id: 6 }, { $set: { genero: "Novela" } });
db.Libros.updateOne({ _id: 3 }, { $set: { edicion: "Edición especial 80 aniversario" } });
db.Libros.updateOne({ _id: 5 }, { $set: { disponible: true } });

// ============================================================
// ELIMINACIÓN
// ============================================================

db.Libros.deleteOne({ _id: 9 });
db.Libros.deleteOne({ _id: 10 });

// ============================================================
// LECTURA
// ============================================================

// Todos los libros
db.Libros.find().pretty();

// Libros disponibles
db.Libros.find({ disponible: true }, { titulo: 1, genero: 1, año: 1 }).pretty();

// Libros de realismo mágico
db.Libros.find({ genero: "Realismo mágico" }).pretty();

// Libros publicados antes de 1960
db.Libros.find({ año: { $lt: 1960 } }, { titulo: 1, año: 1 }).pretty();
