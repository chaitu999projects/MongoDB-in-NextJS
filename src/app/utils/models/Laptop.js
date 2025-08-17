const { default: mongoose } = require("mongoose");

const LaptopScheema = new mongoose.Schema({
    title:{
        type:String,
        required: true,
        unique:true
    },
    brand: {
        type:String,
        required: true,
        unique:true
    },
    model:{
        type:String,
        required:true,
        unique:true
    },
    proccesor:{
        type:String,
        required:true,
        unique:true
    },
    price: {
        type:Number,
        required:true,
    }
},{timestamps:true})

const LaptopModel = mongoose.models.laptop || mongoose.model("laptop", LaptopScheema);

export default LaptopModel;