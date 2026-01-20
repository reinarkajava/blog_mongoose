import mongoose from "mongoose";

const authorSchema = new mongoose.Schema({
	firstName: {
		required: true,
		type: String,
	},
	lastName: {
		required: true,
		type: String,
	},
	personalCode: {
		required: true,
		type: String,
	},
	contactData: {
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Contact",
	},
});

const Author = mongoose.model("Author", authorSchema);

export default Author;
