create table organization (
  id text primary key,
  name text not null
);
create table member (
  org_id text not null references organization(id),
  id text not null,
  role text not null check (role in ('admin','member')),
  primary key (org_id, id)
);
create table board (
  org_id text not null references organization(id),
  id text not null,
  name text not null,
  primary key (org_id, id)
);
create table idea (
  org_id text not null,
  id text not null,
  board_id text not null,
  author_id text not null,
  title text not null check (length(title) between 1 and 120),
  description text not null,
  status text not null check (status in ('open','archived')),
  archived_by text,
  primary key (org_id, id),
  foreign key (org_id, board_id) references board(org_id, id),
  foreign key (org_id, author_id) references member(org_id, id),
  foreign key (org_id, archived_by) references member(org_id, id),
  check ((status = 'archived') = (archived_by is not null))
);
create role app_user nologin;
grant select, insert, update on organization, member, board, idea to app_user;
alter table board enable row level security;
alter table board force row level security;
alter table member enable row level security;
alter table member force row level security;
alter table idea enable row level security;
alter table idea force row level security;
create policy tenant on board using (org_id = current_setting('app.org_id', true)) with check (org_id = current_setting('app.org_id', true));
create policy tenant on member using (org_id = current_setting('app.org_id', true)) with check (org_id = current_setting('app.org_id', true));
create policy tenant on idea using (org_id = current_setting('app.org_id', true)) with check (org_id = current_setting('app.org_id', true));
