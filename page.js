/* Checkpoint Supply Co. — tiny page runtime.
   Each page keeps its layout in <template id="page-template"> and its behaviour in a
   `class Component extends DCLogic`. This file draws the template, fills in {{ holes }},
   repeats <sc-for> blocks, shows <sc-if> blocks, and wires up onclick / oninput handlers.
   No libraries, no build step: it works on GitHub Pages as-is. */
(function () {
  var component = null;
  var template = null;

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (patch) {
    var next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    this.state = Object.assign({}, this.state, next);
    render();
  };
  DCLogic.prototype.forceUpdate = function () { render(); };
  window.DCLogic = DCLogic;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var value = scope;
    for (var i = 0; i < parts.length; i++) {
      if (value == null) return undefined;
      value = value[parts[i]];
    }
    return value;
  }

  var HOLE = /\{\{([^}]+)\}\}/g;
  var WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;

  function fill(text, scope) {
    var whole = text.match(WHOLE);
    if (whole) return lookup(whole[1], scope);
    return text.replace(HOLE, function (_, p) {
      var v = lookup(p, scope);
      return v == null ? '' : String(v);
    });
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      out.appendChild(document.createTextNode(t.indexOf('{{') === -1 ? t : String(fill(t, scope) ?? '')));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;

    if (tag === 'sc-if') {
      if (fill(node.getAttribute('value') || '', scope)) {
        node.childNodes.forEach(function (c) { build(c, scope, out); });
      }
      return;
    }
    if (tag === 'sc-for') {
      var list = fill(node.getAttribute('list') || '', scope) || [];
      var as = node.getAttribute('as') || 'item';
      list.forEach(function (item, i) {
        var inner = Object.create(scope);
        inner[as] = item;
        inner.$index = i;
        node.childNodes.forEach(function (c) { build(c, inner, out); });
      });
      return;
    }

    var el = document.createElementNS(node.namespaceURI, node.localName);
    for (var a = 0; a < node.attributes.length; a++) {
      var attr = node.attributes[a];
      var name = attr.name;
      var raw = attr.value;
      if (name.indexOf('hint-') === 0) continue;
      if (/^on[a-z]+$/.test(name)) {
        var fn = fill(raw, scope);
        if (typeof fn === 'function') el.addEventListener(name.slice(2), fn);
        continue;
      }
      var val = raw.indexOf('{{') === -1 ? raw : fill(raw, scope);
      if (val === false || val == null) continue;
      el.setAttribute(name, val === true ? '' : String(val));
      if (name === 'value' && 'value' in el) el.value = String(val);
    }
    node.childNodes.forEach(function (c) { build(c, scope, el); });
    out.appendChild(el);
  }

  function render() {
    if (!component || !template) return;
    var values = component.renderVals ? component.renderVals() : {};
    var root = document.getElementById('page');
    var active = document.activeElement;
    var activeId = active && active.id;
    var caret = null;
    try { caret = activeId ? active.selectionStart : null; } catch (e) { caret = null; }
    var frag = document.createDocumentFragment();
    template.content.childNodes.forEach(function (c) { build(c, values, frag); });
    root.replaceChildren(frag);
    if (activeId) {
      var again = document.getElementById(activeId);
      if (again) {
        again.focus();
        try { if (caret != null) again.setSelectionRange(caret, caret); } catch (e) { /* not a text field */ }
      }
    }
  }

  window.mountPage = function (Component, props) {
    template = document.getElementById('page-template');
    component = new Component(props || {});
    render();
    if (component.componentDidMount) component.componentDidMount();
  };
})();
