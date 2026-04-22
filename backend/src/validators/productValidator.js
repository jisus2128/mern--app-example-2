import {body, param, query} from 'express-validator'

export const productValidator =  [
    param('id').isMongoId().withMessage('product id must be a valid MongoBD id'),
];

export const listProductValidator = [
    query('page').optional().isInt({min:1}).withMessage('page must be a positive integer'),
    query('limit').optional().isInt({min:1,max:100}).withMessage('limit must be between 1 and 100'),
    query('search').optional().isString().withMessage('search mus be a string')
];

export const createProdctValidation =[
    body('name').trim().notEmpty().withMessage('name is required').isLength({min:2,max:100}).withMessage('name length must be beetwen 2 a 100'),
    body('description').trim().notEmpty().withMessage('description is required').isLength({min:2,max:500}).withMessage('description length must be beetwen 5 and 500'),
    body('price').notEmpty().withMessage('price is required').isFloat({min:0}).withMessage('price must be greater than or equeal to 0'),
    body('stock').notEmpty().withMessage('stock is required').isInt({min:0}).withMessage('stock must be a integer >=0')
];

export const updateProductValidator = [
    body('name').optional().trim().isLength({min:2,max:100}).withMessage('name length mus be a beetwen 2 a 100'),
    body('description').optional().trim().isLength({min:5,max:500}).withMessage('description mus be beetwen 5 and 500'),
    body('price').optional().isFloat({min:0}).withMessage('price must be graeter thanor to 0'),
    body('stock').optional().isInt({min:0}).withMessage('stock must be a integer >=0')
];