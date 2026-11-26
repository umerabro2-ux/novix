const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(tag = 'div') {
    this.tag = tag; this.children = []; this.listeners = {}; this.dataset = {}; this.attributes = {};
    this.className = ''; this.textContent = ''; this.value = ''; this.hidden = false;
    this.classList = {
      add: () => {},
      toggle: () => {},
      remove: () => {}
    };
  }
  addEventListener(name, fn) { this.listeners[name] = fn; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children = [...items]; }
  setAttribute(name, value) { this.attributes[name] = value; }
  querySelectorAll() { return this.children; }
  querySelector(selector) { return this.children.find((item) => item.tag === selector) || new Element(selector); }
  scrollIntoView() {}
  focus() {}
}

const ids = ['#tool-directory','#tool-search','#category-filters','#tool-match-count','#no-tools','#tool-workbench','#tool-form','#tool-results','#active-tool-name','#active-tool-description','#tool-topic','#tool-audience','#tool-platform','#tool-context','label[for="tool-context"]','#close-tool'];
const elements = Object.fromEntries(ids.map((id) => [id, new Element(id.startsWith('label') ? 'label' : 'div')]));
elements['#tool-search'].value = '';
elements['#tool-topic'].value = '';
elements['#tool-audience'].value = 'new creators';
elements['#tool-platform'].value = 'Instagram';
elements['#tool-context'].value = '';
elements['#tool-workbench'].hidden = true;
elements['#tool-form'].elements = {
  topic: elements['#tool-topic'], audience: elements['#tool-audience'],
  platform: elements['#tool-platform'], context: elements['#tool-context']
};

const window = { setTimeout: (fn) => fn() };
const document = {
  querySelector: (selector) => elements[selector] || null,
  createElement: (tag) => new Element(tag),
  addEventListener() {}
};
const context = vm.createContext({ window, document, console, Math, Set, Array, String });
vm.runInContext(fs.readFileSync('assets/js/catalog.js','utf8'), context);
vm.runInContext(fs.readFileSync('assets/js/toolbox.js','utf8'), context);

const catalog = window.NOVIX_TOOLS;
assert.equal(catalog.length, 100, 'catalog contains exactly 100 tools');
assert.equal(new Set(catalog.map((tool) => tool.id)).size, 100, 'all tool IDs are unique');
assert.equal(new Set(catalog.map((tool) => tool.category)).size, 10, 'catalog contains 10 categories');
assert.equal(elements['#tool-directory'].children.length, 100, 'all tools render into the directory');

for (const [index, card] of elements['#tool-directory'].children.entries()) {
  card.listeners.click({ preventDefault() {} });
  elements['#tool-topic'].value = `Topic ${index + 1} gardening basics`;
  elements['#tool-form'].listeners.submit({ preventDefault() {} });
  const drafts = elements['#tool-results'].children.slice(1);
  assert.ok(drafts.length > 0, `${catalog[index].name} creates at least one draft`);
  assert.ok(drafts.every((draft) => draft.children.some((child) => child.textContent.trim().length > 0)), `${catalog[index].name} outputs readable text`);
  assert.ok(drafts.every((draft) => !draft.children.some((child) => /\{T\}|\$\{T\}/.test(child.textContent))), `${catalog[index].name} has no unreplaced template markers`);
}

const tagFilter = elements['#category-filters'].children.find((button) => button.textContent === 'Hashtags & Discovery');
tagFilter.listeners.click();
assert.equal(elements['#tool-directory'].children.length, 10, 'category filter shows its 10 matching tools');
elements['#tool-search'].value = 'not a real creator task';
elements['#tool-search'].listeners.input();
assert.equal(elements['#tool-directory'].children.length, 0, 'search can return no matches cleanly');
assert.equal(elements['#no-tools'].hidden, false, 'empty-search guidance appears');
elements['#tool-search'].value = '';
elements['#category-filters'].children.find((button) => button.textContent === 'All tools').listeners.click();
assert.equal(elements['#tool-directory'].children.length, 100, 'all-tools filter restores the full directory');

console.log('Passed: 100 unique tools render and each creates readable drafts.');
