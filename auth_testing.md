# Auth Testing Playbook
1. MongoDB: users.email unique index; password_hash starts with `$2b$`; indexes on login_attempts.identifier and password_reset_tokens.expires_at (TTL).
2. API (use REACT_APP_BACKEND_URL):
   - POST /api/auth/register {name,email,password} -> user + access_token/refresh_token httpOnly cookies
   - POST /api/auth/login {email,password} -> user + cookies; 5 wrong passwords -> 429 for 15 min
   - GET /api/auth/me with cookies -> same user; without -> 401
   - POST /api/auth/refresh, POST /api/auth/logout
   - POST /api/auth/forgot-password {email} -> emails 6-digit code; POST /api/auth/reset-password {email,code,new_password}
