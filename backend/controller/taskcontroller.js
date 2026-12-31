const GetAll=(req,res)=>
{
    const data=[{task_name:"cleaning",description:"Clean the house",status:"pending"}]
    res.json(data)
}

const CreateTask=(req,res)=>
{
    const {task_name,description,status}=req.body
    const data={task_name:task_name,description:description,status:status}
    res.json(data)
}

const GetOne=(req,res)=>
{
    res.json({message:"One record Fetched"})
}

const DeleteOne=(req,res)=>
{
    res.json({message:"One record Deleted"})
}

const UpdateOne=(req,res)=>
{
    res.json({message:"One record updated"})
}


module.exports={GetAll,CreateTask,GetOne,DeleteOne,UpdateOne}