
const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({

    bookName: {
        type: String,
        required: true
    },

    bookPrice: {
        type: Number,
        required: true
    },

    stock: {
        type: Number,
        required: true
    },

    image: {
        type: String,
        default: null
    }

})

module.exports = mongoose.model('book', bookSchema)
