const express = require('express')
const app = express()
const port = 5005
const cors =require('cors')
app.use(cors());
app.use(express.json());
app.get('/',(req, res) => {
    res.send('Appu')

})  
const { MongoClient, ServerApiVersion,ObjectId } = require('mongodb');
const uri = "mongodb://etsy:Etsy123@ac-xzqygbu-shard-00-00.r8cuccc.mongodb.net:27017,ac-xzqygbu-shard-00-01.r8cuccc.mongodb.net:27017,ac-xzqygbu-shard-00-02.r8cuccc.mongodb.net:27017/?ssl=true&replicaSet=atlas-txf9hw-shard-0&authSource=admin&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const sports =client.db("shoes").collection("shirts")
    app.post("/tshirt",async(req,res)=>{
     const data=req.body;
     const result=await sports.insertOne(data);
     res.send(result);
    })


    app.get("/shoes",async(req,res)=>{
     const food =sports.find();
     const result=await food.toArray();
     res.send(result);
    })
app.get('/fooding/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id:new ObjectId(id)};
      const result = await sports.findOne(filter);
      res.send(result);
    })
    
    app.patch('/allproducts/:id',async(req,res)=>{
       
      const id=req.params.id;
      const updateFooddata = req.body;
      const filter ={_id:new ObjectId(id)};

      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options = {upsert:true};
      const result = await sports.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/foods/:id',async(req,res)=>{
      const id= req.params.id;

      const filter ={_id:new ObjectId(id)};
      const result = await sports.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })

        //home
        const one =client.db("shoes").collection("dress")
    app.post("/two",async(req,res)=>{
     const data=req.body;
     const result=await one.insertOne(data);
     res.send(result);
    })


    app.get("/three",async(req,res)=>{
     const food =one.find();
     const result=await food.toArray();
     res.send(result);
    })
app.get('/four/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id:new ObjectId(id)};
      const result = await one.findOne(filter);
      res.send(result);
    })
    
    app.patch('/five/:id',async(req,res)=>{
       
      const id=req.params.id;
      const updateFooddata = req.body;
      const filter ={_id:new ObjectId(id)};

      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options = {upsert:true};
      const result = await one.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/six/:id',async(req,res)=>{
      const id= req.params.id;

      const filter ={_id:new ObjectId(id)};
      const result = await one.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })

        //gifts
          const seven =client.db("shoes").collection("vintage")
    app.post("/eight",async(req,res)=>{
     const data=req.body;
     const result=await seven.insertOne(data);
     res.send(result);
    })


    app.get("/nine",async(req,res)=>{
     const food =seven.find();
     const result=await food.toArray();
     res.send(result);
    })
app.get('/ten/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id:new ObjectId(id)};
      const result = await seven.findOne(filter);
      res.send(result);
    })
    
    app.patch('/eleven/:id',async(req,res)=>{
       
      const id=req.params.id;
      const updateFooddata = req.body;
      const filter ={_id:new ObjectId(id)};

      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options = {upsert:true};
      const result = await seven.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/twelve/:id',async(req,res)=>{
      const id= req.params.id;

      const filter ={_id:new ObjectId(id)};
      const result = await seven.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })

        //vintage

           const thirteen =client.db("shoes").collection("gifts")
    app.post("/aaa",async(req,res)=>{
     const data=req.body;
     const result=await thirteen.insertOne(data);
     res.send(result);
    })


    app.get("/bbb",async(req,res)=>{
     const food =thirteen.find();
     const result=await food.toArray();
     res.send(result);
    })
app.get('/ccc/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id:new ObjectId(id)};
      const result = await thirteen.findOne(filter);
      res.send(result);
    })
    
    app.patch('/ddd/:id',async(req,res)=>{
       
      const id=req.params.id;
      const updateFooddata = req.body;
      const filter ={_id:new ObjectId(id)};

      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options = {upsert:true};
      const result = await thirteen.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/eee/:id',async(req,res)=>{
      const id= req.params.id;

      const filter ={_id:new ObjectId(id)};
      const result = await thirteen.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })


        //fashion
    const fourteen =client.db("shoes").collection("fashion")
    app.post("/fff",async(req,res)=>{
     const data=req.body;
     const result=await fourteen.insertOne(data);
     res.send(result);
    })


    app.get("/ggg",async(req,res)=>{
     const food =fourteen.find();
     const result=await food.toArray();
     res.send(result);
    })
app.get('/hhh/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id:new ObjectId(id)};
      const result = await fourteen.findOne(filter);
      res.send(result);
    })
    
    app.patch('/iii/:id',async(req,res)=>{
       
      const id=req.params.id;
      const updateFooddata = req.body;
      const filter ={_id:new ObjectId(id)};

      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options = {upsert:true};
      const result = await fourteen.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/jjj/:id',async(req,res)=>{
      const id= req.params.id;

      const filter ={_id:new ObjectId(id)};
      const result = await fourteen.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })

           //best
    const fifteen =client.db("shoes").collection("best")
    app.post("/kkk",async(req,res)=>{
     const data=req.body;
     const result=await fifteen.insertOne(data);
     res.send(result);
    })


    app.get("/lll",async(req,res)=>{
     const food =fifteen.find();
     const result=await food.toArray();
     res.send(result);
    })
app.get('/mmm/:id',async(req,res)=>{
      const id= req.params.id;
      const filter ={_id:new ObjectId(id)};
      const result = await fifteen.findOne(filter);
      res.send(result);
    })
    
    app.patch('/nnn/:id',async(req,res)=>{
       
      const id=req.params.id;
      const updateFooddata = req.body;
      const filter ={_id:new ObjectId(id)};

      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options = {upsert:true};
      const result = await fifteen.updateOne(filter,updateDoc,options);
      res.send(result);
    })

    app.delete('/ooo/:id',async(req,res)=>{
      const id= req.params.id;

      const filter ={_id:new ObjectId(id)};
      const result = await fifteen.deleteOne(filter);
      res.status(200).json({success: true, message:"data delete successfully",result})
        })



    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);




app.listen(port,()=> {
    console.log(`Example app listening on port ${port}`)
})