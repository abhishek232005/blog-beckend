const express = require('express')
const { SignUp, Login, Frogot_password, reset_password, verifyOTP } = require('../controllers/userController')

const router = express.Router()

router.post('/signup',SignUp)
router.post('/login',Login)
router.post('/forgot',Frogot_password)
router.post('/otpverify',verifyOTP)
router.post('/resetpasword',reset_password)

module.exports = router