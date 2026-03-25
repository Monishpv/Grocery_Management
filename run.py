#!/usr/bin/env python3
"""Run FreshBasket Live without npm dependencies."""

from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

HOST = "127.0.0.1"
PORT = 4173


def main() -> None:
    repo_root = Path(__file__).resolve().parent
    print("FreshBasket Live server starting...")
    print(f"Serving directory: {repo_root}")
    print(f"Open in browser: http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop.")

    handler = SimpleHTTPRequestHandler
    with ThreadingHTTPServer((HOST, PORT), handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
