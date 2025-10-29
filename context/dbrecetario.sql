-- =========================================================
--  Esquema de Recetas + Marketplace (MySQL/MariaDB - XAMPP)
--  Compatible con InnoDB / utf8mb4
-- =========================================================
-- SUGERENCIA: ejecuta completo en phpMyAdmin o mysql CLI.
-- Opcional: crea y usa una base de datos
-- CREATE DATABASE IF NOT EXISTS recetas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE recetas_db;

SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET FOREIGN_KEY_CHECKS = 0;

-- =========================================
-- TABLAS BASE
-- =========================================
DROP TABLE IF EXISTS receta_categoria;
DROP TABLE IF EXISTS resena;
DROP TABLE IF EXISTS receta_ingrediente;
DROP TABLE IF EXISTS paso;
DROP TABLE IF EXISTS receta_i18n;
DROP TABLE IF EXISTS receta_autor;
DROP TABLE IF EXISTS usuario_receta_comprada;
DROP TABLE IF EXISTS suscripcion;
DROP TABLE IF EXISTS plan_suscripcion;
DROP TABLE IF EXISTS receta;
DROP TABLE IF EXISTS categoria;
DROP TABLE IF EXISTS unidad;
DROP TABLE IF EXISTS ingrediente;
DROP TABLE IF EXISTS usuario;

