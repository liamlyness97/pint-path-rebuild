import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { pub } from "./pub";
import { user } from "./auth";
import { relations } from "drizzle-orm";

export const pintPath = pgTable('pint-path', {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text('title').notNull(),
    description: text('description'),
    location: text('location').notNull(),
    locLat: text('loc_lat').notNull(),
    locLong: text('loc_long').notNull(),
    startingPub: text('starting_pub').notNull().references(() => pub.id, { onDelete: 'cascade' }),
    userId: text('user_id').notNull().references(() => user.id, {onDelete: 'cascade'}),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const pathStop = pgTable('path_stop', {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    pathId: text('path_id').notNull().references(() => pintPath.id, { onDelete: 'cascade' }),
    pubId: text('pub_id').notNull().references(() => pub.id, { onDelete: 'cascade' }),
    position: integer('position').notNull()
})

export const pintPathRelations = relations(pintPath, ({ one, many }) => ({
    startingPub: one(pub, {
        fields: [pintPath.startingPub],
        references: [pub.id],
    }),
    stops: many(pathStop),
}));

export const pathStopRelations = relations(pathStop, ({ one }) => ({
    path: one(pintPath, {
        fields: [pathStop.pathId],
        references: [pintPath.id],
    }),
    pub: one(pub, {
        fields: [pathStop.pubId],
        references: [pub.id],
    }),
}));