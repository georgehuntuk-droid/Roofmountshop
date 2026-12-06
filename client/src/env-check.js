// Frontend environment check
console.log('=== FRONTEND ENVIRONMENT CHECK ===');
console.log('VITE_STRIPE_PUBLIC_KEY exists:', !!import.meta.env.VITE_STRIPE_PUBLIC_KEY);
console.log('VITE_STRIPE_PUBLIC_KEY length:', import.meta.env.VITE_STRIPE_PUBLIC_KEY ? import.meta.env.VITE_STRIPE_PUBLIC_KEY.length : 0);
console.log('Environment mode:', import.meta.env.MODE);
console.log('Is Dev:', import.meta.env.DEV);
console.log('Base URL:', import.meta.env.BASE_URL);
