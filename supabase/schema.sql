-- Diamond Estudio: tablas de servicios y cursos
-- Correr esto una vez en Supabase Dashboard -> SQL Editor -> Run

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price text not null,
  description text not null default '',
  image_url text,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price text,
  next_date text,
  description text,
  image_url text,
  whatsapp_message text not null,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table services enable row level security;
alter table courses enable row level security;

create policy "Public can read active services"
  on services for select
  using (active = true);

create policy "Public can read active courses"
  on courses for select
  using (active = true);

-- Datos actuales del sitio, para no dejar las secciones vacías
insert into services (name, price, description, sort_order) values
  ('Uñas esculpidas', 'Desde $29.000', 'Esculpidas, kapping y esmaltado semipermanente con terminación prolija.', 1),
  ('Pestañas', 'Desde $31.000', 'Extensiones clásicas, efecto húmedo y diseños volumen a tu gusto.', 2),
  ('Cejas', 'Desde $15.000', 'Perfilado, henna y brow lamination para una mirada definida.', 3),
  ('Skincare', 'Consultar', 'Tratamientos faciales para cuidar y renovar tu piel.', 4);

insert into courses (name, whatsapp_message, sort_order) values
  ('Curso de uñas esculpidas', 'Hola! Quiero inscribirme al curso de uñas esculpidas', 1),
  ('Curso de pestañas', 'Hola! Quiero inscribirme al curso de pestañas', 2),
  ('Curso de cejas y diseño', 'Hola! Quiero inscribirme al curso de cejas y diseño', 3);

-- Migración: mensaje de WhatsApp personalizado por servicio (opcional).
-- Si el campo queda vacío, el sitio arma el mensaje automáticamente con el nombre del servicio.
-- Correr solo esta línea en Supabase Dashboard -> SQL Editor -> Run.
alter table services add column if not exists whatsapp_message text;

-- Migración: categorías de servicios (Uñas, Pestañas, Cejas, etc.).
-- Correr este bloque en Supabase Dashboard -> SQL Editor -> Run.
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table categories enable row level security;

create policy "Public can read categories"
  on categories for select
  using (true);

alter table services
  add column if not exists category_id uuid references categories(id) on delete set null;
