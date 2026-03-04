import request from 'supertest'
import server from '../../server'

let productId: number
const nameProduct = 'Mouse-Testing'
describe('POST /api/products', () => {
    it('Should create a new product any date in body', async ()=>{
        const response = await request(server)
        .post('/api/products').send({})
        expect(response.status).toEqual(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(4)
    })
    it('Should validate that the price is a number and greater then 0', async ()=>{
        const response = await request(server)
        .post('/api/products').send({
            name: "Mouse-Testing",
            price: "hola"
        })
        expect(response.status).toEqual(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(2)

        expect(response.status).not.toEqual(201)
    })
    it('Should validate thet the price is a greater then 0', async ()=>{
        const response = await request(server)
        .post('/api/products').send({
            name: "Mouse-Testing",
            price: 0
        })
        expect(response.status).toEqual(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)

        expect(response.status).not.toEqual(201)
    })
    it('should create a new product', async () => {
        const response = await request(server)
        .post('/api/products')
        .send({
            name: "Mouse-Testing",
            price: 50
        })

        expect(response.status).toBe(201)
        expect(response.status).not.toBe(400)
        expect(response.status).not.toBe(500)
        expect(response.body.data).toHaveProperty('id')
        expect(response.body.data.name).toBe(nameProduct)

        productId = response.body.data.id
        // console.log(`Aqui el id del producto creado: ${productId}`)
    })
})

describe('GET /api/products', () => {
    it('should filter all products', async () => {
        const response = await request(server).get('/api/products')
        expect(response.status).toBe(200)
        expect(Array.isArray(response.body.data)).toBe(true)
    })
})

describe('GET /api/product/:id', () => {
    it('should id is number?', async () => {
        const response = await request(server).get(`/api/products/${productId}+Hola`)
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')

        expect(response.status).not.toBe(200 | 2001)
    })
    it('should filter by id', async () => {
        const response = await request(server).get(`/api/products/${productId}`)
        expect(response.status).toBe(200)
        expect(response.body.data.id).toBe(productId)
        expect(response.body.data.name).toBe(nameProduct)
    })
})

describe('DELETE /api/product/:id', () => {
    it('should id is number?', async () => {
        const response = await request(server).get(`/api/products/${productId}+Hola`)
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')

        expect(response.status).not.toBe(200 | 2001)
    })
    it('Should delete by id', async () => {
        const response = await request(server).delete(`/api/products/${productId}`)
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('msg')
        // console.log(response)
    })
    it('Shoul verfique exist the product', async () => {
        const response = await request(server).delete(`/api/products/${productId}`)
        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty('error')
        expect(response.body.error).toEqual('Producto no encontrado')
        
    })
})
