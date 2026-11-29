import Router from 'koa-router'
import userAccountController from './userAccountController'
import menuController from './menuController'

const router =new Router()

router.use('/userAccount',userAccountController)
router.use('/menu',menuController)

export default router