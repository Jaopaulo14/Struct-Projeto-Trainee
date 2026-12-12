#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/35d9a3db05011db334f98ee9beec1631d8bc19a75ab22f1382d16bb2e6e31b16/contract';
import endContract from '../../snapshots/35d9a3db05011db334f98ee9beec1631d8bc19a75ab22f1382d16bb2e6e31b16/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d9278461aea9c484785a4d6ef5a0aaf3628fa37e77ab430663d280da4a220937/contract';
import startContract from '../../snapshots/d9278461aea9c484785a4d6ef5a0aaf3628fa37e77ab430663d280da4a220937/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Compra',
        constraint: 'Compra_idUsuario_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Compra',
        constraint: 'Compra_pkey',
        kind: 'primaryKey',
      }),
      this.dropColumn({ schema: 'public', table: 'Compra', column: 'idUsuario' }),
      this.dropDefault({ schema: 'public', table: 'Usuario', column: 'id' }),
      this.createTable({
        schema: 'public',
        table: 'Conta',
        columns: [
          col('escopo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('estadoSessao', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiraEm', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('idToken', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('provedor', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('provedorContaId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('refreshExpirarTokenEm', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('tipo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tokenAcesso', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('tokenRefresh', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('tokenTipo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Sessao',
        columns: [
          col('expiraEm', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tokenSessao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'Usuario',
        column: col('emailVerificado', 'timestamptz(3)', {
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'Usuario',
        column: 'id',
        type: 'text',
        operationClass: 'widening',
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Compra',
        column: 'idComprador',
        type: 'text',
      }),
      this.addPrimaryKey({
        schema: 'public',
        table: 'Compra',
        constraint: 'Compra_pkey',
        columns: ['idComprador'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Sessao',
        constraint: 'Sessao_tokenSessao_key',
        columns: ['tokenSessao'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Conta',
        index: 'Conta_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Sessao',
        index: 'Sessao_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Compra',
        foreignKey: {
          name: 'Compra_idComprador_fkey',
          columns: ['idComprador'],
          references: { schema: 'public', table: 'Usuario', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Conta',
        foreignKey: {
          name: 'Conta_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'Usuario', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Sessao',
        foreignKey: {
          name: 'Sessao_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'Usuario', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
