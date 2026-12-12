#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/2bd354573d9abaf7df62416d78e5301ab73bef81acfdc6b56e1b8f01a12b68a8/contract';
import startContract from '../../snapshots/2bd354573d9abaf7df62416d78e5301ab73bef81acfdc6b56e1b8f01a12b68a8/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/975c245fc3957941b6ba59c6473cb656a28a12a80c9acf0592c1ff9f855c5165/contract';
import endContract from '../../snapshots/975c245fc3957941b6ba59c6473cb656a28a12a80c9acf0592c1ff9f855c5165/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, lit, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'Usuario', column: 'createdAt' }),
      this.dropColumn({ schema: 'public', table: 'Usuario', column: 'name' }),
      this.addColumn({
        schema: 'public',
        table: 'Usuario',
        column: col('admin', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Usuario',
        column: col('criadoEm', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Usuario',
        column: 'nome',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
