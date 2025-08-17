const { default: mongoose } = require("mongoose");

const MobileScheema = new mongoose.Schema({
    title: {
        type: String,
        required:true,
        unique:true
        
    },
    model:{
        type:String,
        required:true,
        
    },
    price:{
        type:String,
        required:true
    }
}, {timestamps:true})

const MobileModel = mongoose.models.mobile || mongoose.model("mobile", MobileScheema);

export default MobileModel;