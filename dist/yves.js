(function (root, factory) {
  if (typeof exports === "object" && typeof module !== "undefined") module.exports = factory()
  else if (typeof define === "function" && define.amd) define([], factory)
  else root.yves = factory()
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
var __yves = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/ms/index.js
  var require_ms = __commonJS({
    "node_modules/ms/index.js"(exports, module) {
      var s = 1e3;
      var m = s * 60;
      var h = m * 60;
      var d = h * 24;
      var w = d * 7;
      var y = d * 365.25;
      module.exports = function(val, options) {
        options = options || {};
        var type = typeof val;
        if (type === "string" && val.length > 0) {
          return parse(val);
        } else if (type === "number" && isFinite(val)) {
          return options.long ? fmtLong(val) : fmtShort(val);
        }
        throw new Error(
          "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
        );
      };
      function parse(str) {
        str = String(str);
        if (str.length > 100) {
          return;
        }
        var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
          str
        );
        if (!match) {
          return;
        }
        var n = parseFloat(match[1]);
        var type = (match[2] || "ms").toLowerCase();
        switch (type) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return n * y;
          case "weeks":
          case "week":
          case "w":
            return n * w;
          case "days":
          case "day":
          case "d":
            return n * d;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return n * h;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return n * m;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return n * s;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return n;
          default:
            return void 0;
        }
      }
      function fmtShort(ms) {
        var msAbs = Math.abs(ms);
        if (msAbs >= d) {
          return Math.round(ms / d) + "d";
        }
        if (msAbs >= h) {
          return Math.round(ms / h) + "h";
        }
        if (msAbs >= m) {
          return Math.round(ms / m) + "m";
        }
        if (msAbs >= s) {
          return Math.round(ms / s) + "s";
        }
        return ms + "ms";
      }
      function fmtLong(ms) {
        var msAbs = Math.abs(ms);
        if (msAbs >= d) {
          return plural(ms, msAbs, d, "day");
        }
        if (msAbs >= h) {
          return plural(ms, msAbs, h, "hour");
        }
        if (msAbs >= m) {
          return plural(ms, msAbs, m, "minute");
        }
        if (msAbs >= s) {
          return plural(ms, msAbs, s, "second");
        }
        return ms + " ms";
      }
      function plural(ms, msAbs, n, name) {
        var isPlural = msAbs >= n * 1.5;
        return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
      }
    }
  });

  // node_modules/debug/src/common.js
  var require_common = __commonJS({
    "node_modules/debug/src/common.js"(exports, module) {
      function setup(env) {
        createDebug.debug = createDebug;
        createDebug.default = createDebug;
        createDebug.coerce = coerce;
        createDebug.disable = disable;
        createDebug.enable = enable;
        createDebug.enabled = enabled;
        createDebug.humanize = require_ms();
        createDebug.destroy = destroy;
        Object.keys(env).forEach((key) => {
          createDebug[key] = env[key];
        });
        createDebug.names = [];
        createDebug.skips = [];
        createDebug.formatters = {};
        function selectColor(namespace) {
          let hash = 0;
          for (let i = 0; i < namespace.length; i++) {
            hash = (hash << 5) - hash + namespace.charCodeAt(i);
            hash |= 0;
          }
          return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
        }
        createDebug.selectColor = selectColor;
        function createDebug(namespace) {
          let prevTime;
          let enableOverride = null;
          let namespacesCache;
          let enabledCache;
          function debug2(...args) {
            if (!debug2.enabled) {
              return;
            }
            const self = debug2;
            const curr = Number(/* @__PURE__ */ new Date());
            const ms = curr - (prevTime || curr);
            self.diff = ms;
            self.prev = prevTime;
            self.curr = curr;
            prevTime = curr;
            args[0] = createDebug.coerce(args[0]);
            if (typeof args[0] !== "string") {
              args.unshift("%O");
            }
            let index = 0;
            args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
              if (match === "%%") {
                return "%";
              }
              index++;
              const formatter = createDebug.formatters[format];
              if (typeof formatter === "function") {
                const val = args[index];
                match = formatter.call(self, val);
                args.splice(index, 1);
                index--;
              }
              return match;
            });
            createDebug.formatArgs.call(self, args);
            const logFn = self.log || createDebug.log;
            logFn.apply(self, args);
          }
          debug2.namespace = namespace;
          debug2.useColors = createDebug.useColors();
          debug2.color = createDebug.selectColor(namespace);
          debug2.extend = extend;
          debug2.destroy = createDebug.destroy;
          Object.defineProperty(debug2, "enabled", {
            enumerable: true,
            configurable: false,
            get: () => {
              if (enableOverride !== null) {
                return enableOverride;
              }
              if (namespacesCache !== createDebug.namespaces) {
                namespacesCache = createDebug.namespaces;
                enabledCache = createDebug.enabled(namespace);
              }
              return enabledCache;
            },
            set: (v) => {
              enableOverride = v;
            }
          });
          if (typeof createDebug.init === "function") {
            createDebug.init(debug2);
          }
          return debug2;
        }
        function extend(namespace, delimiter) {
          const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
          newDebug.log = this.log;
          return newDebug;
        }
        function enable(namespaces) {
          createDebug.save(namespaces);
          createDebug.namespaces = namespaces;
          createDebug.names = [];
          createDebug.skips = [];
          const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
          for (const ns of split) {
            if (ns[0] === "-") {
              createDebug.skips.push(ns.slice(1));
            } else {
              createDebug.names.push(ns);
            }
          }
        }
        function matchesTemplate(search, template) {
          let searchIndex = 0;
          let templateIndex = 0;
          let starIndex = -1;
          let matchIndex = 0;
          while (searchIndex < search.length) {
            if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
              if (template[templateIndex] === "*") {
                starIndex = templateIndex;
                matchIndex = searchIndex;
                templateIndex++;
              } else {
                searchIndex++;
                templateIndex++;
              }
            } else if (starIndex !== -1) {
              templateIndex = starIndex + 1;
              matchIndex++;
              searchIndex = matchIndex;
            } else {
              return false;
            }
          }
          while (templateIndex < template.length && template[templateIndex] === "*") {
            templateIndex++;
          }
          return templateIndex === template.length;
        }
        function disable() {
          const namespaces = [
            ...createDebug.names,
            ...createDebug.skips.map((namespace) => "-" + namespace)
          ].join(",");
          createDebug.enable("");
          return namespaces;
        }
        function enabled(name) {
          for (const skip of createDebug.skips) {
            if (matchesTemplate(name, skip)) {
              return false;
            }
          }
          for (const ns of createDebug.names) {
            if (matchesTemplate(name, ns)) {
              return true;
            }
          }
          return false;
        }
        function coerce(val) {
          if (val instanceof Error) {
            return val.stack || val.message;
          }
          return val;
        }
        function destroy() {
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
        createDebug.enable(createDebug.load());
        return createDebug;
      }
      module.exports = setup;
    }
  });

  // node_modules/debug/src/browser.js
  var require_browser = __commonJS({
    "node_modules/debug/src/browser.js"(exports, module) {
      exports.formatArgs = formatArgs;
      exports.save = save;
      exports.load = load;
      exports.useColors = useColors;
      exports.storage = localstorage();
      exports.destroy = /* @__PURE__ */ (() => {
        let warned = false;
        return () => {
          if (!warned) {
            warned = true;
            console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
          }
        };
      })();
      exports.colors = [
        "#0000CC",
        "#0000FF",
        "#0033CC",
        "#0033FF",
        "#0066CC",
        "#0066FF",
        "#0099CC",
        "#0099FF",
        "#00CC00",
        "#00CC33",
        "#00CC66",
        "#00CC99",
        "#00CCCC",
        "#00CCFF",
        "#3300CC",
        "#3300FF",
        "#3333CC",
        "#3333FF",
        "#3366CC",
        "#3366FF",
        "#3399CC",
        "#3399FF",
        "#33CC00",
        "#33CC33",
        "#33CC66",
        "#33CC99",
        "#33CCCC",
        "#33CCFF",
        "#6600CC",
        "#6600FF",
        "#6633CC",
        "#6633FF",
        "#66CC00",
        "#66CC33",
        "#9900CC",
        "#9900FF",
        "#9933CC",
        "#9933FF",
        "#99CC00",
        "#99CC33",
        "#CC0000",
        "#CC0033",
        "#CC0066",
        "#CC0099",
        "#CC00CC",
        "#CC00FF",
        "#CC3300",
        "#CC3333",
        "#CC3366",
        "#CC3399",
        "#CC33CC",
        "#CC33FF",
        "#CC6600",
        "#CC6633",
        "#CC9900",
        "#CC9933",
        "#CCCC00",
        "#CCCC33",
        "#FF0000",
        "#FF0033",
        "#FF0066",
        "#FF0099",
        "#FF00CC",
        "#FF00FF",
        "#FF3300",
        "#FF3333",
        "#FF3366",
        "#FF3399",
        "#FF33CC",
        "#FF33FF",
        "#FF6600",
        "#FF6633",
        "#FF9900",
        "#FF9933",
        "#FFCC00",
        "#FFCC33"
      ];
      function useColors() {
        if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
          return true;
        }
        if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
          return false;
        }
        let m;
        return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
        typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
        // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
        typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
      }
      function formatArgs(args) {
        args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
        if (!this.useColors) {
          return;
        }
        const c = "color: " + this.color;
        args.splice(1, 0, c, "color: inherit");
        let index = 0;
        let lastC = 0;
        args[0].replace(/%[a-zA-Z%]/g, (match) => {
          if (match === "%%") {
            return;
          }
          index++;
          if (match === "%c") {
            lastC = index;
          }
        });
        args.splice(lastC, 0, c);
      }
      exports.log = console.debug || console.log || (() => {
      });
      function save(namespaces) {
        try {
          if (namespaces) {
            exports.storage.setItem("debug", namespaces);
          } else {
            exports.storage.removeItem("debug");
          }
        } catch (error) {
        }
      }
      function load() {
        let r;
        try {
          r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
        } catch (error) {
        }
        if (!r && typeof process !== "undefined" && "env" in process) {
          r = process.env.DEBUG;
        }
        return r;
      }
      function localstorage() {
        try {
          return localStorage;
        } catch (error) {
        }
      }
      module.exports = require_common()(exports);
      var { formatters } = module.exports;
      formatters.j = function(v) {
        try {
          return JSON.stringify(v);
        } catch (error) {
          return "[UnexpectedJSONParseError]: " + error.message;
        }
      };
    }
  });

  // lib/yves.mjs
  var yves_exports = {};
  __export(yves_exports, {
    default: () => yves_default
  });
  var import_debug = __toESM(require_browser(), 1);
  var ANSI_CODES = {
    bold: [1, 22],
    underline: [4, 24],
    inverse: [7, 27],
    cyan: [36, 39],
    magenta: [35, 39],
    blue: [34, 39],
    yellow: [33, 39],
    green: [32, 39],
    red: [31, 39],
    grey: [90, 39]
  };
  var HTML_STYLE_MAP = {
    bold: "font-weight:bold",
    underline: "text-decoration:underline"
  };
  var RESERVED_WORDS = /* @__PURE__ */ new Set([
    "abstract",
    "else",
    "instanceof",
    "switch",
    "boolean",
    "enum",
    "int",
    "synchronized",
    "break",
    "export",
    "interface",
    "this",
    "byte",
    "extends",
    "long",
    "throw",
    "case",
    "false",
    "native",
    "throws",
    "catch",
    "final",
    "new",
    "transient",
    "char",
    "finally",
    "null",
    "true",
    "class",
    "float",
    "package",
    "try",
    "const",
    "for",
    "private",
    "typeof",
    "continue",
    "function",
    "protected",
    "var",
    "debugger",
    "goto",
    "public",
    "void",
    "default",
    "if",
    "return",
    "volatile",
    "delete",
    "implements",
    "short",
    "while",
    "do",
    "import",
    "static",
    "with",
    "double",
    "in",
    "super"
  ]);
  var regexIdentifierName = /^[\p{ID_Start}$_][\p{ID_Continue}$\u200C\u200D]*$/u;
  var regexES3ReservedWord = /^(?:do|if|in|for|int|new|try|var|byte|case|char|else|enum|goto|long|null|this|true|void|with|break|catch|class|const|false|final|float|short|super|throw|while|delete|double|export|import|native|public|return|static|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
  var regexNumber = /^(?![+-])([0-9a-fA-FxX+\-.]+)$/;
  var regexOctalLiteral = /^0[0-7]+$/;
  var regexZeroWidth = /\u200c|\u200d/;
  function quoteKey(word) {
    const value = word;
    let valueAsNumber = Number(value);
    const valueAsUnescaped = value.replace(
      /\\u([a-fA-F0-9]{4})|\\u\{([0-9a-fA-F]+)\}/g,
      (_, $1, $2) => {
        const cp = parseInt($2 || $1, 16);
        return cp >= 55296 && cp <= 57343 ? "\0" : String.fromCodePoint(cp);
      }
    );
    const isIdentifier = regexIdentifierName.test(valueAsUnescaped);
    if (isIdentifier) {
      const needsQuotes = regexES3ReservedWord.test(valueAsUnescaped) || regexZeroWidth.test(valueAsUnescaped);
      if (needsQuotes) return `'${value}'`;
    } else if (regexNumber.test(value) && !isNaN(valueAsNumber)) {
      if (regexOctalLiteral.test(value)) valueAsNumber = parseInt(value, 8);
      return word;
    } else {
      return `'${value.replace(/['\\]/g, "\\$&")}'`;
    }
    if (RESERVED_WORDS.has(word)) return `'${word}'`;
    return word;
  }
  function htmlEscape(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function merge(...objs) {
    const target = {};
    for (const o of objs) {
      for (const k of Object.keys(o)) {
        if (k === "styles") {
          target.styles = o.styles ? { ...o.styles } : false;
        } else {
          target[k] = o[k];
        }
      }
    }
    return target;
  }
  var TYPE_TAGS = {
    Array: "array",
    String: "string",
    RegExp: "regexp",
    Number: "number",
    Boolean: "boolean",
    Date: "date",
    Map: "map",
    Set: "set",
    Error: "error"
  };
  var hasBuffer = typeof Buffer !== "undefined" && typeof Buffer.isBuffer === "function";
  function typeOf(value) {
    if (value === null) return "null";
    const t = typeof value;
    if (t !== "object") return t;
    if (Array.isArray(value)) return "array";
    if (hasBuffer && Buffer.isBuffer(value)) return "buffer";
    const tag = Object.prototype.toString.call(value).slice(8, -1);
    return TYPE_TAGS[tag] ?? "object";
  }
  function stringify(obj, options, ctx) {
    const stylize = (str, style) => yves.stylize(str, options?.styles?.[style], options);
    const index = ctx.stack.indexOf(obj);
    if (index !== -1) {
      return stylize(".".repeat(ctx.stack.length - index), "special");
    }
    ctx.stack.push(obj);
    const result = (() => {
      switch (typeOf(obj)) {
        case "string": {
          if (options?.templateStrings && !options?.json && /[\r\n\t\u0001-\u001F]/u.test(obj)) {
            const escaped = options?.html ? htmlEscape(obj.replace(/`/g, "\\`")) : obj.replace(/`/g, "\\`");
            return stylize("`" + escaped + "`", "string");
          }
          const quoted = obj.indexOf("'") === -1 && !options?.json ? `'${obj.replace(/'/g, "\\'")}'` : `"${obj.replace(/"/g, '\\"')}"`;
          return stylize(stringifyString(quoted, options), "string");
        }
        case "buffer":
          return stringifyBuffer(obj, options);
        case "regexp":
          return stylize(obj.toString(), "regexp");
        case "number":
          return stylize(`${obj}`, "number");
        case "bigint":
          return stylize(`${obj}n`, "number");
        case "function":
          return options?.stream ? stylize(options.functions ? obj.toString() : "Function", "other") : "[Function]";
        case "null":
          return stylize("null", "special");
        case "undefined":
          return stylize("undefined", "special");
        case "boolean":
          return stylize(`${obj}`, "bool");
        case "date":
          return stylize(isNaN(obj) ? "new Date(NaN)" : `new Date("${obj.toISOString()}")`, "date");
        case "symbol":
          return stylize(obj.toString(), "special");
        case "map":
          return `new Map(${stringifyArray(Array.from(obj), options, ctx.stack.length, ctx)})`;
        case "set":
          return `new Set(${stringifyArray(Array.from(obj), options, ctx.stack.length, ctx)})`;
        case "error": {
          const name = typeof obj.name === "string" && obj.name ? obj.name : "Error";
          return `new ${name}(${stringify(obj.message ?? "", options, ctx)})`;
        }
        case "array":
          return stringifyArray(obj, options, ctx.stack.length, ctx);
        case "object":
          return stringifyObject(obj, options, ctx.stack.length, ctx);
        default:
          return stylize(String(obj), "other");
      }
    })();
    ctx.stack.pop();
    return result;
  }
  function stringifyBuffer(obj, options) {
    const hex = Array.from(obj, (b) => b.toString(16).padStart(2, "0")).join(" ");
    return yves.stylize(`<Buffer ${hex}>`, options?.styles?.other, options);
  }
  function stringifyString(str, options) {
    let result = str;
    if (options?.escape) {
      result = result.replace(/\r/g, "\\r").replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/[\u0001-\u001F]/gu, (m) => `\\x${m.charCodeAt(0).toString(16).padStart(2, "0")}`);
      if (options?.html) result = htmlEscape(result);
    }
    if (options && Object.hasOwn(options, "maxStringLength") && options.maxStringLength >= 0) {
      if (result.length > options.maxStringLength) {
        const len = Math.max(0, options.maxStringLength - 3);
        result = result.slice(0, len) + "...";
      }
    }
    return result;
  }
  function stringifyArray(ary, options, level, ctx) {
    const pretty = options?.pretty && (ary.length > 4 || ary.some((o) => o !== null && typeof o === "object" && Object.keys(o).length > 0 || Array.isArray(o) && o.length > 0));
    const ws = pretty ? "\n" + " ".repeat(level * (options?.indent ?? 4)) : " ";
    const truncate = options && Object.hasOwn(options, "maxArrayLength") && options.maxArrayLength >= 0;
    const length = truncate ? Math.min(ary.length, options.maxArrayLength) : ary.length;
    const out = [];
    for (let i = 0; i < length; i++) {
      out.push(stringify(ary[i], options, ctx));
    }
    if (length < ary.length) out.push("<<truncated>>");
    if (out.length === 0) return "[]";
    const trailing = options?.json || !options?.trailingComma || !pretty ? "" : ",";
    const closing = pretty ? ws.slice(0, -1 * (options?.indent ?? 4)) : ws;
    return `[${ws}${out.join(`,${pretty ? ws : " "}`)}${trailing}${closing}]`;
  }
  function yvesInclude(key, includes) {
    if (!includes?.length) return true;
    return includes.some(
      (inc) => typeof inc === "string" ? key === inc : inc instanceof RegExp && inc.test(key)
    );
  }
  function yvesExclude(key, excludes) {
    if (!excludes?.length) return false;
    return excludes.some(
      (exc) => typeof exc === "string" ? key === exc : exc instanceof RegExp && exc.test(key)
    );
  }
  function yvesObfuscate(key, obfuscates) {
    if (!obfuscates?.length) return false;
    return obfuscates.some(
      (obf) => typeof obf === "string" ? key === obf : obf instanceof RegExp && obf.test(key)
    );
  }
  function stringifyObject(obj, options, level, ctx) {
    const keys = options?.showHidden ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
    if (options?.sorted) keys.sort((a, b) => a.localeCompare(b));
    else if (options?.sortKeys) keys.sort();
    const pretty = options?.pretty && (keys.length > (options?.singleLineMax ?? 2) || keys.some((k) => typeof obj[k] === "object"));
    const ws = pretty ? "\n" + " ".repeat(level * (options?.indent ?? 4)) : " ";
    const truncate = options && Object.hasOwn(options, "maxObjectKeys") && options.maxObjectKeys >= 0;
    const includeKeys = truncate ? keys.slice(0, options.maxObjectKeys) : keys;
    const out = [];
    for (const k of includeKeys) {
      if (level === 1 && options?.exclude?.includes(k)) continue;
      if (!Object.hasOwn(obj, k)) continue;
      if (yvesExclude(k, options?.excludes)) continue;
      if (!yvesInclude(k, options?.includes)) continue;
      if (obj[k] instanceof Function && options?.hideFunctions) continue;
      const keyStr = options?.json ? `"${k}"` : quoteKey(k);
      const styledKey = yves.stylize(keyStr, options?.styles?.key, options);
      const val = yvesObfuscate(k, options?.obfuscates) ? stringify("<<obfuscated>>", options, ctx) : stringify(obj[k], options, ctx);
      out.push(`${styledKey}: ${val}`);
    }
    if (includeKeys.length < keys.length) {
      out.push(yves.stylize("<<truncated>>", options?.styles?.key, options?.styles));
    }
    if (out.length === 0) return "{}";
    const trailing = options?.json || !options?.trailingComma || !pretty ? "" : ",";
    const closing = pretty ? ws.slice(0, -1 * (options?.indent ?? 4)) : ws;
    return `{${ws}${out.join(`,${pretty ? ws : " "}`)}${trailing}${closing}}`;
  }
  var yves = (...args) => {
    const results = args.map((a) => yves.inspector({ stream: null })(a));
    const log = yves._console?.log ?? console.log;
    log(results.join(" "));
  };
  var hasProcess = typeof process !== "undefined" && process !== null;
  var envFlagOff = (v) => /^(0|false|no|off)$/i.test(v);
  yves.supportsColors = () => {
    if (!hasProcess) return false;
    const env = process.env ?? {};
    if ("YVES_COLORS" in env) return !envFlagOff(env.YVES_COLORS);
    if (env.NO_COLOR) return false;
    if ("FORCE_COLOR" in env) return !envFlagOff(env.FORCE_COLOR);
    if (process.stdout && !process.stdout.isTTY) return false;
    if (process.platform === "win32") return true;
    if (env.TERM === "dumb") return false;
    if (/^screen|^xterm|^vt100|color|ansi|cygwin|linux/i.test(env.TERM ?? "")) return true;
    return false;
  };
  yves.defaults = {
    styles: {
      all: "cyan",
      label: "underline",
      other: "inverted",
      key: "bold",
      special: "grey",
      string: "green",
      number: "magenta",
      bool: "blue",
      regexp: "green"
    },
    pretty: true,
    indent: 4,
    hideFunctions: false,
    showHidden: false,
    sortKeys: false,
    stream: hasProcess ? process.stdout : null,
    maxLength: -1,
    colors: yves.supportsColors(),
    html: false,
    json: false,
    escape: true,
    functions: false,
    singleLineMax: 2,
    sorted: false,
    includes: null,
    excludes: null,
    obfuscates: null,
    trailingComma: true,
    templateStrings: true
  };
  yves.options = (opts) => {
    yves.defaults = { ...yves.defaults, ...opts };
  };
  yves.inspector = function(options) {
    const that = this;
    return (obj, label, opts) => {
      const myopts = merge(options ?? {}, opts ?? {});
      const result = that.inspect.call(that, obj, label, myopts);
      if (myopts.html && !myopts.stream) {
        const colorStyle = myopts?.styles?.all ? `color:${myopts.styles.all};` : "";
        return `<pre class="yves" style="padding:8px;background-color:black;color:white;overflow:auto;border-radius:6px;${colorStyle}">${result}</pre>`;
      }
      return result;
    };
  };
  yves.debugger = (namespace, options) => {
    if (!namespace && !options) return import_debug.default;
    if (!options) {
      const deb = (0, import_debug.default)(namespace);
      deb.log = (yves._console?.log ?? console.log).bind(console);
      return deb;
    }
    import_debug.default.formatters[namespace] = (y) => yves.inspector()(y, null, { ...options, stream: null });
  };
  if (!import_debug.default.formatters.y) {
    import_debug.default.formatters.y = (y) => yves.inspector()(y, null, { stream: null });
  }
  yves.debugger("y", { stream: null });
  yves.debugger("Y", { stream: null, sortKeys: true, hideFunctions: true, singleLineMax: 0 });
  yves._console = null;
  yves._console_namespace = "";
  yves.console = (namespace = "") => {
    if (namespace.length && !namespace.endsWith(":")) namespace += ":";
    yves._console_namespace = namespace;
    yves.debugLog = yves.debugger(`${namespace}console:log`);
    yves.debugInfo = yves.debugger(`${namespace}console:info`);
    yves.debugWarn = yves.debugger(`${namespace}console:warn`);
    yves.debugError = yves.debugger(`${namespace}console:error`);
    yves.debugDir = yves.debugger(`${namespace}console:dir`);
    yves.console_setup();
    yves.console_set();
  };
  yves.console_setup = () => {
    if (!yves._console) {
      yves._console = {
        log: console.log,
        info: console.info,
        warn: console.warn,
        error: console.error,
        dir: console.dir
      };
    }
  };
  yves.debugLog = null;
  yves.logLevel = 0;
  yves.log = (...args) => (yves.debugLog ?? yves._console?.log ?? console.log)(...args);
  yves.debugInfo = null;
  yves.info = (...args) => (yves.debugInfo ?? yves._console?.info ?? console.info)(...args);
  yves.debugWarn = null;
  yves.warn = (...args) => (yves.debugWarn ?? yves._console?.warn ?? console.warn)(...args);
  yves.debugError = null;
  yves.error = (...args) => (yves.debugError ?? yves._console?.error ?? console.error)(...args);
  yves.debugDir = null;
  yves.dir = (...args) => {
    const fn = yves.debugDir ?? yves._console?.dir ?? console.dir;
    fn("%y", ...args);
  };
  yves.console_set = () => {
    console.log = yves.log;
    console.info = yves.info;
    console.warn = yves.warn;
    console.error = yves.error;
    console.dir = yves.dir;
  };
  yves.console_unset = () => {
    if (yves._console) {
      if (yves._console.log) console.log = yves._console.log;
      if (yves._console.info) console.info = yves._console.info;
      if (yves._console.warn) console.warn = yves._console.warn;
      if (yves._console.error) console.error = yves._console.error;
      if (yves._console.dir) console.dir = yves._console.dir;
    }
  };
  yves.inspect = function(obj, label, options) {
    options = merge(this.defaults, options ?? {});
    const ctx = { stack: [] };
    return this.print(stringify(obj, options, ctx), label, options);
  };
  yves.print = (str, label, options) => {
    if (options && !options.html && str) {
      for (let c = 0, i = 0; i < str.length; i++) {
        if (str.charAt(i) === "\x1B") {
          i += 4;
        } else if (c === options.maxLength) {
          str = `${str.slice(0, i - 1)}\u2026`;
          break;
        } else {
          c++;
        }
      }
    }
    const styledLabel = label ? `${yves.stylize(label, options?.styles?.label, options)}: ` : "";
    const styledStr = yves.stylize(str, options?.styles?.all, options);
    const reset = options?.html ? "" : options?.colors ? "\x1B[0m" : "";
    if (options?.stream) {
      return options.stream.write(`${styledLabel}${styledStr}${reset}
`);
    }
    return `${styledLabel}${styledStr}${reset}`;
  };
  yves.stylize = (str, style, options) => {
    if (!options?.colors) return str;
    if (options.html) {
      if (!style) return str;
      const cssStyle = HTML_STYLE_MAP[style];
      return cssStyle ? `<span style="${cssStyle}">${str}</span>` : `<span style="color:${style}">${str}</span>`;
    }
    if (!style || !ANSI_CODES[style]) return str;
    const [open, close] = ANSI_CODES[style];
    const endCode = close === 39 && options?.styles?.all ? ANSI_CODES[options.styles.all][0] : close;
    return `\x1B[${open}m${str}\x1B[${endCode}m`;
  };
  yves.typeOf = typeOf;
  var yves_default = yves;
  return __toCommonJS(yves_exports);
})();
return __yves
});
