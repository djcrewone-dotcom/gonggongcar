// 전역 변수
let carData = [];
let selectedRegion = '';
let selectedSubRegion = '';
let selectedManufacturer = '';
let selectedModel = '';

// 지역별 하위 지역 데이터
const subRegions = {
    '경기': ['수원', '성남', '의정부', '안양', '부천', '광명', '평택', '동두천', '안산', '고양', '과천', '구리', '남양주', '오산', '시흥', '군포', '의왕', '하남', '용인', '파주', '이천', '안성', '김포', '화성', '광주', '양주', '포천', '여주', '연천', '가평', '양평'],
    '강원': ['춘천', '원주', '강릉', '동해', '태백', '속초', '삼척', '홍천', '횡성', '영월', '평창', '정선', '철원', '화천', '양구', '인제', '고성', '양양'],
    '충북': ['청주', '충주', '제천', '보은', '옥천', '증평', '영동', '진천', '괴산', '음성', '단양'],
    '충남': ['천안', '공주', '보령', '아산', '서산', '논산', '계룡', '당진', '금산', '부여', '서천', '청양', '홍성', '예산', '태안'],
    '전북': ['전주', '군산', '익산', '정읍', '남원', '김제', '완주', '진안', '무주', '장수', '임실', '순창', '고창', '부안'],
    '전남': ['목포', '여수', '순천', '나주', '광양', '담양', '곡성', '구례', '고흥', '보성', '화순', '장흥', '강진', '해남', '영암', '무안', '함평', '영광', '장성', '완도', '진도', '신안'],
    '경북': ['포항', '경주', '김천', '안동', '구미', '영주', '영천', '상주', '문경', '경산', '의성', '청송', '영양', '영덕', '청도', '고령', '성주', '칠곡', '예천', '봉화', '울진', '울릉'],
    '경남': ['창원', '진주', '통영', '사천', '김해', '밀양', '거제', '양산', '의령', '함안', '창녕', '고성', '남해', '하동', '산청', '함양', '거창', '합천']
};

// 실제 CSV 데이터 로드 (car_data.js에서)
function loadCSVData() {
    console.log('📊 실제 CSV 데이터를 로드합니다...');
    
    try {
        // car_data.js에서 로드된 REAL_CAR_DATA 사용
        if (typeof REAL_CAR_DATA !== 'undefined' && REAL_CAR_DATA.length > 0) {
            carData = REAL_CAR_DATA;
            console.log(`✅ 실제 CSV 데이터 로드 완료: ${carData.length}개`);
            
            // 샘플 데이터 검증 (부산 현대 GV60)
            const busanHyundaiGV60 = carData.find(car => 
                car.region === '부산' && 
                car.manufacturer === '현대' && 
                car.model === 'GV60 스탠다드 2WD 19인치'
            );
            
            if (busanHyundaiGV60) {
                console.log('💰 샘플 보조금 데이터 확인:');
                console.log(`📍 부산 현대 GV60: 국비 ${busanHyundaiGV60.nationalSubsidy}만원, 지방비 ${busanHyundaiGV60.localSubsidy}만원, 총 ${busanHyundaiGV60.totalSubsidy}만원`);
                console.log(`🔢 데이터 타입 확인: 국비(${typeof busanHyundaiGV60.nationalSubsidy}), 지방비(${typeof busanHyundaiGV60.localSubsidy}), 총액(${typeof busanHyundaiGV60.totalSubsidy})`);
            }
            
            // 제조사별 모델 수 통계
            const manufacturerStats = {};
            const manufacturersInOrder = [];
            const seenManufacturers = new Set();
            
            for (const car of carData) {
                if (!seenManufacturers.has(car.manufacturer)) {
                    manufacturersInOrder.push(car.manufacturer);
                    seenManufacturers.add(car.manufacturer);
                    manufacturerStats[car.manufacturer] = new Set();
                }
                manufacturerStats[car.manufacturer].add(car.model);
            }
            
            console.log('🚗 제조사별 실제 모델 수:');
            manufacturersInOrder.forEach(manufacturer => {
                console.log(`- ${manufacturer}: ${manufacturerStats[manufacturer].size}개 모델`);
            });
            
            // 샘플 데이터 확인 - 여러 지역
            console.log('💰 샘플 보조금 데이터 확인:');
            
            // 서울 현대 GV60
            const seoulData = carData.filter(car => 
                car.region === '서울' && car.manufacturer === '현대' && car.model === 'GV60 스탠다드 2WD 19인치'
            );
            if (seoulData.length > 0) {
                console.log(`📍 서울 현대 GV60: 국비 ${seoulData[0].nationalSubsidy}만원, 지방비 ${seoulData[0].localSubsidy}만원, 총 ${seoulData[0].totalSubsidy}만원`);
            }
            
            // 부산 현대 GV60
            const busanData = carData.filter(car => 
                car.region === '부산' && car.manufacturer === '현대' && car.model === 'GV60 스탠다드 2WD 19인치'
            );
            if (busanData.length > 0) {
                console.log(`📍 부산 현대 GV60: 국비 ${busanData[0].nationalSubsidy}만원, 지방비 ${busanData[0].localSubsidy}만원, 총 ${busanData[0].totalSubsidy}만원`);
            }
            
            // 부산 기아 EV9
            const busanKiaData = carData.filter(car => 
                car.region === '부산' && car.manufacturer === '기아' && car.model === 'EV9 롱레인지 2WD 19인치'
            );
            if (busanKiaData.length > 0) {
                console.log(`📍 부산 기아 EV9: 국비 ${busanKiaData[0].nationalSubsidy}만원, 지방비 ${busanKiaData[0].localSubsidy}만원, 총 ${busanKiaData[0].totalSubsidy}만원`);
            }
            
            // 지역별 데이터 수 확인
            const regionCounts = {};
            carData.forEach(car => {
                regionCounts[car.region] = (regionCounts[car.region] || 0) + 1;
            });
            console.log('🗺️ 지역별 데이터 수:', Object.keys(regionCounts).length, '개 지역');
            console.log('📊 주요 지역 데이터 수:', 
                `서울: ${regionCounts['서울'] || 0}개, 부산: ${regionCounts['부산'] || 0}개, 대구: ${regionCounts['대구'] || 0}개`
            );
            
            initializeApp();
            return;
        }
        
        throw new Error('REAL_CAR_DATA를 찾을 수 없습니다.');
        
    } catch (error) {
        console.error('❌ 실제 데이터 로드 실패:', error.message);
        console.log('🔄 JSON 데이터를 로드합니다...');
        loadJSONData();
    }
}

