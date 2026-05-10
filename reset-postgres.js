const { execSync } = require('child_process');

console.log('Trying different PostgreSQL connection methods...');

// Method 1: Try with Windows authentication
try {
  const result = execSync('psql -U postgres -d postgres -c "SELECT current_user;"', { 
    encoding: 'utf8',
    stdio: 'pipe'
  });
  console.log('✅ Connected with Windows auth');
  console.log('Current user:', result.trim());
} catch (err) {
  console.log('❌ Windows auth failed:', err.message);
}

// Method 2: Check PostgreSQL service
try {
  const service = execSync('sc query postgres*', { encoding: 'utf8' });
  console.log('📋 PostgreSQL service info:');
  console.log(service);
} catch (err) {
  console.log('❌ Could not query service:', err.message);
}

// Method 3: Try default installation credentials
console.log('\n🔍 Common PostgreSQL installation credentials:');
console.log('1. User: postgres, Password: (password you set during installation)');
console.log('2. User: postgres, Password: postgres');
console.log('3. User: postgres, Password: admin');
console.log('4. User: Your Windows username, Password: (installation password)');

console.log('\n💡 To reset PostgreSQL password:');
console.log('1. Stop PostgreSQL service');
console.log('2. Edit pg_hba.conf to trust local connections');
console.log('3. Restart service');
console.log('4. Connect and set new password');
console.log('5. Restore pg_hba.conf');
