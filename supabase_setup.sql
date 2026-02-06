-- Create a table for public profiles API
create table profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  role text check (role in ('admin', 'student')) default 'student',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table profiles enable row level security;

-- Policies for profiles
create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create a table for students
create table students (
  id uuid references profiles(id) not null primary key,
  nisn text unique,
  nik text unique,
  school_origin text,
  phone_number text,
  registration_status text check (registration_status in ('pending', 'verified', 'rejected')) default 'pending',
  documents jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table students enable row level security;

-- Policies for students
create policy "Students can view their own data." on students
  for select using (auth.uid() = id);

create policy "Admins can view all students." on students
  for select using (
    exists ( select 1 from profiles where id = auth.uid() and role = 'admin' )
  );

create policy "Students can insert their own data." on students
  for insert with check (auth.uid() = id);

create policy "Students can update their own data." on students
  for update using (auth.uid() = id);
  
create policy "Admins can update students." on students
  for update using (
    exists ( select 1 from profiles where id = auth.uid() and role = 'admin' )
  );

-- Trigger to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'student');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger on auth.users
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Storage Bucket for Documents
insert into storage.buckets (id, name, public) values ('documents', 'documents', true);

-- Storage Policies
create policy "Students can upload documents"
  on storage.objects for insert
  with check ( bucket_id = 'documents' and auth.uid() = owner );

create policy "Anyone can view documents"
  on storage.objects for select
  using ( bucket_id = 'documents' );