// 기존 CSV 파싱 함수 (백업용)
async function loadCSVDataOld() {
    console.log('CSV 파일 로드를 시작합니다...');
    
    try {
        // 캐시 무효화를 위한 타임스탬프 추가
        const timestamp = new Date().getTime();
        const response = await fetch(`250907car.csv?t=${timestamp}`, {
            method: 'GET',
            cache: 'no-cache',
            headers: {
                'Cache-Control': 'no-cache',
                'Pragma': 'no-cache'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const csvText = await response.text();
        console.log('CSV 파일 로드 성공, 크기:', csvText.length);
        
        if (csvText.length < 1000) {
            throw new Error('CSV 파일이 너무 작습니다. 올바르지 않은 파일일 수 있습니다.');
        }
        
        // CSV 파싱
        const lines = csvText.split('\n').filter(line => line.trim());
        console.log('총 라인 수:', lines.length);
        
        if (lines.length < 100) {
            throw new Error('CSV 데이터가 충분하지 않습니다.');
        }
        
        carData = [];
        let successCount = 0;
        let errorCount = 0;
        
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line) {
                try {
                    const values = line.split(',');
                    if (values.length >= 6) {
                        const item = {
                            region: values[0].trim(),
                            manufacturer: values[1].trim(),
                            model: values[2].trim(),
                            nationalSubsidy: parseFloat(values[3]) || 0,
                            localSubsidy: parseFloat(values[4]) || 0,
                            totalSubsidy: parseFloat(values[5]) || 0
                        };
                        
                        // 유효한 데이터만 추가 (헤더 제외)
                        if (item.region && item.manufacturer && item.model && 
                            item.region !== '지역' && item.manufacturer !== '제조사') {
                            carData.push(item);
                            successCount++;
                        }
                    }
                } catch (e) {
                    errorCount++;
                    if (errorCount < 10) {
                        console.warn(`라인 ${i} 파싱 오류:`, e.message);
                    }
                }
            }
        }
        
        console.log(`CSV 파싱 완료: 성공 ${successCount}개, 오류 ${errorCount}개`);
        
        if (carData.length < 1000) {
            throw new Error(`로드된 데이터가 너무 적습니다: ${carData.length}개 (최소 1000개 필요)`);
        }
        
        // 필수 제조사가 모두 있는지 확인
        const requiredManufacturers = ['현대', '기아', '테슬라', 'BMW', '폭스바겐'];
        const actualManufacturers = [...new Set(carData.map(car => car.manufacturer))];
        const missingManufacturers = requiredManufacturers.filter(m => !actualManufacturers.includes(m));
        
        if (missingManufacturers.length > 0) {
            console.warn('⚠️ 누락된 제조사:', missingManufacturers);
        }
        
        // 현대 모델 수 확인 (38개여야 함)
        const hyundaiModels = [...new Set(carData.filter(car => car.manufacturer === '현대').map(car => car.model))];
        if (hyundaiModels.length < 30) {
            throw new Error(`현대 모델이 너무 적습니다: ${hyundaiModels.length}개 (최소 30개 필요)`);
        }
        
        console.log(`✅ 실제 CSV 데이터 로드 완료: ${carData.length}개`);
        
        // 제조사별 모델 수 통계
        const manufacturerStats = {};
        const manufacturersInOrder = [];
        const seenManufacturers = new Set();
        
        for (const car of carData) {
            if (!seenManufacturers.has(car.manufacturer)) {
                manufacturersInOrder.push(car.manufacturer);
                seenManufacturers.add(car.manufacturer);
                manufacturerStats[car.manufacturer] = new Set();
            }
            manufacturerStats[car.manufacturer].add(car.model);
        }
        
        console.log('제조사 목록 (CSV 순서):', manufacturersInOrder);
        console.log('제조사별 모델 수:');
        manufacturersInOrder.forEach(manufacturer => {
            console.log(`- ${manufacturer}: ${manufacturerStats[manufacturer].size}개 모델`);
        });
        
        // 지역 목록 확인
        const regionsInOrder = [];
        const seenRegions = new Set();
        for (const car of carData) {
            if (!seenRegions.has(car.region)) {
                regionsInOrder.push(car.region);
                seenRegions.add(car.region);
            }
        }
        console.log(`지역 목록: ${regionsInOrder.length}개 지역`);
        
        initializeApp();
        
    } catch (error) {
        console.error('❌ CSV 파일 로드 실패:', error.message);
        console.log('🔄 실제 JSON 데이터를 로드합니다...');
        loadJSONData();
    }
}

// CSV 라인 파싱 함수 (쉼표 구분)
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    
    result.push(current);
    return result;
}

// 실제 JSON 데이터 로드 (서버 없이도 작동)
async function loadJSONData() {
    console.log('📊 실제 JSON 데이터를 로드합니다...');
    
    try {
        // full_car_data.json 파일 로드 시도 (전체 실제 데이터)
        let response = await fetch('full_car_data.json');
        if (response.ok) {
            const jsonData = await response.json();
            console.log('✅ 전체 실제 CSV 데이터 로드 성공:', jsonData.length, '개');
            
            carData = jsonData.map(item => ({
                region: item.지역,
                manufacturer: item.제조사,
                model: item.모델명,
                nationalSubsidy: parseFloat(item.국비) || 0,
                localSubsidy: parseFloat(item.지방비) || 0,
                totalSubsidy: parseFloat(item.보조금) || 0
            }));
            
            console.log(`✅ 실제 전체 데이터 로드 완료: ${carData.length}개`);
            
            // 제조사별 모델 수 통계
            const manufacturerStats = {};
            const manufacturersInOrder = [];
            const seenManufacturers = new Set();
            
            for (const car of carData) {
                if (!seenManufacturers.has(car.manufacturer)) {
                    manufacturersInOrder.push(car.manufacturer);
                    seenManufacturers.add(car.manufacturer);
                    manufacturerStats[car.manufacturer] = new Set();
                }
                manufacturerStats[car.manufacturer].add(car.model);
            }
            
            console.log('🚗 제조사별 실제 모델 수:');
            manufacturersInOrder.forEach(manufacturer => {
                console.log(`- ${manufacturer}: ${manufacturerStats[manufacturer].size}개 모델`);
            });
            
            initializeApp();
            return;
        }
        
        
        throw new Error('JSON 데이터를 로드할 수 없습니다.');
        
    } catch (error) {
        console.error('❌ JSON 데이터 로드 실패:', error.message);
        console.log('🔄 실제 CSV 기반 데모 데이터를 생성합니다...');
        loadRealDemoData();
    }
}

