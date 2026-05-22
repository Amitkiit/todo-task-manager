import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  console.log(process.env.MONGO_URI)
  if (!uri) {
    console.error("MONGO_URI not set in environment");
    process.exit(1);
  }

  const tryConnect = async (candidateUri: string) => {
    try {
      await mongoose.connect(candidateUri);
      console.log("MongoDB connected");
      return true;
    } catch (err) {
      console.error("MongoDB connection attempt failed:", err);
      return false;
    }
  };

  // First attempt: use provided URI as-is
  if (await tryConnect(uri)) return;

  // If auth failure, attempt to URL-encode password inside the URI and retry
  const srvAuthRegex = /^(mongodb(?:\+srv)?:\/\/)([^:]+):([^@]+)@(.+)$/;
  const match = uri.match(srvAuthRegex);
  if (match) {
    const [, prefix, user, pass, rest] = match;
    if (!pass) {
      console.error("Unable to parse MongoDB password from MONGO_URI for retry.");
    } else {
      const encoded = encodeURIComponent(pass);
      const encodedUri = `${prefix}${user}:${encoded}@${rest}`;
      console.log("Retrying with URL-encoded password...");
      if (await tryConnect(encodedUri)) return;
    }
  }

  // If separate env parts are provided, try building the URI from them
  const user = process.env.MONGO_USER;
  const pass = process.env.MONGO_PASS;
  const host = process.env.MONGO_HOST; // e.g. cluster0.oye2y.mongodb.net
  const db = process.env.MONGO_DB || "todo_db";
  if (user && pass && host) {
    const built = `mongodb+srv://${encodeURIComponent(user)}:${encodeURIComponent(pass)}@${host}/${db}?retryWrites=true&w=majority`;
    console.log("Attempting connection with constructed MONGO URI from env parts...");
    if (await tryConnect(built)) return;
  }

  console.error("All MongoDB connection attempts failed. Please verify credentials, user roles, and network access in Atlas.");
  process.exit(1);
};