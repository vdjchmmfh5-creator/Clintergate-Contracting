CREATE TABLE `termsAndConditions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`content` text NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`updatedBy` int,
	CONSTRAINT `termsAndConditions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `listings` ADD `priceLabel` varchar(100);--> statement-breakpoint
ALTER TABLE `reviews` ADD `approved` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `listings` DROP COLUMN `price`;