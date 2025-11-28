import express from 'express';
import cors from 'cors';
import {supabase} from './supabaseClient.js';
const app = express();
const PORT = 3001;
app.use(express.json()); //POST y PUT haga casting de JSON a TDD Obj JS
app.use(cors()); //Permitir peticiones desde cualquier origen
// app.use(cors({origin:'*'})); //Permitir peticiones desde cualquier origen
// app.use(cors({origin:'https://127.0.0.1:5501'})); //Permitir peticiones desde cualquier origen
// app.use(cors({origin:['https://127.0.0.1:5501', 'modominio.com']})); //Permitir peticiones desde cualquier origen

// const allowedOrigins = ['https://127.0.0.1:5501', 'modominio.com']
// app.use(cors({
//     origin: (origin, callback) => {
//         if(!origin && allowedOrigins.includes(origin)) callback(null, true);
//         else callback(new Error('Origen no permitido por CORS'), false);
//     }
// }))


app.get('/usuarios', async (req, res) =>{
    const {error, data} = await supabase.from('usuarios').select('*')
    if(error) return res.status(500).json({error: error.message});
    res.status(200).json(data);
})


app.get('/', (req, res) => {
    res.send(`<h1 style="text-align:center; color:blue;"> Hola Mundo desde Express.js PUERTO ${PORT} 🤸🏽🤸🏽‍♂️💪🏽</h1>`);
})
app.get('/inicio', (req, res) => {
    res.send(`<h1 style="text-align:center; color:blue;"> Hola desde el inicio</h1>`);
})

app.use((req, res) => {
    res.status(404).send(`<h1 style="text-align:center; color:red;"> Error en la URL, ERROR: 404 </h1>`);
})


app.listen(PORT, console.log(`Corriendo por el puerto ${PORT}🚀 `))