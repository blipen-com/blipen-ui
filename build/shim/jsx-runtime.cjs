// JSX automático sobre window.React.createElement, lido na hora do uso. Os itens affectUI trazem o CSS num
// <style href precedence> (React 19): aqui ele vai uma vez para o <head>, em qualquer React.
var seen = new Set();
function HoistedStyle(props) {
  var key = props.href;
  if (typeof document !== "undefined" && !seen.has(key)) {
    seen.add(key);
    var el = document.createElement("style");
    el.setAttribute("data-aui", key);
    el.textContent = Array.isArray(props.children) ? props.children.join("") : String(props.children == null ? "" : props.children);
    document.head.appendChild(el);
  }
  return null;
}
function make(type, props, key, many) {
  var R = window.React;
  if (type === "style" && props && props.precedence && props.href) return R.createElement(HoistedStyle, { href: props.href, children: props.children });
  var rest = {}, children;
  for (var k in props) { if (k === "children") children = props[k]; else rest[k] = props[k]; }
  if (key !== undefined) rest.key = key;
  if (children === undefined) return R.createElement(type, rest);
  return many && Array.isArray(children) ? R.createElement.apply(R, [type, rest].concat(children)) : R.createElement(type, rest, children);
}
Object.defineProperty(exports, "Fragment", { enumerable: true, get: function () { return window.React.Fragment; } });
exports.jsx = function (t, p, k) { return make(t, p, k, false); };
exports.jsxs = function (t, p, k) { return make(t, p, k, true); };
exports.jsxDEV = function (t, p, k) { return make(t, p, k, Array.isArray(p && p.children)); };
