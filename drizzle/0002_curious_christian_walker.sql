ALTER TABLE `waitlistSignups` ADD `size` varchar(16);--> statement-breakpoint
ALTER TABLE `waitlistSignups` ADD `firstPiece` varchar(64);--> statement-breakpoint
ALTER TABLE `waitlistSignups` ADD `emailConsent` boolean DEFAULT false NOT NULL;