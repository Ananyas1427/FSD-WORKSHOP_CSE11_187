import dns from "node:dns";
import mongoose from "mongoose";

/**
 * Configure DNS resolvers before MongoDB Atlas SRV lookups.
 * Some local/ISP routers return `querySrv ECONNREFUSED` for `_mongodb._tcp.*`
 * records used by `mongodb+srv://` URIs; overriding Node's c-ares DNS servers
 * to Google Public DNS resolves SRV records reliably.
 * Set `DNS_SERVERS=system` in .env to keep the OS default resolver instead.
 */
export function configureDNS() {
  const setting = process.env.DNS_SERVERS?.trim();
  if (setting === "system") return;
  const servers = setting
    ? setting.split(",").map(s => s.trim()).filter(Boolean)
    : ["8.8.8.8", "8.8.4.4"];
  if (servers.length) {
    dns.setServers(servers);
  }
}

export async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is missing");
  configureDNS();
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
}
