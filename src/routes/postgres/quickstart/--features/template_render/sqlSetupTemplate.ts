export const POSTGRES_QUICKSTART_TEMPLATE = `CREATE DATABASE {{databaseName}};
REVOKE ALL ON DATABASE {{databaseName}} FROM public;

CREATE ROLE {{databaseName}}_admin_role;
CREATE ROLE {{databaseName}}_maintenance_role;
CREATE ROLE {{databaseName}}_ro_role;
CREATE ROLE {{databaseName}}_rw_role;
-- No migrate role created. Migrate user will assume the role of object owner ({{databaseName}}_admin) to make structural changes during migrations.
-- In doing so, changes made during migrations will stay under the ownership of ({{databaseName}}_admin)

CREATE USER {{databaseName}}_admin          PASSWORD 'admin'        LOGIN IN ROLE {{databaseName}}_admin_role;
CREATE USER {{databaseName}}_maintenance    PASSWORD 'maintenance'  LOGIN IN ROLE {{databaseName}}_maintenance_role;
CREATE USER {{databaseName}}_migrate        PASSWORD 'migrate'      LOGIN IN ROLE {{databaseName}}_admin; 			-- This is intentionally the user, rather than the role
CREATE USER {{databaseName}}_ro             PASSWORD 'ro'           LOGIN IN ROLE {{databaseName}}_ro_role;
CREATE USER {{databaseName}}_rw             PASSWORD 'rw'           LOGIN IN ROLE {{databaseName}}_rw_role;


ALTER DATABASE {{databaseName}} OWNER TO {{databaseName}}_admin;
GRANT CONNECT ON DATABASE
    {{databaseName}}
TO
      {{databaseName}}_migrate
    , {{databaseName}}_maintenance
    , {{databaseName}}_ro
    , {{databaseName}}_rw
;

ALTER ROLE {{databaseName}}_maintenance     SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_ro              SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_rw              SET search_path TO {{schemaName}};
ALTER ROLE {{databaseName}}_migrate         SET search_path TO {{schemaName}};

-- Force the database itself to default to the schema to prevent ORM/IDE connection issues when 'public' is dropped
ALTER DATABASE {{databaseName}} SET search_path TO {{schemaName}};
`

export const ADMIN_USER_QUICKSTART_TEMPLATE = `
/**
    Run as {{databaseName}}_admin, connected to a database named {{databaseName}}:
*/

CREATE SCHEMA IF NOT EXISTS {{schemaName}};
SET search_path TO {{schemaName}};
-- CREATE EXTENSION IF NOT EXISTS pgcrypto;
-- This will be in common schema, not here
DROP SCHEMA IF EXISTS public;

GRANT USAGE ON SCHEMA
    {{schemaName}}
TO
      {{databaseName}}_maintenance_role
--  , {{databaseName}}_migrate
    , {{databaseName}}_ro_role
    , {{databaseName}}_rw_role
;

-- =========================================================================
-- DEFAULT PRIVILEGES FOR ADMIN USER
-- (Triggers when the Admin manually creates objects)
-- =========================================================================

-- Ability to read
ALTER DEFAULT PRIVILEGES IN SCHEMA
    {{schemaName}}
GRANT
      SELECT
ON TABLES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_ro_role
    , {{databaseName}}_rw_role
;


-- Ability to add and modify
ALTER DEFAULT PRIVILEGES IN SCHEMA
    {{schemaName}}
GRANT
      INSERT
    , UPDATE
ON TABLES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_rw_role
;


-- Ability to DELETE and TRUNCATE
ALTER DEFAULT PRIVILEGES IN SCHEMA
    {{schemaName}}
GRANT
      DELETE
    , TRUNCATE
ON TABLES TO
      {{databaseName}}_maintenance_role
;


ALTER DEFAULT PRIVILEGES IN SCHEMA {{schemaName}} GRANT ALL PRIVILEGES ON SEQUENCES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_rw_role
;
`

export const MIGRATE_USER_QUICKSTART_TEMPLATE = `
/**
    Run as {{databaseName}}_migrate, connected to {{databaseName}}:
*/
ALTER DEFAULT PRIVILEGES IN SCHEMA {{schemaName}} GRANT SELECT ON TABLES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_ro_role
    , {{databaseName}}_rw_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA {{schemaName}} GRANT INSERT, UPDATE ON TABLES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_rw_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA {{schemaName}} GRANT DELETE, TRUNCATE ON TABLES TO
      {{databaseName}}_maintenance_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA {{schemaName}} GRANT ALL PRIVILEGES ON SEQUENCES TO
      {{databaseName}}_maintenance_role
    , {{databaseName}}_rw_role;
`

export const POSTGRES_TEARDOWN_TEMPLATE = `
/**
    WARNING: DESTRUCTIVE OPERATION
    Run this script as a superuser (e.g., 'postgres').

    CRITICAL: You MUST be connected to a DIFFERENT database (like 'postgres' or 'template1').
    You cannot drop a database that you are currently connected to.
*/

-- 1. Terminate all active connections to the target database
SELECT pg_terminate_backend(pg_stat_activity.pid)
FROM pg_stat_activity
WHERE pg_stat_activity.datname = '{{databaseName}}'
  AND pid <> pg_backend_pid();

-- 2. Drop the database entirely
-- (This automatically destroys the schema, tables, and revokes all object ownerships inside it)
DROP DATABASE IF EXISTS {{databaseName}};

-- 3. Drop the Login Users
-- (Note: In Postgres, USER and ROLE are fundamentally the same thing, so DROP ROLE is used for both)
DROP ROLE IF EXISTS {{databaseName}}_admin;
DROP ROLE IF EXISTS {{databaseName}}_maintenance;
DROP ROLE IF EXISTS {{databaseName}}_migrate;
DROP ROLE IF EXISTS {{databaseName}}_ro;
DROP ROLE IF EXISTS {{databaseName}}_rw;

-- 4. Drop the Group Roles
DROP ROLE IF EXISTS {{databaseName}}_admin_role;
DROP ROLE IF EXISTS {{databaseName}}_maintenance_role;
DROP ROLE IF EXISTS {{databaseName}}_ro_role;
DROP ROLE IF EXISTS {{databaseName}}_rw_role;
`
