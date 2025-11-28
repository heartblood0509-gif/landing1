/**
 * 구글 앱스 스크립트 - 랜딩페이지 폼 데이터 수신
 *
 * 설정 방법:
 * 1. 구글 시트(1sXOKTuw8Ukn8Seh-k4r1J0yzsDrfto750qfTa8Yy_ck) 열기
 * 2. 확장 프로그램 > Apps Script 클릭
 * 3. 아래 코드 전체 복사하여 붙여넣기
 * 4. 저장 (Ctrl+S)
 * 5. 배포 > 새 배포 클릭
 * 6. 유형: 웹 앱 선택
 * 7. 실행 주체: 나 (본인 계정)
 * 8. 액세스 권한: 모든 사용자
 * 9. 배포 클릭 → 승인 → URL 복사
 * 10. 복사한 URL을 index.html의 GOOGLE_SCRIPT_URL에 붙여넣기
 */

// 스프레드시트 ID
const SPREADSHEET_ID = '1sXOKTuw8Ukn8Seh-k4r1J0yzsDrfto750qfTa8Yy_ck';
const SHEET_NAME = '상담신청'; // 시트 이름 (없으면 자동 생성)

/**
 * GET 요청 처리 (테스트용)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: '폼 API가 정상 작동 중입니다.' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * POST 요청 처리 - 폼 데이터 수신
 */
function doPost(e) {
  try {
    // CORS 헤더 설정
    const output = ContentService.createTextOutput();
    output.setMimeType(ContentService.MimeType.JSON);

    // 요청 데이터 파싱
    let data;
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    } else {
      throw new Error('데이터가 없습니다.');
    }

    // 스프레드시트 열기
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    // 시트가 없으면 생성
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      // 헤더 추가
      const headers = ['타임스탬프', '이름', '이메일', '전화번호', '사업분야', '예산', '메시지'];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    // 데이터 추가
    const timestamp = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' });
    const rowData = [
      timestamp,
      data.name || '',
      data.email || '',
      data.phone || '',
      data.business || '',
      data.budget || '',
      data.message || ''
    ];

    sheet.appendRow(rowData);

    // 성공 응답
    return output.setContent(JSON.stringify({
      status: 'success',
      message: '상담 신청이 완료되었습니다.',
      timestamp: timestamp
    }));

  } catch (error) {
    // 에러 응답
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 테스트 함수 - 스크립트 편집기에서 실행하여 테스트
 */
function testPost() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: '테스트',
        email: 'test@example.com',
        phone: '010-1234-5678',
        business: '커머스',
        budget: '100~200만원',
        message: '테스트 메시지입니다.'
      })
    }
  };

  const result = doPost(testData);
  Logger.log(result.getContent());
}

/**
 * 초기 설정 함수 - 처음 한 번만 실행
 */
function initialSetup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // 헤더 설정
  const headers = ['타임스탬프', '이름', '이메일', '전화번호', '사업분야', '예산', '메시지'];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length)
    .setFontWeight('bold')
    .setBackground('#FF6B35')
    .setFontColor('#FFFFFF');
  sheet.setFrozenRows(1);

  // 열 너비 조정
  sheet.setColumnWidth(1, 160); // 타임스탬프
  sheet.setColumnWidth(2, 100); // 이름
  sheet.setColumnWidth(3, 200); // 이메일
  sheet.setColumnWidth(4, 130); // 전화번호
  sheet.setColumnWidth(5, 120); // 사업분야
  sheet.setColumnWidth(6, 120); // 예산
  sheet.setColumnWidth(7, 300); // 메시지

  Logger.log('초기 설정이 완료되었습니다.');
}
