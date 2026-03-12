// Script to fix password hashes in the database
require('dotenv').config();
const db = require('./config/db');
const bcrypt = require('bcryptjs');

async function fixPasswords() {
    try {
        const adminHash = await bcrypt.hash('Admin@123', 10);
        const empHash   = await bcrypt.hash('Employee@123', 10);

        // Update admin
        await db.query(`UPDATE users SET password_hash=? WHERE username='admin'`, [adminHash]);
        console.log('✅ Admin password hash updated');

        // Update all employees
        const [empUsers] = await db.query(`SELECT id FROM users WHERE role='employee'`);
        for (const u of empUsers) {
            await db.query(`UPDATE users SET password_hash=? WHERE id=?`, [empHash, u.id]);
        }
        console.log(`✅ ${empUsers.length} employee password hashes updated`);

        console.log('\n🎉 All passwords fixed!');
        console.log('   Admin:    admin / Admin@123');
        console.log('   Employee: ayesha.khan / Employee@123');
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err.message);
        process.exit(1);
    }
}

fixPasswords();
