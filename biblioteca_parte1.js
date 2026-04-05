// ============================================================
// CASO DE ESTUDIO: SISTEMA DE GESTIÓN DE BIBLIOTECA
// Motor: MongoDB
// PARTE 1 - Colecciones: Autores y Libros
// ============================================================

use("Biblioteca");

// ============================================================
// INSERCIÓN
// ============================================================

// --- AUTORES (completo) ---
db.Autores.insertMany([
  { _id: 1, nombre: "Gabriel García Márquez", fecha_nacimiento: "1927-03-06", nacionalidad: "Colombiano", obras: ["Cien años de soledad", "El amor en los tiempos del cólera"] },
  { _id: 2, nombre: "Jorge Luis Borges",       fecha_nacimiento: "1899-08-24", nacionalidad: "Argentino",  obras: ["Ficciones", "El Aleph"] },
  { _id: 3, nombre: "Isabel Allende",           fecha_nacimiento: "1942-08-02", nacionalidad: "Chilena",    obras: ["La casa de los espíritus", "Eva Luna"] },
  { _id: 4, nombre: "Mario Vargas Llosa",       fecha_nacimiento: "1936-03-28", nacionalidad: "Peruano",    obras: ["La ciudad y los perros", "Conversación en La Catedral"] },
  { _id: 5, nombre: "Julio Cortázar",           fecha_nacimiento: "1914-08-26", nacionalidad: "Argentino",  obras: ["Rayuela", "Bestiario"] },
  { _id: 6, nombre: "Pablo Neruda",             fecha_nacimiento: "1904-07-12", nacionalidad: "Chileno",    obras: ["Veinte poemas de amor", "Canto general"] },
  { _id: 7, nombre: "Octavio Paz",              fecha_nacimiento: "1914-03-31", nacionalidad: "Mexicano",   obras: ["El laberinto de la soledad", "Piedra de sol"] },
  { _id: 8, nombre: "Carlos Fuentes",           fecha_nacimiento: "1928-11-11", nacionalidad: "Mexicano",   obras: ["La región más transparente", "Terra Nostra"] },
  { _id: 9, nombre: "Ernesto Sábato",           fecha_nacimiento: "1911-06-24", nacionalidad: "Argentino",  obras: ["El túnel", "Sobre héroes y tumbas"] },
  { _id: 10, nombre: "Alejo Carpentier",        fecha_nacimiento: "1904-12-26", nacionalidad: "Cubano",     obras: ["El reino de este mundo", "Los pasos perdidos"] }
]);

// --- LIBROS (completo) ---
db.Libros.insertMany([
  { _id: 1,  titulo: "Cien años de soledad",              autor_id: 1,  genero: "Realismo mágico",    disponible: true,  año: 1967 },
  { _id: 2,  titulo: "El amor en los tiempos del cólera", autor_id: 1,  genero: "Romance",             disponible: false, año: 1985 },
  { _id: 3,  titulo: "Ficciones",                         autor_id: 2,  genero: "Ficción",             disponible: true,  año: 1944 },
  { _id: 4,  titulo: "El Aleph",                          autor_id: 2,  genero: "Ficción",             disponible: true,  año: 1949 },
  { _id: 5,  titulo: "La casa de los espíritus",          autor_id: 3,  genero: "Realismo mágico",    disponible: false, año: 1982 },
  { _id: 6,  titulo: "Rayuela",                           autor_id: 5,  genero: "Novela experimental", disponible: true,  año: 1963 },
  { _id: 7,  titulo: "La ciudad y los perros",            autor_id: 4,  genero: "Novela",              disponible: true,  año: 1963 },
  { _id: 8,  titulo: "El túnel",                          autor_id: 9,  genero: "Novela psicológica",  disponible: false, año: 1948 },
  { _id: 9,  titulo: "El reino de este mundo",            autor_id: 10, genero: "Realismo mágico",    disponible: true,  año: 1949 },
  { _id: 10, titulo: "El laberinto de la soledad",        autor_id: 7,  genero: "Ensayo",              disponible: true,  año: 1950 }
]);

// ============================================================
// ACTUALIZACIÓN
// ============================================================

// --- ACTUALIZAR AUTORES ---
db.Autores.updateOne({ _id: 1 },  { $set: { premio: "Nobel de Literatura 1982" } });
db.Autores.updateOne({ _id: 2 },  { $push: { obras: "Laberintos" } });
db.Autores.updateOne({ _id: 10 }, { $set: { nacionalidad: "Cubano-Francés" } });
db.Autores.updateOne({ _id: 5 },  { $set: { fallecido: true, año_fallecimiento: 1984 } });
db.Autores.updateOne({ _id: 4 },  { $set: { premio: "Nobel de Literatura 2010" } });

// --- ACTUALIZAR LIBROS ---
db.Libros.updateOne({ _id: 2 }, { $set: { disponible: true } });
db.Libros.updateOne({ _id: 1 }, { $set: { paginas: 471 } });
db.Libros.updateOne({ _id: 6 }, { $set: { genero: "Novela" } });
db.Libros.updateOne({ _id: 3 }, { $set: { edicion: "Edición especial 80 aniversario" } });
db.Libros.updateOne({ _id: 5 }, { $set: { disponible: true } });

// ============================================================
// ELIMINACIÓN
// ============================================================

db.Autores.deleteOne({ _id: 9 });
db.Autores.deleteOne({ _id: 10 });

db.Libros.deleteOne({ _id: 9 });
db.Libros.deleteOne({ _id: 10 });

// ============================================================
// LECTURA
// ============================================================

// Todos los autores
db.Autores.find().pretty();

// Autores argentinos
db.Autores.find({ nacionalidad: "Argentino" }).pretty();

// Autores con premio Nobel
db.Autores.find({ premio: { $exists: true } }, { nombre: 1, premio: 1 }).pretty();

// Todos los libros
db.Libros.find().pretty();

// Libros disponibles
db.Libros.find({ disponible: true }, { titulo: 1, genero: 1, año: 1 }).pretty();

// Libros de realismo mágico
db.Libros.find({ genero: "Realismo mágico" }).pretty();

// Libros publicados antes de 1960
db.Libros.find({ año: { $lt: 1960 } }, { titulo: 1, año: 1 }).pretty();
