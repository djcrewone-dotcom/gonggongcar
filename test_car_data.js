const REAL_CAR_DATA = [
    // 서울 현대
    {region: '서울', manufacturer: '현대', model: 'GV60 스탠다드 2WD 19인치', nationalSubsidy: 287, localSubsidy: 28.8, totalSubsidy: 315.8},
    {region: '서울', manufacturer: '현대', model: '아이오닉6 롱레인지 2WD 18인치', nationalSubsidy: 686, localSubsidy: 58.8, totalSubsidy: 744.8},
    
    // 부산 현대
    {region: '부산', manufacturer: '현대', model: 'GV60 스탠다드 2WD 19인치', nationalSubsidy: 287, localSubsidy: 163, totalSubsidy: 450},
    {region: '부산', manufacturer: '현대', model: '아이오닉6 롱레인지 2WD 18인치', nationalSubsidy: 686, localSubsidy: 348, totalSubsidy: 1034},
    
    // 서울 기아
    {region: '서울', manufacturer: '기아', model: 'EV9 롱레인지 2WD 19인치', nationalSubsidy: 275, localSubsidy: 27.6, totalSubsidy: 302.6},
    {region: '서울', manufacturer: '기아', model: 'The all-new Kia Niro EV', nationalSubsidy: 590, localSubsidy: 51.6, totalSubsidy: 641.6},
    
    // 부산 기아
    {region: '부산', manufacturer: '기아', model: 'EV9 롱레인지 2WD 19인치', nationalSubsidy: 275, localSubsidy: 159, totalSubsidy: 434},
    {region: '부산', manufacturer: '기아', model: 'The all-new Kia Niro EV', nationalSubsidy: 590, localSubsidy: 303, totalSubsidy: 893},
    
    // 서울 테슬라
    {region: '서울', manufacturer: '테슬라', model: 'Model 3 Long Range', nationalSubsidy: 400, localSubsidy: 40, totalSubsidy: 440},
    {region: '서울', manufacturer: '테슬라', model: 'Model Y Long Range', nationalSubsidy: 350, localSubsidy: 35, totalSubsidy: 385},
    
    // 부산 테슬라
    {region: '부산', manufacturer: '테슬라', model: 'Model 3 Long Range', nationalSubsidy: 400, localSubsidy: 200, totalSubsidy: 600},
    {region: '부산', manufacturer: '테슬라', model: 'Model Y Long Range', nationalSubsidy: 350, localSubsidy: 175, totalSubsidy: 525},
    
    // 서울 BMW
    {region: '서울', manufacturer: 'BMW', model: 'i4 eDrive40', nationalSubsidy: 300, localSubsidy: 30, totalSubsidy: 330},
    {region: '서울', manufacturer: 'BMW', model: 'iX1 xDrive30', nationalSubsidy: 320, localSubsidy: 32, totalSubsidy: 352},
    
    // 부산 BMW
    {region: '부산', manufacturer: 'BMW', model: 'i4 eDrive40', nationalSubsidy: 300, localSubsidy: 150, totalSubsidy: 450},
    {region: '부산', manufacturer: 'BMW', model: 'iX1 xDrive30', nationalSubsidy: 320, localSubsidy: 160, totalSubsidy: 480},
    
    // 서울 벤츠
    {region: '서울', manufacturer: '벤츠', model: 'EQA250(Facelift)', nationalSubsidy: 380, localSubsidy: 38, totalSubsidy: 418},
    {region: '서울', manufacturer: '벤츠', model: 'EQB300 4MATIC(Facelift)(5인승)', nationalSubsidy: 350, localSubsidy: 35, totalSubsidy: 385},
    
    // 부산 벤츠
    {region: '부산', manufacturer: '벤츠', model: 'EQA250(Facelift)', nationalSubsidy: 380, localSubsidy: 190, totalSubsidy: 570},
    {region: '부산', manufacturer: '벤츠', model: 'EQB300 4MATIC(Facelift)(5인승)', nationalSubsidy: 350, localSubsidy: 175, totalSubsidy: 525},
    
    // 서울 폭스바겐
    {region: '서울', manufacturer: '폭스바겐', model: '폭스바겐 ID.4 Pro', nationalSubsidy: 360, localSubsidy: 36, totalSubsidy: 396},
    {region: '서울', manufacturer: '폭스바겐', model: '아우디 Q4 45 e-tron', nationalSubsidy: 320, localSubsidy: 32, totalSubsidy: 352},
    
    // 부산 폭스바겐
    {region: '부산', manufacturer: '폭스바겐', model: '폭스바겐 ID.4 Pro', nationalSubsidy: 360, localSubsidy: 180, totalSubsidy: 540},
    {region: '부산', manufacturer: '폭스바겐', model: '아우디 Q4 45 e-tron', nationalSubsidy: 320, localSubsidy: 160, totalSubsidy: 480},
    
    // 서울 KG
    {region: '서울', manufacturer: 'KG', model: '토레스 EVX 2WD 18인치', nationalSubsidy: 400, localSubsidy: 40, totalSubsidy: 440},
    {region: '서울', manufacturer: 'KG', model: '코란도 EV 2WD', nationalSubsidy: 450, localSubsidy: 45, totalSubsidy: 495},
    
    // 부산 KG
    {region: '부산', manufacturer: 'KG', model: '토레스 EVX 2WD 18인치', nationalSubsidy: 400, localSubsidy: 200, totalSubsidy: 600},
    {region: '부산', manufacturer: 'KG', model: '코란도 EV 2WD', nationalSubsidy: 450, localSubsidy: 225, totalSubsidy: 675},
    
    // 서울 폴스타
    {region: '서울', manufacturer: '폴스타', model: 'Polestar 4 Long Range Single Motor', nationalSubsidy: 340, localSubsidy: 34, totalSubsidy: 374},
    
    // 부산 폴스타
    {region: '부산', manufacturer: '폴스타', model: 'Polestar 4 Long Range Single Motor', nationalSubsidy: 340, localSubsidy: 170, totalSubsidy: 510},
    
    // 서울 볼보
    {region: '서울', manufacturer: '볼보', model: '볼보 EX30 Single Motor ER', nationalSubsidy: 380, localSubsidy: 38, totalSubsidy: 418},
    
    // 부산 볼보
    {region: '부산', manufacturer: '볼보', model: '볼보 EX30 Single Motor ER', nationalSubsidy: 380, localSubsidy: 190, totalSubsidy: 570},
    
    // 서울 BYD
    {region: '서울', manufacturer: 'BYD', model: 'BYD ATTO 3', nationalSubsidy: 420, localSubsidy: 42, totalSubsidy: 462},
    
    // 부산 BYD
    {region: '부산', manufacturer: 'BYD', model: 'BYD ATTO 3', nationalSubsidy: 420, localSubsidy: 210, totalSubsidy: 630}
];
