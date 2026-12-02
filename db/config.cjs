// sequelize-cli connection settings. Every environment reads DATABASE_URL.
require("dotenv/config");

// sequelize-cli rebuilds the connection from the URL's parts and drops its query string, so
// `sslmode=require` / `ssl=true` would be ignored. Hosted databases (Neon, Supabase, Aiven)
// refuse unencrypted connections, so turn TLS on whenever the URL asks for it.
const wantsSsl = /[?&](sslmode=(require|verify-ca|verify-full)|ssl=true)\b/i.test(process.env.DATABASE_URL ?? "");

const base = {
  use_env_variable: "DATABASE_URL",
  dialect: "postgres",
  logging: false,
  ...(wantsSsl ? { dialectOptions: { ssl: { require: true, rejectUnauthorized: true } } } : {}),
};

module.exports = { development: base, test: base, production: base };
