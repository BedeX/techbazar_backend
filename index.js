import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cloudinary from './cloudinaryConfig.js'

dotenv.config()
const app=express()
app.use(cors())
app.use(express.json({limit:"5mb"}))

//feltöltés végpont:
app.post('/api/uploadImage', async (req,resp)=>{
    try {
        const {image}=req.body
        const uploadResponse=await cloudinary.uploader.upload(image,{folder:"techbazar"})
        resp.json({
            serverMsg:"Image uploaded!",
            url:uploadResponse.secure_url,
            public_id:uploadResponse.public_id
        })
    } catch (error) {
        console.log(error);
        resp.status(500).json({serverMsg:"Upload failed!"})
    }
})

//törlés végpont:
app.post('/api/deleteImage', async (req,resp)=>{
    try {
        const {public_id}=req.body
        const deleteResult=await cloudinary.uploader.destroy(public_id)
        if(deleteResult.result=="ok") resp.json({serverMsg:"Kép sikeresen törölve!"})
        else resp.status(404).json({serverMsg:"A kép nem található vagy törölve van"})
    } catch (error) {
        console.log(error);
        resp.status(500).json({serverMsg:"Nem sikerült törölni a képet"})
    }
})

const port=process.env.PORT || 8000
app.listen(port,()=>console.log(`Server listening on port: ${port}`))
