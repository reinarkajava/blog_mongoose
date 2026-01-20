import Article from "../models/articleModel";
import Comment from "../models/commentModel";
import { Request, Response } from "express";

class ArticleController {
	async getAllArticles(req: Request, res: Response): Promise<void> {
		try {
			const articles = await Article.find()
				.populate("author")
				.populate("comments");
			res.status(200).json(articles);
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async getArticleById(req: Request, res: Response): Promise<void> {
		try {
			const article = await Article.findById(req.params.id)
				.populate("author")
				.populate("comments");
			if (article) {
				res.status(200).json(article);
			} else {
				res.status(404).json({ message: "Article not found" });
			}
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async createArticle(req: Request, res: Response): Promise<void> {
		try {
			const newArticle = new Article(req.body);
			const savedArticle = await newArticle.save();
			res.status(201).json(savedArticle);
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}

	async updateArticle(req: Request, res: Response): Promise<void> {
		try {
			const updatedArticle = await Article.findByIdAndUpdate(
				req.params.id,
				req.body,
				{ new: true }
			);
			if (updatedArticle) {
				res.status(200).json(updatedArticle);
			} else {
				res.status(404).json({ message: "Article not found" });
			}
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}

	async deleteArticle(req: Request, res: Response): Promise<void> {
		try {
			const deletedArticle = await Article.findByIdAndDelete(req.params.id);
			if (deletedArticle) {
				res.status(200).json({ message: "Article deleted" });
			} else {
				res.status(404).json({ message: "Article not found" });
			}
		} catch (error: any) {
			res.status(500).json({ message: error.message });
		}
	}

	async addCommentToArticle(req: Request, res: Response): Promise<void> {
		try {
			const article = await Article.findById(req.params.id);
			if (!article) {
				res.status(404).json({ message: "Article not found" });
				return;
			}
			const newComment = new Comment(req.body);
			newComment.article = article._id;
			const savedComment = await newComment.save();
			article.comments.push(savedComment._id);
			await article.save();
			res.status(201).json(savedComment);
		} catch (error: any) {
			res.status(400).json({ message: error.message });
		}
	}
}

export default new ArticleController();
