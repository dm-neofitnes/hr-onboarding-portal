CREATE TABLE `chatMessages` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`role` enum('user','assistant') NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `chatMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `faqs` (
	`id` varchar(64) NOT NULL,
	`category` varchar(100) NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `faqs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `onboardingSteps` (
	`id` varchar(64) NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`stepNumber` varchar(10) NOT NULL,
	`deadline` varchar(50) NOT NULL,
	`category` varchar(50) NOT NULL,
	`link` text,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `onboardingSteps_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userProgress` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`stepId` varchar(64) NOT NULL,
	`completed` timestamp,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `userProgress_id` PRIMARY KEY(`id`)
);
