#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import http.server
import socketserver
import os
import webbrowser
import threading
import time
import sys

PORT = 8000

class EnhancedCSVHandler(http.server.SimpleHTTPRequestHandler):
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
                print(f"📁 CSV 파일 요청: {file_path}")
                
                # 파일 존재 확인
                if not os.path.exists(file_path):
                    print(f"❌ 파일이 존재하지 않습니다: {file_path}")
                    self.send_error(404, f"파일을 찾을 수 없습니다: {file_path}")
                    return
                
                # 파일 크기 확인
                file_size = os.path.getsize(file_path)
                print(f"📊 파일 크기: {file_size:,} bytes")
                
                if file_size < 1000:
                    print(f"⚠️ 파일이 너무 작습니다: {file_size} bytes")
                
                # EUC-KR로 파일 읽기
                print("🔄 파일 읽기 시작...")
                try:
                    with open(file_path, 'r', encoding='euc-kr') as f:
                        content = f.read()
                except UnicodeDecodeError:
                    print("⚠️ EUC-KR 디코딩 실패, UTF-8로 시도...")
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                except:
                    print("⚠️ UTF-8 디코딩 실패, CP949로 시도...")
                    with open(file_path, 'r', encoding='cp949') as f:
                        content = f.read()
                
                print(f"✅ 파일 읽기 완료: {len(content):,} 문자")
                
                # 라인 수 확인
                lines = content.count('\n')
                print(f"📋 총 라인 수: {lines:,}")
                
                # UTF-8로 응답
                utf8_content = content.encode('utf-8')
                
                self.send_response(200)
                self.send_header('Content-Type', 'text/csv; charset=utf-8')
                self.send_header('Content-Length', str(len(utf8_content)))
                self.send_header('Cache-Control', 'no-cache')
                self.end_headers()
                self.wfile.write(utf8_content)
                
                print(f"🚀 CSV 파일 전송 완료: {len(utf8_content):,} bytes")
                return
                
            except UnicodeDecodeError as e:
                print(f"❌ 인코딩 오류: {e}")
                self.send_error(500, f"파일 인코딩 오류: {e}")
                return
            except Exception as e:
                print(f"❌ CSV 파일 처리 오류: {e}")
                self.send_error(500, f"CSV 파일 처리 오류: {e}")
                return
        
        # 기본 파일 처리
        super().do_GET()
    
    def log_message(self, format, *args):
        # 요청 로그 출력
        print(f"🌐 {self.address_string()} - {format % args}")

def open_browser():
    """1초 후 브라우저 열기"""
    time.sleep(1)
    try:
        webbrowser.open(f'http://localhost:{PORT}')
        print(f"✅ 브라우저가 열렸습니다: http://localhost:{PORT}")
    except Exception as e:
        print(f"❌ 브라우저 열기 실패: {e}")

def check_csv_file():
    """CSV 파일 상태 확인"""
    csv_file = "250907car.csv"
    
    if not os.path.exists(csv_file):
        print(f"❌ CSV 파일이 없습니다: {csv_file}")
        return False
    
    try:
        size = os.path.getsize(csv_file)
        print(f"📊 CSV 파일 크기: {size:,} bytes")
        
        # 첫 몇 줄 읽어서 구조 확인
        with open(csv_file, 'r', encoding='euc-kr') as f:
            lines = []
            for i, line in enumerate(f):
                lines.append(line.strip())
                if i >= 5:  # 첫 6줄만 읽기
                    break
        
        print("📋 CSV 파일 구조 (첫 6줄):")
        for i, line in enumerate(lines):
            if len(line) > 100:
                line = line[:100] + "..."
            print(f"  {i+1}: {line}")
        
        # 전체 라인 수 계산
        with open(csv_file, 'r', encoding='euc-kr') as f:
            total_lines = sum(1 for _ in f)
        print(f"📊 총 라인 수: {total_lines:,}")
        
        return True
        
    except Exception as e:
        print(f"❌ CSV 파일 확인 중 오류: {e}")
        return False

def start_server():
    """서버 시작"""
    try:
        # 현재 디렉토리로 이동
        script_dir = os.path.dirname(os.path.abspath(__file__))
        os.chdir(script_dir)
        print(f"📁 작업 디렉토리: {script_dir}")
        
        # CSV 파일 확인
        csv_ok = check_csv_file()
        if not csv_ok:
            print("⚠️ CSV 파일에 문제가 있을 수 있습니다.")
        
        # 브라우저를 별도 스레드에서 열기
        browser_thread = threading.Thread(target=open_browser)
        browser_thread.daemon = True
        browser_thread.start()
        
        # 서버 시작
        with socketserver.TCPServer(("", PORT), EnhancedCSVHandler) as httpd:
            print("=" * 60)
            print(f"🚀 강화된 CSV 서버 시작됨 - 포트 {PORT}")
            print(f"🌐 브라우저에서 http://localhost:{PORT} 접속")
            print("📊 CSV 파일 로딩 상태를 브라우저 콘솔에서 확인하세요")
            print("⏹️  서버 종료: Ctrl+C")
            print("=" * 60)
            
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
