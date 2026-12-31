
const jwt = require('jsonwebtoken')

const validate = (req, res, next) => {

    const authHead = req.headers.authorization

    // Check Authorization header
    if (!authHead || !authHead.startsWith('Bearer ')) {

        const error = new Error('Please Login to access')
        error.statusCode = 401

        return next(error)
    }

    // Extract token
    const token = authHead.split(' ')[1]

    if (!token) {

        const error = new Error('Token is missing!')
        error.statusCode = 401

        return next(error)
    }

    // Verify token
    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        (err, decoded) => {

            if (err) {

                const error = new Error(
                    'Invalid or expired Token. Please login again'
                )

                error.statusCode = 401

                return next(error)
            }

            // Store user ID
            req.user = decoded.userId

            next()
        }
    )
}

module.exports = validate
