import { Router } from 'express'
import { crearProducto, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from './handlers/product'
import { body, param } from 'express-validator'
import { handleInputErrors } from './middleware'

const router = Router()

router.get('/', getProducts)
router.get('/:id',
    param('id').isInt().withMessage('ID no válido'),
    handleInputErrors,
    getProductById
)

router.post('/', 
    //Vlidación
    body('name')
        .notEmpty().withMessage('El nombre de producto no puede ir vacio'),
    body('price')
        .isNumeric().withMessage('Valor no valido')
        .notEmpty().withMessage('El precio de Producto no puede ir vacio')
        .custom(value => value > 0).withMessage('Precio no válido'),
    handleInputErrors,
    crearProducto
)
router.put('/:id',
    param('id')
        .isInt().withMessage('ID no válido'),
    body('name')
        .notEmpty().withMessage('El nombre de producto no puede ir vacio'),
    body('price')
        .isNumeric().withMessage('Valor no valido')
        .notEmpty().withMessage('El precio de Producto no puede ir vacio')
        .custom(value => value > 0).withMessage('Precio no válido'),
    body('isAlive')
        .isBoolean().withMessage('Valor de para disponibilidad no válido'),
    handleInputErrors,
    updateProduct
)


router.patch('/:id', 
    param('id')
        .isInt().withMessage('ID invalido'),
    handleInputErrors,
    updateAvailability
)


router.delete('/:id',
    param('id')
        .isInt().withMessage('ID invalido'),
    handleInputErrors,
    deleteProduct
)

export default router