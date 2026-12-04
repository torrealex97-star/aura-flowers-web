// node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

function run(order) {
  const rows = [["id", "Nombre", "Stock", "Estado"], ["collar-a", "Collar A", 1, "disponible"]];
  const saved = [], mails = [];
  const stock = { getDataRange: () => ({ getValues: () => rows }), getRange: (r, c) => ({ setValue: (v) => { rows[r - 1][c - 1] = v; } }) };
  const orders = { appendRow: (r) => saved.push(r), getRange: () => ({ getValues: () => [] }) };
  const ctx = {
    console,
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: (n) => (n === "Stock" ? stock : orders), getUrl: () => "" }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => "tienda@example.test" }) },
    MailApp: { sendEmail: (m) => mails.push(m) },
    ContentService: { MimeType: {}, createTextOutput: (s) => ({ setMimeType: () => JSON.parse(s) }) },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "../backend/google-apps-script/Code.gs"), "utf8"), ctx);
  const res = ctx.doPost({ postData: { contents: JSON.stringify(order) } });
  return { res, rows, saved, mails };
}

const order = (over = {}) => ({
  numero: "AF-1", pago: "bizum",
  cliente: { nombre: "Ana", apellidos: "Ruiz", email: "ana@example.test", telefono: "600000000" },
  envio: { direccion: "Calle 1", ciudad: "Lloret", cp: "17310", provincia: "Girona", pais: "España" },
  items: [{ id: "collar-a", nombre: "Collar A", cantidad: 1 }],
  ...over,
});

test("pedido normal descuenta stock", () => {
  const { res, rows, saved, mails } = run(order());
  assert.equal(res.ok, true);
  assert.equal(rows[1][2], 0);
  assert.equal(saved.length, 1);
  assert.equal(mails.length, 2);
});

test("líneas repetidas no venden dos veces una pieza única", () => {
  const line = { id: "collar-a", cantidad: 1 };
  const { res, saved } = run(order({ items: [line, line] }));
  assert.equal(res.error, "sin_stock");
  assert.equal(saved.length, 0);
});

test("las fórmulas se guardan como texto", () => {
  const { saved } = run(order({ notas: '=IMPORTXML("x")' }));
  assert.equal(saved[0][15], '\'=IMPORTXML("x")');
});

test("el email usa el nombre de la hoja y rechaza enlaces o textos largos", () => {
  const ok = run(order({ items: [{ id: "collar-a", nombre: "PREMIO http://x.test", cantidad: 1 }] }));
  assert.doesNotMatch(ok.mails[1].body, /PREMIO/);
  for (const nombre of ["Entra en http://x.test", "www.x.test", "a".repeat(61)]) {
    const bad = run(order({ cliente: { ...order().cliente, nombre } }));
    assert.equal(bad.res.ok, false);
    assert.equal(bad.mails.length, 0);
  }
});
