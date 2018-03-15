'use strict';

// Tiny in-memory store implementing the repository interface used across the
// domain. Production uses a Postgres-backed store with the same shape; the SQL
// schema lives in db/migrations/. Keeping the interface narrow makes the domain
// logic trivially unit-testable without a database.
class Store {
  constructor() {
    this.tables = {};
    this.seq = {};
  }

  _t(name) {
    if (!this.tables[name]) {
      this.tables[name] = [];
      this.seq[name] = 0;
    }
    return this.tables[name];
  }

  insert(table, row) {
    const id = (this.seq[table] = (this.seq[table] || 0) + 1);
    const rec = Object.assign({ id }, row);
    this._t(table).push(rec);
    return rec;
  }

  get(table, id) {
    return this._t(table).find((r) => r.id === id) || null;
  }

  findOne(table, pred) {
    return this._t(table).find(pred) || null;
  }

  find(table, pred) {
    return this._t(table).filter(pred);
  }

  update(table, id, patch) {
    const row = this.get(table, id);
    if (row) Object.assign(row, patch);
    return row;
  }

  remove(table, id) {
    const t = this._t(table);
    const i = t.findIndex((r) => r.id === id);
    if (i >= 0) t.splice(i, 1);
    return i >= 0;
  }

  all(table) {
    return this._t(table).slice();
  }
}

module.exports = { Store };
