import server from './server'
const port = process.env.PORT||4000
import colors from 'colors'
server.listen(port, () => {
    console.log(colors.cyan.bold(`REST API en el puerto ${port}`))
})