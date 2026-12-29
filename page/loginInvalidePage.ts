import { Page } from "@playwright/test"

export class LoginPage {

    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    elements = {
        inputEmail: () => this.page.locator("#champ-email"),
        inputPassword: () => this.page.locator("#champ-password"),
        buttonClick: () => this.page.getByRole("button", { name: "Se connecter" }),
        getMsg: () => this.page.locator("[data-testid='message-erreur']")
       
    }

    async saisirEmail(e: string) {
        await this.elements.inputEmail().fill(e)
    }
    async saisirPassword(p: string) {
        await this.elements.inputPassword().fill(p)
    }
    async clickerSeconnecter() {
        await this.elements.buttonClick().click()
    }
    getMessageErreur(){
        return this.elements.getMsg()
    }
    
}