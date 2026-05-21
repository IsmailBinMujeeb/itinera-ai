import app from './server.js';
import db from './configs/db.js';

(async () => {
    app.listen(app.get('port'), async () => {
        await db();

        console.log(`Server is running on http://localhost:${app.get('port')}`);
    });
})();
