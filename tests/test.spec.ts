import { test, expect } from "@playwright/test"
import { LoginPage } from "../page/loginValidePage"
import { HomePage } from "../page/homePage"

let hp: HomePage
let lp: LoginPage

test("seConneceter", async ({ page }) => {
    lp = new LoginPage(page)
    hp = new HomePage(page)
    await page.goto("https://adjuge.thrundrz.fr/")
    await hp.clickSeconnecter()
    await lp.saisirEmail("membre2@adjuge.test")
    await lp.saisirPassword("Password123!")
    await lp.clickerSeconnecter()
    await expect (page).toHaveURL("https://adjuge.thrundrz.fr/")
    await expect (hp.getSeDeconnecterBtn()).toBeVisible()
})
