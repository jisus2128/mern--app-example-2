import {body} from 'express-validator'

export const registerValidation = [
    body('name').trim().notEmpty().whithMessage('Name is required').isLength({min:2}).whithMessage('name must have at least 2 characters'),
    body('email').trim().notEmpty().whithMessage('email is required').isEmail().whithMessage('Email must be valid').normalizeEmail(),
    body('password').notEmpty().whithMessage('password is required').isLength({min:8}).whithMessage('password must have at least 8 characters')
    .matches(/[A-z]/).whithMessage('password must contain one uppercase').matches(/[0-9]/).whithMessage('password must contain  one number')
];

export const loginValidation =[
    body('email').trim().notEmpty().whithMessage('email is required').isEmail().whithMessage('Email must be valid').normalizeEmail(),
    body('password').notEmpty().whithMessage('password is required')
]