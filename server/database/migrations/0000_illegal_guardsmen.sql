CREATE TABLE "admin_users" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"name" text NOT NULL,
	"role" text DEFAULT 'Superadmin' NOT NULL,
	"password_hash" text NOT NULL,
	"salt" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "admin_users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "analytics_events" (
	"id" text PRIMARY KEY NOT NULL,
	"type" text NOT NULL,
	"category" text NOT NULL,
	"label" text NOT NULL,
	"target_url" text NOT NULL,
	"source_page" text NOT NULL,
	"device" text NOT NULL,
	"browser" text NOT NULL,
	"referrer" text DEFAULT '',
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clients" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"short_name" text NOT NULL,
	"src" text NOT NULL,
	"url" text,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"message" text NOT NULL,
	"status" text DEFAULT 'unread' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "link_counters" (
	"key" text PRIMARY KEY NOT NULL,
	"label" text NOT NULL,
	"category" text NOT NULL,
	"target_url" text NOT NULL,
	"source_page" text NOT NULL,
	"total_clicks" integer DEFAULT 0 NOT NULL,
	"mobile_clicks" integer DEFAULT 0 NOT NULL,
	"desktop_clicks" integer DEFAULT 0 NOT NULL,
	"tablet_clicks" integer DEFAULT 0 NOT NULL,
	"last_clicked_at" text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "page_counters" (
	"path" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"total_views" integer DEFAULT 0 NOT NULL,
	"mobile_views" integer DEFAULT 0 NOT NULL,
	"desktop_views" integer DEFAULT 0 NOT NULL,
	"tablet_views" integer DEFAULT 0 NOT NULL,
	"last_viewed_at" text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pillars" (
	"id" text PRIMARY KEY NOT NULL,
	"letter" text NOT NULL,
	"title" text NOT NULL,
	"desc" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pricing_plans" (
	"id" text PRIMARY KEY NOT NULL,
	"badge" text NOT NULL,
	"title" text NOT NULL,
	"price" text NOT NULL,
	"period" text NOT NULL,
	"description" text NOT NULL,
	"popular" boolean DEFAULT false NOT NULL,
	"icon" text NOT NULL,
	"features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"cta_text" text NOT NULL,
	"cta_link" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"category" text NOT NULL,
	"group" text NOT NULL,
	"icon" text NOT NULL,
	"metric" text NOT NULL,
	"desc" text NOT NULL,
	"stack" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"image" text DEFAULT '',
	"demo_url" text DEFAULT '',
	"orb_gradient" text NOT NULL,
	"preview_bg" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "site_settings" (
	"id" text PRIMARY KEY DEFAULT 'default' NOT NULL,
	"data" jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "strengths" (
	"id" text PRIMARY KEY NOT NULL,
	"icon" text NOT NULL,
	"title" text NOT NULL,
	"desc" text NOT NULL,
	"tag" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "team_members" (
	"id" text PRIMARY KEY NOT NULL,
	"initial" text NOT NULL,
	"name" text NOT NULL,
	"short_name" text NOT NULL,
	"role" text NOT NULL,
	"short_role" text NOT NULL,
	"photo" text DEFAULT '' NOT NULL,
	"is_id_card" boolean DEFAULT false NOT NULL,
	"object_position" text DEFAULT 'center top' NOT NULL,
	"bio" text DEFAULT '' NOT NULL,
	"skills" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "testimonials" (
	"id" text PRIMARY KEY NOT NULL,
	"large" boolean DEFAULT false NOT NULL,
	"initial" text NOT NULL,
	"author" text NOT NULL,
	"role" text NOT NULL,
	"review" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE INDEX "analytics_events_created_idx" ON "analytics_events" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "clients_order_idx" ON "clients" USING btree ("order_index");--> statement-breakpoint
CREATE INDEX "contact_messages_created_idx" ON "contact_messages" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "pillars_order_idx" ON "pillars" USING btree ("order_index");--> statement-breakpoint
CREATE INDEX "pricing_plans_order_idx" ON "pricing_plans" USING btree ("order_index");--> statement-breakpoint
CREATE INDEX "projects_order_idx" ON "projects" USING btree ("order_index");--> statement-breakpoint
CREATE INDEX "strengths_order_idx" ON "strengths" USING btree ("order_index");--> statement-breakpoint
CREATE INDEX "team_members_order_idx" ON "team_members" USING btree ("order_index");--> statement-breakpoint
CREATE INDEX "testimonials_order_idx" ON "testimonials" USING btree ("order_index");