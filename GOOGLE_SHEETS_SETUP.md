# Google Sheets & Drive 이미지 저장 설정 가이드

현재 이미지가 스프레드시트에 글자(Base64)로 저장되어 보이지 않는 문제를 해결하기 위한 가이드입니다.
이미지를 **구글 드라이브(Google Drive)** 폴더에 저장하고, 그 **링크(URL)**를 시트에 기록하도록 스크립트를 변경합니다.

## 1단계: 구글 드라이브 폴더 만들기

1. [Google Drive](https://drive.google.com)에 접속합니다.
2. 이미지를 저장할 **새 폴더**를 만듭니다 (예: `Make Music Uploads`).
3. 생성된 폴더를 더블 클릭하여 들어갑니다.
4. 주소창의 URL을 확인합니다.
   - `https://drive.google.com/drive/folders/1AbC-dEfGhIjK_LmNoPqRsTuVwXyZ1234`
   - 여기서 `folders/` 뒤에 있는 **ID 부분**(`1AbC-dEfGhIjK_LmNoPqRsTuVwXyZ1234`)을 복사해둡니다.

## 2단계: Apps Script 수정하기

1. **구글 스프레드시트**에서 `확장 프로그램` > `Apps Script`를 다시 엽니다.
2. 기존 코드를 모두 지우고, 아래의 **새로운 코드**로 교체합니다.
3. 코드 맨 윗부분의 `FOLDER_ID` 변수에 아까 복사한 **폴더 ID**를 넣으세요.

```javascript
/*
 * Make Music Form Handler (With Drive)
 * 이미지를 구글 드라이브에 저장하고 링크를 시트에 기록합니다.
 */

// 여기에 복사한 폴더 ID를 붙여넣으세요
const FOLDER_ID = "여기에_폴더_ID를_넣으세요"; 

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    var fileUrl = "";
    
    // 파일 처리: 드라이브에 저장
    if (data.file && data.file.data) {
      var folder = DriveApp.getFolderById(FOLDER_ID);
      var contentType = data.file.type || "application/octet-stream";
      var blob = Utilities.newBlob(Utilities.base64Decode(data.file.data), contentType, data.file.name);
      
      var file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); // 링크 공유 설정
      fileUrl = file.getUrl();
    }

    var rowData = [
      new Date(),
      data.name,
      data.brandName,
      data.phone,
      data.email,
      data.category,
      data.address,
      data.mood,
      data.refLink,
      data.file ? data.file.name : '',
      data.file ? data.file.type : '',
      fileUrl // 이제 여기에 파일 링크가 저장됩니다!
    ];

    sheet.appendRow(rowData);

    return ContentService.createTextService(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextService(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 3단계: 다시 배포하기 (중요!)

코드를 수정했으면 **반드시 새로 배포**해야 적용됩니다.

1. 우측 상단 `배포` -> `배포 관리` 클릭
2. 상단의 `수정(연필 아이콘)` 클릭
3. **버전**을 `새 버전`으로 선택
4. `배포` 클릭

**URL은 그대로 유지되므로, 웹사이트 코드는 수정할 필요가 없습니다.** 이제 다시 테스트해보세요!
