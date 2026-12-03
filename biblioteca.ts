interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}

const LIMITE_PRESTAMOS = 3;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false }
];

let prestamosActivos = 0;

function mostrarLibros(): void {
  for (const libro of libros) {
    const estado = libro.disponible ? "Disponible" : "Prestado";
    console.log(`#${libro.id} - ${libro.titulo} (${libro.autor}) - ${estado}`);
  }
}

function buscarLibro(titulo: string): Libro | undefined {
  const buscado = titulo.trim().toLowerCase();
  return libros.find((libro) => libro.titulo.toLowerCase() === buscado);
}

function prestarLibro(id: number): void {
  const libro = libros.find((l) => l.id === id);

  if (!libro) {
    console.log(`No existe ningún libro con id ${id}.`);
    return;
  }
  if (!libro.disponible) {
    console.log(`"${libro.titulo}" ya está prestado.`);
    return;
  }
  if (prestamosActivos >= LIMITE_PRESTAMOS) {
    console.log(`Límite de préstamos alcanzado (${LIMITE_PRESTAMOS}).`);
    return;
  }

  libro.disponible = false;
  prestamosActivos++;
  console.log(`Has tomado prestado "${libro.titulo}".`);
}

function devolverLibro(id: number): void {
  const libro = libros.find((l) => l.id === id);

  if (!libro) {
    console.log(`No existe ningún libro con id ${id}.`);
    return;
  }
  if (libro.disponible) {
    console.log(`"${libro.titulo}" no estaba prestado.`);
    return;
  }

  libro.disponible = true;
  if (prestamosActivos > 0) {
    prestamosActivos--;
  }
  console.log(`Has devuelto "${libro.titulo}".`);
}
