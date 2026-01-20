import Comment from "../models/commentModel";
import { Request, Response } from "express";

class CommentController {
	async getAllComments(req: Request, res: Response): Promise<void> {
		try {
			const comments = await Comment.find().populate("article");
			res.status(200).json(comments);
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async getCommentById(req: Request, res: Response): Promise<void> {
		try {
			const comment = await Comment.findById(req.params.id).populate("article");
			if (comment) {
				res.status(200).json(comment);
			} else {
				res.status(404).json({ message: "Comment not found" });
			}
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async createComment(req: Request, res: Response): Promise<void> {
		try {
			const newComment = new Comment(req.body);
			const savedComment = await newComment.save();
			res.status(201).json(savedComment);
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}

	async updateComment(req: Request, res: Response): Promise<void> {
		try {
			const updatedComment = await Comment.findByIdAndUpdate(
				req.params.id,
				req.body,
				{ new: true }
			);
			if (updatedComment) {
				res.status(200).json(updatedComment);
			} else {
				res.status(404).json({ message: "Comment not found" });
			}
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}

	async deleteComment(req: Request, res: Response): Promise<void> {
		try {
			const deletedComment = await Comment.findByIdAndDelete(req.params.id);
			if (deletedComment) {
				res.status(200).json({ message: "Comment deleted successfully" });
			} else {
				res.status(404).json({ message: "Comment not found" });
			}
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}
}

export default new CommentController();
