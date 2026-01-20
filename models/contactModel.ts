import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
	address: {
		required: true,
		type: String,
	},
	phone: {
		required: true,
		type: String,
	},
});

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
