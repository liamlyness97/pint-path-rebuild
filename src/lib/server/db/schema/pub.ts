import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const pub = pgTable('pub', {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text('name').notNull(),
    address1: text('address_1'),
    address2: text('address_2'),
    address3: text('address_3'),
    city: text('city').notNull(),
    postcode: text('postcode').notNull(),
    country: text('country').notNull(),
    lat: text('lat').notNull(),
    long: text('long').notNull(),
    mapboxId: text('mapbox_id').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
})