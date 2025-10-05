import { sqliteTable, AnySQLiteColumn, foreignKey, integer, text, uniqueIndex, index } from "drizzle-orm/sqlite-core"
  import { sql } from "drizzle-orm"

export const book = sqliteTable("book", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	name: text(),
	authorId: integer("author_id").references(() => users.id),
	column1: text("column_1"),
});

export const users = sqliteTable("users", {
	id: integer().primaryKey({ autoIncrement: true }).notNull(),
	name: text({ length: 255 }).notNull(),
	token: text({ length: 255 }).notNull(),
	confirmed: integer().default(false).notNull(),
	age: integer().notNull(),
	email: text({ length: 255 }).notNull(),
	created: integer().default(sql`(current_timestamp)`),
},
(table) => [
	uniqueIndex("email_idx").on(table.email),
	index("name_idx").on(table.name),
	uniqueIndex("users_email_unique").on(table.email),
]);

