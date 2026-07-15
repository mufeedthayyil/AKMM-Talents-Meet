create extension if not exists "uuid-ossp";

create table if not exists public.users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  role text not null check (role in ('ADMIN','LEADER','ASSISTANT','STUDENT')),
  full_name text,
  team_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.teams (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  color text not null,
  logo_url text,
  leader_id uuid,
  assistant_id uuid,
  total_points integer default 0,
  rank integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  constraint four_team_limit check (id is not null)
);

create table if not exists public.students (
  id uuid primary key default uuid_generate_v4(),
  uid text unique not null,
  name text not null,
  gender text not null,
  category text not null check (category in ('Junior','Senior')),
  team_id uuid not null references public.teams(id) on delete restrict,
  photo_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.programmes (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  type text not null check (type in ('On Stage','Off Stage')),
  category text not null check (category in ('Junior','Senior','General')),
  point_category text not null check (point_category in ('A','B')),
  max_participants integer not null,
  status text not null check (status in ('Open','Locked')) default 'Open',
  venue text,
  date text,
  time text,
  round integer default 1,
  judges text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.schedule (
  id uuid primary key default uuid_generate_v4(),
  programme_id uuid references public.programmes(id) on delete cascade,
  venue text,
  start_time text,
  end_time text,
  created_at timestamptz default now()
);

create table if not exists public.assignments (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid not null references public.students(id) on delete cascade,
  programme_id uuid not null references public.programmes(id) on delete cascade,
  status text not null default 'Assigned' check (status in ('Assigned','Rejected')),
  created_at timestamptz default now(),
  unique(student_id, programme_id)
);

create table if not exists public.results (
  id uuid primary key default uuid_generate_v4(),
  programme_id uuid not null references public.programmes(id) on delete cascade,
  rank integer not null,
  student_id uuid references public.students(id) on delete set null,
  points integer not null,
  status text not null default 'Draft' check (status in ('Draft','Published')),
  created_at timestamptz default now()
);

create table if not exists public.appeals (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete set null,
  programme_id uuid references public.programmes(id) on delete cascade,
  message text not null,
  status text not null default 'Pending' check (status in ('Pending','Accepted','Rejected')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.documents (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  category text,
  visibility text not null check (visibility in ('Admin','Leader','Student','Public')),
  storage_path text not null,
  download_count integer default 0,
  created_at timestamptz default now()
);

create table if not exists public.settings (
  id uuid primary key default uuid_generate_v4(),
  key text unique not null,
  value text not null
);

create table if not exists public.points (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references public.teams(id) on delete cascade,
  programme_id uuid references public.programmes(id) on delete cascade,
  points integer default 0,
  created_at timestamptz default now()
);

create table if not exists public.logs (
  id uuid primary key default uuid_generate_v4(),
  actor text,
  action text not null,
  detail text,
  created_at timestamptz default now()
);

create table if not exists public.sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete cascade,
  token_hash text not null,
  created_at timestamptz default now(),
  expires_at timestamptz not null
);

create index if not exists idx_students_team_id on public.students(team_id);
create index if not exists idx_assignments_programme_id on public.assignments(programme_id);
create index if not exists idx_results_programme_id on public.results(programme_id);
create index if not exists idx_documents_visibility on public.documents(visibility);

alter table public.users enable row level security;
alter table public.teams enable row level security;
alter table public.students enable row level security;
alter table public.programmes enable row level security;
alter table public.schedule enable row level security;
alter table public.assignments enable row level security;
alter table public.results enable row level security;
alter table public.appeals enable row level security;
alter table public.documents enable row level security;
alter table public.settings enable row level security;
alter table public.points enable row level security;
alter table public.logs enable row level security;
alter table public.sessions enable row level security;
