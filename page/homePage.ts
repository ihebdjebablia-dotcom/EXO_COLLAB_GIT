import { Page } from "@playwright/test";
export class HomePage {
  readonly page: Page;

  constructor(p: Page) {
    this.page = p
  }

  elements = {
    clickButton: () => this.page.locator("#lien-connexion"),
    buttonDeconexion: () => this.page.locator("#bouton-deconnexion")
  }

  async clickSeconnecter() {
    await this.elements.clickButton().click()
  }
  getSeDeconnecterBtn() {
    return this.elements.buttonDeconexion()
  }

} 
