#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import http.server
import socketserver
import webbrowser
import threading
import time

PORT = 8000

class SimpleHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def open_browser():
    time.sleep(1)
    webbrowser.open(f'http://localhost:{PORT}')

if __name__ == "__main__":
    try:
        # 브라우저를 별도 스레드에서 열기
        browser_thread = threading.Thread(target=open_browser)
        browser_thread.daemon = True
        browser_thread.start()
        
        with socketserver.TCPServer(("", PORT), SimpleHandler) as httpd:
            print(f"🚀 서버가 포트 {PORT}에서 실행 중입니다.")
            print(f"🌐 브라우저에서 http://localhost:{PORT} 를 열어주세요.")
            print("⏹️  서버를 종료하려면 Ctrl+C를 누르세요.")
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 서버가 종료되었습니다.")
    except Exception as e:
        print(f"❌ 서버 오류: {e}")
        print("📁 HTML 파일을 직접 브라우저에서 열어보세요.")
