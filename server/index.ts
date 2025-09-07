import express, { type Request, Response, NextFunction } from "express";
import session from "express-session";
import cors from "cors";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

// CORS configuration for production deployment
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    // Allow all origins in development
    if (process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    
    // In production, allow roofmount.co.uk and any subdomain, plus Replit domains
    const allowedOrigins = [
      'https://roofmount.co.uk',
      'https://www.roofmount.co.uk',
      /^https:\/\/.*\.roofmount\.co\.uk$/,
      /^https:\/\/.*\.replit\.app$/,
      /^https:\/\/.*\.repl\.co$/
    ];
    
    const isAllowed = allowedOrigins.some(allowedOrigin => {
      if (typeof allowedOrigin === 'string') {
        return origin === allowedOrigin;
      }
      return allowedOrigin.test(origin);
    });
    
    if (isAllowed) {
      callback(null, true);
    } else {
      console.log('CORS blocked origin:', origin);
      callback(null, true); // Allow anyway for now to debug
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie', 'X-Requested-With'],
  optionsSuccessStatus: 200
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Session middleware for cart and authentication
const isProduction = process.env.NODE_ENV === 'production' || !!process.env.REPL_SLUG;

// Dynamic session configuration for different environments
const isDevelopment = process.env.NODE_ENV === 'development';
const isReplit = !!process.env.REPL_SLUG;

const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: true, // Create sessions immediately for cart functionality
  name: 'roofmount.sid', // Custom session name
  cookie: {
    // Use secure cookies for production domains
    secure: !isDevelopment && isReplit,
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
    sameSite: isDevelopment ? 'lax' as const : 'none' as const, // 'none' for cross-domain in production
    // Set domain for production to allow subdomains
    // Don't set domain for now to fix cross-domain issues
    domain: undefined,
  }
};

console.log(`[Session] Starting with config: production=${isProduction}, isDev=${isDevelopment}, secure=${sessionConfig.cookie.secure}, sameSite=${sessionConfig.cookie.sameSite}, domain=${sessionConfig.cookie.domain}`);
app.use(session(sessionConfig));

// Session debugging middleware with detailed domain info
app.use((req, res, next) => {
  if (req.path.startsWith('/api/cart')) {
    console.log(`[Session Debug] ${req.method} ${req.path} - Session ID: ${req.sessionID}, Session exists: ${!!req.session}`);
    console.log(`[Session Debug] Host: ${req.headers.host}, Origin: ${req.headers.origin}, User-Agent: ${req.headers['user-agent']?.substring(0, 50)}`);
    console.log(`[Session Debug] Cookie header: ${req.headers.cookie}`);
  }
  next();
});

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5000;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