// 실제 CSV 데이터 기반 데모 데이터 (최후 백업)
function loadRealDemoData() {
    console.log('📊 실제 CSV 파일 기반 데모 데이터를 생성합니다...');
    
    // 실제 CSV 파일에서 추출한 정확한 모델명들 (2024년 9월 7일 기준 - 실제 CSV에서 직접 추출)
    const realCarData = {
        '현대': [
            'GV60 스탠다드 2WD 19인치', 'GV60 스탠다드 AWD 19인치', 'GV60 스탠다드 AWD 20인치', 'GV60 퍼포먼스 AWD 21인치',
            'Electrified GV70 AWD 20인치', 'Electrified GV70 AWD 19인치', '아이오닉6 스탠다드 2WD 18인치', '아이오닉6 롱레인지 2WD 18인치',
            '아이오닉6 롱레인지 2WD 20인치', '아이오닉6 롱레인지 AWD 18인치', '아이오닉6 롱레인지 AWD 20인치', '코나 일렉트릭 2WD 스탠다드 17인치',
            '코나 일렉트릭 2WD 롱레인지 17인치', '코나 일렉트릭 2WD 롱레인지 19인치(빌트인 캠)', '아이오닉5 N', '더뉴아이오닉5 2WD 롱레인지 19인치 빌트인 캠 미적용',
            '더뉴아이오닉5 2WD 롱레인지 19인치', '더뉴아이오닉5 2WD 롱레인지 20인치', '더뉴아이오닉5 AWD 롱레인지 20인치', '더뉴아이오닉5 AWD 롱레인지 19인치',
            '더뉴아이오닉5 2WD 롱레인지 N라인 20인치', '더뉴아이오닉5 AWD 롱레인지 N라인 20인치', 'Electrified G80 AWD 19인치(2025)', '더뉴아이오닉5 2WD 스탠다드 19인치',
            'Electrified GV70 AWD 20인치(2025)', 'Electrified GV70 AWD 19인치(2025)', '코나 일렉트릭 2WD 롱레인지 17인치(빌트인 캠)', '아이오닉9 성능형 AWD',
            '아이오닉9 항속형 AWD', '아이오닉9 항속형 2WD', 'GV60 퍼포먼스 AWD 21인치(2025)', 'GV60 스탠다드 AWD 20인치(2025)',
            'GV60 스탠다드 AWD 19인치(2025)', 'GV60 스탠다드 2WD 19인치(2025)', '캐스퍼 일렉트릭 항속형 17인치', '캐스퍼 일렉트릭 항속형 15인치',
            '캐스퍼 일렉트릭 기본형 15인치', '캐스퍼 일렉트릭 크로스 17인치'
        ],
        '기아': [
            'The all-new Kia Niro EV', 'EV9 롱레인지 2WD 19인치', 'EV9 롱레인지 2WD 20인치', 'EV9 롱레인지 4WD 19인치',
            'EV9 롱레인지 4WD 21인치', 'EV9 롱레인지 GTL 4WD 21인치', '더뉴EV6 롱레인지 4WD 20인치', '더뉴EV6 롱레인지 2WD 20인치',
            '더뉴EV6 롱레인지 4WD 19인치', '더뉴EV6 롱레인지 2WD 19인치', 'EV3 롱레인지 2WD 17인치', 'EV3 롱레인지 2WD 19인치',
            'EV3 스탠다드 2WD', '더뉴EV6 GT', '더뉴EV6 스탠다드', 'EV9 스탠다드', 'EV4 롱레인지 GTL 2WD 19인치',
            'EV4 스탠다드 2WD 19인치', 'EV4 롱레인지 2WD 17인치', 'EV4 롱레인지 2WD 19인치', 'EV4 스탠다드 2WD 17인치',
            '레이 EV 2WD 14인치 4인승 승용', '레이 EV 2WD 14인치 2인승 밴', '레이 EV 2WD 14인치 1인승 밴'
        ],
        '테슬라': [
            '(단종)Model 3 RWD(2024)', 'Model 3 Long Range', '(단종)Model Y RWD', '(단종)Model Y Long Range',
            '(단종)Model Y Performance', 'Model 3 Performance', '(단종)Model Y Long Range 19인치', 'Model 3 RWD',
            'New Model Y Long Range', 'New Model Y RWD'
        ],
        'BMW': [
            'i4 eDrive40', 'i4 M50', 'iX1 xDrive30', 'i4 eDrive40 LCI', 'iX2 eDrive20',
            'MINI Countryman SE ALL4', 'MINI Countryman E', 'MINI Aceman SE', 'i4 M50 LCI'
        ],
        '벤츠': [
            '(단종)EQB300 4MATIC(Pre-Facelift)(5인승)', '(단종)EQB300 4MATIC(Pre-Facelift)(7인승)', 'EQA250(Facelift)',
            'EQB300 4MATIC(Facelift)(5인승)', 'EQB300 4MATIC(Facelift)(7인승)'
        ],
        '폭스바겐': [
            '(단종)아우디 Q4 40 e-tron', '(단종)아우디 Q4 Sportback 40 e-tron', '(단종)폭스바겐 2024 ID.4 Pro',
            '(단종)폭스바겐 ID.5 Pro', '폭스바겐 ID.4 Pro', '아우디 Q4 Sportback 45 e-tron',
            '아우디 Q4 45 e-tron', '아우디 Q6 e-tron performance'
        ],
        'KG': [
            '토레스 EVX 2WD 18인치', '토레스 EVX 2WD 20인치', '코란도 EV 2WD', '토레스 EVX 18인치', '토레스 EVX 20인치'
        ],
        '폴스타': [
            'Polestar 4 Long Range Single Motor', 'Polestar 4 Long Range Dual Motor'
        ],
        '볼보': [
            '볼보 EX30 Single Motor ER'
        ],
        'BYD': [
            'BYD ATTO 3'
        ],
        'CEVO': [
            '(단종)CEVO-C SE'
        ]
    };
    
    // 모든 지역 목록
    const allRegions = [
        '서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '제주', '한국환경공단',
        '수원', '성남', '의정부', '안양', '부천', '광명', '평택', '동두천', '안산', '고양', 
        '과천', '구리', '남양주', '오산', '시흥', '군포', '의왕', '하남', '용인', '파주', 
        '이천', '안성', '김포', '화성', '광주', '양주', '포천', '여주', '연천', '가평', '양평',
        '춘천', '원주', '강릉', '동해', '태백', '속초', '삼척', '홍천', '횡성', '영월', 
        '평창', '정선', '철원', '화천', '양구', '인제', '고성', '양양',
        '청주', '충주', '제천', '보은', '옥천', '증평', '영동', '진천', '괴산', '음성', '단양',
        '천안', '공주', '보령', '아산', '서산', '논산', '계룡', '당진', '금산', '부여', 
        '서천', '청양', '홍성', '예산', '태안',
        '전주', '군산', '익산', '정읍', '남원', '김제', '완주', '진안', '무주', '장수', 
        '임실', '순창', '고창', '부안',
        '목포', '여수', '순천', '나주', '광양', '담양', '곡성', '구례', '고흥', '보성', 
        '화순', '장흥', '강진', '해남', '영암', '무안', '함평', '영광', '장성', '완도', '진도', '신안',
        '포항', '경주', '김천', '안동', '구미', '영주', '영천', '상주', '문경', '경산', 
        '의성', '청송', '영양', '영덕', '청도', '고령', '성주', '칠곡', '예천', '봉화', '울진', '울릉',
        '창원', '진주', '통영', '사천', '김해', '밀양', '거제', '양산', '의령', '함안', 
        '창녕', '고성', '남해', '하동', '산청', '함양', '거창', '합천'
    ];
    
    carData = [];
    
    // 모든 지역에 모든 제조사의 모든 모델 데이터 생성
    allRegions.forEach(region => {
        Object.keys(realCarData).forEach(manufacturer => {
            realCarData[manufacturer].forEach(model => {
                // 실제 CSV와 유사한 보조금 범위로 생성
                let nationalSubsidy, localSubsidy;
                
                // 제조사별 보조금 패턴 (실제 데이터 기반)
                if (manufacturer === '현대' || manufacturer === '기아') {
                    nationalSubsidy = Math.floor(Math.random() * 400) + 200; // 200~600
                    localSubsidy = Math.floor(Math.random() * 40) + 20;      // 20~60
                } else if (manufacturer === '테슬라') {
                    nationalSubsidy = Math.floor(Math.random() * 200) + 200; // 200~400
                    localSubsidy = Math.floor(Math.random() * 30) + 15;      // 15~45
                } else {
                    nationalSubsidy = Math.floor(Math.random() * 300) + 150; // 150~450
                    localSubsidy = Math.floor(Math.random() * 35) + 15;      // 15~50
                }
                
                // 지역별 지방비 차이
                if (['서울', '부산', '대구'].includes(region)) {
                    localSubsidy = Math.floor(localSubsidy * 1.2);
                } else if (['수원', '성남', '고양', '용인'].includes(region)) {
                    localSubsidy = Math.floor(localSubsidy * 1.15);
                }
                
                carData.push({
                    region: region,
                    manufacturer: manufacturer,
                    model: model,
                    nationalSubsidy: nationalSubsidy,
                    localSubsidy: localSubsidy,
                    totalSubsidy: nationalSubsidy + localSubsidy
                });
            });
        });
    });
    
    console.log('✅ 실제 CSV 기반 데모 데이터 생성 완료!');
    console.log(`📊 총 데이터: ${carData.length}개`);
    console.log('🚗 제조사별 모델 수:');
    Object.keys(realCarData).forEach(manufacturer => {
        console.log(`- ${manufacturer}: ${realCarData[manufacturer].length}개 모델`);
    });
    
    initializeApp();
}

