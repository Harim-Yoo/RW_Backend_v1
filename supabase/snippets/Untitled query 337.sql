create table users (
  id uuid primary key default uuid_generate_v4(),
  username text not null unique,
  password text not null,
  created_at timestamp default now()
)