const mongoose = require('mongoose');

// Load .env if available (optional)
try { require('dotenv').config(); } catch (_) {}

async function connectDB(){
    const username = process.env.MONGO_USER || 'divyasree';
    const passwordRaw = process.env.MONGO_PASS || 'Divya@2005'; // raw password (do not pre-encode)
    const password = encodeURIComponent(passwordRaw); // encode special chars like '@'
    const dbName = process.env.MONGO_DB || 'library';
    const host = process.env.MONGO_HOST || 'cluster0.umcglnw.mongodb.net';
    const uri = `mongodb+srv://${username}:${password}@${host}/${dbName}?retryWrites=true&w=majority`;

    // Log connection details (safe: do NOT log password)
    console.log(`Attempting MongoDB connection: user='${username}' host='${host}' db='${dbName}'`);
    const maskedUri = uri.replace(/:(.*)@/, ':****@');
    console.log('Connection URI (masked):', maskedUri);

    // Warn if user accidentally supplied an already-encoded password
    if (passwordRaw.includes('%')) {
        console.warn('Warning: MONGO_PASS appears percent-encoded. Provide the raw password (e.g., use `Divya@2005`, not `Divya%402005`).');
    }

    try {
        // Mongoose v6+ no longer accepts useNewUrlParser/useUnifiedTopology options — use defaults
        await mongoose.connect(uri);
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        console.error('Error details:', error);
        console.error('Troubleshooting tips: verify credentials in Atlas, reset the user password if unsure, ensure your IP is whitelisted (or 0.0.0.0/0 for testing), and confirm `MONGO_*` env vars are loaded (install dotenv and add a .env file or set env vars in your shell).');
        throw error; // rethrow so caller can handle it and prevent server start
    }
}

module.exports = connectDB;
