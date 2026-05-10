const { Client } = require('pg');

// Test different common PostgreSQL credentials
const credentials = [
  { user: 'postgres', password: 'postgres' },
  { user: 'postgres', password: '' },
  { user: 'heman', password: 'postgres' },
  { user: 'heman', password: '' },
];

async function testCredentials() {
  for (const cred of credentials) {
    const client = new Client({
      host: 'localhost',
      port: 5432,
      database: 'postgres',
      user: cred.user,
      password: cred.password,
    });

    try {
      await client.connect();
      console.log(`✅ SUCCESS: user=${cred.user}, password=${cred.password || '(empty)'}`);
      await client.end();
      return cred;
    } catch (err) {
      console.log(`❌ FAILED: user=${cred.user}, password=${cred.password || '(empty)'} - ${err.message}`);
    }
  }
}

testCredentials();
