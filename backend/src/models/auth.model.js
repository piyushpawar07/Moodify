const mongoose = require('mongoose');

const authModelSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,'Username is required'],
        unique:[true,'Username must be unique']
    },
    email:{
        type:String,
        required:[true,'Email is required'],
        unique:[true,'Email must be unique']    
    },
    password:{
        type:String,
        required:[true,'Password is required'],
        select:false
    }
},{
    timestamps:true
    }
);

const authModel = mongoose.model('user',authModelSchema);

module.exports = authModel;


//  Pre & Post Middleware in Mongoose:

// authModelSchema.pre('save', async function(next){}
// authModelSchema.post('save', function(doc,next){}

// Use pre() when you need to prepare or validate data before the database operation (e.g., hashing passwords, validation, setting timestamps).
// Use post() when you need to react after the operation succeeds (e.g., logging, sending emails, notifications, analytics).

// User calls create()

//         │
//         ▼
// pre("save")
//         │
//         ▼
// MongoDB stores document
//         │
//         ▼
// post("save")
//         │
//         ▼
// Controller continues