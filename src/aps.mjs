import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url'; // ✅ Faltaba esto
import { connectDB } from './config/dbconfig.mjs';
import superHeroRoutes from './routes/superHeroRoutes.mjs';
import viewRoutes from './routes/viewRoutes.mjs'; // Importa el nuevo enrutador de vistas
import methodOverride from "method-override";

const app = express();
const PORT = process.env.PORT || 3000;

// Para obtener __dirname en ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuración de EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware para parsear JSON (para la API)
app.use(express.json());
// Middleware para parsear datos de formularios (para las vistas)
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
// Conexión a MongoDB
connectDB();

// Configuración de Rutas
// 1. Rutas para las vistas (sin prefijo '/api')
app.use('/', viewRoutes);

// 2. Rutas para la API REST (con prefijo '/api')
app.use('/api', superHeroRoutes);

// Manejo de errores para rutas no encontradas
app.use((req, res) => {
    res.status(404).render('404'); // Renderiza una página de error 404
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