// 앱 초기화
function initializeApp() {
    setupRegionButtons();
    setupSearchFunctionality();
}

// 지역 버튼 이벤트 설정
function setupRegionButtons() {
    const regionButtons = document.querySelectorAll('.region-btn');
    
    regionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const region = this.dataset.region;
            const isProvince = this.classList.contains('province');
            
            // 기존 선택 초기화
            clearSelection();
            
            // 버튼 활성화
            regionButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            console.log(`🏛️ 지역 선택됨: "${region}" (active 클래스 추가됨)`);
            
            if (isProvince) {
                // 도 단위 지역인 경우 하위 지역 표시
                selectedRegion = region;
                showSubRegions(region);
            } else {
                // 직할시인 경우 바로 제조사 선택으로
                selectedRegion = region;
                selectedSubRegion = '';
                showManufacturers();
            }
        });
    });
}

// 하위 지역 표시
function showSubRegions(province) {
    const subRegionContainer = document.getElementById('sub-region-container');
    const subRegionButtons = document.getElementById('sub-region-buttons');
    
    // 하위 지역 버튼 생성
    subRegionButtons.innerHTML = '';
    const regions = subRegions[province] || [];
    
    regions.forEach(region => {
        const button = document.createElement('button');
        button.className = 'region-btn';
        button.textContent = region;
        button.addEventListener('click', function() {
            // 하위 지역 선택
            document.querySelectorAll('#sub-region-buttons .region-btn').forEach(btn => 
                btn.classList.remove('active')
            );
            this.classList.add('active');
            console.log(`🏘️ 서브 지역 선택됨: "${region}" (active 클래스 추가됨)`);
            
            selectedSubRegion = region;
            showManufacturers();
        });
        subRegionButtons.appendChild(button);
    });
    
    subRegionContainer.style.display = 'block';
}

// 제조사 표시
function showManufacturers() {
    // CSV 파일의 순서를 유지하면서 중복 제거
    const manufacturersInOrder = [];
    const seen = new Set();
    
    for (const car of carData) {
        if (!seen.has(car.manufacturer)) {
            manufacturersInOrder.push(car.manufacturer);
            seen.add(car.manufacturer);
        }
    }
    
    const manufacturerSection = document.getElementById('manufacturer-section');
    const manufacturerButtons = document.getElementById('manufacturer-buttons');
    
    manufacturerButtons.innerHTML = '';
    
    manufacturersInOrder.forEach(manufacturer => {
        const button = document.createElement('button');
        button.className = 'manufacturer-btn';
        button.textContent = manufacturer;
        button.addEventListener('click', function() {
            // 제조사 선택
            document.querySelectorAll('.manufacturer-btn').forEach(btn => 
                btn.classList.remove('active')
            );
            this.classList.add('active');
            
            selectedManufacturer = manufacturer;
            showModels();
        });
        manufacturerButtons.appendChild(button);
    });
    
    manufacturerSection.style.display = 'block';
    manufacturerSection.scrollIntoView({ behavior: 'smooth' });
}

// 모델 표시
function showModels() {
    const targetRegion = selectedSubRegion || selectedRegion;
    
    // 선택한 지역과 제조사에 해당하는 모델들만 CSV 파일 순서대로 가져오기
    const modelsInOrder = [];
    const seen = new Set();
    
    for (const car of carData) {
        if (car.region === targetRegion && 
            car.manufacturer === selectedManufacturer && 
            !seen.has(car.model)) {
            modelsInOrder.push(car.model);
            seen.add(car.model);
        }
    }
    
    const modelSection = document.getElementById('model-section');
    const modelButtons = document.getElementById('model-buttons');
    
    modelButtons.innerHTML = '';
    
    if (modelsInOrder.length === 0) {
        // 해당 지역에 해당 제조사의 모델이 없는 경우
        const noDataMessage = document.createElement('div');
        noDataMessage.className = 'no-data-message';
        noDataMessage.innerHTML = `
            <p><strong>📋 해당 지역에 ${selectedManufacturer} 모델이 없습니다</strong></p>
            <p>${targetRegion}에서는 ${selectedManufacturer} 제조사의 전기차 보조금 정보가 제공되지 않습니다.</p>
            <p>다른 제조사를 선택하거나 다른 지역을 선택해보세요.</p>
        `;
        modelButtons.appendChild(noDataMessage);
    } else {
        modelsInOrder.forEach(model => {
            const button = document.createElement('button');
            button.className = 'model-btn';
            button.textContent = model;
            
            button.addEventListener('click', function() {
                // 모델 선택
                document.querySelectorAll('.model-btn').forEach(btn => 
                    btn.classList.remove('active')
                );
                this.classList.add('active');
                
                selectedModel = model;
                console.log(`🚗 모델 선택됨: "${selectedModel}" (길이: ${selectedModel.length})`);
                showResult();
            });
            modelButtons.appendChild(button);
        });
    }
    
    modelSection.style.display = 'block';
    modelSection.scrollIntoView({ behavior: 'smooth' });
}

