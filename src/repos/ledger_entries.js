'use strict';

// Repository for `ledger_entries`.
function create(store, data) {
  return store.insert('ledger_entries', {
    account: data.account,
    invoice_id: data.invoice_id,
    debit_cents: data.debit_cents,
    credit_cents: data.credit_cents,
    memo: data.memo,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('ledger_entries', id);
}

function list(store) {
  return store.all('ledger_entries');
}

function byAccount(store, account) {
  return store.find('ledger_entries', (e) => e.account === account);
}

function update(store, id, patch) {
  return store.update('ledger_entries', id, patch);
}

function remove(store, id) {
  return store.remove('ledger_entries', id);
}

module.exports = { create, get, list, byAccount, update, remove };
