-- =====================================================================
-- Team 1 AZ / 2 CZ / 3 DM / 4 BF – Konten zu Lehrpersonen machen
-- Vorher pro Lehrperson: Authentication -> Users -> "Add user" -> "Create new user"
--         mit ihrer E-Mail und einem Passwort, "Auto Confirm User" angehakt.
-- Dann unten die E-Mail-Adressen beim richtigen Team eintragen und "Run" klicken.
-- Nicht gebrauchte Zeilen einfach so stehen lassen.
-- Später eine weitere Lehrperson? Skript nochmals mit ihrer Adresse ausführen.
-- Voraussetzung: 1-einrichtung.sql (bzw. bei älteren Datenbanken 7-update-teams.sql) ist ausgeführt.
-- =====================================================================

-- Team 1 AZ
update public.profiles
   set role = 'teacher', team = 'az',
       display_name = 'Lehrperson'
 where id in (select id from auth.users where lower(email) in (
   lower('AZ.LEHRPERSON1@BEISPIEL.CH'),
   lower('AZ.LEHRPERSON2@BEISPIEL.CH'),
   lower('AZ.LEHRPERSON3@BEISPIEL.CH')
 ));

-- Team 2 CZ
update public.profiles
   set role = 'teacher', team = 'cz',
       display_name = 'Lehrperson'
 where id in (select id from auth.users where lower(email) in (
   lower('CZ.LEHRPERSON1@BEISPIEL.CH'),
   lower('CZ.LEHRPERSON2@BEISPIEL.CH'),
   lower('CZ.LEHRPERSON3@BEISPIEL.CH')
 ));

-- Team 3 DM
update public.profiles
   set role = 'teacher', team = 'dm',
       display_name = 'Lehrperson'
 where id in (select id from auth.users where lower(email) in (
   lower('DM.LEHRPERSON1@BEISPIEL.CH')
 ));

-- Team 4 BF
update public.profiles
   set role = 'teacher', team = 'bf',
       display_name = 'Lehrperson'
 where id in (select id from auth.users where lower(email) in (
   lower('BF.LEHRPERSON1@BEISPIEL.CH')
 ));

-- Kontrolle: Hier sollte jetzt pro Lehrperson eine Zeile mit role = teacher und dem richtigen Team erscheinen
select u.email, p.role, p.team from public.profiles p join auth.users u on u.id = p.id where p.role = 'teacher' order by p.team, u.email;
