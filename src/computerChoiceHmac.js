export async function signHmac(secret, message) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sign = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return Array.from(new Uint8Array(sign), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyHmac(secret, message, signature) {
  const expected = await signHmac(secret, message);
  if (expected.length !== signature.length) {
    return false;
  }
  
  return expected===signature;
}
