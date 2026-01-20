import { Router } from "express";

const router = Router();
import authorController from "../controllers/authorController";

router.get("/", authorController.getAllAuthors);
router.get("/:id", authorController.getAuthorById);
router.post("/", authorController.createAuthor);
router.put("/:id", authorController.updateAuthor);
router.delete("/:id", authorController.deleteAuthor);

export default router;
