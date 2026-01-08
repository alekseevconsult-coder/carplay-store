// Analytics & Tracking Utilities

// Facebook Pixel
export function initFacebookPixel(pixelId: string) {
  if (typeof window === 'undefined') return;
  
  // @ts-ignore
  !(function(f: any,b: any,e: any,v: any,n: any,t: any,s: any)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  if(s && s.parentNode) s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js'));
  
  // @ts-ignore
  window.fbq('init', pixelId);
  // @ts-ignore
  window.fbq('track', 'PageView');
}

export function trackFacebookEvent(eventName: string, data?: Record<string, any>) {
  if (typeof window === 'undefined') return;
  // @ts-ignore
  if (window.fbq) {
    // @ts-ignore
    window.fbq('track', eventName, data);
  }
}

// Google Analytics 4
export function initGoogleAnalytics(measurementId: string) {
  if (typeof window === 'undefined') return;
  
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);
  
  const script2 = document.createElement('script');
  script2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(script2);
}

export function trackGoogleEvent(eventName: string, params?: Record<string, any>) {
  if (typeof window === 'undefined') return;
  // @ts-ignore
  if (window.gtag) {
    // @ts-ignore
    window.gtag('event', eventName, params);
  }
}

// Google Ads Conversion Tracking
export function trackGoogleAdsConversion(conversionId: string, conversionLabel: string, value?: number) {
  if (typeof window === 'undefined') return;
  // @ts-ignore
  if (window.gtag) {
    // @ts-ignore
    window.gtag('event', 'conversion', {
      'send_to': `${conversionId}/${conversionLabel}`,
      'value': value || 0,
      'currency': 'USD'
    });
  }
}

// E-commerce Events
export function trackProductView(product: {
  id: string;
  name: string;
  price: number;
  category?: string;
}) {
  trackFacebookEvent('ViewContent', {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price,
    currency: 'USD'
  });
  
  trackGoogleEvent('view_item', {
    currency: 'USD',
    value: product.price,
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price,
      item_category: product.category || 'CarPlay Adapters'
    }]
  });
}

export function trackAddToCart(product: {
  id: string;
  name: string;
  price: number;
  quantity: number;
}) {
  trackFacebookEvent('AddToCart', {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price * product.quantity,
    currency: 'USD'
  });
  
  trackGoogleEvent('add_to_cart', {
    currency: 'USD',
    value: product.price * product.quantity,
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price,
      quantity: product.quantity
    }]
  });
}

export function trackInitiateCheckout(cartTotal: number, items: any[]) {
  trackFacebookEvent('InitiateCheckout', {
    value: cartTotal,
    currency: 'USD',
    num_items: items.length
  });
  
  trackGoogleEvent('begin_checkout', {
    currency: 'USD',
    value: cartTotal,
    items: items.map(item => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity
    }))
  });
}

export function trackPurchase(orderId: string, total: number, items: any[]) {
  trackFacebookEvent('Purchase', {
    value: total,
    currency: 'USD',
    content_ids: items.map(i => i.id),
    content_type: 'product',
    num_items: items.length
  });
  
  trackGoogleEvent('purchase', {
    transaction_id: orderId,
    value: total,
    currency: 'USD',
    items: items.map(item => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity
    }))
  });
  
  // Google Ads Conversion (replace with your actual conversion ID/label)
  trackGoogleAdsConversion('AW-XXXXXXXXX', 'XXXXXXXXX', total);
}

export function trackLead(email: string, source: string) {
  trackFacebookEvent('Lead', {
    content_name: source,
    value: 0,
    currency: 'USD'
  });
  
  trackGoogleEvent('generate_lead', {
    value: 0,
    currency: 'USD',
    source: source
  });
}

export function trackSearch(searchTerm: string) {
  trackFacebookEvent('Search', {
    search_string: searchTerm
  });
  
  trackGoogleEvent('search', {
    search_term: searchTerm
  });
}

// Initialize all tracking on app load
export function initializeTracking() {
  // Replace with your actual IDs
  const FB_PIXEL_ID = 'YOUR_FB_PIXEL_ID';
  const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
  
  if (FB_PIXEL_ID !== 'YOUR_FB_PIXEL_ID') {
    initFacebookPixel(FB_PIXEL_ID);
  }
  
  if (GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX') {
    initGoogleAnalytics(GA_MEASUREMENT_ID);
  }
}

// Cart Abandonment Email Capture
export function captureCartAbandonment(email: string, cartItems: any[], cartTotal: number) {
  // Send to backend for email sequence
  fetch('/api/cart-abandonment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      items: cartItems,
      total: cartTotal,
      timestamp: new Date().toISOString()
    })
  }).catch(err => console.error('Failed to capture cart abandonment:', err));
}