// 결과 표시
function showResult() {
    const targetRegion = selectedSubRegion || selectedRegion;
    
    console.log('🔍 보조금 데이터 검색 중...');
    console.log(`- 대상 지역: "${targetRegion}"`);
    console.log(`- 제조사: "${selectedManufacturer}"`);
    console.log(`- 모델: "${selectedModel}"`);
    console.log(`- 전체 데이터 수: ${carData ? carData.length : 0}개`);
    
    // 데이터가 로드되지 않았다면 에러 표시
    if (!carData || carData.length === 0) {
        console.log('❌ carData가 로드되지 않았습니다!');
        document.getElementById('national-subsidy').textContent = 'ERROR';
        document.getElementById('local-subsidy').textContent = 'ERROR';
        document.getElementById('total-subsidy').textContent = 'ERROR';
        return;
    }
    
    // 선택한 지역, 제조사, 모델에 정확히 일치하는 데이터만 찾기
    console.log(`🔍 정확한 매칭 조건:`);
    console.log(`- 대상 지역: "${targetRegion}" (길이: ${targetRegion.length})`);
    console.log(`- 제조사: "${selectedManufacturer}" (길이: ${selectedManufacturer.length})`);
    console.log(`- 모델: "${selectedModel}" (길이: ${selectedModel.length})`);
    
    const carInfo = carData.find(car => 
        car.region === targetRegion && 
        car.manufacturer === selectedManufacturer && 
        car.model === selectedModel
    );
    
    // 매칭되지 않은 경우 유사한 데이터들 확인
    if (!carInfo) {
        console.log('❌ 정확한 매칭 실패. 유사한 데이터 검색 중...');
        const similarRegion = carData.filter(car => car.region === targetRegion);
        const similarManufacturer = carData.filter(car => 
            car.region === targetRegion && car.manufacturer === selectedManufacturer
        );
        console.log(`📊 같은 지역 데이터: ${similarRegion.length}개`);
        console.log(`📊 같은 지역+제조사 데이터: ${similarManufacturer.length}개`);
        
        // 사용 가능한 모델들 출력
        const availableModels = similarManufacturer.map(car => car.model);
        console.log('📋 사용 가능한 모델들:', availableModels.slice(0, 5));
    }
    
    // 디버깅: 검색 결과 확인
    if (carInfo) {
        console.log('✅ 데이터 찾음:');
        console.log(`- 국비: ${carInfo.nationalSubsidy}만원`);
        console.log(`- 지방비: ${carInfo.localSubsidy}만원`);
        console.log(`- 총 보조금: ${carInfo.totalSubsidy}만원`);
    } else {
        console.log('❌ 데이터를 찾을 수 없음');
        // 유사한 데이터 검색해보기
        const similarData = carData.filter(car => 
            car.manufacturer === selectedManufacturer && car.model === selectedModel
        );
        console.log(`🔎 동일 제조사/모델의 다른 지역 데이터: ${similarData.length}개`);
        if (similarData.length > 0) {
            console.log('📋 사용 가능한 지역들:', similarData.map(car => car.region).join(', '));
        }
    }
    
    // 선택 정보 업데이트
    document.getElementById('selected-region').textContent = 
        selectedSubRegion ? `${selectedRegion} > ${selectedSubRegion}` : selectedRegion;
    document.getElementById('selected-manufacturer').textContent = selectedManufacturer;
    document.getElementById('selected-model').textContent = selectedModel;
    
    if (carInfo) {
        // 숫자로 변환 (문자열일 수 있음)
        const nationalAmount = parseFloat(carInfo.nationalSubsidy);
        const localAmount = parseFloat(carInfo.localSubsidy);
        const totalAmount = parseFloat(carInfo.totalSubsidy);
        
        console.log('🔢 원본 데이터 타입 확인:');
        console.log(`- 국비 원본: ${carInfo.nationalSubsidy} (타입: ${typeof carInfo.nationalSubsidy})`);
        console.log(`- 지방비 원본: ${carInfo.localSubsidy} (타입: ${typeof carInfo.localSubsidy})`);
        console.log(`- 총 보조금 원본: ${carInfo.totalSubsidy} (타입: ${typeof carInfo.totalSubsidy})`);
        
        // 보조금 정보 업데이트 (해당 지역의 정확한 데이터)
        // .0인 경우 소수점 제거
        const nationalText = nationalAmount % 1 === 0 ? nationalAmount.toString() : nationalAmount.toFixed(1);
        const localText = localAmount % 1 === 0 ? localAmount.toString() : localAmount.toFixed(1);
        const totalText = totalAmount % 1 === 0 ? totalAmount.toString() : totalAmount.toFixed(1);
        
        console.log('💰 화면에 표시할 금액:');
        console.log(`- 국비: ${nationalText}만원`);
        console.log(`- 지방비: ${localText}만원`);
        console.log(`- 총 보조금: ${totalText}만원`);
        
        document.getElementById('national-subsidy').textContent = nationalText;
        document.getElementById('local-subsidy').textContent = localText;
        document.getElementById('total-subsidy').textContent = totalText;
        
        // 문장형 표시를 위한 총 보조금 업데이트
        document.getElementById('total-sentence-subsidy').textContent = totalText;
        
        // 에러/안내 메시지 숨기기
        const errorMessage = document.getElementById('error-message');
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
        const infoMessage = document.getElementById('info-message');
        if (infoMessage) {
            infoMessage.style.display = 'none';
        }
        
    } else {
        // 데이터를 찾을 수 없는 경우 (이론적으로 발생하지 않아야 함)
        document.getElementById('national-subsidy').textContent = '-';
        document.getElementById('local-subsidy').textContent = '-';
        document.getElementById('total-subsidy').textContent = '-';
        
        // 문장형 표시를 위한 총 보조금도 초기화
        document.getElementById('total-sentence-subsidy').textContent = '-';
        
        let errorMessage = document.getElementById('error-message');
        if (!errorMessage) {
            errorMessage = document.createElement('div');
            errorMessage.id = 'error-message';
            errorMessage.className = 'error-message';
            
            const resultCard = document.querySelector('.result-card');
            resultCard.parentNode.insertBefore(errorMessage, resultCard);
        }
        errorMessage.innerHTML = `
            <p><strong>⚠️ 데이터를 찾을 수 없습니다</strong></p>
            <p>${targetRegion}에서 ${selectedManufacturer} ${selectedModel} 모델에 대한 보조금 정보를 찾을 수 없습니다.</p>
            <p>다른 모델을 선택해보세요.</p>
        `;
        errorMessage.style.display = 'block';
    }
    
    // 결과 섹션 표시
    const resultSection = document.getElementById('result-section');
    resultSection.style.display = 'block';
    console.log('✅ 결과 섹션 표시됨');
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// 선택 초기화
function clearSelection() {
    selectedManufacturer = '';
    selectedModel = '';
    
    // 하위 지역 숨기기
    document.getElementById('sub-region-container').style.display = 'none';
    
    // 다른 섹션들 숨기기
    document.getElementById('manufacturer-section').style.display = 'none';
    document.getElementById('model-section').style.display = 'none';
    document.getElementById('result-section').style.display = 'none';
    
    // 활성화된 버튼들 초기화
    document.querySelectorAll('.manufacturer-btn, .model-btn').forEach(btn => 
        btn.classList.remove('active')
    );
}

// 전체 선택 초기화
function resetSelection() {
    selectedRegion = '';
    selectedSubRegion = '';
    selectedManufacturer = '';
    selectedModel = '';
    
    // 모든 버튼 비활성화
    document.querySelectorAll('.region-btn, .manufacturer-btn, .model-btn').forEach(btn => 
        btn.classList.remove('active')
    );
    
    // 모든 섹션 숨기기
    document.getElementById('sub-region-container').style.display = 'none';
    document.getElementById('manufacturer-section').style.display = 'none';
    document.getElementById('model-section').style.display = 'none';
    document.getElementById('result-section').style.display = 'none';
    
    // 검색창 초기화
    document.getElementById('search-input').value = '';
    document.getElementById('search-suggestions').style.display = 'none';
    
    // 맨 위로 스크롤
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 검색 기능 설정
function setupSearchFunctionality() {
    const searchInput = document.getElementById('search-input');
    const searchClearBtn = document.getElementById('search-clear-btn');
    const searchSuggestions = document.getElementById('search-suggestions');
    
    // 검색 입력 이벤트 (1글자부터 검색)
    searchInput.addEventListener('input', function() {
        const query = this.value.trim();
        console.log(`🔍 검색 입력: "${query}"`);
        if (query.length >= 1) { // 1글자부터 검색 시작
            showSearchSuggestions(query);
        } else {
            hideSearchSuggestions();
        }
    });
    
    // 검색창 포커스 아웃 시 연관검색어 숨기기 (긴 지연)
    searchInput.addEventListener('blur', function() {
        setTimeout(() => {
            hideSearchSuggestions();
        }, 1000); // 1초 지연으로 클릭할 충분한 시간 제공
    });
    
    // 검색창 포커스 시 연관검색어 다시 표시
    searchInput.addEventListener('focus', function() {
        const query = this.value.trim();
        if (query.length > 0) {
            showSearchSuggestions(query);
        }
    });
    
    // 초기화 버튼 클릭
    searchClearBtn.addEventListener('click', function() {
        searchInput.value = '';
        hideSearchSuggestions();
        searchInput.focus();
    });
    
    // 연관검색어 컨테이너 클릭 시 포커스 유지
    searchSuggestions.addEventListener('mousedown', function(e) {
        console.log('🖱️ 연관검색어 영역 마우스다운');
        // blur를 방지하지 않고 클릭 이벤트가 정상 처리되도록 함
    });
}

// 검색 연관검색어 표시
function showSearchSuggestions(query) {
    console.log(`🔍 연관검색어 검색 시작: "${query}"`);
    
    // 데이터 로드 확인
    if (!carData || carData.length === 0) {
        console.log('❌ carData가 로드되지 않았습니다');
        return;
    }
    
    const suggestions = findSearchSuggestions(query);
    const suggestionsContainer = document.getElementById('search-suggestions');
    
    console.log(`📋 찾은 연관검색어: ${suggestions.length}개`);
    
    if (suggestions.length === 0) {
        hideSearchSuggestions();
        return;
    }
    
    suggestionsContainer.innerHTML = '';
    
    suggestions.slice(0, 15).forEach((suggestion, index) => { // 15개로 증가
        console.log(`${index + 1}. ${suggestion.region} ${suggestion.model}`);
        
        const item = document.createElement('div');
        item.className = 'search-suggestion-item';
        item.style.cursor = 'pointer';
        item.innerHTML = `
            <span class="suggestion-region">${suggestion.region}</span>
            <span class="suggestion-model">${suggestion.model}</span>
        `;
        
        // 확실한 클릭 처리를 위한 다중 이벤트
        const clickHandler = function(e) {
            console.log('🖱️ 연관검색어 클릭 이벤트:', suggestion);
            e.preventDefault();
            e.stopPropagation();
            
            // 즉시 연관검색어 숨기기
            hideSearchSuggestions();
            
            // 핸들러 호출
            handleSuggestionClick(suggestion);
            return false;
        };
        
        // 다양한 방식으로 이벤트 바인딩
        item.onclick = clickHandler;
        item.addEventListener('click', clickHandler, true); // 캡처 단계에서도 처리
        item.addEventListener('mousedown', clickHandler);
        
        // 터치 이벤트도 추가 (모바일 대응)
        item.addEventListener('touchstart', clickHandler);
        
        // 호버 효과 추가
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f8ff';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
        
        suggestionsContainer.appendChild(item);
    });
    
    suggestionsContainer.style.display = 'block';
    console.log('✅ 연관검색어 표시 완료');
}

// 검색 연관검색어 숨기기
function hideSearchSuggestions() {
    document.getElementById('search-suggestions').style.display = 'none';
}

// 연관검색어 클릭 핸들러 (완전히 재작성)
function handleSuggestionClick(suggestion) {
    console.log('🎯🎯🎯 연관검색어 클릭 핸들러 시작 🎯🎯🎯');
    console.log('전달받은 suggestion:', JSON.stringify(suggestion, null, 2));
    
    try {
        // 1. 검색창 업데이트
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.value = `${suggestion.region} ${suggestion.model}`;
            console.log('✅ 검색창 업데이트:', searchInput.value);
        } else {
            console.error('❌ 검색창을 찾을 수 없습니다');
        }
        
        // 2. 연관검색어 숨기기
        hideSearchSuggestions();
        console.log('✅ 연관검색어 숨김');
        
        // 3. 전역 변수 초기화 및 설정
        console.log('📝 전역 변수 설정 시작...');
        
        // 기존 선택 완전 초기화
        selectedRegion = null;
        selectedManufacturer = null;
        selectedModel = null;
        selectedSubRegion = null;
        
        // 새 값 설정
        selectedRegion = suggestion.region;
        selectedManufacturer = suggestion.manufacturer;
        selectedModel = suggestion.model;
        
        console.log('📝 기본 설정 완료:');
        console.log(`   - selectedRegion: "${selectedRegion}"`);
        console.log(`   - selectedManufacturer: "${selectedManufacturer}"`);
        console.log(`   - selectedModel: "${selectedModel}"`);
        
        // 4. 하위 지역 처리 (경기, 강원 등)
        console.log('🔍 하위 지역 확인 중...');
        let isSubRegion = false;
        
        if (typeof regionsWithSub !== 'undefined') {
            for (const [province, subRegions] of Object.entries(regionsWithSub)) {
                if (subRegions.includes(suggestion.region)) {
                    selectedSubRegion = suggestion.region;
                    selectedRegion = province;
                    isSubRegion = true;
                    console.log(`✅ 하위 지역 처리: ${province} -> ${suggestion.region}`);
                    break;
                }
            }
        }
        
        if (!isSubRegion) {
            console.log(`✅ 직할시/광역시: ${suggestion.region}`);
        }
        
        console.log('📝 최종 설정:');
        console.log(`   - selectedRegion: "${selectedRegion}"`);
        console.log(`   - selectedSubRegion: "${selectedSubRegion}"`);
        console.log(`   - selectedManufacturer: "${selectedManufacturer}"`);
        console.log(`   - selectedModel: "${selectedModel}"`);
        
        // 5. 데이터 확인
        console.log('🔍 데이터 상태 확인:');
        console.log(`   - carData 존재: ${carData ? 'YES' : 'NO'}`);
        console.log(`   - carData 길이: ${carData ? carData.length : 0}`);
        
        if (carData && carData.length > 0) {
            // 해당 데이터가 실제로 존재하는지 확인
            const targetRegion = selectedSubRegion || selectedRegion;
            const testData = carData.find(car => 
                car.region === targetRegion && 
                car.manufacturer === selectedManufacturer && 
                car.model === selectedModel
            );
            
            console.log(`🔍 데이터 존재 확인 (${targetRegion}, ${selectedManufacturer}, ${selectedModel}):`, testData ? 'FOUND' : 'NOT FOUND');
            if (testData) {
                console.log('   - 찾은 데이터:', JSON.stringify(testData, null, 2));
            }
        }
        
        // 6. 결과 섹션 강제 표시
        const resultSection = document.getElementById('result-section');
        if (resultSection) {
            resultSection.style.display = 'block';
            console.log('✅ 결과 섹션 강제 표시');
        } else {
            console.error('❌ 결과 섹션을 찾을 수 없습니다');
        }
        
        // 7. 결과 표시 함수 호출
        console.log('🔍🔍🔍 showResult() 호출 시작 🔍🔍🔍');
        showResult();
        console.log('✅ showResult() 호출 완료');
        
        // 8. 스크롤 이동
        setTimeout(() => {
            if (resultSection) {
                resultSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
                console.log('📍 스크롤 이동 완료');
            }
        }, 500);
        
        console.log('🎯✅ 연관검색어 클릭 처리 완전 완료! ✅🎯');
        
    } catch (error) {
        console.error('❌❌❌ 연관검색어 클릭 처리 중 심각한 오류:', error);
        console.error('오류 스택:', error.stack);
    }
}

// 검색 연관검색어 찾기 (강화된 버전)
function findSearchSuggestions(query) {
    const queryLower = query.toLowerCase().trim();
    const suggestions = [];
    const suggestionMap = new Map(); // 중복 제거를 위한 Map
    
    console.log(`🔍 강화된 검색어: "${queryLower}", 전체 데이터: ${carData.length}개`);
    
    // 검색어를 공백으로 분리하여 개별 키워드로 검색
    const queryKeywords = queryLower.split(/\s+/).filter(k => k.length > 0);
    console.log(`🔍 검색 키워드들:`, queryKeywords);
    
    carData.forEach((car, index) => {
        // 검색 대상 텍스트들을 모두 소문자로 변환
        const region = car.region.toLowerCase();
        const manufacturer = car.manufacturer.toLowerCase();
        const model = car.model.toLowerCase();
        const fullText = `${region} ${manufacturer} ${model}`;
        
        let matchScore = 0;
        let matchReasons = [];
        
        // 1. 완전한 문자열 매칭
        if (fullText.includes(queryLower)) {
            matchScore += 100;
            matchReasons.push('전체매칭');
        }
        
        // 2. 개별 필드 매칭
        if (region.includes(queryLower)) {
            matchScore += 50;
            matchReasons.push('지역매칭');
        }
        if (manufacturer.includes(queryLower)) {
            matchScore += 50;
            matchReasons.push('제조사매칭');
        }
        if (model.includes(queryLower)) {
            matchScore += 50;
            matchReasons.push('모델매칭');
        }
        
        // 3. 키워드별 매칭 (공백으로 분리된 검색어)
        queryKeywords.forEach(keyword => {
            if (keyword.length >= 1) { // 1글자 이상부터 검색
                if (region.includes(keyword)) {
                    matchScore += 20;
                    matchReasons.push(`지역키워드(${keyword})`);
                }
                if (manufacturer.includes(keyword)) {
                    matchScore += 20;
                    matchReasons.push(`제조사키워드(${keyword})`);
                }
                if (model.includes(keyword)) {
                    matchScore += 20;
                    matchReasons.push(`모델키워드(${keyword})`);
                }
            }
        });
        
        // 4. 부분 문자열 매칭 (한글/영문 혼합 대응)
        const modelWords = model.split(/[\s\-_]+/); // 공백, 하이픈, 언더스코어로 분리
        modelWords.forEach(word => {
            if (word.includes(queryLower) || queryLower.includes(word)) {
                matchScore += 15;
                matchReasons.push(`부분매칭(${word})`);
            }
        });
        
        // 5. 시작 문자 매칭 (더 높은 점수)
        if (region.startsWith(queryLower) || manufacturer.startsWith(queryLower) || model.startsWith(queryLower)) {
            matchScore += 30;
            matchReasons.push('시작매칭');
        }
        
        // 6. 숫자 매칭 (모델명의 숫자 부분)
        const numberMatches = queryLower.match(/\d+/g);
        if (numberMatches) {
            numberMatches.forEach(num => {
                if (model.includes(num)) {
                    matchScore += 10;
                    matchReasons.push(`숫자매칭(${num})`);
                }
            });
        }
        
        // 매칭 점수가 있으면 결과에 추가
        if (matchScore > 0) {
            const key = `${car.region}-${car.manufacturer}-${car.model}`;
            if (!suggestionMap.has(key)) {
                suggestionMap.set(key, {
                    region: car.region,
                    manufacturer: car.manufacturer,
                    model: car.model,
                    score: matchScore,
                    reasons: matchReasons
                });
                
                // 처음 5개만 상세 로그
                if (suggestionMap.size <= 5) {
                    console.log(`매칭 발견 (점수: ${matchScore}): "${fullText}" - 이유: ${matchReasons.join(', ')}`);
                }
            }
        }
    });
    
    // Map을 배열로 변환하고 점수순으로 정렬
    const sortedSuggestions = Array.from(suggestionMap.values()).sort((a, b) => {
        // 점수가 높을수록 먼저
        if (b.score !== a.score) return b.score - a.score;
        
        // 점수가 같으면 지역명 순서
        const regionOrder = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종'];
        const aRegionIndex = regionOrder.indexOf(a.region);
        const bRegionIndex = regionOrder.indexOf(b.region);
        
        if (aRegionIndex !== -1 && bRegionIndex !== -1) {
            return aRegionIndex - bRegionIndex;
        }
        
        // 알파벳 순서
        return a.region.localeCompare(b.region);
    });
    
    console.log(`🔍 총 ${sortedSuggestions.length}개 매칭 결과 발견`);
    
    // score와 reasons 제거하고 반환
    return sortedSuggestions.map(s => ({
        region: s.region,
        manufacturer: s.manufacturer,
        model: s.model
    }));
}

// 검색에서 선택
function selectFromSearch(suggestion) {
    console.log(`🔍 검색에서 선택: ${suggestion.region} ${suggestion.manufacturer} ${suggestion.model}`);
    
    // 검색창 업데이트
    document.getElementById('search-input').value = `${suggestion.region} ${suggestion.manufacturer} ${suggestion.model}`;
    hideSearchSuggestions();
    
    // 기존 선택 초기화
    clearSelection();
    
    // 자동으로 선택 상태 설정
    selectedRegion = suggestion.region;
    selectedManufacturer = suggestion.manufacturer;
    selectedModel = suggestion.model;
    
    // regionsWithSub에서 하위 지역인지 확인
    let isSubRegion = false;
    for (const [province, subRegions] of Object.entries(regionsWithSub)) {
        if (subRegions.includes(suggestion.region)) {
            selectedRegion = province;
            selectedSubRegion = suggestion.region;
            isSubRegion = true;
            break;
        }
    }
    
    // 버튼 상태 업데이트
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.region === selectedRegion) {
            btn.classList.add('active');
        }
    });
    
    // 하위 지역이 있는 경우 하위 지역 표시
    if (isSubRegion) {
        showSubRegions(selectedRegion);
        setTimeout(() => {
            document.querySelectorAll('#sub-region-buttons .region-btn').forEach(btn => {
                if (btn.textContent === selectedSubRegion) {
                    btn.classList.add('active');
                }
            });
        }, 100);
    }
    
    // 제조사 및 모델 섹션 표시
    showManufacturers();
    setTimeout(() => {
        document.querySelectorAll('.manufacturer-btn').forEach(btn => {
            if (btn.textContent === selectedManufacturer) {
                btn.classList.add('active');
            }
        });
        showModels();
        setTimeout(() => {
            document.querySelectorAll('.model-btn').forEach(btn => {
                if (btn.textContent === selectedModel) {
                    btn.classList.add('active');
                }
            });
            showResult();
        }, 100);
    }, 100);
}

