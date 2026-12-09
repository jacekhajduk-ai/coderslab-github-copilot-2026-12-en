// Copilot CLI permissionRequest hook: auto-approve deleting exactly one node_modules folder.
// Anything else returns {} and falls through to the normal permission prompt.
import { pathToFileURL } from "node:url";

const deleteNodeModules =
  /^(?!.*\.\.)(?:Remove-Item|rm|ri|rmdir|rd|del)(?:\s+(?:-{1,2}[A-Za-z]+(?::\$false)?|-(?:ErrorAction|ea)\s+SilentlyContinue|\/[sq]))*\s+(['"]?)(?:(?:[A-Za-z]:)?[\\/]?(?:[\w.@+-]+[\\/])*)?node_modules[\\/]?\1(?:\s+(?:-{1,2}[A-Za-z]+(?::\$false)?|-(?:ErrorAction|ea)\s+SilentlyContinue|\/[sq]))*\s*$/i;

export function isNodeModulesDelete(command) {
  return typeof command === "string" && deleteNodeModules.test(command.trim());
}

function readCommand(payload) {
  let input = payload.toolInput ?? payload.toolArgs ?? payload.tool_input;
  if (typeof input === "string") {
    try {
      input = JSON.parse(input);
    } catch {
      return undefined;
    }
  }
  if (input === null || typeof input !== "object" || input.requestSandboxBypass === true) {
    return undefined;
  }
  return input.command;
}

export function decide(payload) {
  return isNodeModulesDelete(readCommand(payload)) ? { behavior: "allow" } : {};
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  let raw = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => (raw += chunk));
  process.stdin.on("end", () => {
    let result = {};
    try {
      result = decide(JSON.parse(raw));
    } catch {
      result = {};
    }
    process.stdout.write(JSON.stringify(result));
  });
}
