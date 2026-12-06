import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  const existingCategoryTable = await db.run(
    sql`SELECT \`name\` FROM \`sqlite_master\` WHERE \`type\` = 'table' AND \`name\` = 'disease_categories';`,
  )

  if (existingCategoryTable.rows.length > 0) {
    await db.run(sql`CREATE TABLE \`disease_categories_rels\` (
    	\`id\` integer PRIMARY KEY NOT NULL,
    	\`order\` integer,
    	\`parent_id\` integer NOT NULL,
    	\`path\` text NOT NULL,
    	\`diseases_id\` integer,
    	FOREIGN KEY (\`parent_id\`) REFERENCES \`disease_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
    	FOREIGN KEY (\`diseases_id\`) REFERENCES \`diseases\`(\`id\`) ON UPDATE no action ON DELETE cascade
    );
    `)
    await db.run(
      sql`CREATE INDEX \`disease_categories_rels_order_idx\` ON \`disease_categories_rels\` (\`order\`);`,
    )
    await db.run(
      sql`CREATE INDEX \`disease_categories_rels_parent_idx\` ON \`disease_categories_rels\` (\`parent_id\`);`,
    )
    await db.run(
      sql`CREATE INDEX \`disease_categories_rels_path_idx\` ON \`disease_categories_rels\` (\`path\`);`,
    )
    await db.run(
      sql`CREATE INDEX \`disease_categories_rels_diseases_id_idx\` ON \`disease_categories_rels\` (\`diseases_id\`);`,
    )
    await db.run(sql`
      INSERT INTO \`disease_categories_rels\` (\`order\`, \`parent_id\`, \`path\`, \`diseases_id\`)
      SELECT \`order\`, \`disease_categories_id\`, 'diseases', \`parent_id\`
      FROM \`diseases_rels\`
      WHERE \`path\` = 'categories' AND \`disease_categories_id\` IS NOT NULL;
    `)
    await db.run(sql`DROP TABLE \`diseases_rels\`;`)
    return
  }

  await db.run(sql`CREATE TABLE \`disease_categories\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`generate_slug\` integer DEFAULT true,
  	\`slug\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(
    sql`CREATE UNIQUE INDEX \`disease_categories_slug_idx\` ON \`disease_categories\` (\`slug\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`disease_categories_updated_at_idx\` ON \`disease_categories\` (\`updated_at\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`disease_categories_created_at_idx\` ON \`disease_categories\` (\`created_at\`);`,
  )
  await db.run(sql`CREATE TABLE \`disease_categories_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`diseases_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`disease_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`diseases_id\`) REFERENCES \`diseases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`disease_categories_rels_order_idx\` ON \`disease_categories_rels\` (\`order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`disease_categories_rels_parent_idx\` ON \`disease_categories_rels\` (\`parent_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`disease_categories_rels_path_idx\` ON \`disease_categories_rels\` (\`path\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`disease_categories_rels_diseases_id_idx\` ON \`disease_categories_rels\` (\`diseases_id\`);`,
  )
  await db.run(
    sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`disease_categories_id\` integer REFERENCES disease_categories(id);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_disease_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`disease_categories_id\`);`,
  )
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`disease_categories\`;`)
  await db.run(sql`DROP TABLE \`disease_categories_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	\`media_id\` integer,
  	\`header_id\` integer,
  	\`diseases_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`header_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`diseases_id\`) REFERENCES \`diseases\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "users_id", "media_id", "header_id", "diseases_id") SELECT "id", "order", "parent_id", "path", "users_id", "media_id", "header_id", "diseases_id" FROM \`payload_locked_documents_rels\`;`,
  )
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(
    sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`,
  )
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_header_id_idx\` ON \`payload_locked_documents_rels\` (\`header_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_diseases_id_idx\` ON \`payload_locked_documents_rels\` (\`diseases_id\`);`,
  )
}
