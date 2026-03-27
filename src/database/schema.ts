import { pgTable, serial, text } from 'drizzle-orm/pg-core';

// Example table — replace with your own schema
export const example = pgTable('example', {
  id: serial('id').primaryKey(),
  value: text('value').notNull(),
});
