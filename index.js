import express from 'express';
import cors from 'cors';
import {supabase} from './supabaseClient.js';
const app = express();
const PORT = 3001;
app.use(express.json()); //CASTING DE JSON A TDD OBJETO DE JS
app.use(cors()); 

class HttpError extends Error{
    constructor(message, status) {
        super(message);
        this.status = status
    }
}

app.get('/usuarios', async (req, res, next) =>{
    try {
        const {error, data} = await supabase.from('usuarios').select('*')
        if(error) throw new HttpError('No se pudo obtener los usuarios', 500)
        res.json(data)
    } catch (error) {
        next(error)
    }
})

app.get('/usuarios/:id', async (req, res, next) =>{

    try {
        const id = req.params.id
        const {error, data} = await supabase.from('usuarios').select('*').eq('id', id).single()
        if(error) throw new Error('No se pudo obtener el usuario')
        res.json(data)
    } catch (error) {
        next(error)
    }
})

let camposValidos = ['nombre', 'email', 'edad', 'aceptacion', 'foto', 'genero']
app.put('/usuarios/:id', async (req, res, next) =>{
    try {
        const id = req.params.id
        const usuario = req.body //TDD OBJ DE JS
        const camposActualizar = Object.fromEntries(
            Object.entries(usuario).filter(([key, value]) =>{
                return camposValidos.includes(key) && value !== undefined
            })
        )
        
        if(Object.keys(camposActualizar).length===0) throw new HttpError('No hay campos a actualizar', 400)
        const {error, data} = await supabase.from('usuarios').update(camposActualizar).eq('id', id).select().single()
        if(error || !data) throw new HttpError('No se pudo actulizar el usuario', 500)
        res.json(data)
    } catch (error) {
        next(error)
    }
})

//*DELETE
app.delete('/usuarios/:id', async (req, res, next) =>{
    try {
        const id =  req.params.id
        const {error} = await supabase.from('usuarios').delete().eq('id', id)
        if(error) throw new HttpError('No se pudo Eliminar el usuario', 500)
        res.json({message:`Usuario con id ${id} fue eliminado correctamente`})
    } catch (error) {
        next(error)
    }
})

// usuario = {
//     nombre:'edi',
//     edad:20
// }
// console.log(usuario['edad']);

//*POST
function validarUsuarios (obj) {
    let camposObligatorio = ['nombre', 'email', 'edad', 'aceptacion', 'foto', 'genero']
    return camposObligatorio.every( campo => {
        return obj[campo] !== undefined && obj[campo] !== ''
    })
}
app.post('/usuarios', async (req, res, next) =>{
    try {
        const objUsuario = req.body //TDD OBJ DE JS
        if(!validarUsuarios(objUsuario)) throw new HttpError('No se pudo POST el usuario', 500)
        const {error, data} = await supabase.from('usuarios').insert([objUsuario]).select().single()
        if(error || !data) throw new HttpError('No se pudo CREAR el usuario', 500)
        res.status(200).json(data)
    } catch (error) {
        next(error)
    }
})


app.use((err, req, res, next)=>{
    console.error(err.message);
    if(err instanceof HttpError){
        res.status(err.status).json({error:err.message})
    }
    else{
        res.status(500).json({error:'Error interno del servidor!❌'})
    }
})




app.get('/', (req, res) => {
    res.send(`<h1 style="text-align:center; color:blue;"> Hola Mundo desde Express.js PUERTO ${PORT} 🤸🏽🤸🏽‍♂️💪🏽</h1>`);
})
app.get('/inicio', (req, res) => {
    res.send(`<h1 style="text-align:center; color:blue;"> Hola desde el inicio</h1>`);
})

//!TIENE QUE SER LA ULTIMA
app.use((req, res) => {
    res.status(404).send(`<h1 style="text-align:center; color:red;"> LO QUE QUIERAAAAAAAAAAAAAAAA Error en la URL, ERROR: 404 </h1>`);
})

app.listen(PORT, console.log(`Corriendo por el puerto ${PORT}🚀 `))