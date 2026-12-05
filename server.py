#!/usr/bin/env python3
"""
暖暖水彩启蒙乐园 · 高并发本地预览服务器（支持 IPv4/IPv6、128 并发队列、无缓存实时刷新）
"""
import http.server
import socket
from pathlib import Path

ROOT = str(Path(__file__).resolve().parent)
PORT = 8765


class DualStackServer(http.server.ThreadingHTTPServer):
    address_family = socket.AF_INET6
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        super().end_headers()

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    with DualStackServer(("::", PORT), NoCacheHandler) as httpd:
        print(f"Serving warm-picture-book on http://localhost:{PORT} (queue=128, no-cache)", flush=True)
        httpd.serve_forever()
