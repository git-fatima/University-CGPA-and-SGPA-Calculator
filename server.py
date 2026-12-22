from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os


class CalculatorHandler(SimpleHTTPRequestHandler):
    pass


port = int(os.environ.get("PORT", "10000"))
server = ThreadingHTTPServer(("0.0.0.0", port), CalculatorHandler)

print(f"Serving calculator on 0.0.0.0:{port}", flush=True)
server.serve_forever()
