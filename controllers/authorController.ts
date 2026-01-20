import Author from "../models/authorModel";
import Contact from "../models/contactModel";

import { Request, Response } from "express";

class AuthorController {
	async getAllAuthors(req: Request, res: Response): Promise<void> {
		try {
			const authors = await Author.find().populate("contactData");
			res.status(200).json(authors);
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async getAuthorById(req: Request, res: Response): Promise<void> {
		try {
			const author = await Author.findById(req.params.id).populate(
				"contactData"
			);
			if (author) {
				res.status(200).json(author);
			} else {
				res.status(404).json({ message: "Author not found" });
			}
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async createAuthor(req: Request, res: Response): Promise<void> {
		try {
			const contactPayload = req.body.contact;
			const authorPayload = { ...req.body };

			let contactId;
			if (contactPayload) {
				const newContact = new Contact(contactPayload);
				const savedContact = await newContact.save();
				contactId = savedContact._id;
			}

			if (contactId) {
				delete (authorPayload as any).contact;
				(authorPayload as any).contactData = contactId;
			}

			const newAuthor = new Author(authorPayload);
			const savedAuthor = await newAuthor.save();
			res.status(201).json(savedAuthor);
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}

	async updateAuthor(req: Request, res: Response): Promise<void> {
		try {
			const updatedAuthor = await Author.findByIdAndUpdate(
				req.params.id,
				req.body,
				{ new: true }
			);
			if (updatedAuthor) {
				res.status(200).json(updatedAuthor);
			} else {
				res.status(404).json({ message: "Author not found" });
			}
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}

	async deleteAuthor(req: Request, res: Response): Promise<void> {
		try {
			const deletedAuthor = await Author.findByIdAndDelete(req.params.id);
			if (deletedAuthor) {
				res.status(200).json({ message: "Author deleted successfully" });
			} else {
				res.status(404).json({ message: "Author not found" });
			}
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}
}

export default new AuthorController();
