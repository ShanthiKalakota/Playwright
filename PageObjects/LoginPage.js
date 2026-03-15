class LoginPage{

constructor(page){

    this.page=page;

    this.signInbutton=page.locator("[value='Login']");
    this.userName=page.locator("#userEmail");
    this.password=page.locator("#userPassword")
}

async goTo(){
    await this.page.goto("https://rahulshettyacademy.com/client");
}

 async validLogin(userName,password){
    await this.userName.fill(userName);
    await this.password.fill(password);
     await this.signInbutton.click();
    // await this.page.waitForLoadState('networkidle');  
    // await Promise.all([
    //     this.page.waitForURL('**/dashboard/**'),
    //     this.signInbutton.click()
    // ]);  
    await this.page.locator(".card-body").first().waitFor();
    // await this.page.waitForURL('**/#/dashboard/**');
    // await this.page.waitForSelector(".card-body");
 }
}

module.exports=LoginPage;