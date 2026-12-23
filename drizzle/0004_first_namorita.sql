ALTER TABLE "pub" RENAME COLUMN "address_1" TO "address";--> statement-breakpoint
ALTER TABLE "pub" DROP COLUMN "address_2";--> statement-breakpoint
ALTER TABLE "pub" DROP COLUMN "address_3";