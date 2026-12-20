import { signHmac } from './computerChoiceHmac.js';

function generateSecret() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function defineComputerChoice(stack) {
  const computerChoice = stack[Math.floor(Math.random() * stack.length)];
  const secret = generateSecret();
  const cryptoComputerChoice = await signHmac(secret, computerChoice);
  return { computerChoice, secret, cryptoComputerChoice };
}