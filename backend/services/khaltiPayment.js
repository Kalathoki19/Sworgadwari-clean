const API_BASE_URL = (process.env.KHALTI_API_BASE_URL || 'https://a.khalti.com/api/v2').replace(/\/+$/, '');

function getFrontendUrl(requestOrigin) {
  const configuredUrl = process.env.FRONTEND_URL;
  if (configuredUrl) {
    const url = new URL(configuredUrl);
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error('FRONTEND_URL must use HTTP or HTTPS.');
    }
    return url.origin;
  }

  if (process.env.NODE_ENV === 'production') {
    const error = new Error('FRONTEND_URL is not configured on the backend.');
    error.statusCode = 503;
    throw error;
  }

  if (requestOrigin) {
    try {
      const url = new URL(requestOrigin);
      if (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)) {
        return url.origin;
      }
    } catch (error) {
      console.warn('Ignoring invalid local frontend origin:', error.message);
    }
  }

  return 'http://localhost:3000';
}

function getSecretKey() {
  if (!process.env.KHALTI_SECRET_KEY) {
    const error = new Error('KHALTI_SECRET_KEY is not configured on the backend.');
    error.statusCode = 503;
    throw error;
  }

  return process.env.KHALTI_SECRET_KEY;
}

async function requestKhalti(path, payload) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Key ${getSecretKey()}`,
      'Content-Type': 'application/json'
    },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify(payload)
  });
  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.detail || data.error_key || `Khalti request failed with status ${response.status}.`);
    error.statusCode = 502;
    throw error;
  }

  return data;
}

async function initiatePayment({ amount, orderId, orderName, customer, returnUrl, websiteUrl }) {
  return requestKhalti('/epayment/initiate/', {
    return_url: returnUrl,
    website_url: websiteUrl,
    amount: amount * 100,
    purchase_order_id: orderId,
    purchase_order_name: orderName,
    customer_info: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone
    }
  });
}

async function lookupPayment(pidx) {
  return requestKhalti('/epayment/lookup/', { pidx });
}

module.exports = { getFrontendUrl, initiatePayment, lookupPayment };
