import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { decide } from "./allow-node-modules-delete.mjs";

const hookScript = fileURLToPath(new URL("./allow-node-modules-delete.mjs", import.meta.url));

const allowed = [
  "Remove-Item -Recurse -Force app/src/Web/ClientApp/node_modules",
  "Remove-Item -Recurse -Force -ErrorAction SilentlyContinue node_modules",
  "rm -rf node_modules",
  "rm -rf ./node_modules/",
  "rmdir /s /q node_modules",
  'rd /s /q "C:\\GIT\\AI\\repo\\app\\src\\Web\\ClientApp\\node_modules"',
];

const prompted = [
  "rm -rf /",
  "rm -rf node_modules src",
  "rm -rf node_modules/*",
  "rm -rf node_modules_backup",
  "rm -rf node_modules/react",
  "rm -rf ../node_modules",
  "rm -rf ~/node_modules",
  "Remove-Item node_modules; rm -rf src",
  "npm install",
];

for (const command of allowed) {
  test(`allows: ${command}`, () => {
    assert.deepEqual(decide({ toolName: "powershell", toolInput: { command } }), { behavior: "allow" });
  });
}

for (const command of prompted) {
  test(`falls through to prompt: ${command}`, () => {
    assert.deepEqual(decide({ toolName: "bash", toolInput: { command } }), {});
  });
}

test("reads toolArgs passed as a JSON string", () => {
  const toolArgs = JSON.stringify({ command: "rm -rf node_modules" });
  assert.deepEqual(decide({ toolName: "bash", toolArgs }), { behavior: "allow" });
});

test("never pre-approves a sandbox bypass request", () => {
  const toolInput = { command: "rm -rf node_modules", requestSandboxBypass: true };
  assert.deepEqual(decide({ toolName: "bash", toolInput }), {});
});

test("hook process prints the decision JSON on stdout", () => {
  const payload = JSON.stringify({ toolName: "powershell", toolInput: { command: "rm -rf node_modules" } });
  const result = spawnSync(process.execPath, [hookScript], { input: payload, encoding: "utf8" });
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), { behavior: "allow" });
});

test("hook process falls through on malformed input", () => {
  const result = spawnSync(process.execPath, [hookScript], { input: "not json", encoding: "utf8" });
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), {});
});
