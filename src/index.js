const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/servicios-veterinarios', routes);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`✅ Servicios Veterinarios Service corriendo en http://localhost:${PORT}`);
  
});
