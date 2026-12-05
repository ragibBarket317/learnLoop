import { OUTLINE_LIMITS } from "../schemas";

export type ParsedModule = {
  title: string;
  lessons: string[];
};

type PlainLines = "lessons" | "modules";

type ParseOptions = {
  /** What lines become when the outline has no structure at all. Default: lessons. */
  plainLinesAre?: PlainLines;
};

type OutlineLine = {
  text: string;
  indent: number;
  /** True for the first line after one or more empty lines. */
  startsBlock: boolean;
};

const DIGIT = "[0-9০-৯]";

const MODULE_KEYWORD =
  "module|section|chapter|week|unit|milestone|মডিউল|অধ্যায়|অধ্যায়|সেকশন|সপ্তাহ|মাইলস্টোন";

/** "Module 1: Intro", "Section 02 - Basics", "মডিউল ১ঃ শুরু", "Week-3" */
const MODULE_KEYWORD_LINE = new RegExp(`^(${MODULE_KEYWORD})\\s*[-#:.]?\\s*${DIGIT}+`, "i");
const MODULE_KEYWORD_PREFIX = new RegExp(
  `^(${MODULE_KEYWORD})\\s*[-#:.]?\\s*${DIGIT}+\\s*[:.\\-–—)ঃ|]*\\s*`,
  "i",
);
const HEADING_MARK = /^#+\s*/;

/** "1", "01", "১" on their own line, used by course sites before a module title. */
const LONE_NUMBER = new RegExp(`^${DIGIT}+$`);

/** "1. Title" or "1) Title", a top level item in a numbered outline. */
const TOP_NUMBER = new RegExp(`^${DIGIT}+[.)]\\s+\\S`);
/** "1.1 Title" or "1.2.3. Title", a nested item in a numbered outline. */
const SUB_NUMBER = new RegExp(`^${DIGIT}+(\\.${DIGIT}+)+[.)]?\\s+\\S`);

const BULLET = /^[-*•●○▪►✓✔☐☑+]\s*/;
const LIST_MARKER = new RegExp(`^([-*•●○▪►✓✔☐☑+]|${DIGIT}+(\\.${DIGIT}+)*[.)]?)\\s+`);

/** Lines course sites add that are not lessons: "10 lessons", "5 lectures • 23min", "১০টি ভিডিও" */
const COUNT_LINE = new RegExp(
  `^${DIGIT}+\\s*(টি\\s*)?(lessons?|lectures?|videos?|classes?|topics?|items?|লেসন|ভিডিও|ক্লাস|টপিক)(\\s*[•·|,/-].*)?$`,
  "i",
);
/** "12:34", "1:02:03", "45 min", "1h 20m", "2 hours" */
const DURATION_LINE =
  /^((\d{1,2}:)?\d{1,2}:\d{2}|\d+\s*(h|hr|hrs|hours?)(\s*\d+\s*(m|min|mins|minutes?))?|\d+\s*(m|min|mins|minutes?))$/i;
const SYMBOL_ONLY = /^[\p{P}\p{S}\s]+$/u;

function isNoise(text: string) {
  return COUNT_LINE.test(text) || DURATION_LINE.test(text) || SYMBOL_ONLY.test(text);
}

function isExplicitModule(text: string) {
  return text.startsWith("#") || MODULE_KEYWORD_LINE.test(text);
}

function cleanModuleTitle(text: string) {
  const withoutHeading = text.replace(HEADING_MARK, "").trim();
  const withoutKeyword = withoutHeading.replace(MODULE_KEYWORD_PREFIX, "").trim();
  const withoutNumber = withoutKeyword.replace(LIST_MARKER, "").trim();

  return fitTitle(withoutNumber || withoutHeading);
}

function cleanLessonTitle(text: string) {
  return fitTitle(text.replace(LIST_MARKER, "").trim() || text);
}

/** Long lines (often descriptions copied with the outline) are cut so the course still saves. */
function fitTitle(title: string) {
  const max = OUTLINE_LIMITS.titleLength;
  return title.length <= max ? title : `${title.slice(0, max - 1).trimEnd()}…`;
}

function readLines(text: string): OutlineLine[] {
  const lines: OutlineLine[] = [];
  let afterBlank = false;

  for (const raw of text.replace(/\t/g, "    ").split(/\r?\n/)) {
    const trimmed = raw.trim();

    if (!trimmed) {
      afterBlank = true;
      continue;
    }

    if (isNoise(trimmed)) continue;

    lines.push({
      text: trimmed,
      indent: raw.length - raw.trimStart().length,
      startsBlock: afterBlank || lines.length === 0,
    });
    afterBlank = false;
  }

  return lines;
}

/**
 * Works out which lines are module titles. Clear markers ("# ...", "Module 1", a lone
 * number before the title) win; otherwise the shape of the outline decides: numbering
 * like 1 / 1.1, indentation, bullets, or blank lines between groups.
 */
function findModuleLines(lines: OutlineLine[], plainLinesAre: PlainLines): boolean[] {
  const hasExplicit = lines.some((line) => isExplicitModule(line.text) || LONE_NUMBER.test(line.text));

  if (hasExplicit) {
    // Handled in parseOutline, which also needs to treat the line after a lone number.
    return lines.map((line) => isExplicitModule(line.text));
  }

  const hasSub = lines.some((line) => SUB_NUMBER.test(line.text));
  const hasTop = lines.some((line) => TOP_NUMBER.test(line.text) && !SUB_NUMBER.test(line.text));
  if (hasSub && hasTop) {
    return lines.map((line) => TOP_NUMBER.test(line.text) && !SUB_NUMBER.test(line.text));
  }

  const minIndent = Math.min(...lines.map((line) => line.indent));
  const hasDeeper = lines.some((line) => line.indent > minIndent);
  if (hasDeeper) {
    return lines.map((line) => line.indent === minIndent);
  }

  const bulleted = lines.map((line) => BULLET.test(line.text));
  if (bulleted.some(Boolean) && bulleted.some((isBullet) => !isBullet)) {
    return bulleted.map((isBullet) => !isBullet);
  }

  const blocks = lines.filter((line) => line.startsBlock).length;
  if (blocks > 1) {
    return lines.map((line) => line.startsBlock);
  }

  return lines.map(() => plainLinesAre === "modules");
}

/**
 * Turns pasted outline text into modules and lessons.
 * Supports markdown headings, "Module 1: ..." / "Section 1" / "মডিউল ১" lines,
 * the "1 / title / 10 lessons" format used on course websites, numbered
 * outlines (1. / 1.1), indented lessons, bullets under plain titles and
 * blank-line separated groups.
 */
export function parseOutline(text: string, options: ParseOptions = {}): ParsedModule[] {
  const lines = readLines(text);
  if (lines.length === 0) return [];

  const moduleLines = findModuleLines(lines, options.plainLinesAre ?? "lessons");
  const modules: ParsedModule[] = [];
  let nextLineIsModule = false;

  lines.forEach((line, index) => {
    if (LONE_NUMBER.test(line.text)) {
      nextLineIsModule = true;
      return;
    }

    if (nextLineIsModule || moduleLines[index]) {
      modules.push({ title: cleanModuleTitle(line.text), lessons: [] });
      nextLineIsModule = false;
      return;
    }

    if (modules.length === 0) {
      modules.push({ title: "Module 1", lessons: [] });
    }

    modules[modules.length - 1].lessons.push(cleanLessonTitle(line.text));
  });

  return modules;
}
