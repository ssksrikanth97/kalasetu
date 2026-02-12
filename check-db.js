
const { Client } = require('pg');

async function checkConnection(connectionString) {
    console.log(`Testing connection to: ${connectionString}`);
    const client = new Client({ connectionString });
    try {
        await client.connect();
        console.log('Successfully connected!');
        const res = await client.query('SELECT NOW()');
        console.log('Result:', res.rows[0]);
        await client.end();
        return true;
    } catch (err) {
        console.error('Connection failed:', err.message);
        return false;
    }
}

async function main() {
    // Try the one from .env (port 51214)
    const url1 = "postgres://postgres:postgres@localhost:51214/template1?sslmode=disable";
    // Try the default postgres port
    const url2 = "postgres://postgres:postgres@localhost:5432/template1?sslmode=disable";

    console.log("--- Checking Port 51214 (.env) ---");
    const success1 = await checkConnection(url1);

    console.log("\n--- Checking Port 5432 (Standard) ---");
    const success2 = await checkConnection(url2);

    if (!success1 && !success2) {
        process.exit(1);
    }
}

main();