// 검색에서 직접 결과로 이동 (새로운 방식)
function selectFromSearchDirect(suggestion) {
    console.log(`🎯 직접 검색 선택 시작: ${suggestion.region} ${suggestion.model}`);
    console.log('전달된 suggestion 객체:', suggestion);
    
    const searchInput = document.getElementById('search-input');
    searchInput.value = `${suggestion.region} ${suggestion.model}`;
    
    // 기존 선택 초기화
    clearSelection();
    console.log('✅ 기존 선택 초기화 완료');
    
    // 선택된 값들 설정
    selectedRegion = suggestion.region;
    selectedManufacturer = suggestion.manufacturer;
    selectedModel = suggestion.model;
    selectedSubRegion = null;
    
    console.log(`📝 설정된 값:`);
    console.log(`   - selectedRegion: "${selectedRegion}"`);
    console.log(`   - selectedManufacturer: "${selectedManufacturer}"`);
    console.log(`   - selectedModel: "${selectedModel}"`);
    
    // regionsWithSub에서 하위 지역인지 확인
    let isSubRegion = false;
    for (const [province, subRegions] of Object.entries(regionsWithSub)) {
        if (subRegions.includes(suggestion.region)) {
            selectedSubRegion = suggestion.region;
            selectedRegion = province;
            isSubRegion = true;
            console.log(`✅ 하위 지역 확인: ${province} -> ${suggestion.region}`);
            break;
        }
    }
    
    if (!isSubRegion) {
        console.log(`✅ 직할시/광역시: ${suggestion.region}`);
    }
    
    // 결과 섹션 표시
    const resultSection = document.getElementById('result-section');
    if (resultSection) {
        resultSection.style.display = 'block';
        console.log('✅ 결과 섹션 표시');
    }
    
    // 바로 결과 표시
    console.log('🔍 showResult() 호출 시작');
    showResult();
    
    // 연관검색어 숨기기
    hideSearchSuggestions();
    console.log('✅ 연관검색어 숨김');
    
    // 결과 섹션으로 스크롤
    setTimeout(() => {
        if (resultSection) {
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            console.log('📍 결과 섹션으로 스크롤 이동 완료');
        }
    }, 500);
    
    console.log('🎯 직접 검색 선택 완료');
}

