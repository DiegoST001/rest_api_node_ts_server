import colors from 'colors'
import express from 'express'
import router from './router'
import db from './config/db'

//Routing
// server.get('/', (req, res)=>{
//     res.send('Hola mundo en Express')
// })

//Conectar a base de datos
async function connectDB() {
    try{
        await db.authenticate()
        await db.sync()
        // console.log(colors.blue('Conexion exitosa a la DB'))
    }catch(error){
        console.log(error);
        console.log(colors.red.bold('Hubo un error al concetar a la BD'))
    }
    
}

connectDB()

//Instancia de express
const server = express()

//Leer datos de fomularios
server.use(express.json())

server.use('/api/products', router)

server.get('/api', (req, res) => {
    res.json({msg: 'Desde API'})
})

export default server