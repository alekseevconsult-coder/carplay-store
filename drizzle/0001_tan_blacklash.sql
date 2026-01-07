CREATE TABLE `car_compatibility` (
	`id` int AUTO_INCREMENT NOT NULL,
	`make` varchar(100) NOT NULL,
	`model` varchar(100) NOT NULL,
	`year_start` int NOT NULL,
	`year_end` int NOT NULL,
	`is_compatible` int NOT NULL DEFAULT 1,
	`recommended_product` varchar(200),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `car_compatibility_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `compatibility_checks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`make` varchar(100) NOT NULL,
	`model` varchar(100) NOT NULL,
	`year` int NOT NULL,
	`result` varchar(50) NOT NULL,
	`ip_address` varchar(45),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `compatibility_checks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `testimonials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int,
	`name` varchar(100) NOT NULL,
	`car_make` varchar(100),
	`car_model` varchar(100),
	`state` varchar(50),
	`rating` int NOT NULL,
	`testimonial_text` text NOT NULL,
	`is_verified` int NOT NULL DEFAULT 0,
	`product_id` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`approvedAt` timestamp,
	CONSTRAINT `testimonials_id` PRIMARY KEY(`id`)
);
