-- =====================================================================
-- TANYA BARIS - Skema database Supabase
-- Cara pakai: SQL Editor > query baru > tempel SEMUA isi file > Run.
-- Dijalankan SEKALI saja. Kalau ada yang gagal, semuanya dibatalkan.
-- =====================================================================
begin;

-- ---------- 1. TABEL ----------

-- Data profil yang boleh dilihat umum (akun & password ada di auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) >= 3),
  role text not null default 'penanya' check (role in ('penanya','tutor','dosen','admin')),
  tutor_status text not null default 'active' check (tutor_status in ('active','pending_verification')),
  kelas text,
  semester text,
  bio text,
  created_at timestamptz not null default now()
);

-- Data pribadi: hanya pemilik dan admin yang bisa melihat
create table public.profile_private (
  id uuid primary key references public.profiles(id) on delete cascade,
  nim_nip text,
  email text
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid default auth.uid() references public.profiles(id) on delete set null,
  title text not null check (char_length(trim(title)) >= 5),
  body text not null check (char_length(trim(body)) > 0),
  tags text[] not null default '{}' check (cardinality(tags) <= 5),
  code text not null default '',
  code_lang text not null default 'python',
  status text not null default 'open' check (status in ('open','answered','solved')),
  views integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  author_id uuid default auth.uid() references public.profiles(id) on delete set null,
  body text not null check (char_length(trim(body)) > 0),
  code text not null default '',
  code_lang text not null default 'python',
  verification_status text not null default 'pending'
    check (verification_status in ('pending','needs_revision','verified')),
  is_accepted boolean not null default false,
  verifier_id uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  post_note text,
  revision_note text,
  created_at timestamptz not null default now(),
  unique (id, question_id)
);

