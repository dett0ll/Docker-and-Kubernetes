const { Schema, model } = require("mongoose");
//schema validates data type, Monngose will not know what values data type will have
//schema describes what data should look like
//model lets you create, update, read, delete data in the db
//schema defines the rules, model lets you work with the db

//this line we define our own schma. what field exists, what they are called,, what type they are
const favoriteSchema = new Schema({
  type: String, // 'movie' | 'character'
  name: String,
  url: String, //otherwise if url has number, mongodb will not give error. It is in schema only we tell that url should be string
});

const Favorite = model("Favorite", favoriteSchema);

module.exports = Favorite;
