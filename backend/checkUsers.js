import db from './config/db.js';

db.all("SELECT id, fullName, email, role, verification_status FROM users", function(err, rows) {
    if (err) {
        console.error("Error fetching users:", err);
    } else {
        console.table(rows);
    }
    process.exit(0);
});
