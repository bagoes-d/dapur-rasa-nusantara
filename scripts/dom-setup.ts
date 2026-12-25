/**
 * Persiapan lingkungan DOM (jsdom) sebelum aplikasi React dirender.
 * File ini WAJIB diimpor lebih dulu oleh skrip pengujian.
 */
import { JSDOM, VirtualConsole } from "jsdom";

// Sembunyikan error bawaan jsdom yang tidak berpengaruh (mis. window.scrollTo)
const virtualConsole = new VirtualConsole();
virtualConsole.on("jsdomError", () => {});
virtualConsole.on("error", (...args) => console.error("[JS ERROR]", ...args));

const dom = new JSDOM('<!doctype html><html lang="id"><body><div id="root"></div></body></html>', {
  url: "http://localhost/",
  pretendToBeVisual: true,
  virtualConsole,
});

const g = globalThis as Record<string, unknown>;

// Ekspos API DOM ke global agar React dapat berjalan di Node
function defineGlobal(key: string, value: unknown) {
  try {
    Object.defineProperty(g, key, {
      value,
      configurable: true,
      writable: true,
    });
  } catch {
    g[key] = value;
  }
}

defineGlobal("dom", dom);
defineGlobal("window", dom.window);
defineGlobal("document", dom.window.document);
defineGlobal("navigator", dom.window.navigator);
defineGlobal("location", dom.window.location);
defineGlobal("history", dom.window.history);
defineGlobal("getComputedStyle", dom.window.getComputedStyle.bind(dom.window));
defineGlobal("Event", dom.window.Event);
defineGlobal("KeyboardEvent", dom.window.KeyboardEvent);
defineGlobal("MouseEvent", dom.window.MouseEvent);
defineGlobal("HTMLInputElement", dom.window.HTMLInputElement);
defineGlobal("HTMLTextAreaElement", dom.window.HTMLTextAreaElement);
defineGlobal("HTMLElement", dom.window.HTMLElement);
defineGlobal("Element", dom.window.Element);
defineGlobal("Node", dom.window.Node);
(g as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom tidak memiliki scrollTo
(dom.window as unknown as { scrollTo: () => void }).scrollTo = () => {};

// Stub IntersectionObserver (dipakai komponen Reveal) agar animasi langsung dianggap terlihat
class IntersectionObserverStub {
  private callback: (entries: Array<{ isIntersecting: boolean; target: Element }>) => void;
  constructor(callback: IntersectionObserverStub["callback"]) {
    this.callback = callback;
  }
  observe(target: Element) {
    // dipanggil sinkron agar pembaruan state tetap berada di dalam act()
    this.callback([{ isIntersecting: true, target }]);
  }
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): unknown[] {
    return [];
  }
}
g.IntersectionObserver = IntersectionObserverStub;
(dom.window as unknown as Record<string, unknown>).IntersectionObserver = IntersectionObserverStub;

export default dom;
