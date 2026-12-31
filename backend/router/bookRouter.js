
const express = require('express')
const router = express.Router()

const multer = require('../middlewear/image.js')
const validate = require('../middlewear/validateToken.js')

const {
    getbook,
    addbook,
    findone,
    deleteone,
    updateone
} = require('../controller/bookcontroller')

router.use(validate)

router.route('/')
    .get(getbook)
    .post(multer.single('image'), addbook)

router.route('/:id')
    .get(findone)
    .delete(deleteone)
    .put(multer.single('image'), updateone)

module.exports = router
