import { test, expect } from "@playwright/test"
import { LoginPage } from "../page/loginInvalidePage"
import { HomePage } from "../page/homePage"

let hp: HomePage
let lp: LoginPage

test("login_invalide", async ({ page }) => {
    lp = new LoginPage(page)
    hp = new HomePage(page)
    await page.goto("https://adjuge.thrundrz.fr/")
    await hp.clickSeconnecter()
    await lp.saisirEmail("faux@adjuge.test")
    await lp.saisirPassword("Password123!")
    await lp.clickerSeconnecter()
    await expect (lp.getMessageErreur()).toBeVisible()
})
