ALTER TABLE `conversations` MODIFY COLUMN `model` varchar(128) NOT NULL DEFAULT 'mistralai/mistral-7b-instruct:free';--> statement-breakpoint
ALTER TABLE `conversations` MODIFY COLUMN `temperature` decimal(3,2) NOT NULL DEFAULT '0.70';--> statement-breakpoint
ALTER TABLE `systemConfigs` MODIFY COLUMN `defaultModel` varchar(128) NOT NULL DEFAULT 'mistralai/mistral-7b-instruct:free';--> statement-breakpoint
ALTER TABLE `systemConfigs` MODIFY COLUMN `defaultTemperature` decimal(3,2) NOT NULL DEFAULT '0.70';