import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const crawl = pgTable('crawl', {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
})