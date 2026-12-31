
const user = require('../model/userSchema')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Register
const register = async (req, res, next) => {
    try {
        const { userName, email, password } = req.body

        // Check existing user
        const existingUser = await user.findOne({ email })

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create new user
        const newUser = new user({
            userName,
            email,
            password: hashedPassword
        })

        await newUser.save()

        res.status(201).json({
            message: "User registered successfully"
        })

    } catch (error) {
        next(error)
    }
}


// Login
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body

        // Find user
        const existingUser = await user.findOne({ email })

        if (!existingUser) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        // Compare password
        const checkPassword = await bcrypt.compare(
            password,
            existingUser.password
        )

        if (!checkPassword) {
            return res.status(401).json({
                message: "Invalid password"
            })
        }

        // Generate Access Token
        const accessToken = jwt.sign(
            { userId: existingUser._id },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        )

        // Generate Refresh Token
        const refreshToken = jwt.sign(
            { userId: existingUser._id },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: '7d' }
        )

        // Store Refresh Token in Cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            message: "Login successful",
            accessToken
        })

    } catch (error) {
        next(error)
    }
}


// Refresh Token
const Refresh = async (req, res, next) => {
    try {
        const token = req.cookies.refreshToken

        if (!token) {
            return res.status(401).json({
                message: "Refresh token not found"
            })
        }

        const decoded = jwt.verify(
            token,
            process.env.REFRESH_TOKEN_SECRET
        )

        const accessToken = jwt.sign(
            { userId: decoded.userId },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        )

        res.status(200).json({
            message: "Token refreshed successfully",
            accessToken
        })

    } catch (error) {
        next(error)
    }
}


// Logout
const Logout = async (req, res, next) => {
    try {
        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })

        res.status(200).json({
            message: "Logout successful"
        })

    } catch (error) {
        next(error)
    }
}


module.exports = {
    register,
    login,
    Refresh,
    Logout
}
