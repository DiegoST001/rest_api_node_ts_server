/*
describe('Nuetro primero test', ()=>{
    it('Debe revisar que 1+ 1 sean 2', () => {
        expect(1+1).toBe(2)//expext()_qué es lo que espero toBe()valor con la cual debo comparar
    }) //it o test es lo mismo
    it('Deb revisar que 1 + 1 no sea 3', ()=> {
        expect(1+1).not.toBe(3)
    })
})
*/

import request from 'supertest'
import server from '../server'

describe('GET /api', () => {
    it('shuld sen back a json response', async () => {
        const res = await request(server).get('/api')
        expect(res.status).toBe(200)
        expect(res.headers['content-type']).toMatch(/json/)
        expect(res.body.msg).toBe('Desde API')

        expect(res.status).not.toBe(404)
        expect(res.body.msg).not.toBe('dese api')
    })
})