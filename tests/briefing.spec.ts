import { expect, test } from "@playwright/test";

test.beforeEach(async ({ context, page }) => {
  // Nada sai para o WhatsApp de verdade durante os testes.
  await context.route(/wa\.me|whatsapp\.com/, (route) =>
    route.fulfill({ body: "ok" }),
  );
  await page.goto("/");
});

test("não avança com campos obrigatórios vazios", async ({ page, context }) => {
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  await expect(page.getByLabel("Seu nome")).toBeFocused();
  expect(context.pages()).toHaveLength(1);
});

test("abre o WhatsApp com as respostas exatas", async ({ page, context }) => {
  await page.getByLabel("Seu nome").fill("Ana & João");
  await page.getByLabel("Nome ou ramo do negócio").fill("Padaria Sol");
  await page.getByText("Cardápio digital", { exact: true }).last().click();
  await page
    .getByLabel("O que o projeto precisa resolver?")
    .fill("Pedidos online\n100% pelo celular");
  await page.getByLabel("Para quando?").fill("março");

  const popup = context.waitForEvent("page");
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  const url = new URL((await popup).url());

  expect(url.origin + url.pathname).toBe("https://wa.me/5500000000000");
  expect(url.searchParams.get("text")).toBe(
    [
      "Olá! Meu nome é Ana & João e quero um orçamento.",
      "",
      "Negócio: Padaria Sol",
      "Projeto: Cardápio digital",
      "O que preciso: Pedidos online\n100% pelo celular",
      "Prazo desejado: março",
    ].join("\n"),
  );
  await expect(page.getByRole("status")).toContainText("outra aba");
});

test("envia só com os campos obrigatórios", async ({ page, context }) => {
  await page.getByLabel("Seu nome").fill("Ana");
  await page.getByLabel("Nome ou ramo do negócio").fill("Padaria");
  await page
    .locator("#contato")
    .getByText("Ainda não sei", { exact: true })
    .click();
  const popup = context.waitForEvent("page");
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  const url = new URL((await popup).url());
  expect(url.searchParams.get("text")).toBe(
    "Olá! Meu nome é Ana e quero um orçamento.\n\nNegócio: Padaria\nProjeto: Ainda não sei",
  );
});

test("se o WhatsApp não abrir, dá para abrir de novo ou copiar", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.evaluate(() => {
    window.open = () => null;
  });
  await page.getByLabel("Seu nome").fill("Ana");
  await page.getByLabel("Nome ou ramo do negócio").fill("Padaria");
  await page
    .locator("#contato")
    .getByText("Landing page", { exact: true })
    .click();
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();

  const again = page.getByRole("link", { name: "Abrir o WhatsApp" });
  await expect(again).toHaveAttribute("href", /5500000000000\?text=.*Padaria/);
  await page.getByRole("button", { name: "Copiar mensagem" }).click();
  await expect(page.getByRole("status")).toContainText("Mensagem copiada");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "Projeto: Landing page",
  );

  // Mudou uma resposta: a mensagem antiga sai de cena.
  await page.getByLabel("Seu nome").fill("Ana Maria");
  await expect(again).toBeHidden();
});

test("o botão de cada solução já marca o projeto", async ({ page }) => {
  // Sem rolagem animada: os cliques em sequência não disputam com ela.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const links = page.locator("#solucoes a");
  await expect(links).toHaveCount(8);
  for (const item of await page.locator("#solucoes li").all()) {
    const name = await item.getByRole("heading").innerText();
    await item.getByRole("link").click();
    await expect(page.getByRole("radio", { name })).toBeChecked();
  }
  await expect(page.locator("#contato")).toBeInViewport();
});

test("mede cliques no WhatsApp, início e envio do formulário", async ({
  page,
}) => {
  await page.evaluate(() => {
    const w = window as unknown as { events: unknown[]; gtag: unknown };
    w.events = [];
    w.gtag = (...args: unknown[]) => w.events.push(args.slice(1));
  });
  await page
    .getByRole("complementary", { name: "Atendimento" })
    .getByRole("link")
    .click();
  await page.getByLabel("Seu nome").fill("Ana");
  await page.getByLabel("Nome ou ramo do negócio").fill("Padaria");
  await page
    .locator("#contato")
    .getByText("Landing page", { exact: true })
    .click();
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  expect(
    await page.evaluate(
      () => (window as unknown as { events: unknown[] }).events,
    ),
  ).toEqual([
    ["clique_whatsapp", { posicao: "flutuante" }],
    ["inicio_formulario", undefined],
    ["abrir_whatsapp_formulario", { projeto: "Landing page" }],
  ]);
});

test("o atalho do WhatsApp abre a conversa e não cobre o formulário", async ({
  page,
}) => {
  const shortcut = page
    .getByRole("complementary", { name: "Atendimento" })
    .getByRole("link", { name: "WhatsApp" });
  await expect(shortcut).toBeVisible();
  await expect(shortcut).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/5500000000000\?text=Ol/,
  );
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await expect(shortcut).toBeHidden();
  await expect(
    page.getByRole("link", { name: "Chamar no WhatsApp" }),
  ).toBeVisible();
});
