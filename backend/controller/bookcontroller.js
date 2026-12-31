
const book = require('../model/bookmodel')

// Add Book
const addbook = async (req, res, next) => {
    try {
        const { bookName, bookPrice, stock } = req.body

        const newbook = new book({
            bookName,
            bookPrice,
            stock,
            image: req.file ? `/uploads/${req.file.filename}` : null
        })

        await newbook.save()

        res.status(201).json({
            message: "Book added successfully",
            data: newbook
        })

    } catch (error) {
        next(error)
    }
}


// Get All Books
const getbook = async (req, res, next) => {
    try {
        const books = await book.find()

        res.status(200).json({
            message: "Books fetched successfully",
            data: books
        })

    } catch (error) {
        next(error)
    }
}


// Find Single Book
const findone = async (req, res, next) => {
    try {
        const data = await book.findById(req.params.id)

        if (!data) {
            return res.status(404).json({
                message: "Book not found"
            })
        }

        res.status(200).json({
            message: "Book fetched successfully",
            data
        })

    } catch (error) {
        next(error)
    }
}


// Delete Book
const deleteone = async (req, res, next) => {
    try {
        const data = await book.findByIdAndDelete(req.params.id)

        if (!data) {
            return res.status(404).json({
                message: "Book not found"
            })
        }

        res.status(200).json({
            message: "Book deleted successfully"
        })

    } catch (error) {
        next(error)
    }
}


// Update Book
const updateone = async (req, res, next) => {
    try {
        const { bookName, bookPrice, stock } = req.body

        const updateData = {
            bookName,
            bookPrice,
            stock
        }

        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`
        }

        const data = await book.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        )

        if (!data) {
            return res.status(404).json({
                message: "Book not found"
            })
        }

        res.status(200).json({
            message: "Book updated successfully",
            data
        })

    } catch (error) {
        next(error)
    }
}


module.exports = {
    addbook,
    getbook,
    findone,
    deleteone,
    updateone
}
