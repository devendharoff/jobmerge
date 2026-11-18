-- Supabase Migration: 20261118_drop_applications_table.sql
-- Description: Drops the applications table to conserve database storage and keep the platform ultra-lean.

DROP TABLE IF EXISTS public.applications CASCADE;
