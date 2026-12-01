import fs from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const { Workbook, SpreadsheetFile } = await import(process.env.KINGPIN_ARTIFACT_URL);
const data = JSON.parse(await fs.readFile(join(folder, "rows.json"), "utf8"));
const wb = Workbook.create();
const main = wb.worksheets.add("Từ vựng theo chương");
const index = wb.worksheets.add("Mục lục chương");

const colors = {
  ink: "#30291C", muted: "#675D49", darkGold: "#F2C041", gold: "#FFE18A",
  paleGold: "#FFF2C9", stripe: "#FBF9F4", white: "#FFFFFF",
  high: "#FFE5A2", highest: "#FFD27A",
};

const chapterRows = [];
const toc = [];
let previousChapter = null;
const mainRows = [
  ["American Kingpin · Sổ từ vựng", null, null, null, null, null, null],
  ["S / V · Cấp độ", "Từ / cấu trúc", "Tần suất", "Từ loại", "Meaning", "Độ quan trọng", "Chương"],
];
for (const entry of data) {
  const chapter = entry[6];
  if (chapter !== previousChapter) {
    mainRows.push(["▸ " + chapter, null, null, null, null, null, null]);
    chapterRows.push(mainRows.length);
    toc.push([chapter, 0, mainRows.length + 1]);
    previousChapter = chapter;
  }
  toc.at(-1)[1] += 1;
  mainRows.push(entry);
}

const indexRows = [
  ["Mục lục chương", null, null],
  ["Chương / phần", "Số mục", "Hàng bắt đầu"],
  ...toc,
];

function styleBand(sheet, address, fill, size, height) {
  const band = sheet.getRange(address);
  band.format.fill = fill;
  band.format.font = { name: "Calibri", size, bold: true, color: colors.ink };
  band.format.rowHeight = height;
  band.format.verticalAlignment = "center";
}

function setup(sheet, rows, lastCol, widths, titleMerge) {
  sheet.showGridLines = false;
  const range = sheet.getRange("A1:" + lastCol + rows.length);
  range.values = rows;
  range.format.fill = colors.white;
  range.format.font = { name: "Calibri", size: 11, color: colors.ink };
  range.format.verticalAlignment = "center";
  Object.entries(widths).forEach(([col, width]) => {
    sheet.getRange(col + "1:" + col + rows.length).format.columnWidthPx = width;
  });
  sheet.getRange(titleMerge).merge();
  styleBand(sheet, "A1:" + lastCol + "1", colors.darkGold, 17, 35);
  styleBand(sheet, "A2:" + lastCol + "2", colors.gold, 11, 25);
  sheet.freezePanes.freezeRows(2);
  sheet.tabColor = colors.darkGold;
}

setup(main, mainRows, "G", { A: 126, B: 237, C: 85, D: 120, E: 550, F: 117, G: 108 }, "A1:G1");
main.freezePanes.freezeColumns(2);
const last = mainRows.length;
main.getRange("A3:G" + last).format.rowHeight = 49;
main.getRange("B3:B" + last).format.wrapText = true;
main.getRange("E3:E" + last).format.wrapText = true;
main.getRange("C3:C" + last).setNumberFormat("0");
for (const col of ["A", "C", "F", "G"]) {
  main.getRange(col + "3:" + col + last).format.horizontalAlignment = "center";
}
main.getRange("A3:A" + last).format.font = { name: "Calibri", size: 11, color: colors.muted };
main.getRange("B3:B" + last).format.font = { name: "Calibri", size: 11, bold: true, color: colors.ink };
const chapterSet = new Set(chapterRows);
for (let row = 3; row <= last; row += 1) {
  if (chapterSet.has(row)) {
    main.getRange("A" + row + ":B" + row).merge();
    styleBand(main, "A" + row + ":G" + row, colors.paleGold, 11, 23);
    main.getRange("A" + row).format.horizontalAlignment = "left";
    continue;
  }
  const values = mainRows[row - 1];
  if (row % 2 === 0) {
    main.getRange("A" + row + ":G" + row).format.fill = colors.stripe;
  }
  if (values[4].split("\n").some((line) => line.length > 86)) {
    main.getRange("A" + row + ":G" + row).format.rowHeight = 61;
  }
  if (values[5] === "Rất cao" || values[5] === "Cao") {
    const importance = main.getRange("F" + row);
    importance.format.fill = values[5] === "Rất cao" ? colors.highest : colors.high;
    importance.format.font = { name: "Calibri", size: 11, bold: true, color: colors.ink };
  }
}

setup(index, indexRows, "C", { A: 190, B: 104, C: 142 }, "A1:C1");
const idxLast = indexRows.length;
index.getRange("A3:C" + idxLast).format.rowHeight = 22;
index.getRange("B3:C" + idxLast).format.horizontalAlignment = "center";
index.getRange("B3:C" + idxLast).setNumberFormat("0");
for (let row = 4; row <= idxLast; row += 2) {
  index.getRange("A" + row + ":C" + row).format.fill = colors.stripe;
}

const output = await SpreadsheetFile.exportXlsx(wb);
await output.save(join(folder, "American_Kingpin_So_Tu_Vung.xlsx"));
try {
  const preview = await wb.render({ sheetName: "Từ vựng theo chương", range: "A1:G10", format: "png", scale: 1 });
  await fs.writeFile(join(folder, "preview.png"), new Uint8Array(await preview.arrayBuffer()));
} catch (error) {
  console.log("Preview:", error.message);
}
console.log(JSON.stringify({ entries: data.length, chapters: toc.length, lastRow: last }));
