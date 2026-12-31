const express=require('express')
// const app=express()
const router=express.Router()
const validate=require('../middlewear/validateToken')

const{GetAll,GetOne,DeleteOne,UpdateOne,CreateTask}=require("../controller/taskcontroller")

router.use(validate)
router.route('/').get(GetAll).post(CreateTask)
router.route('/:id').get(GetOne).delete(DeleteOne).put(UpdateOne)

module.exports=router