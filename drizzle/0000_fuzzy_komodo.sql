CREATE TABLE `messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`created_at` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`subject` text DEFAULT '' NOT NULL,
	`body` text NOT NULL,
	`lang` text DEFAULT 'fr' NOT NULL,
	`status` text DEFAULT 'nouveau' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `rdv` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`created_at` text NOT NULL,
	`slot` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text DEFAULT '' NOT NULL,
	`mode` text DEFAULT 'visio' NOT NULL,
	`topic` text DEFAULT '' NOT NULL,
	`lang` text DEFAULT 'fr' NOT NULL,
	`status` text DEFAULT 'demande' NOT NULL,
	`note` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `rdv_creneau_actif` ON `rdv` (`slot`) WHERE status IN ('demande', 'confirme', 'bloque');