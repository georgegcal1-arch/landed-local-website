import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

const source = await readFile(new URL("../src/scripts/precall-video.ts", import.meta.url), "utf8");
const javascript = stripTypeScriptTypes(source).replace(/export\s*\{\s*\};?/, "");
function element(dataset = {}) {
  return {
    dataset, listeners: {}, hidden: false, complete: false,
    addEventListener(type, callback) { this.listeners[type] = callback; },
    click() { this.listeners.click?.(); },
    focus() { this.focused = true; },
  };
}
function setup(videoId = "qAN-nmc-kUE") {
  const thumbnail = element();
  const poster = element();
  const screen = { children: [], appendChild(child) { this.children.push(child); } };
  const chapter = element({ videoSeek: "113" });
  const laterChapter = element({ videoSeek: "239" });
  const block = {
    dataset: { videoId },
    querySelector(selector) {
      return { "[data-video-screen]": screen, "[data-video-play]": poster, "[data-video-thumbnail]": thumbnail }[selector];
    },
    querySelectorAll() { return [chapter, laterChapter]; },
  };
  const scripts = [];
  const calls = [];
  let options;
  const window = { location: { origin: "https://site.example" } };
  const document = {
    querySelectorAll: () => [block],
    createElement: (tag) => ({ ...element(), tag }),
    head: { appendChild: (script) => scripts.push(script) },
  };
  runInNewContext(javascript, { window, document, console, Promise });
  const ready = async () => {
    window.YT = { Player: function (target, config) { options = config; calls.push(["create", target]); } };
    window.onYouTubeIframeAPIReady();
    await Promise.resolve();
    options.events.onReady({ target: {
      seekTo: (...args) => calls.push(["seekTo", ...args]),
      playVideo: () => calls.push(["playVideo"]),
    } });
  };
  return { thumbnail, poster, screen, chapter, laterChapter, scripts, calls, ready };
}
const play = setup();
assert.equal(play.screen.children.length, 0, "no iframe before activation");
assert.equal(play.scripts.length, 0, "no third-party player API before activation");
play.thumbnail.listeners.error();
assert.equal(play.thumbnail.src, "https://i.ytimg.com/vi/qAN-nmc-kUE/hqdefault.jpg");
play.thumbnail.listeners.error();
assert.equal(play.thumbnail.hidden, true, "provider error graphic is not stretched across the page");
play.poster.click();
assert.equal(play.screen.children.length, 1);
assert.equal(play.poster.hidden, true);
const iframe = play.screen.children[0];
assert.equal(iframe.focused, true);
assert.match(iframe.src, /^https:\/\/www.youtube-nocookie.com\/embed\/qAN-nmc-kUE\?/);
assert.ok(iframe.src.includes("autoplay=1&start=0"));
await play.ready();
assert.deepEqual(play.calls.slice(1), [["seekTo", 0, true], ["playVideo"]]);
play.chapter.click();
assert.deepEqual(play.calls.slice(-2), [["seekTo", 113, true], ["playVideo"]]);
assert.equal(play.screen.children.length, 1, "chapter uses existing player");

const chapterFirst = setup();
chapterFirst.chapter.click();
assert.ok(chapterFirst.screen.children[0].src.includes("start=113"), "chapter starts at 1:53 before API is ready");
chapterFirst.laterChapter.click();
await chapterFirst.ready();
assert.deepEqual(chapterFirst.calls.slice(-2), [["seekTo", 239, true], ["playVideo"]], "latest pending chapter wins during load");
assert.equal(chapterFirst.screen.children.length, 1);
const missing = setup("");
assert.equal(missing.scripts.length, 0);
assert.equal(missing.poster.listeners.click, undefined, "empty video ID never attaches a player");
const component = await readFile(new URL("../src/components/PreCallVideo.astro", import.meta.url), "utf8");
assert.match(component, /videoId && \(/, "YouTube link and chapters require a video ID");
assert.ok(component.includes("Video coming soon"));
assert.ok(component.includes("object-fit: cover") && component.includes("aspect-ratio: 16 / 9"));
console.log("Pre-call video passed: no early player, thumbnail fallback, empty state, activated playback, chapter-first seek, ready-player seek and in-flight chapter changes.");
