import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const pintPath = pgTable('pint-path', {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text('title').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull()
})