import { Request, Response } from "express";
import Product from "../models/Product.model";

type Params = { id: string }

export const deleteProduct = async(req:Request<Params>, res:Response) => {
    const { id } = req.params
    const product = await Product.findByPk(id)
    if(!product){
        return res.status(404).json({
            error: 'Producto no encontrado'
        })
    }
    await product.destroy()
    await product.save()
    res.json({
        msg: 'Producto eliminado'
    })
}

export const updateProduct = async(req:Request<Params>, res:Response)=>{
    const { id } = req.params
    const product = await Product.findByPk(id)

    if(!product){
        return res.status(404).json({
            error: 'Producto no encontrado'
        })
    }

    //Actualizar
    await product.update(req.body)
    await product.save()

    res.json({
        data: product
    })
}

export const updateAvailability = async(req: Request<Params>, res: Response) => {
    const { id } = req.params
    const product = await Product.findByPk(id)
    
    if(!product){
        return res.status(404).json({
            error: 'Producto No encontrado'
        })
    }
    //Actualizar
    product.isAlive = !product.dataValues.isAlive
    await product.save()

    res.json({
        data: product
    })
}

export const getProductById = async(req:Request<Params>, res:Response) => {
    try{
        const { id } = req.params
        const product = await Product.findByPk(id)

        if(!product){
            return res.status(404).json({
                error: 'Producto no encontrado'
            })
        }

        res.json({data: product})

    }catch (error){
        console.log(error)
    }
}


export const getProducts = async(req:Request, res:Response) => {
    try {
        const products = await Product.findAll({
            order:[
                ['id', 'DESC']
            ],
            limit: 20,
            attributes: {exclude: ['createdAt', 'updatedAt', 'isAlive']}
        })
        res.json({
            data: products
        })
    } catch (error) {
        console.log(error)
    }
}

export const crearProducto = async (req:Request, res:Response) => {

    //validación
    // await check('name')
    //     .notEmpty().withMessage('El nombre de Producto no puede ir vacio')
    //     .run(req)
    // await check('price')
    //     .isNumeric().withMessage('Valor no valido')
    //     .notEmpty().withMessage('El precio del Producto no puede ir vacio')
    //     .custom(value => value > 0).withMessage('El precio no valido')
    //     .run(req)
    // let errros = validationResult(req);
    // let erros = validationResult(req)
    // if(!erros.isEmpty()){
    //     return res.status(400).json({erros: erros.array()})
    // }
    try{
        const product = await Product.create(req.body)
        res.status(201).json({
            data: product
        })
    }catch(error){
        console.log(error)
    }
}