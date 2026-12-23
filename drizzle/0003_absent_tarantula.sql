CREATE TABLE "path_stop" (
	"id" text PRIMARY KEY NOT NULL,
	"path_id" text NOT NULL,
	"pub_id" text NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pub" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"address_1" text,
	"address_2" text,
	"address_3" text,
	"city" text NOT NULL,
	"postcode" text NOT NULL,
	"country" text NOT NULL,
	"lat" text NOT NULL,
	"long" text NOT NULL,
	"mapbox_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "description" text;--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "location" text NOT NULL;--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "loc_lat" text NOT NULL;--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "loc_long" text NOT NULL;--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "starting_pub" text NOT NULL;--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "user_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "pint-path" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "path_stop" ADD CONSTRAINT "path_stop_path_id_pint-path_id_fk" FOREIGN KEY ("path_id") REFERENCES "public"."pint-path"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "path_stop" ADD CONSTRAINT "path_stop_pub_id_pub_id_fk" FOREIGN KEY ("pub_id") REFERENCES "public"."pub"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pint-path" ADD CONSTRAINT "pint-path_starting_pub_pub_id_fk" FOREIGN KEY ("starting_pub") REFERENCES "public"."pub"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pint-path" ADD CONSTRAINT "pint-path_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;