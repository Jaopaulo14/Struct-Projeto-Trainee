#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/2bd354573d9abaf7df62416d78e5301ab73bef81acfdc6b56e1b8f01a12b68a8/contract';
import endContract from '../../snapshots/2bd354573d9abaf7df62416d78e5301ab73bef81acfdc6b56e1b8f01a12b68a8/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Compra',
        columns: [
          col('idJogo', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('idUsuario', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['idUsuario'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Jogo',
        columns: [
          col('categorias', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('descricao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('imagemLink', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('preco', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('titulo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Jogo_categorias_elem_not_null_d8be329d',
            sql`array_position("categorias", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Usuario',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('senha', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Usuario',
        constraint: 'Usuario_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Compra',
        index: 'Compra_idJogo_idx_08ec5a50',
        columns: ['idJogo'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Compra',
        foreignKey: {
          name: 'Compra_idJogo_fkey',
          columns: ['idJogo'],
          references: { schema: 'public', table: 'Jogo', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Compra',
        foreignKey: {
          name: 'Compra_idUsuario_fkey',
          columns: ['idUsuario'],
          references: { schema: 'public', table: 'Usuario', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
