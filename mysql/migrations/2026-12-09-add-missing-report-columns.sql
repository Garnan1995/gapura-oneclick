-- Adds the three columns lib/report-persistence.ts (buildReportsSyncRow)
-- writes but the consolidated schema lacked. Without them every app-side
-- write to ground_handling_irregularity_report (public and logged-in report
-- creation, report edits, the in-app Sheets sync) failed with
-- ER_BAD_FIELD_ERROR "Unknown column 'dom_inter'", which was logged as a
-- non-blocking warning, so the report reached Google Sheets but not the DB
-- (and /api/report-documents/finalize answered "Report not found").
--
-- Safe to run more than once on MariaDB 10.4+ (ADD COLUMN IF NOT EXISTS).
-- On MySQL 8.0 drop the "IF NOT EXISTS" parts and run it once.

ALTER TABLE `ground_handling_irregularity_report`
  ADD COLUMN IF NOT EXISTS `kode_inter` VARCHAR(64) NULL AFTER `kode_hub`,
  ADD COLUMN IF NOT EXISTS `dom_inter` VARCHAR(64) NULL AFTER `kode_inter`,
  ADD COLUMN IF NOT EXISTS `joumpa_compliment_report_excellent_service` TEXT NULL AFTER `dom_inter`;
