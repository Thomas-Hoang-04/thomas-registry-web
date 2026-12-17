import { MASK } from "@/lib/format";

const SECRET = /(PASS|SECRET|TOKEN|KEY|CREDENTIAL|AUTH|PRIVATE|CERT)/i;

function nameOf(line: string) {
  return line.slice(0, line.indexOf("="));
}

export function isSecret(line: string) {
  return SECRET.test(nameOf(line));
}

export function masked(line: string) {
  return `${nameOf(line)}=${MASK}`;
}
