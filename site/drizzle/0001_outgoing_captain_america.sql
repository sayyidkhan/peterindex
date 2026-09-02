CREATE TABLE `mcp_api_keys` (
	`id` text PRIMARY KEY NOT NULL,
	`owner_email` text NOT NULL,
	`token_hash` text NOT NULL,
	`created_at` integer NOT NULL,
	`last_used_at` integer,
	`revoked_at` integer
);
