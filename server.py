#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import http.server
import socketserver
import os
import webbrowser
from urllib.parse import urlparse
import mimetypes

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # CORS 헤더 추가
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def guess_type(self, path):
        # CSV 파일의 MIME 타입을 명시적으로 설정
        if path.endswith('.csv'):
            return 'text/csv; charset=utf-8'
        return super().guess_type(path)
    
    def do_GET(self):
        # CSV 파일 요청 시 특별 처리
        if self.path.endswith('.csv'):
            try:
                # EUC-KR로 읽어서 UTF-8로 변환
                with open(self.path[1:], 'r', encoding='euc-kr') as f:
                    content = f.read()
                
                self.send_response(200)
                self.send_header('Content-Type', 'text/csv; charset=utf-8')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(content.encode('utf-8'))
                return
            except Exception as e:
                print(f"CSV 파일 읽기 오류: {e}")
        
        # 기본 처리
        super().do_GET()

def start_server(port=8000):
    """웹 서버 시작"""
    try:
        os.chdir(os.path.dirname(os.path.abspath(__file__)))
        
        with socketserver.TCPServer(("", port), CustomHTTPRequestHandler) as httpd:
            print(f"🚀 서버가 포트 {port}에서 실행 중입니다.")
            print(f"🌐 브라우저에서 http://localhost:{port} 를 열어주세요.")
            print("⏹️  서버를 종료하려면 Ctrl+C를 누르세요.")
            
            # 자동으로 브라우저 열기
            try:
                webbrowser.open(f'http://localhost:{port}')
            except:
                pass
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 서버가 종료되었습니다.")
    except OSError as e:
        if e.errno == 10048:  # Windows에서 포트가 이미 사용 중인 경우
            print(f"❌ 포트 {port}이 이미 사용 중입니다. 다른 포트로 시도합니다.")
            start_server(port + 1)
        else:
            print(f"❌ 서버 시작 중 오류 발생: {e}")

if __name__ == "__main__":
    start_server()
