CREATE TABLE IF NOT EXISTS `conversations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL DEFAULT 'New Conversation',
	`systemPrompt` text NOT NULL,
	`model` varchar(128) NOT NULL DEFAULT 'mistral-7b-instruct',
	`temperature` decimal(3,2) NOT NULL DEFAULT '0.7',
	`maxTokens` int NOT NULL DEFAULT 2048,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `conversations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` int NOT NULL,
	`role` enum('user','assistant','system') NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `systemConfigs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`defaultSystemPrompt` text NOT NULL,
	`defaultModel` varchar(128) NOT NULL DEFAULT 'mistral-7b-instruct',
	`defaultTemperature` decimal(3,2) NOT NULL DEFAULT '0.7',
	`defaultMaxTokens` int NOT NULL DEFAULT 2048,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `systemConfigs_id` PRIMARY KEY(`id`),
	CONSTRAINT `systemConfigs_userId_unique` UNIQUE(`userId`)
);
