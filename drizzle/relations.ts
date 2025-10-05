import { relations } from "drizzle-orm/relations";
import { users, book } from "./schema";

export const bookRelations = relations(book, ({one}) => ({
	user: one(users, {
		fields: [book.authorId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	books: many(book),
}));