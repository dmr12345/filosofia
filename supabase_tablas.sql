-- ═══════════════════════════════════════════
-- FILOSOFT — Tablas Supabase
-- Ejecuta esto en: Supabase → SQL Editor → Run
-- ═══════════════════════════════════════════

-- Tabla de usuarios
create table if not exists usuarios (
  id    uuid default gen_random_uuid() primary key,
  nombre     text not null,
  usuario    text not null unique,
  contrasena text not null,
  email      text not null,
  rol        text not null default 'Estudiante',
  activo     boolean not null default true,
  creado_en  timestamptz default now()
);

-- Tabla de intentos
create table if not exists intentos (
  id           uuid default gen_random_uuid() primary key,
  ejercicio_id integer not null,
  tema         text not null,
  habilidad    text not null,
  uid          uuid not null,
  nombre       text not null,
  respuesta    text not null,
  puntaje      integer not null,
  es_ok        boolean not null,
  fecha        timestamptz default now()
);

-- Acceso público (sin autenticación JWT)
alter table usuarios enable row level security;
alter table intentos  enable row level security;

create policy "usuarios_publico" on usuarios for all using (true) with check (true);
create policy "intentos_publico" on intentos  for all using (true) with check (true);
