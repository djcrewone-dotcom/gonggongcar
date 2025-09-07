#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import http.server
import socketserver
import os
import webbrowser
import threading
import time

PORT = 8000

class CSVHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # CORS 헤더 추가
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_GET(self):
        # CSV 파일 요청 시 특별 처리
        if self.path.endswith('.csv'):
            try:
                file_path = self.path.lstrip('/')
                print(f"CSV 파일 요청: {file_path}")
                
                # EUC-KR로 파일 읽기
                with open(file_path, 'r', encoding='euc-kr') as f:
                    content = f.read()
                
                # UTF-8로 응답
                self.send_response(200)
                self.send_header('Content-Type', 'text/csv; charset=utf-8')
                self.send_header('Content-Length', str(len(content.encode('utf-8'))))
                self.end_headers()
                self.wfile.write(content.encode('utf-8'))
                
                print(f"CSV 파일 전송 완료: {len(content)} 문자")
                return
                
            except Exception as e:
                print(f"CSV 파일 처리 오류: {e}")
                self.send_error(500, f"CSV 파일 처리 오류: {e}")
                return
        
        # 기본 파일 처리
        super().do_GET()

def open_browser():
    """1초 후 브라우저 열기"""
    time.sleep(1)
    try:
        webbrowser.open(f'http://localhost:{PORT}')
        print(f"✅ 브라우저가 열렸습니다: http://localhost:{PORT}")
    except Exception as e:
        print(f"❌ 브라우저 열기 실패: {e}")

def start_server():
    """서버 시작"""
    try:
        # 현재 디렉토리로 이동
        script_dir = os.path.dirname(os.path.abspath(__file__))
        os.chdir(script_dir)
        print(f"📁 작업 디렉토리: {script_dir}")
        
        # CSV 파일 존재 확인
        csv_file = "250907car.csv"
        if os.path.exists(csv_file):
            print(f"✅ CSV 파일 발견: {csv_file}")
            # 파일 크기 확인
            size = os.path.getsize(csv_file)
            print(f"📊 파일 크기: {size:,} bytes")
        else:
            print(f"❌ CSV 파일 없음: {csv_file}")
        
        # 브라우저를 별도 스레드에서 열기
        browser_thread = threading.Thread(target=open_browser)
        browser_thread.daemon = True
        browser_thread.start()
        
        # 서버 시작
        with socketserver.TCPServer(("", PORT), CSVHandler) as httpd:
            print(f"🚀 서버 시작됨 - 포트 {PORT}")
            print(f"🌐 브라우저에서 http://localhost:{PORT} 접속")
            print("⏹️  서버 종료: Ctrl+C")
            print("-" * 50)
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 서버가 종료되었습니다.")
    except OSError as e:
        if e.errno == 10048:  # 포트 사용 중
            print(f"❌ 포트 {PORT}이 이미 사용 중입니다.")
            print("다른 서버를 종료하고 다시 시도하세요.")
        else:
            print(f"❌ 서버 오류: {e}")
    except Exception as e:
        print(f"❌ 예상치 못한 오류: {e}")

if __name__ == "__main__":
    start_server()
