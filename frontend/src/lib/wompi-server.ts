import crypto from 'crypto';

const WOMPI_AUTH_URL = 'https://id.wompi.sv/connect/token';
const WOMPI_API_URL = 'https://api.wompi.sv';
const CLIENT_ID = process.env.WOMPI_CLIENT_ID || '3ba52de6-8d10-49ce-973f-53f99a6ec727';
const CLIENT_SECRET = process.env.WOMPI_CLIENT_SECRET || 'ca806ab8-045a-48dc-bb11-3a5bbd484389';

interface WompiToken {
  access_token: string;
  expires_in: number;
  token_type: string;
}

let tokenCache: { token: string; expiresAt: number } | null = null;

export async function getToken(): Promise<string> {
  if (tokenCache && tokenCache.expiresAt > Date.now()) {
    return tokenCache.token;
  }
  const res = await fetch(WOMPI_AUTH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      audience: 'wompi_api',
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WOMPI token error (${res.status}): ${text}`);
  }
  const data: WompiToken = await res.json();
  tokenCache = { token: data.access_token, expiresAt: Date.now() + (data.expires_in - 60) * 1000 };
  return data.access_token;
}

export async function createPaymentLink(params: {
  identificadorEnlaceComercio: string;
  monto: number;
  nombreProducto: string;
  urlRedirect: string;
  urlWebhook: string;
}) {
  const token = await getToken();
  const res = await fetch(`${WOMPI_API_URL}/EnlacePago`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      identificadorEnlaceComercio: params.identificadorEnlaceComercio,
      monto: params.monto,
      nombreProducto: params.nombreProducto,
      configuracion: {
        urlRedirect: params.urlRedirect,
        urlWebhook: params.urlWebhook,
        esMontoEditable: false,
        esCantidadEditable: false,
        notificarTransaccionCliente: true,
      },
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WOMPI create link error (${res.status}): ${text.slice(0, 200)}`);
  }
  const text = await res.text();
  try {
    return JSON.parse(text) as {
      idEnlace: number;
      urlQrCodeEnlace: string;
      urlEnlace: string;
      estaProductivo: boolean;
    };
  } catch {
    throw new Error(`WOMPI create link: respuesta inesperada: ${text.slice(0, 200)}`);
  }
}

export function validateRedirectHash(params: {
  identificadorEnlaceComercio: string;
  idTransaccion: string;
  idEnlace: string;
  monto: string;
  hash: string;
}): boolean {
  const text = `${params.identificadorEnlaceComercio}${params.idTransaccion}${params.idEnlace}${params.monto}`;
  const hmac = crypto.createHmac('sha256', CLIENT_SECRET).update(text).digest('hex');
  return hmac === params.hash;
}

export function validateWebhook(body: string, headerHash: string): boolean {
  const hmac = crypto.createHmac('sha256', CLIENT_SECRET).update(body).digest('hex');
  return hmac === headerHash;
}
