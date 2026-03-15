const ExcelUtils = require('exceljs');
const {test,expect} = require('@playwright/test')

async function writeExcelTest(searchText,replaceText,change,filePath){
    
    const workbook = new ExcelUtils.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet("Sheet1");
    const output=await readExcel(worksheet,searchText);

    const cell=worksheet.getCell(output.row,output.column+change.colChange);
    cell.value=replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet,searchText){

    let output={row:-1, column:-1};
    worksheet.eachRow((row, rownumber) => {

    row.eachCell((cell, colNumber) => {
        if(cell.value===searchText){
            output.row=rownumber;
            output.column=colNumber;
           // console.log(`Row ${rowNumber}, Col ${colNumber}:`, cell.value);
        }
    })
    })
 return output;
}

//update Mango Price to 350. 
//writeExcelTest1("Mango",350,{rowChange:0,colChange:2},"C:\Users\suren\Downloads\exceldownloadTest2.xlsx");

test("Excel Test",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    const filePath="C:\\Users\\suren\\Downloads\\download.xlsx";
    const textSearch="Mango";
    const updatedvalue=350;
    const downloadPromise=page.waitForEvent("download");
    await page.getByRole('button',{name:'Download'}).click();
    await downloadPromise;
    await writeExcelTest(textSearch,updatedvalue,{rowChange:0,colChange:2},filePath);
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles(filePath);
    const textLocator=await page.getByText(textSearch);
    const desiredRow=await page.getByRole("row").filter({has:textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedvalue.toString());




})