-- -------------------------
-- USUARIO
-- -------------------------
CREATE TABLE usuario (
  usuario_id        INT AUTO_INCREMENT PRIMARY KEY,
  correo            VARCHAR(255) NOT NULL,
  hash_contrasena   VARCHAR(255) NOT NULL,
  nombre_mostrado   VARCHAR(150) NOT NULL,
  avatar_url        VARCHAR(512),
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT uq_usuario_correo UNIQUE (correo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- INGREDIENTE (catálogo)
-- -------------------------
CREATE TABLE ingrediente (
  ingrediente_id    INT AUTO_INCREMENT PRIMARY KEY,
  nombre_canonico   VARCHAR(150) NOT NULL,
  activo            TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- UNIDAD (catálogo)
-- -------------------------
-- tipo_unidad: masa, volumen, unidad, longitud, temperatura, cucharadas
-- sistema_unidad: metrico, imperial
CREATE TABLE unidad (
  unidad_id     INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(50) NOT NULL,
  abreviatura   VARCHAR(20) NOT NULL,
  tipo          ENUM('masa','volumen','unidad','longitud','temperatura','cucharadas') NOT NULL,
  sistema       ENUM('metrico','imperial') NOT NULL,
  CONSTRAINT uq_unidad_nombre UNIQUE (nombre),
  CONSTRAINT uq_unidad_abreviatura_sistema UNIQUE (abreviatura, sistema)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- CATEGORIA (taxonomía)
-- -------------------------
CREATE TABLE categoria (
  categoria_id  INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(120) NOT NULL,
  slug          VARCHAR(140) NOT NULL,
  descripcion   TEXT,
  activa        TINYINT(1) NOT NULL DEFAULT 1,
  CONSTRAINT uq_categoria_slug UNIQUE (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- RECETA (core)
-- -------------------------
-- dificultad_receta: facil, media, dificil
-- estado_receta: borrador, publicado, archivado
CREATE TABLE receta (
  receta_id           INT AUTO_INCREMENT PRIMARY KEY,
  autor_id            INT NOT NULL,
  porciones           SMALLINT NOT NULL,
  tiempo_preparacion  SMALLINT NOT NULL,
  tiempo_coccion      SMALLINT NOT NULL,
  tiempo_total        SMALLINT,
  dificultad          ENUM('facil','media','dificil'),
  estado              ENUM('borrador','publicado','archivado') NOT NULL DEFAULT 'borrador',
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  published_at        DATETIME,
  CONSTRAINT fk_usuario_usuario_id_receta
    FOREIGN KEY (autor_id) REFERENCES usuario(usuario_id)
    ON DELETE NO ACTION ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- RECETA_I18N (títulos/descripciones por idioma)
-- -------------------------
CREATE TABLE receta_i18n (
  receta_id   INT NOT NULL,
  idioma      CHAR(5) NOT NULL, -- 'es', 'en', etc.
  titulo      VARCHAR(200) NOT NULL,
  descripcion TEXT,
  notas_autor TEXT,
  CONSTRAINT pk_receta_i18n PRIMARY KEY (receta_id, idioma),
  CONSTRAINT fk_receta_receta_id_receta_i18n
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  INDEX idx_receta_i18n_titulo (titulo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- PASO (instrucciones)
-- -------------------------
CREATE TABLE paso (
  paso_id         INT AUTO_INCREMENT PRIMARY KEY,
  receta_id       INT NOT NULL,
  orden           INT NOT NULL,
  tiempo_estimado SMALLINT,
  nota            TEXT,
  CONSTRAINT uq_paso_receta_orden UNIQUE (receta_id, orden),
  CONSTRAINT fk_receta_receta_id_paso
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  INDEX idx_paso_receta (receta_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- RECETA_INGREDIENTE (líneas de ingredientes)
-- -------------------------
CREATE TABLE receta_ingrediente (
  ri_id          INT AUTO_INCREMENT PRIMARY KEY,
  receta_id      INT NOT NULL,
  ingrediente_id INT NOT NULL,
  unidad_id      INT NOT NULL,
  cantidad       DECIMAL(10,3) NOT NULL,
  preparacion    VARCHAR(100),
  grupo          VARCHAR(100),
  orden          INT NOT NULL,
  CONSTRAINT uq_receta_ingrediente_receta_grupo_orden UNIQUE (receta_id, grupo, orden),
  INDEX idx_receta_ingrediente_receta (receta_id),
  INDEX idx_receta_ingrediente_ing (ingrediente_id),
  CONSTRAINT fk_receta_receta_id_receta_ingrediente
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  CONSTRAINT fk_ingrediente_ingrediente_id_receta_ingrediente
    FOREIGN KEY (ingrediente_id) REFERENCES ingrediente(ingrediente_id)
    ON DELETE NO ACTION ON UPDATE NO ACTION,
  CONSTRAINT fk_unidad_unidad_id_receta_ingrediente
    FOREIGN KEY (unidad_id) REFERENCES unidad(unidad_id)
    ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- RESENA (ratings/comentarios)
-- -------------------------
CREATE TABLE resena (
  resena_id   INT AUTO_INCREMENT PRIMARY KEY,
  receta_id   INT NOT NULL,
  usuario_id  INT NOT NULL,
  rating      TINYINT NOT NULL, -- 1..5
  comentario  TEXT,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT uq_resena_receta_usuario UNIQUE (receta_id, usuario_id),
  INDEX idx_resena_receta (receta_id),
  INDEX idx_resena_usuario (usuario_id),
  CONSTRAINT fk_receta_receta_id_resena
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  CONSTRAINT fk_usuario_usuario_id_resena
    FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id)
    ON DELETE NO ACTION ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- RECETA_CATEGORIA (M:N)
-- -------------------------
CREATE TABLE receta_categoria (
  receta_id    INT NOT NULL,
  categoria_id INT NOT NULL,
  CONSTRAINT pk_receta_categoria PRIMARY KEY (receta_id, categoria_id),
  INDEX idx_receta_categoria_receta (receta_id),
  INDEX idx_receta_categoria_categoria (categoria_id),
  CONSTRAINT fk_receta_receta_id_receta_categoria
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  CONSTRAINT fk_categoria_categoria_id_receta_categoria
    FOREIGN KEY (categoria_id) REFERENCES categoria(categoria_id)
    ON DELETE NO ACTION ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =========================================
-- MARKETPLACE
-- =========================================

-- -------------------------
-- PLAN_SUSCRIPCION (catálogo)
-- periodicidad_plan: mensual, trimestral, anual
CREATE TABLE plan_suscripcion (
  plan_id       INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(80) NOT NULL,
  descripcion   TEXT,
  periodicidad  ENUM('mensual','trimestral','anual') NOT NULL DEFAULT 'mensual',
  precio        DECIMAL(10,2) NOT NULL,
  moneda        CHAR(3) NOT NULL DEFAULT 'MXN',
  activo        TINYINT(1) NOT NULL DEFAULT 1,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT uq_plan_suscripcion_nombre UNIQUE (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- SUSCRIPCION (usuario-plan)
-- estado_suscripcion: activa, cancelada, expirada, en_pausa
CREATE TABLE suscripcion (
  suscripcion_id      INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id          INT NOT NULL,
  plan_id             INT NOT NULL,
  estado              ENUM('activa','cancelada','expirada','en_pausa') NOT NULL DEFAULT 'activa',
  inicio_at           DATETIME NOT NULL,
  fin_at              DATETIME,
  renovacion_automatica TINYINT(1) NOT NULL DEFAULT 1,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_suscripcion_usuario_plan_estado (usuario_id, plan_id, estado),
  INDEX idx_suscripcion_plan (plan_id),
  CONSTRAINT fk_usuario_usuario_id_suscripcion
    FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  CONSTRAINT fk_plan_suscripcion_plan_id_suscripcion
    FOREIGN KEY (plan_id) REFERENCES plan_suscripcion(plan_id)
    ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- RECETA_AUTOR (coautorías)
-- rol_autoria: coautor, editor, fotografo
CREATE TABLE receta_autor (
  receta_id  INT NOT NULL,
  usuario_id INT NOT NULL,
  rol        ENUM('coautor','editor','fotografo') NOT NULL DEFAULT 'coautor',
  orden      SMALLINT,
  CONSTRAINT pk_receta_autor PRIMARY KEY (receta_id, usuario_id),
  INDEX idx_receta_autor_usuario (usuario_id),
  CONSTRAINT fk_receta_receta_id_receta_autor
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  CONSTRAINT fk_usuario_usuario_id_receta_autor
    FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id)
    ON DELETE NO ACTION ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------
-- USUARIO_RECETA_COMPRADA (compras unitarias)
CREATE TABLE usuario_receta_comprada (
  urc_id         INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id     INT NOT NULL,
  receta_id      INT NOT NULL,
  precio_pagado  DECIMAL(10,2) NOT NULL,
  moneda         CHAR(3) NOT NULL DEFAULT 'MXN',
  metodo_pago    VARCHAR(30),
  transaccion_ref VARCHAR(100),
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uq_urc_usuario_receta UNIQUE (usuario_id, receta_id),
  INDEX idx_urc_receta (receta_id),
  CONSTRAINT fk_usuario_usuario_id_usuario_receta_comprada
    FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id)
    ON DELETE NO ACTION ON UPDATE CASCADE,
  CONSTRAINT fk_receta_receta_id_usuario_receta_comprada
    FOREIGN KEY (receta_id) REFERENCES receta(receta_id)
    ON DELETE NO ACTION ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
-- ================== FIN DEL ESQUEMA ==================
