#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/975c245fc3957941b6ba59c6473cb656a28a12a80c9acf0592c1ff9f855c5165/contract';
import startContract from '../../snapshots/975c245fc3957941b6ba59c6473cb656a28a12a80c9acf0592c1ff9f855c5165/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d9278461aea9c484785a4d6ef5a0aaf3628fa37e77ab430663d280da4a220937/contract';
import endContract from '../../snapshots/d9278461aea9c484785a4d6ef5a0aaf3628fa37e77ab430663d280da4a220937/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Compra',
        column: col('finalizada', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
