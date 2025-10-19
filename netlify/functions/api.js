const express = require('express')
const serverless = require('serverless')

const app = express()
const router = express.Router()

router.get('/hello', (req, res) => {
  res.json({message: 'Hello, world!'})
})
