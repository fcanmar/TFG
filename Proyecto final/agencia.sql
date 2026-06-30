-- Crear la base de datos de la agencia de viajes
CREATE DATABASE agencia_viajes;

-- Usar la base de datos creada
USE agencia_viajes;

-- Crear tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'user') NOT NULL
);

-- Crear tabla de viajes
CREATE TABLE viajes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT NOT NULL,
    pais VARCHAR(100) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    imagen VARCHAR(255),
    plazas_disponibles INT NOT NULL
);

-- Crear tabla de reservas
CREATE TABLE reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    viaje_id INT NOT NULL,
    fecha_reserva DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    numero_personas INT NOT NULL,
    estado ENUM('confirmada', 'cancelada', 'finalizada') NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (viaje_id) REFERENCES viajes(id)
);

-- Crear tabla de solicitudes personalizadas
CREATE TABLE solicitudes_personalizadas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    destino_deseado VARCHAR(255) NOT NULL,
    presupuesto DECIMAL(10, 2) NOT NULL,
    fecha_estimada DATE NOT NULL,
    descripcion TEXT NOT NULL,
    estado ENUM('en progreso', 'aceptada', 'rechazada') NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Crear tabla de acompañantes de reserva
CREATE TABLE acompañantes_reserva (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reserva_id INT NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    usuario_id INT DEFAULT NULL,
    FOREIGN KEY (reserva_id) REFERENCES reservas(id)
);

-- Crear tabla de reseñas
CREATE TABLE reseñas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    viaje_id INT NOT NULL,
    puntuacion INT CHECK (puntuacion >= 1 AND puntuacion <= 5),
    comentario TEXT,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (viaje_id) REFERENCES viajes(id)
);

-- Crear tabla de países visitados
CREATE TABLE paises_visitados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    pais VARCHAR(100) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

INSERT INTO viajes (
    id,
    titulo,
    descripcion,
    pais,
    precio,
    fecha_inicio,
    fecha_fin,
    imagen,
    plazas_disponibles
) VALUES

(
    1,
    'Viaje a París',
    'París, la capital de Francia conocida como la Ciudad de la Luz.',
    'Francia',
    1050.00,
    '2026-05-25',
    '2026-06-01',
    'Paris.avif',
    0
),

(
    2,
    'Viaje a Londres',
    'Londres, la vibrante capital del Reino Unido.',
    'Reino Unido',
    750.00,
    '2026-07-01',
    '2026-07-05',
    'Londres.jpg',
    28
),

(
    3,
    'Viaje a Roma',
    'Roma, la ciudad eterna llena de historia y monumentos.',
    'Italia',
    820.00,
    '2026-07-10',
    '2026-07-14',
    'Roma.avif',
    10
),

(
    4,
    'Viaje a Tokio',
    'Tokio, la moderna capital de Japón.',
    'Japón',
    1950.00,
    '2026-08-01',
    '2026-08-07',
    'tokio.jpg',
    8
),

(
    5,
    'Viaje a Seúl',
    'Seúl, la moderna capital de Corea del Sur.',
    'Corea del Sur',
    1870.00,
    '2026-08-15',
    '2026-08-20',
    'Seul.jpg',
    12
),

(
    6,
    'Viaje a Bangkok',
    'Bangkok, la vibrante ciudad de Tailandia.',
    'Tailandia',
    1650.00,
    '2026-09-01',
    '2026-09-07',
    'bangkok.jpg',
    7
);


