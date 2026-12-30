import { expect, test } from "@playwright/test";
import { solutions } from "../src/content/home";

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
  await page.getByLabel("Nome ou ramo do negócio").fill("Padaria Sol 100%");
  await page.getByText("Cardápio digital", { exact: true }).last().click();

  const popup = context.waitForEvent("page");
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  const url = new URL((await popup).url());

  expect(url.origin + url.pathname).toBe("https://wa.me/5500000000000");
  expect(url.searchParams.get("text")).toBe(
    [
      "Olá! Meu nome é Ana & João e quero um orçamento.",
      "",
      "Negócio: Padaria Sol 100%",
      "Projeto: Cardápio digital",
    ].join("\n"),
  );
  await expect(page.getByRole("status")).toContainText("outra aba");
});

test("quem não sabe o que precisa também consegue enviar", async ({
  page,
  context,
}) => {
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
    .getByText("Página para anúncios e Instagram", { exact: true })
    .click();
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();

  const again = page.getByRole("link", { name: "Abrir o WhatsApp" });
  await expect(again).toHaveAttribute("href", /5500000000000\?text=.*Padaria/);
  await page.getByRole("button", { name: "Copiar mensagem" }).click();
  await expect(page.getByRole("status")).toContainText("Mensagem copiada");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "Projeto: Página para anúncios e Instagram",
  );

  // Mudou uma resposta: a mensagem antiga sai de cena.
  await page.getByLabel("Seu nome").fill("Ana Maria");
  await expect(again).toBeHidden();
});

test("o link de cada solução abre o WhatsApp citando o serviço", async ({
  page,
  context,
}) => {
  await page.evaluate(() => {
    const w = window as unknown as { events: unknown[]; gtag: unknown };
    w.events = [];
    w.gtag = (...args: unknown[]) => w.events.push(args.slice(1));
  });
  await expect(page.locator("#solucoes a")).toHaveCount(solutions.length);
  for (const { name, cta } of solutions) {
    const popup = context.waitForEvent("page");
    await page.locator("#solucoes").getByRole("link", { name: cta }).click();
    const opened = await popup;
    const url = new URL(opened.url());
    expect(url.origin + url.pathname).toBe("https://wa.me/5500000000000");
    expect(url.searchParams.get("text")).toBe(
      `Olá! Vim pelo site da Veltrix e quero pedir um orçamento.\nServiço: ${name}`,
    );
    await opened.close();
  }
  expect(
    await page.evaluate(
      () => (window as unknown as { events: unknown[] }).events,
    ),
  ).toEqual(
    solutions.flatMap(({ name }) => [
      ["clique_whatsapp", { posicao: "solucoes" }],
      ["clique_servico", { projeto: name }],
    ]),
  );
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
    .getByText("Página para anúncios e Instagram", { exact: true })
    .click();
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  expect(
    await page.evaluate(
      () => (window as unknown as { events: unknown[] }).events,
    ),
  ).toEqual([
    ["clique_whatsapp", { posicao: "flutuante" }],
    ["inicio_formulario", undefined],
    [
      "abrir_whatsapp_formulario",
      { projeto: "Página para anúncios e Instagram" },
    ],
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

test("os botões de orçamento abrem o WhatsApp com a mensagem pronta", async ({
  page,
  context,
  isMobile,
}) => {
  await page.evaluate(() => {
    const w = window as unknown as { events: unknown[]; gtag: unknown };
    w.events = [];
    w.gtag = (...args: unknown[]) => w.events.push(args.slice(1));
  });
  const header = page.getByRole("banner");
  const buttons = [
    { area: page.locator("#inicio"), placement: "topo" },
    { area: page.locator("#processo"), placement: "processo" },
    { area: header, placement: isMobile ? "menu" : "cabecalho" },
  ];
  for (const { area, placement } of buttons) {
    if (placement === "menu")
      await page.getByRole("button", { name: "Abrir menu" }).click();
    const link = area.getByRole("link", { name: /^Pedir orçamento/ });
    if (placement !== "menu") await expect(link).toHaveCSS("font-size", "16px");
    const popup = context.waitForEvent("page");
    await link.click();
    const url = new URL((await popup).url());
    expect(url.origin + url.pathname).toBe("https://wa.me/5500000000000");
    expect(url.searchParams.get("text")).toBe(
      "Olá! Vim pelo site da Veltrix e quero pedir um orçamento.",
    );
  }
  if (isMobile) await expect(page.locator("#menu-celular")).toBeHidden();
  expect(
    await page.evaluate(
      () => (window as unknown as { events: unknown[] }).events,
    ),
  ).toEqual(
    buttons.map(({ placement }) => ["clique_whatsapp", { posicao: placement }]),
  );
});
