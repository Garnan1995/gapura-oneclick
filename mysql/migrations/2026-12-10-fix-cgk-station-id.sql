-- The CGK station was the only one whose id differed from its code
-- ('cgk-station-001' vs 'CGK'). Every CGK user and report stores
-- station_id = 'CGK', so station lookups by id failed for all of them:
-- the manager dashboard answered 500 "Station tidak ditemukan" and
-- /api/auth/me returned station: null. The other 43 stations use their code
-- as their id, so give CGK the same.
--
-- Safe to run more than once: each statement matches nothing after the first run.
-- No foreign keys reference stations.id.

UPDATE `stations`
SET `id` = 'CGK'
WHERE `id` = 'cgk-station-001'
  AND NOT EXISTS (SELECT 1 FROM (SELECT `id` FROM `stations` WHERE `id` = 'CGK') AS existing);

UPDATE `users` SET `station_id` = 'CGK' WHERE `station_id` = 'cgk-station-001';
UPDATE `division_documents` SET `station_id` = 'CGK' WHERE `station_id` = 'cgk-station-001';
UPDATE `ground_handling_irregularity_report` SET `station_id` = 'CGK' WHERE `station_id` = 'cgk-station-001';
UPDATE `hc_leave_records` SET `station_id` = 'CGK' WHERE `station_id` = 'cgk-station-001';
UPDATE `locations` SET `station_id` = 'CGK' WHERE `station_id` = 'cgk-station-001';
UPDATE `reports` SET `station_id` = 'CGK' WHERE `station_id` = 'cgk-station-001';
