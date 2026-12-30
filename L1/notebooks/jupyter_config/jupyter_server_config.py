c.IdentityProvider.token = ""

c.ServerApp.tornado_settings = {
    "headers": {
        "Content-Security-Policy": "frame-ancestors 'self' http://localhost:* http://127.0.0.1:*"
    }
}
