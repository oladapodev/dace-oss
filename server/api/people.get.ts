import { DbConnection, tables, type ErrorContext } from '../../module_bindings';

const HOST = process.env.SPACETIMEDB_HOST ?? 'ws://localhost:3000';
const DB_NAME = process.env.SPACETIMEDB_DB_NAME ?? 'nuxt-ts';

type PersonData = { name: string };

export default defineEventHandler(async (): Promise<PersonData[]> => {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error('SpacetimeDB connection timeout'));
    }, 10000);

    DbConnection.builder()
      .withUri(HOST)
      .withDatabaseName(DB_NAME)
      .onConnect((conn) => {
        conn
          .subscriptionBuilder()
          .onApplied(() => {
            clearTimeout(timeoutId);
            const people = Array.from(conn.db.person.iter()).map((p) => ({ name: p.name }));
            conn.disconnect();
            resolve(people);
          })
          .onError((_ctx: ErrorContext) => {
            clearTimeout(timeoutId);
            conn.disconnect();
            reject(new Error('Subscription error'));
          })
          .subscribe(tables.person);
      })
      .onConnectError((_ctx: ErrorContext, error: Error) => {
        clearTimeout(timeoutId);
        reject(error);
      })
      .build();
  });
});
