import mongoose from "mongoose";

// 1- first create a schema
// 2- then create a model based on that schema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
}, { timestamps: true })

const Note = new mongoose.model('Note', noteSchema);

export default Note;