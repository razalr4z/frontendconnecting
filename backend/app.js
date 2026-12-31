
const express = require('express')
const app = express()

require('dotenv').config()

const cookieParser = require('cookie-parser')
const path = require('path')

const connect = require('./config')
const errorHandler = require('./middlewear/errorhandler')
const cors = require('cors')



// Database Connection
connect()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
// Built-in Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Cookie Parser
app.use(cookieParser())

// Static Folder for Images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Routes
app.use('/api/taskRoutes', require('./router/taskRoutes'))

app.use('/api/userRoutes', require('./router/userRoutes'))

app.use('/api/bookRoutes', require('./router/bookRouter'))

// Error Handler (must be after routes)
app.use(errorHandler)

// Server
const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Server running successfully on port ${port}`)
})
