insert into public.settings(key, value) values
  ('app_name', 'ATMMS'),
  ('team_limit', '4')
 on conflict (key) do nothing;

insert into public.teams(name, color, total_points, rank) values
  ('Aqua', '#0ea5e9', 0, 0),
  ('Emerald', '#10b981', 0, 0),
  ('Ruby', '#ef4444', 0, 0),
  ('Amber', '#f59e0b', 0, 0)
 on conflict (name) do nothing;
