import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadFinaleModule() {
  const finalePath = path.resolve(__dirname, "../src/features/finale.js");
  const source = fs
    .readFileSync(finalePath, "utf8")
    .replaceAll("export async function ", "async function ")
    .replaceAll("export function ", "function ");
  const context = {
    console,
    Date,
    Math,
    fetch: async () => ({ ok: false }),
    setInterval,
    clearInterval,
    window: {
      setInterval,
      clearInterval,
      requestAnimationFrame() {}
    },
    module: { exports: {} }
  };

  vm.createContext(context);
  new vm.Script(
    `${source}
module.exports = { buildFinaleModel, createNamedStars, renderFinale, loadSubmissionCount };`,
    { filename: finalePath }
  ).runInContext(context);

  return context.module.exports;
}

test("attending solo builds one named star and approved body copy", () => {
  const { buildFinaleModel, createNamedStars } = loadFinaleModule();
  const model = buildFinaleModel({ guestName: "Анна", attendanceBranch: "attending" });

  assert.equal(model.heading, "Новая звезда уже на нашем небе");
  assert.equal(
    model.body,
    "Спасибо, что откликнулись и будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам."
  );

  const stars = createNamedStars(model);
  assert.equal(stars.length, 1);
  assert.equal(stars[0].size, 1.36);
});

test("attending duo builds two named stars and approved duo body copy", () => {
  const { buildFinaleModel, createNamedStars } = loadFinaleModule();
  const model = buildFinaleModel({
    guestName: "Анна",
    companionName: "Иван",
    attendanceBranch: "attending"
  });

  assert.equal(
    model.body,
    "Анна и Иван, спасибо, что откликнулись и будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам двоим."
  );

  const stars = createNamedStars(model);
  assert.equal(stars.length, 2);
  assert.deepEqual(
    Array.from(stars, (star) => star.size),
    [1.24, 1.14]
  );
});

test("declined solo builds one named star and approved decline body copy", () => {
  const { buildFinaleModel, createNamedStars } = loadFinaleModule();
  const model = buildFinaleModel({ guestName: "Анна", attendanceBranch: "declined" });

  assert.equal(
    model.body,
    "Спасибо, что откликнулись. Даже если в этот день вы не рядом, ваше имя всё равно остаётся частью нашего неба."
  );

  const stars = createNamedStars(model);
  assert.equal(stars.length, 1);
});

test("declined duo builds two named stars and approved decline duo body copy", () => {
  const { buildFinaleModel, createNamedStars } = loadFinaleModule();
  const model = buildFinaleModel({
    guestName: "Анна",
    companionName: "Иван",
    attendanceBranch: "declined"
  });

  assert.equal(
    model.body,
    "Анна и Иван, спасибо, что откликнулись. Даже если в этот день вы не рядом, ваши имена всё равно остаются частью нашего неба."
  );

  const stars = createNamedStars(model);
  assert.equal(stars.length, 2);
});
