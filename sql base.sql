create table categorias (
	id serial primary key, 
	genero varchar (50) not null
);

create table autores (
	id serial primary key,
	nombre varchar (50) not null,
	apellidos varchar (50) not null
);

create table libros (
	id serial primary key,
	titulo varchar (60) not null,
	editorial varchar (50) not null,
	autor_id int,
	categoria_id int,
	foreign key (categoria_id) references categorias (id),
	foreign key (autor_id) references autores(id)
);



create table estudiantes (
	id serial primary key,
	nombre varchar (50) not null,
	apellidos varchar (50) not null,
	grado int not null
	
);

create table prestamos (
	id serial primary key,
	fecha timestamp default current_timestamp,
	cantidad_libros int not null,
	nombre_libros varchar (50) not null,
	estudiante_id int,
	libro_id int,
	foreign key (libro_id) references libros(id),
	foreign key (estudiante_id) references estudiantes(id)
);



INSERT INTO autores (nombre, apellidos) VALUES
('Gabriel', 'García Márquez'),
('Isabel', 'Allende'),
('Mario', 'Vargas Llosa'),
('Julio', 'Cortázar'),
('Jorge Luis', 'Borges');

INSERT INTO categorias (genero) VALUES
('Realismo mágico'),
('Novela histórica'),
('Ficción'),
('Cuento'),
('Ensayo');

INSERT INTO libros (titulo, editorial, autor_id, categoria_id) VALUES
('Cien años de soledad', 'Sudamericana', 1, 1),
('La casa de los espíritus', 'Plaza & Janés', 2, 2),
('La ciudad y los perros', 'Seix Barral', 3, 3),
('Rayuela', 'Sudamericana', 4, 3),
('Ficciones', 'Sur', 5, 4);

INSERT INTO estudiantes (nombre, apellidos, grado) VALUES
('Carlos', 'Ramírez', 10),
('Ana', 'Gómez', 11),
('Luis', 'Fernández', 9),
('María', 'López', 10),
('José', 'Martínez', 11);

INSERT INTO prestamos (cantidad_libros, nombre_libros, estudiante_id, libro_id) VALUES
(1, 'Cien años de soledad', 1, 1),
(2, 'Rayuela', 2, 4),
(1, 'Ficciones', 3, 5),
(1, 'La casa de los espíritus', 4, 2),
(3, 'La ciudad y los perros', 5, 3);