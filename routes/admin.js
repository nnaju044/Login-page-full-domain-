const express = require('express')
const adminController = require('../controller/adminController')
const adminAuth = require('../middleware/adminAuth')
const { isLogin } = require('../middleware/auth')

const router = express.Router()

router.get('/login',adminAuth.isLogin,adminController.loadlogin)
router.post('/login',adminAuth.isLogin,adminController.login)
router.get('/dashboard',adminAuth.checkSession,adminController.loadDashboard)
router.post('/edit-user',adminAuth.checkSession,adminController.editUser)
router.get('/delete-user/:id',adminAuth.checkSession,adminController.deleteUser)
router.post('/add-user',adminAuth.checkSession,adminController.addUser)
router.get('/logout',adminAuth.checkSession,adminController.logout)






module.exports = router