import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

const sqlHost = process.env['SQL_HOST'];
const databaseUrl = process.env['DATABASE_URL'];

const dbCredentials = sqlHost
  ? (() => {
      const sqlDbName = process.env['SQL_DB_NAME'];
      const user = process.env['SQL_ADMIN_USER'];
      const password = process.env['SQL_ADMIN_PASSWORD'];
      if (!sqlDbName) throw new Error('SQL_DB_NAME must be set in environment variables.');
      if (!user) throw new Error('SQL_ADMIN_USER must be set in environment variables.');
      if (!password) throw new Error('SQL_ADMIN_PASSWORD must be set in environment variables.');
      return {
        host: sqlHost,
        user,
        password,
        database: sqlDbName,
        ssl: false,
      };
    })()
  : (() => {
      if (!databaseUrl) {
        throw new Error('Either SQL_HOST (with SQL_DB_NAME/SQL_ADMIN_USER/SQL_ADMIN_PASSWORD) or DATABASE_URL must be set.');
      }
      return {
        url: databaseUrl,
        ssl: process.env['PGSSL'] === 'disable' ? false : { rejectUnauthorized: false },
      };
    })();

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['public'],
  dbCredentials,
  verbose: true,
});
