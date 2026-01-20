import { Router } from "express";
const router = Router();

import articleController from "../controllers/articleController";

router.get("/", articleController.getAllArticles);
router.get("/:id", articleController.getArticleById);
router.post("/", articleController.createArticle);
router.post("/:id/comments", articleController.addCommentToArticle);
router.put("/:id", articleController.updateArticle);
router.delete("/:id", articleController.deleteArticle);

export default router;
