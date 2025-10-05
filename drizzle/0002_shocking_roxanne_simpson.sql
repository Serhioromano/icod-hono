PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text(255) NOT NULL,
	`token` text(255) NOT NULL,
	`confirmed` integer DEFAULT false NOT NULL,
	`age` integer NOT NULL,
	`email` text(255) NOT NULL,
	`created` integer DEFAULT (current_timestamp)
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "name", "token", "confirmed", "age", "email", "created") SELECT "id", "name", "token", "confirmed", "age", "email", "created" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `email_idx` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `name_idx` ON `users` (`name`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
ALTER TABLE `book` ADD `column_1` text;