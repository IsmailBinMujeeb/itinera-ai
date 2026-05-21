import app from './server.js';

(async () => {
  app.listen(app.get('port'), () => {
    console.log(`Server is running on http://localhost:${app.get('port')}`);
  });
})();
