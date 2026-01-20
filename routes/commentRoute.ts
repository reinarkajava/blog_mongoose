import { Router } from "express";

const router = Router();

import commentController from "../controllers/commentController";

router.get("/", commentController.getAllComments);
router.get("/:id", commentController.getCommentById);
router.post("/", commentController.createComment);
router.put("/:id", commentController.updateComment);
router.delete("/:id", commentController.deleteComment);

export default router;
