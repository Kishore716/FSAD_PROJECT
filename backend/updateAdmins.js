import db from './config/db.js';

db.run("UPDATE users SET verification_status = 'APPROVED' WHERE role = 'admin'", function(err) {
    if (err) {
        console.error("Error updating admins:", err);
    } else {
        console.log("Updated " + this.changes + " admin users successfully.");
    }
});