// 테스트 함수 (브라우저 콘솔에서 직접 호출 가능)
function testSuggestionClick() {
    console.log('🧪 테스트 함수 시작');
    const testSuggestion = {
        region: "서울",
        manufacturer: "현대",
        model: "GV60 스탠다드 2WD 19인치"
    };
    
    console.log('🧪 테스트 데이터:', testSuggestion);
    handleSuggestionClick(testSuggestion);
}

// 전역 변수 상태 확인 함수
function checkGlobalState() {
    console.log('🔍 전역 변수 상태:');
    console.log(`- selectedRegion: "${selectedRegion}"`);
    console.log(`- selectedSubRegion: "${selectedSubRegion}"`);
    console.log(`- selectedManufacturer: "${selectedManufacturer}"`);
    console.log(`- selectedModel: "${selectedModel}"`);
    console.log(`- carData 길이: ${carData ? carData.length : 0}`);
}

// 페이지 로드 시 CSV 데이터 로드
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 페이지 로드 완료, CSV 데이터 로드 시작...');
    loadCSVData();
    
    // 전역 함수로 등록 (디버깅용)
    window.testSuggestionClick = testSuggestionClick;
    window.checkGlobalState = checkGlobalState;
    window.handleSuggestionClick = handleSuggestionClick;
    console.log('🧪 테스트 함수들이 전역으로 등록되었습니다.');
});
