import express from "express";
import cors from "cors";
import { db } from "./db";
import { users, bookmarks, bookmarkTags, bookmarkLists } from "../schema";
import { eq, desc } from "drizzle-orm";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Users CRUD
app.get("/api/users", async (req, res) => {
  try {
    const allUsers = await db.select().from(users);
    res.json(allUsers);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await db.select().from(users).where(eq(users.id, id)).limit(1);
    if (user.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const newUser = await db.insert(users).values(req.body).returning();
    res.status(201).json(newUser[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.put("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await db
      .update(users)
      .set(req.body)
      .where(eq(users.id, id))
      .returning();
    if (updatedUser.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(updatedUser[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await db.delete(users).where(eq(users.id, id)).returning();
    if (deletedUser.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

// Bookmarks CRUD
app.get("/api/bookmarks", async (req, res) => {
  try {
    const allBookmarks = await db
      .select()
      .from(bookmarks)
      .orderBy(desc(bookmarks.createdAt));
    res.json(allBookmarks);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookmarks" });
  }
});

app.get("/api/bookmarks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const bookmark = await db
      .select()
      .from(bookmarks)
      .where(eq(bookmarks.id, id))
      .limit(1);
    if (bookmark.length === 0) {
      return res.status(404).json({ error: "Bookmark not found" });
    }
    res.json(bookmark[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookmark" });
  }
});

app.post("/api/bookmarks", async (req, res) => {
  try {
    const newBookmark = await db.insert(bookmarks).values(req.body).returning();
    res.status(201).json(newBookmark[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to create bookmark" });
  }
});

app.put("/api/bookmarks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBookmark = await db
      .update(bookmarks)
      .set(req.body)
      .where(eq(bookmarks.id, id))
      .returning();
    if (updatedBookmark.length === 0) {
      return res.status(404).json({ error: "Bookmark not found" });
    }
    res.json(updatedBookmark[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update bookmark" });
  }
});

app.delete("/api/bookmarks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBookmark = await db
      .delete(bookmarks)
      .where(eq(bookmarks.id, id))
      .returning();
    if (deletedBookmark.length === 0) {
      return res.status(404).json({ error: "Bookmark not found" });
    }
    res.json({ message: "Bookmark deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete bookmark" });
  }
});

// Tags CRUD
app.get("/api/tags", async (req, res) => {
  try {
    const allTags = await db.select().from(bookmarkTags).orderBy(desc(bookmarkTags.createdAt));
    res.json(allTags);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tags" });
  }
});

app.get("/api/tags/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const tag = await db.select().from(bookmarkTags).where(eq(bookmarkTags.id, id)).limit(1);
    if (tag.length === 0) {
      return res.status(404).json({ error: "Tag not found" });
    }
    res.json(tag[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tag" });
  }
});

app.post("/api/tags", async (req, res) => {
  try {
    const newTag = await db.insert(bookmarkTags).values(req.body).returning();
    res.status(201).json(newTag[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to create tag" });
  }
});

app.put("/api/tags/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedTag = await db
      .update(bookmarkTags)
      .set(req.body)
      .where(eq(bookmarkTags.id, id))
      .returning();
    if (updatedTag.length === 0) {
      return res.status(404).json({ error: "Tag not found" });
    }
    res.json(updatedTag[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update tag" });
  }
});

app.delete("/api/tags/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTag = await db
      .delete(bookmarkTags)
      .where(eq(bookmarkTags.id, id))
      .returning();
    if (deletedTag.length === 0) {
      return res.status(404).json({ error: "Tag not found" });
    }
    res.json({ message: "Tag deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete tag" });
  }
});

// Lists CRUD
app.get("/api/lists", async (req, res) => {
  try {
    const allLists = await db
      .select()
      .from(bookmarkLists)
      .orderBy(desc(bookmarkLists.createdAt));
    res.json(allLists);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch lists" });
  }
});

app.get("/api/lists/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const list = await db
      .select()
      .from(bookmarkLists)
      .where(eq(bookmarkLists.id, id))
      .limit(1);
    if (list.length === 0) {
      return res.status(404).json({ error: "List not found" });
    }
    res.json(list[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch list" });
  }
});

app.post("/api/lists", async (req, res) => {
  try {
    const newList = await db.insert(bookmarkLists).values(req.body).returning();
    res.status(201).json(newList[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to create list" });
  }
});

app.put("/api/lists/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedList = await db
      .update(bookmarkLists)
      .set(req.body)
      .where(eq(bookmarkLists.id, id))
      .returning();
    if (updatedList.length === 0) {
      return res.status(404).json({ error: "List not found" });
    }
    res.json(updatedList[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update list" });
  }
});

app.delete("/api/lists/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedList = await db
      .delete(bookmarkLists)
      .where(eq(bookmarkLists.id, id))
      .returning();
    if (deletedList.length === 0) {
      return res.status(404).json({ error: "List not found" });
    }
    res.json({ message: "List deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete list" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

