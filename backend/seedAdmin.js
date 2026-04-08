import bcrypt from 'bcryptjs';
import db from './config/db.js';

async function seed() {
    try {
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash('admin123', salt);
        
        db.run("INSERT INTO users (fullName, email, password, role, verification_status) VALUES (?, ?, ?, ?, ?)", 
            ['System Admin', 'admin@admin.com', hash, 'admin', 'APPROVED'], 
            function(err) {
                if (err) {
                    if (err.message.includes('Duplicate entry')) {
                        console.log('Admin user admin@admin.com already exists.');
                    } else {
                        console.error('Error:', err);
                    }
                } else {
                    console.log('Success! Admin user created.');
                    console.log('Email: admin@admin.com');
                    console.log('Password: admin123');
                }
                process.exit(0);
            }
        );
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
seed();
