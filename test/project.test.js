import { test } from "node:test";
import assert from "node:assert/strict";
import { generateRandomPassword } from "../src/services/password/password.js";
import createQRCode from "../src/services/qr-code/create.js";
import { selectQRCodeHandler } from "../src/services/qr-code/handle.js";

test("gera uma senha com tamanho e caracteres definidos", () => {
  const password = generateRandomPassword();

  assert.equal(password.length, 16);
  assert.match(password, /^[A-Za-z0-9!@#$%^&*]+$/);
});

test("seleciona os handlers dos tipos 1 e 2", () => {
  assert.equal(typeof selectQRCodeHandler("1"), "function");
  assert.equal(typeof selectQRCodeHandler("2"), "function");
});

test("rejeita tipo de QR Code inválido", () => {
  assert.throws(
    () => selectQRCodeHandler("3"),
    /Tipo de QR Code inválido/,
  );
});

test("rejeita texto vazio para QR Code", async () => {
  await assert.rejects(
    () => createQRCode("   ", "1"),
    /texto para o QR Code não pode ser vazio/,
  );
});