-- Versi lama jawaban sebelum direvisi
create table public.answer_revisions (
  id uuid primary key default gen_random_uuid(),
  answer_id uuid not null references public.answers(id) on delete cascade,
  body text not null,
  code text not null default '',
  code_lang text,
  revision_note text,
  verifier_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- unique (question_id, user_id) = satu orang hanya 1x rating per pertanyaan
create table public.ratings (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null,
  answer_id uuid not null,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  stars integer not null check (stars between 1 and 5),
  reason text not null check (char_length(trim(reason)) > 0),
  created_at timestamptz not null default now(),
  unique (question_id, user_id),
  foreign key (answer_id, question_id) references public.answers(id, question_id) on delete cascade
);

create table public.bimbingan (
  id uuid primary key default gen_random_uuid(),
  tutee_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  tutor_id uuid not null references public.profiles(id) on delete cascade,
  topik text not null check (char_length(trim(topik)) > 0),
  bahasa text not null default 'python',
  preferensi_waktu text,
  catatan text,
  jadwal text,
  tempat text,
  meet_url text check (meet_url is null or meet_url = '' or meet_url ~ '^https://'),
  status text not null default 'pending' check (status in ('pending','scheduled','completed')),
  created_at timestamptz not null default now(),
  check (tutee_id <> tutor_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  type text not null default 'system',
  link_type text not null default 'home',
  target_id uuid,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Nama & peran disalin supaya log tetap terbaca walau akunnya dihapus
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_name text not null,
  actor_role text not null,
  category text not null check (category in ('user_auth','forum_academic','bimbingan_les')),
  action text not null,
  detail text not null,
  created_at timestamptz not null default now()
);

create index on public.questions (created_at desc);
create index on public.questions (author_id);
create index on public.answers (question_id);
create index on public.answers (author_id);
create index on public.answer_revisions (answer_id);
create index on public.ratings (answer_id);
create index on public.bimbingan (tutee_id);
create index on public.bimbingan (tutor_id);
create index on public.notifications (recipient_id, created_at desc);
create index on public.audit_logs (created_at desc);

-- ---------- 2. FUNGSI BANTU ----------

-- Peran pengguna yang sedang login ('guest' = belum login, 'pending' = tutor belum disetujui)
create function public.my_role() returns text
language sql stable security definer set search_path = '' as $$
  select coalesce((
    select case when tutor_status = 'pending_verification' then 'pending' else role end
    from public.profiles where id = auth.uid()
  ), 'guest');
$$;

create function public.catat(p_actor uuid, p_category text, p_action text, p_detail text) returns void
language sql security definer set search_path = '' as $$
  insert into public.audit_logs (actor_id, actor_name, actor_role, category, action, detail)
  select p.id, p.name, p.role, p_category, p_action, p_detail
  from public.profiles p where p.id = p_actor;
$$;

create function public.kirim_notif(p_to uuid, p_title text, p_msg text, p_type text, p_link text, p_target uuid) returns void
language sql security definer set search_path = '' as $$
  insert into public.notifications (recipient_id, title, message, type, link_type, target_id)
  select p_to, p_title, p_msg, p_type, p_link, p_target
  where p_to is not null and p_to is distinct from auth.uid();
$$;

create function public.nama_saya() returns text
language sql stable security definer set search_path = '' as $$
  select name from public.profiles where id = auth.uid();
$$;

-- ---------- 3. TRIGGER OTOMATIS ----------

-- Daftar akun -> profil dibuat otomatis. Peran dosen/admin TIDAK bisa dipilih sendiri.
create function public.tr_akun_baru() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v_role text := case when m->>'role' = 'tutor' then 'tutor' else 'penanya' end;
  v_name text := trim(coalesce(m->>'name', ''));
begin
  if char_length(v_name) < 3 then v_name := 'Pengguna Baru'; end if;
  insert into public.profiles (id, name, role, tutor_status, kelas, semester, bio)
  values (new.id, v_name, v_role,
          case when v_role = 'tutor' then 'pending_verification' else 'active' end,
          m->>'kelas', m->>'semester', m->>'bio');
  insert into public.profile_private (id, nim_nip, email) values (new.id, m->>'nim_nip', new.email);
  perform public.catat(new.id, 'user_auth',
    case when v_role = 'tutor' then 'DAFTAR_TUTOR' else 'TAMBAH_AKUN' end,
    'Akun baru terdaftar: ' || v_name || ' (' || v_role || ')');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.tr_akun_baru();

create function public.tr_pertanyaan_baru() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.catat(new.author_id, 'forum_academic', 'AJUKAN_PERTANYAAN', 'Mengajukan pertanyaan: ' || new.title);
  return new;
end $$;
create trigger pertanyaan_baru after insert on public.questions
  for each row execute function public.tr_pertanyaan_baru();

-- Jawaban dosen langsung terverifikasi, selain itu menunggu
create function public.tr_jawaban_sebelum() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.my_role() = 'dosen' then
    new.verification_status := 'verified';
    new.verifier_id := auth.uid();
    new.verified_at := now();
  end if;
  return new;
end $$;
create trigger jawaban_sebelum before insert on public.answers
  for each row execute function public.tr_jawaban_sebelum();

create function public.tr_jawaban_baru() returns trigger
language plpgsql security definer set search_path = '' as $$
declare q public.questions; v_nama text;
begin
  select * into q from public.questions where id = new.question_id;
  select name into v_nama from public.profiles where id = new.author_id;
  update public.questions set status = 'answered' where id = q.id and status = 'open';
  perform public.catat(new.author_id, 'forum_academic', 'KIRIM_JAWABAN', 'Mengirim jawaban pada: ' || q.title);
  perform public.kirim_notif(q.author_id, 'Jawaban Baru Diterima',
    coalesce(v_nama, 'Seseorang') || ' menjawab pertanyaan Anda: ' || q.title, 'answer', 'detail', q.id);
  if new.verification_status = 'pending' then
    perform public.kirim_notif(d.id, 'Antrean Verifikasi Masuk',
      'Ada jawaban baru yang perlu ditinjau pada: ' || q.title, 'verified', 'detail', q.id)
    from public.profiles d where d.role = 'dosen';
  end if;
  return new;
end $$;
create trigger jawaban_baru after insert on public.answers
  for each row execute function public.tr_jawaban_baru();

create function public.tr_rating_baru() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_judul text; v_penjawab uuid;
begin
  select q.title, a.author_id into v_judul, v_penjawab
  from public.answers a join public.questions q on q.id = a.question_id where a.id = new.answer_id;
  perform public.catat(new.user_id, 'forum_academic', 'RATING_BINTANG',
    'Memberi rating ' || new.stars || '/5 pada: ' || v_judul || '. Alasan: ' || new.reason);
  perform public.kirim_notif(v_penjawab, 'Rating Bintang Masuk',
    'Jawaban Anda mendapat ' || new.stars || '/5 pada: ' || v_judul, 'star', 'detail', new.question_id);
  return new;
end $$;
create trigger rating_baru after insert on public.ratings
  for each row execute function public.tr_rating_baru();

create function public.tr_bimbingan() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    perform public.catat(new.tutee_id, 'bimbingan_les', 'REQUEST_BIMBINGAN', 'Mengajukan bimbingan: ' || new.topik);
    perform public.kirim_notif(new.tutor_id, 'Permohonan Bimbingan Baru',
      public.nama_saya() || ' mengajukan bimbingan: ' || new.topik, 'bimbingan', 'bimbingan', new.id);
    return new;
  end if;
  perform public.catat(auth.uid(), 'bimbingan_les', 'BATAL_BIMBINGAN', 'Membatalkan bimbingan: ' || old.topik);
  return old;
end $$;
create trigger bimbingan_baru after insert on public.bimbingan
  for each row execute function public.tr_bimbingan();
create trigger bimbingan_batal before delete on public.bimbingan
  for each row execute function public.tr_bimbingan();

-- ---------- 4. AKSI (dipanggil dari app.js lewat db.rpc) ----------

create function public.tambah_view(p_question uuid) returns void
language sql security definer set search_path = '' as $$
  update public.questions set views = views + 1 where id = p_question;
$$;

create function public.catat_sesi(p_action text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_action not in ('LOGIN','LOGOUT') then raise exception 'Aksi tidak dikenal.'; end if;
  perform public.catat(auth.uid(), 'user_auth', p_action,
    case p_action when 'LOGIN' then 'Masuk ke sistem.' else 'Keluar dari sistem.' end);
end $$;

-- Dosen: sahkan jawaban (juga untuk mengedit post-note)
create function public.verifikasi_jawaban(p_answer uuid, p_note text default null) returns void
language plpgsql security definer set search_path = '' as $$
declare a public.answers; q public.questions;
begin
  if public.my_role() <> 'dosen' then raise exception 'Hanya dosen yang boleh memverifikasi.'; end if;
  update public.answers set verification_status = 'verified', verifier_id = auth.uid(), verified_at = now(),
    post_note = coalesce(nullif(trim(p_note), ''), post_note)
  where id = p_answer returning * into a;
  if not found then raise exception 'Jawaban tidak ditemukan.'; end if;
  select * into q from public.questions where id = a.question_id;
  perform public.catat(auth.uid(), 'forum_academic', 'VERIFIKASI_SOLUSI', 'Memverifikasi jawaban pada: ' || q.title);
  perform public.kirim_notif(a.author_id, 'Jawaban Terverifikasi', 'Jawaban Anda disahkan pada: ' || q.title, 'verified', 'detail', q.id);
  if q.author_id is distinct from a.author_id then
    perform public.kirim_notif(q.author_id, 'Solusi Resmi Terverifikasi', 'Pertanyaan Anda punya solusi sah: ' || q.title, 'verified', 'detail', q.id);
  end if;
end $$;

create function public.minta_revisi(p_answer uuid, p_note text) returns void
language plpgsql security definer set search_path = '' as $$
declare a public.answers; q public.questions;
begin
  if public.my_role() <> 'dosen' then raise exception 'Hanya dosen yang boleh meminta revisi.'; end if;
  if coalesce(trim(p_note), '') = '' then raise exception 'Catatan koreksi wajib diisi.'; end if;
  update public.answers set verification_status = 'needs_revision', verifier_id = auth.uid(), revision_note = trim(p_note)
  where id = p_answer and verification_status <> 'verified' returning * into a;
  if not found then raise exception 'Jawaban tidak ditemukan atau sudah terverifikasi.'; end if;
  select * into q from public.questions where id = a.question_id;
  perform public.catat(auth.uid(), 'forum_academic', 'MINTA_REVISI', 'Meminta revisi pada: ' || q.title || '. Catatan: ' || trim(p_note));
  perform public.kirim_notif(a.author_id, 'Permintaan Revisi', 'Jawaban Anda perlu diperbaiki pada: ' || q.title, 'revision', 'detail', q.id);
end $$;

-- Penjawab: kirim revisi; versi lama disimpan otomatis
create function public.kirim_revisi(p_answer uuid, p_body text, p_code text default '') returns void
language plpgsql security definer set search_path = '' as $$
declare a public.answers; v_judul text;
begin
  select * into a from public.answers
  where id = p_answer and author_id = auth.uid() and verification_status = 'needs_revision' for update;
  if not found then raise exception 'Jawaban ini tidak bisa Anda revisi.'; end if;
  if coalesce(trim(p_body), '') = '' then raise exception 'Jawaban revisi wajib diisi.'; end if;
  insert into public.answer_revisions (answer_id, body, code, code_lang, revision_note, verifier_id)
  values (a.id, a.body, a.code, a.code_lang, a.revision_note, a.verifier_id);
  update public.answers set body = p_body, code = coalesce(p_code, ''), verification_status = 'pending' where id = a.id;
  select title into v_judul from public.questions where id = a.question_id;
  perform public.catat(auth.uid(), 'forum_academic', 'KIRIM_REVISI', 'Mengirim revisi pada: ' || v_judul);
  perform public.kirim_notif(a.verifier_id, 'Revisi Masuk', 'Revisi jawaban siap ditinjau pada: ' || v_judul, 'verified', 'detail', a.question_id);
end $$;

-- Pemilik pertanyaan: pilih solusi resmi
create function public.terima_solusi(p_answer uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare q public.questions;
begin
  select qq.* into q from public.questions qq join public.answers a on a.question_id = qq.id
  where a.id = p_answer and a.verification_status = 'verified' and qq.author_id = auth.uid();
  if not found then raise exception 'Hanya pemilik pertanyaan yang bisa memilih jawaban terverifikasi.'; end if;
  update public.answers set is_accepted = (id = p_answer) where question_id = q.id;
  update public.questions set status = 'solved' where id = q.id;
  perform public.catat(auth.uid(), 'forum_academic', 'TANDAI_SOLUSI', 'Memilih solusi resmi pada: ' || q.title);
end $$;

create function public.tetapkan_jadwal(p_id uuid, p_jadwal text, p_tempat text, p_meet text default '') returns void
language plpgsql security definer set search_path = '' as $$
declare b public.bimbingan;
begin
  if coalesce(trim(p_jadwal), '') = '' then raise exception 'Jadwal wajib diisi.'; end if;
  update public.bimbingan set jadwal = trim(p_jadwal), tempat = p_tempat, meet_url = trim(p_meet), status = 'scheduled'
  where id = p_id and status <> 'completed'
    and ((tutor_id = auth.uid() and public.my_role() = 'tutor') or public.my_role() = 'admin')
  returning * into b;
  if not found then raise exception 'Anda tidak bisa menetapkan jadwal sesi ini.'; end if;
  perform public.catat(auth.uid(), 'bimbingan_les', 'TETAPKAN_JADWAL_BIMBINGAN', 'Menetapkan jadwal ' || b.topik || ': ' || b.jadwal);
  perform public.kirim_notif(b.tutee_id, 'Jadwal Bimbingan Ditetapkan', b.topik || ' pada ' || b.jadwal, 'bimbingan', 'bimbingan', b.id);
end $$;

create function public.selesaikan_bimbingan(p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare b public.bimbingan;
begin
  update public.bimbingan set status = 'completed'
  where id = p_id and status = 'scheduled'
    and (auth.uid() in (tutor_id, tutee_id) or public.my_role() = 'admin') returning * into b;
  if not found then raise exception 'Sesi ini tidak bisa Anda selesaikan.'; end if;
  perform public.catat(auth.uid(), 'bimbingan_les', 'SELESAI_BIMBINGAN', 'Menyelesaikan bimbingan: ' || b.topik);
end $$;

-- Admin: ubah peran / setujui / tolak / cabut tutor (alasan wajib)
create function public.admin_ubah_peran(p_user uuid, p_role text, p_alasan text) returns void
language plpgsql security definer set search_path = '' as $$
declare p public.profiles; v_aksi text;
begin
  if public.my_role() <> 'admin' then raise exception 'Hanya admin.'; end if;
  if p_user = auth.uid() then raise exception 'Tidak bisa mengubah peran sendiri.'; end if;
  if coalesce(trim(p_alasan), '') = '' then raise exception 'Alasan wajib diisi.'; end if;
  select * into p from public.profiles where id = p_user for update;
  if not found then raise exception 'Pengguna tidak ditemukan.'; end if;
  v_aksi := case
    when p.tutor_status = 'pending_verification' and p_role = 'tutor' then 'VERIFIKASI_TUTOR'
    when p.tutor_status = 'pending_verification' then 'TOLAK_TUTOR'
    when p.role = 'tutor' and p_role = 'penanya' then 'CABUT_ROLE_TUTOR'
    else 'UBAH_ROLE' end;
  update public.profiles set role = p_role, tutor_status = 'active' where id = p_user;
  perform public.catat(auth.uid(), 'user_auth', v_aksi,
    p.name || ': ' || p.role || ' menjadi ' || p_role || '. Alasan: ' || trim(p_alasan));
  perform public.kirim_notif(p_user, 'Peran Akun Diperbarui', 'Peran Anda sekarang: ' || p_role, 'system', 'home', null);
end $$;

create function public.admin_hapus_akun(p_user uuid, p_alasan text) returns void
language plpgsql security definer set search_path = '' as $$
declare p public.profiles;
begin
  if public.my_role() <> 'admin' then raise exception 'Hanya admin.'; end if;
  if coalesce(trim(p_alasan), '') = '' then raise exception 'Alasan wajib diisi.'; end if;
  select * into p from public.profiles where id = p_user;
  if not found then raise exception 'Pengguna tidak ditemukan.'; end if;
  if p.role = 'admin' then raise exception 'Akun admin tidak bisa dihapus.'; end if;
  perform public.catat(auth.uid(), 'user_auth', 'HAPUS_AKUN', 'Menghapus akun ' || p.name || '. Alasan: ' || trim(p_alasan));
  delete from auth.users where id = p_user;
end $$;

create function public.admin_hapus_pertanyaan(p_question uuid, p_alasan text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_judul text;
begin
  if public.my_role() <> 'admin' then raise exception 'Hanya admin.'; end if;
  if coalesce(trim(p_alasan), '') = '' then raise exception 'Alasan wajib diisi.'; end if;
  delete from public.questions where id = p_question returning title into v_judul;
  if not found then raise exception 'Pertanyaan tidak ditemukan.'; end if;
  perform public.catat(auth.uid(), 'forum_academic', 'MODERASI_HAPUS_PERTANYAAN', 'Menghapus: ' || v_judul || '. Alasan: ' || trim(p_alasan));
end $$;

-- ---------- 5. HAK AKSES (GRANT + RLS) ----------

alter table public.profiles enable row level security;
alter table public.profile_private enable row level security;
alter table public.questions enable row level security;
alter table public.answers enable row level security;
alter table public.answer_revisions enable row level security;
alter table public.ratings enable row level security;
alter table public.bimbingan enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

revoke all on public.profiles, public.profile_private, public.questions, public.answers,
  public.answer_revisions, public.ratings, public.bimbingan, public.notifications, public.audit_logs
  from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.questions, public.answers, public.answer_revisions, public.ratings to anon, authenticated;
grant select on public.profile_private, public.bimbingan, public.notifications, public.audit_logs to authenticated;
grant update (name, kelas, semester, bio) on public.profiles to authenticated;
grant update (nim_nip) on public.profile_private to authenticated;
grant insert (title, body, tags, code, code_lang) on public.questions to authenticated;
grant insert (question_id, body, code, code_lang) on public.answers to authenticated;
grant insert (question_id, answer_id, stars, reason) on public.ratings to authenticated;
grant insert (tutor_id, topik, bahasa, preferensi_waktu, catatan) on public.bimbingan to authenticated;
grant delete on public.bimbingan to authenticated;
grant update (read) on public.notifications to authenticated;

-- Tamu boleh membaca forum
create policy baca on public.profiles for select to anon, authenticated using (true);
create policy baca on public.questions for select to anon, authenticated using (true);
create policy baca on public.answers for select to anon, authenticated using (true);
create policy baca on public.answer_revisions for select to anon, authenticated using (true);
create policy baca on public.ratings for select to anon, authenticated using (true);

create policy ubah_sendiri on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy baca_pribadi on public.profile_private for select to authenticated
  using (id = (select auth.uid()) or (select public.my_role()) = 'admin');
create policy ubah_pribadi on public.profile_private for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy tanya on public.questions for insert to authenticated
  with check (author_id = (select auth.uid()) and (select public.my_role()) in ('penanya','tutor','dosen'));
create policy jawab on public.answers for insert to authenticated
  with check (author_id = (select auth.uid()) and (select public.my_role()) in ('penanya','tutor','dosen'));
create policy beri_rating on public.ratings for insert to authenticated
  with check (user_id = (select auth.uid()) and (select public.my_role()) in ('penanya','tutor','dosen')
    and exists (select 1 from public.answers a where a.id = answer_id and a.author_id is distinct from (select auth.uid())));

create policy baca_bimbingan on public.bimbingan for select to authenticated
  using ((select auth.uid()) in (tutee_id, tutor_id) or (select public.my_role()) in ('dosen','admin'));
create policy minta_bimbingan on public.bimbingan for insert to authenticated
  with check (tutee_id = (select auth.uid()) and (select public.my_role()) = 'penanya'
    and exists (select 1 from public.profiles p where p.id = tutor_id and p.role = 'tutor' and p.tutor_status = 'active'));
create policy batal_bimbingan on public.bimbingan for delete to authenticated
  using (status <> 'completed' and ((select auth.uid()) in (tutee_id, tutor_id) or (select public.my_role()) = 'admin'));

create policy baca_notif on public.notifications for select to authenticated using (recipient_id = (select auth.uid()));
create policy tandai_notif on public.notifications for update to authenticated
  using (recipient_id = (select auth.uid())) with check (recipient_id = (select auth.uid()));
create policy baca_audit on public.audit_logs for select to authenticated using ((select public.my_role()) = 'admin');

-- Fungsi internal ditutup, hanya aksi yang perlu yang dibuka
revoke execute on function
  public.my_role(), public.catat(uuid,text,text,text), public.kirim_notif(uuid,text,text,text,text,uuid), public.nama_saya(),
  public.tr_akun_baru(), public.tr_pertanyaan_baru(), public.tr_jawaban_sebelum(), public.tr_jawaban_baru(),
  public.tr_rating_baru(), public.tr_bimbingan(), public.tambah_view(uuid), public.catat_sesi(text),
  public.verifikasi_jawaban(uuid,text), public.minta_revisi(uuid,text), public.kirim_revisi(uuid,text,text),
  public.terima_solusi(uuid), public.tetapkan_jadwal(uuid,text,text,text), public.selesaikan_bimbingan(uuid),
  public.admin_ubah_peran(uuid,text,text), public.admin_hapus_akun(uuid,text), public.admin_hapus_pertanyaan(uuid,text)
  from public, anon, authenticated;
grant execute on function public.my_role(), public.tambah_view(uuid) to anon, authenticated;
grant execute on function public.catat_sesi(text),
  public.verifikasi_jawaban(uuid,text), public.minta_revisi(uuid,text), public.kirim_revisi(uuid,text,text),
  public.terima_solusi(uuid), public.tetapkan_jadwal(uuid,text,text,text), public.selesaikan_bimbingan(uuid),
  public.admin_ubah_peran(uuid,text,text), public.admin_hapus_akun(uuid,text), public.admin_hapus_pertanyaan(uuid,text)
  to authenticated;

commit;
