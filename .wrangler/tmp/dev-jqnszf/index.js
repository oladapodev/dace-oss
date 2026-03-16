var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn2, res) => function __init() {
  return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn2 = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn2, { __unenv__: true });
}
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
var init_utils = __esm({
  "node_modules/unenv/dist/runtime/_internal/utils.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    __name(createNotImplementedError, "createNotImplementedError");
    __name(notImplemented, "notImplemented");
    __name(notImplementedClass, "notImplementedClass");
  }
});

// node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin, _performanceNow, nodeTiming, PerformanceEntry, PerformanceMark, PerformanceMeasure, PerformanceResourceTiming, PerformanceObserverEntryList, Performance, PerformanceObserver, performance;
var init_performance = __esm({
  "node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
    _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
    nodeTiming = {
      name: "node",
      entryType: "node",
      startTime: 0,
      duration: 0,
      nodeStart: 0,
      v8Start: 0,
      bootstrapComplete: 0,
      environment: 0,
      loopStart: 0,
      loopExit: 0,
      idleTime: 0,
      uvMetricsInfo: {
        loopCount: 0,
        events: 0,
        eventsWaiting: 0
      },
      detail: void 0,
      toJSON() {
        return this;
      }
    };
    PerformanceEntry = class {
      static {
        __name(this, "PerformanceEntry");
      }
      __unenv__ = true;
      detail;
      entryType = "event";
      name;
      startTime;
      constructor(name, options) {
        this.name = name;
        this.startTime = options?.startTime || _performanceNow();
        this.detail = options?.detail;
      }
      get duration() {
        return _performanceNow() - this.startTime;
      }
      toJSON() {
        return {
          name: this.name,
          entryType: this.entryType,
          startTime: this.startTime,
          duration: this.duration,
          detail: this.detail
        };
      }
    };
    PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
      static {
        __name(this, "PerformanceMark");
      }
      entryType = "mark";
      constructor() {
        super(...arguments);
      }
      get duration() {
        return 0;
      }
    };
    PerformanceMeasure = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceMeasure");
      }
      entryType = "measure";
    };
    PerformanceResourceTiming = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceResourceTiming");
      }
      entryType = "resource";
      serverTiming = [];
      connectEnd = 0;
      connectStart = 0;
      decodedBodySize = 0;
      domainLookupEnd = 0;
      domainLookupStart = 0;
      encodedBodySize = 0;
      fetchStart = 0;
      initiatorType = "";
      name = "";
      nextHopProtocol = "";
      redirectEnd = 0;
      redirectStart = 0;
      requestStart = 0;
      responseEnd = 0;
      responseStart = 0;
      secureConnectionStart = 0;
      startTime = 0;
      transferSize = 0;
      workerStart = 0;
      responseStatus = 0;
    };
    PerformanceObserverEntryList = class {
      static {
        __name(this, "PerformanceObserverEntryList");
      }
      __unenv__ = true;
      getEntries() {
        return [];
      }
      getEntriesByName(_name, _type) {
        return [];
      }
      getEntriesByType(type) {
        return [];
      }
    };
    Performance = class {
      static {
        __name(this, "Performance");
      }
      __unenv__ = true;
      timeOrigin = _timeOrigin;
      eventCounts = /* @__PURE__ */ new Map();
      _entries = [];
      _resourceTimingBufferSize = 0;
      navigation = void 0;
      timing = void 0;
      timerify(_fn, _options) {
        throw createNotImplementedError("Performance.timerify");
      }
      get nodeTiming() {
        return nodeTiming;
      }
      eventLoopUtilization() {
        return {};
      }
      markResourceTiming() {
        return new PerformanceResourceTiming("");
      }
      onresourcetimingbufferfull = null;
      now() {
        if (this.timeOrigin === _timeOrigin) {
          return _performanceNow();
        }
        return Date.now() - this.timeOrigin;
      }
      clearMarks(markName) {
        this._entries = markName ? this._entries.filter((e5) => e5.name !== markName) : this._entries.filter((e5) => e5.entryType !== "mark");
      }
      clearMeasures(measureName) {
        this._entries = measureName ? this._entries.filter((e5) => e5.name !== measureName) : this._entries.filter((e5) => e5.entryType !== "measure");
      }
      clearResourceTimings() {
        this._entries = this._entries.filter((e5) => e5.entryType !== "resource" || e5.entryType !== "navigation");
      }
      getEntries() {
        return this._entries;
      }
      getEntriesByName(name, type) {
        return this._entries.filter((e5) => e5.name === name && (!type || e5.entryType === type));
      }
      getEntriesByType(type) {
        return this._entries.filter((e5) => e5.entryType === type);
      }
      mark(name, options) {
        const entry = new PerformanceMark(name, options);
        this._entries.push(entry);
        return entry;
      }
      measure(measureName, startOrMeasureOptions, endMark) {
        let start;
        let end;
        if (typeof startOrMeasureOptions === "string") {
          start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
          end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
        } else {
          start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
          end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
        }
        const entry = new PerformanceMeasure(measureName, {
          startTime: start,
          detail: {
            start,
            end
          }
        });
        this._entries.push(entry);
        return entry;
      }
      setResourceTimingBufferSize(maxSize) {
        this._resourceTimingBufferSize = maxSize;
      }
      addEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.addEventListener");
      }
      removeEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.removeEventListener");
      }
      dispatchEvent(event) {
        throw createNotImplementedError("Performance.dispatchEvent");
      }
      toJSON() {
        return this;
      }
    };
    PerformanceObserver = class {
      static {
        __name(this, "PerformanceObserver");
      }
      __unenv__ = true;
      static supportedEntryTypes = [];
      _callback = null;
      constructor(callback) {
        this._callback = callback;
      }
      takeRecords() {
        return [];
      }
      disconnect() {
        throw createNotImplementedError("PerformanceObserver.disconnect");
      }
      observe(options) {
        throw createNotImplementedError("PerformanceObserver.observe");
      }
      bind(fn2) {
        return fn2;
      }
      runInAsyncScope(fn2, thisArg, ...args) {
        return fn2.call(thisArg, ...args);
      }
      asyncId() {
        return 0;
      }
      triggerAsyncId() {
        return 0;
      }
      emitDestroy() {
        return this;
      }
    };
    performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
  }
});

// node_modules/unenv/dist/runtime/node/perf_hooks.mjs
var init_perf_hooks = __esm({
  "node_modules/unenv/dist/runtime/node/perf_hooks.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_performance();
  }
});

// node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
var init_performance2 = __esm({
  "node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs"() {
    init_perf_hooks();
    globalThis.performance = performance;
    globalThis.Performance = Performance;
    globalThis.PerformanceEntry = PerformanceEntry;
    globalThis.PerformanceMark = PerformanceMark;
    globalThis.PerformanceMeasure = PerformanceMeasure;
    globalThis.PerformanceObserver = PerformanceObserver;
    globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
    globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
  }
});

// node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default;
var init_noop = __esm({
  "node_modules/unenv/dist/runtime/mock/noop.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    noop_default = Object.assign(() => {
    }, { __unenv__: true });
  }
});

// node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";
var _console, _ignoreErrors, _stderr, _stdout, log, info, trace, debug, table, error, warn, createTask, clear, count, countReset, dir, dirxml, group, groupEnd, groupCollapsed, profile, profileEnd, time, timeEnd, timeLog, timeStamp, Console, _times, _stdoutErrorHandler, _stderrErrorHandler;
var init_console = __esm({
  "node_modules/unenv/dist/runtime/node/console.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_noop();
    init_utils();
    _console = globalThis.console;
    _ignoreErrors = true;
    _stderr = new Writable();
    _stdout = new Writable();
    log = _console?.log ?? noop_default;
    info = _console?.info ?? log;
    trace = _console?.trace ?? info;
    debug = _console?.debug ?? log;
    table = _console?.table ?? log;
    error = _console?.error ?? log;
    warn = _console?.warn ?? error;
    createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
    clear = _console?.clear ?? noop_default;
    count = _console?.count ?? noop_default;
    countReset = _console?.countReset ?? noop_default;
    dir = _console?.dir ?? noop_default;
    dirxml = _console?.dirxml ?? noop_default;
    group = _console?.group ?? noop_default;
    groupEnd = _console?.groupEnd ?? noop_default;
    groupCollapsed = _console?.groupCollapsed ?? noop_default;
    profile = _console?.profile ?? noop_default;
    profileEnd = _console?.profileEnd ?? noop_default;
    time = _console?.time ?? noop_default;
    timeEnd = _console?.timeEnd ?? noop_default;
    timeLog = _console?.timeLog ?? noop_default;
    timeStamp = _console?.timeStamp ?? noop_default;
    Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
    _times = /* @__PURE__ */ new Map();
    _stdoutErrorHandler = noop_default;
    _stderrErrorHandler = noop_default;
  }
});

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole, assert, clear2, context, count2, countReset2, createTask2, debug2, dir2, dirxml2, error2, group2, groupCollapsed2, groupEnd2, info2, log2, profile2, profileEnd2, table2, time2, timeEnd2, timeLog2, timeStamp2, trace2, warn2, console_default;
var init_console2 = __esm({
  "node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_console();
    workerdConsole = globalThis["console"];
    ({
      assert,
      clear: clear2,
      context: (
        // @ts-expect-error undocumented public API
        context
      ),
      count: count2,
      countReset: countReset2,
      createTask: (
        // @ts-expect-error undocumented public API
        createTask2
      ),
      debug: debug2,
      dir: dir2,
      dirxml: dirxml2,
      error: error2,
      group: group2,
      groupCollapsed: groupCollapsed2,
      groupEnd: groupEnd2,
      info: info2,
      log: log2,
      profile: profile2,
      profileEnd: profileEnd2,
      table: table2,
      time: time2,
      timeEnd: timeEnd2,
      timeLog: timeLog2,
      timeStamp: timeStamp2,
      trace: trace2,
      warn: warn2
    } = workerdConsole);
    Object.assign(workerdConsole, {
      Console,
      _ignoreErrors,
      _stderr,
      _stderrErrorHandler,
      _stdout,
      _stdoutErrorHandler,
      _times
    });
    console_default = workerdConsole;
  }
});

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console = __esm({
  "node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console"() {
    init_console2();
    globalThis.console = console_default;
  }
});

// node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime;
var init_hrtime = __esm({
  "node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
      const now = Date.now();
      const seconds = Math.trunc(now / 1e3);
      const nanos = now % 1e3 * 1e6;
      if (startTime) {
        let diffSeconds = seconds - startTime[0];
        let diffNanos = nanos - startTime[0];
        if (diffNanos < 0) {
          diffSeconds = diffSeconds - 1;
          diffNanos = 1e9 + diffNanos;
        }
        return [diffSeconds, diffNanos];
      }
      return [seconds, nanos];
    }, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
      return BigInt(Date.now() * 1e6);
    }, "bigint") });
  }
});

// node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream;
var init_read_stream = __esm({
  "node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    ReadStream = class {
      static {
        __name(this, "ReadStream");
      }
      fd;
      isRaw = false;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      setRawMode(mode) {
        this.isRaw = mode;
        return this;
      }
    };
  }
});

// node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream;
var init_write_stream = __esm({
  "node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    WriteStream = class {
      static {
        __name(this, "WriteStream");
      }
      fd;
      columns = 80;
      rows = 24;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      clearLine(dir3, callback) {
        callback && callback();
        return false;
      }
      clearScreenDown(callback) {
        callback && callback();
        return false;
      }
      cursorTo(x4, y4, callback) {
        callback && typeof callback === "function" && callback();
        return false;
      }
      moveCursor(dx, dy, callback) {
        callback && callback();
        return false;
      }
      getColorDepth(env2) {
        return 1;
      }
      hasColors(count3, env2) {
        return false;
      }
      getWindowSize() {
        return [this.columns, this.rows];
      }
      write(str, encoding, cb) {
        if (str instanceof Uint8Array) {
          str = new TextDecoder().decode(str);
        }
        try {
          console.log(str);
        } catch {
        }
        cb && typeof cb === "function" && cb();
        return false;
      }
    };
  }
});

// node_modules/unenv/dist/runtime/node/tty.mjs
var init_tty = __esm({
  "node_modules/unenv/dist/runtime/node/tty.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_read_stream();
    init_write_stream();
  }
});

// node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION;
var init_node_version = __esm({
  "node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    NODE_VERSION = "22.14.0";
  }
});

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";
var Process;
var init_process = __esm({
  "node_modules/unenv/dist/runtime/node/internal/process/process.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_tty();
    init_utils();
    init_node_version();
    Process = class _Process extends EventEmitter {
      static {
        __name(this, "Process");
      }
      env;
      hrtime;
      nextTick;
      constructor(impl) {
        super();
        this.env = impl.env;
        this.hrtime = impl.hrtime;
        this.nextTick = impl.nextTick;
        for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
          const value = this[prop];
          if (typeof value === "function") {
            this[prop] = value.bind(this);
          }
        }
      }
      // --- event emitter ---
      emitWarning(warning, type, code) {
        console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
      }
      emit(...args) {
        return super.emit(...args);
      }
      listeners(eventName) {
        return super.listeners(eventName);
      }
      // --- stdio (lazy initializers) ---
      #stdin;
      #stdout;
      #stderr;
      get stdin() {
        return this.#stdin ??= new ReadStream(0);
      }
      get stdout() {
        return this.#stdout ??= new WriteStream(1);
      }
      get stderr() {
        return this.#stderr ??= new WriteStream(2);
      }
      // --- cwd ---
      #cwd = "/";
      chdir(cwd2) {
        this.#cwd = cwd2;
      }
      cwd() {
        return this.#cwd;
      }
      // --- dummy props and getters ---
      arch = "";
      platform = "";
      argv = [];
      argv0 = "";
      execArgv = [];
      execPath = "";
      title = "";
      pid = 200;
      ppid = 100;
      get version() {
        return `v${NODE_VERSION}`;
      }
      get versions() {
        return { node: NODE_VERSION };
      }
      get allowedNodeEnvironmentFlags() {
        return /* @__PURE__ */ new Set();
      }
      get sourceMapsEnabled() {
        return false;
      }
      get debugPort() {
        return 0;
      }
      get throwDeprecation() {
        return false;
      }
      get traceDeprecation() {
        return false;
      }
      get features() {
        return {};
      }
      get release() {
        return {};
      }
      get connected() {
        return false;
      }
      get config() {
        return {};
      }
      get moduleLoadList() {
        return [];
      }
      constrainedMemory() {
        return 0;
      }
      availableMemory() {
        return 0;
      }
      uptime() {
        return 0;
      }
      resourceUsage() {
        return {};
      }
      // --- noop methods ---
      ref() {
      }
      unref() {
      }
      // --- unimplemented methods ---
      umask() {
        throw createNotImplementedError("process.umask");
      }
      getBuiltinModule() {
        return void 0;
      }
      getActiveResourcesInfo() {
        throw createNotImplementedError("process.getActiveResourcesInfo");
      }
      exit() {
        throw createNotImplementedError("process.exit");
      }
      reallyExit() {
        throw createNotImplementedError("process.reallyExit");
      }
      kill() {
        throw createNotImplementedError("process.kill");
      }
      abort() {
        throw createNotImplementedError("process.abort");
      }
      dlopen() {
        throw createNotImplementedError("process.dlopen");
      }
      setSourceMapsEnabled() {
        throw createNotImplementedError("process.setSourceMapsEnabled");
      }
      loadEnvFile() {
        throw createNotImplementedError("process.loadEnvFile");
      }
      disconnect() {
        throw createNotImplementedError("process.disconnect");
      }
      cpuUsage() {
        throw createNotImplementedError("process.cpuUsage");
      }
      setUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
      }
      hasUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
      }
      initgroups() {
        throw createNotImplementedError("process.initgroups");
      }
      openStdin() {
        throw createNotImplementedError("process.openStdin");
      }
      assert() {
        throw createNotImplementedError("process.assert");
      }
      binding() {
        throw createNotImplementedError("process.binding");
      }
      // --- attached interfaces ---
      permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
      report = {
        directory: "",
        filename: "",
        signal: "SIGUSR2",
        compact: false,
        reportOnFatalError: false,
        reportOnSignal: false,
        reportOnUncaughtException: false,
        getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
        writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
      };
      finalization = {
        register: /* @__PURE__ */ notImplemented("process.finalization.register"),
        unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
        registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
      };
      memoryUsage = Object.assign(() => ({
        arrayBuffers: 0,
        rss: 0,
        external: 0,
        heapTotal: 0,
        heapUsed: 0
      }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
      // --- undefined props ---
      mainModule = void 0;
      domain = void 0;
      // optional
      send = void 0;
      exitCode = void 0;
      channel = void 0;
      getegid = void 0;
      geteuid = void 0;
      getgid = void 0;
      getgroups = void 0;
      getuid = void 0;
      setegid = void 0;
      seteuid = void 0;
      setgid = void 0;
      setgroups = void 0;
      setuid = void 0;
      // internals
      _events = void 0;
      _eventsCount = void 0;
      _exiting = void 0;
      _maxListeners = void 0;
      _debugEnd = void 0;
      _debugProcess = void 0;
      _fatalException = void 0;
      _getActiveHandles = void 0;
      _getActiveRequests = void 0;
      _kill = void 0;
      _preload_modules = void 0;
      _rawDebug = void 0;
      _startProfilerIdleNotifier = void 0;
      _stopProfilerIdleNotifier = void 0;
      _tickCallback = void 0;
      _disconnect = void 0;
      _handleQueue = void 0;
      _pendingMessage = void 0;
      _channel = void 0;
      _send = void 0;
      _linkedBinding = void 0;
    };
  }
});

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess, getBuiltinModule, workerdProcess, unenvProcess, exit, features, platform, _channel, _debugEnd, _debugProcess, _disconnect, _events, _eventsCount, _exiting, _fatalException, _getActiveHandles, _getActiveRequests, _handleQueue, _kill, _linkedBinding, _maxListeners, _pendingMessage, _preload_modules, _rawDebug, _send, _startProfilerIdleNotifier, _stopProfilerIdleNotifier, _tickCallback, abort, addListener, allowedNodeEnvironmentFlags, arch, argv, argv0, assert2, availableMemory, binding, channel, chdir, config, connected, constrainedMemory, cpuUsage, cwd, debugPort, disconnect, dlopen, domain, emit, emitWarning, env, eventNames, execArgv, execPath, exitCode, finalization, getActiveResourcesInfo, getegid, geteuid, getgid, getgroups, getMaxListeners, getuid, hasUncaughtExceptionCaptureCallback, hrtime3, initgroups, kill, listenerCount, listeners, loadEnvFile, mainModule, memoryUsage, moduleLoadList, nextTick, off, on, once, openStdin, permission, pid, ppid, prependListener, prependOnceListener, rawListeners, reallyExit, ref, release, removeAllListeners, removeListener, report, resourceUsage, send, setegid, seteuid, setgid, setgroups, setMaxListeners, setSourceMapsEnabled, setuid, setUncaughtExceptionCaptureCallback, sourceMapsEnabled, stderr, stdin, stdout, throwDeprecation, title, traceDeprecation, umask, unref, uptime, version, versions, _process, process_default;
var init_process2 = __esm({
  "node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_hrtime();
    init_process();
    globalProcess = globalThis["process"];
    getBuiltinModule = globalProcess.getBuiltinModule;
    workerdProcess = getBuiltinModule("node:process");
    unenvProcess = new Process({
      env: globalProcess.env,
      hrtime,
      // `nextTick` is available from workerd process v1
      nextTick: workerdProcess.nextTick
    });
    ({ exit, features, platform } = workerdProcess);
    ({
      _channel,
      _debugEnd,
      _debugProcess,
      _disconnect,
      _events,
      _eventsCount,
      _exiting,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _handleQueue,
      _kill,
      _linkedBinding,
      _maxListeners,
      _pendingMessage,
      _preload_modules,
      _rawDebug,
      _send,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      arch,
      argv,
      argv0,
      assert: assert2,
      availableMemory,
      binding,
      channel,
      chdir,
      config,
      connected,
      constrainedMemory,
      cpuUsage,
      cwd,
      debugPort,
      disconnect,
      dlopen,
      domain,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exitCode,
      finalization,
      getActiveResourcesInfo,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getMaxListeners,
      getuid,
      hasUncaughtExceptionCaptureCallback,
      hrtime: hrtime3,
      initgroups,
      kill,
      listenerCount,
      listeners,
      loadEnvFile,
      mainModule,
      memoryUsage,
      moduleLoadList,
      nextTick,
      off,
      on,
      once,
      openStdin,
      permission,
      pid,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      reallyExit,
      ref,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      send,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setMaxListeners,
      setSourceMapsEnabled,
      setuid,
      setUncaughtExceptionCaptureCallback,
      sourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      throwDeprecation,
      title,
      traceDeprecation,
      umask,
      unref,
      uptime,
      version,
      versions
    } = unenvProcess);
    _process = {
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      hasUncaughtExceptionCaptureCallback,
      setUncaughtExceptionCaptureCallback,
      loadEnvFile,
      sourceMapsEnabled,
      arch,
      argv,
      argv0,
      chdir,
      config,
      connected,
      constrainedMemory,
      availableMemory,
      cpuUsage,
      cwd,
      debugPort,
      dlopen,
      disconnect,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exit,
      finalization,
      features,
      getBuiltinModule,
      getActiveResourcesInfo,
      getMaxListeners,
      hrtime: hrtime3,
      kill,
      listeners,
      listenerCount,
      memoryUsage,
      nextTick,
      on,
      off,
      once,
      pid,
      platform,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      setMaxListeners,
      setSourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      title,
      throwDeprecation,
      traceDeprecation,
      umask,
      uptime,
      version,
      versions,
      // @ts-expect-error old API
      domain,
      initgroups,
      moduleLoadList,
      reallyExit,
      openStdin,
      assert: assert2,
      binding,
      send,
      exitCode,
      channel,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getuid,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setuid,
      permission,
      mainModule,
      _events,
      _eventsCount,
      _exiting,
      _maxListeners,
      _debugEnd,
      _debugProcess,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _kill,
      _preload_modules,
      _rawDebug,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      _disconnect,
      _handleQueue,
      _pendingMessage,
      _channel,
      _send,
      _linkedBinding
    };
    process_default = _process;
  }
});

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process = __esm({
  "node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process"() {
    init_process2();
    globalThis.process = process_default;
  }
});

// wrangler-modules-watch:wrangler:modules-watch
var init_wrangler_modules_watch = __esm({
  "wrangler-modules-watch:wrangler:modules-watch"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
  }
});

// node_modules/wrangler/templates/modules-watch-stub.js
var init_modules_watch_stub = __esm({
  "node_modules/wrangler/templates/modules-watch-stub.js"() {
    init_wrangler_modules_watch();
  }
});

// .output/server/chunks/_/error-500.mjs
var error_500_exports = {};
__export(error_500_exports, {
  template: () => template
});
var e, template;
var init_error_500 = __esm({
  ".output/server/chunks/_/error-500.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    e = { appName: "Nuxt", version: "", statusCode: 500, statusMessage: "Server error", description: "This page is temporarily unavailable." };
    template = /* @__PURE__ */ __name((t4) => '<!DOCTYPE html><html lang="en"><head><title>' + (t4 = { ...e, ...t4 }).statusCode + " - " + t4.statusMessage + " | " + t4.appName + `</title><meta charset="utf-8"><meta content="width=device-width,initial-scale=1.0,minimum-scale=1.0" name="viewport"><style>.spotlight{background:linear-gradient(45deg,#00dc82,#36e4da 50%,#0047e1);filter:blur(20vh)}*,:after,:before{border-color:var(--un-default-border-color,#e5e7eb);border-style:solid;border-width:0;box-sizing:border-box}:after,:before{--un-content:""}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-moz-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}body{line-height:inherit;margin:0}h1{font-size:inherit;font-weight:inherit}h1,p{margin:0}*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }.fixed{position:fixed}.-bottom-1\\/2{bottom:-50%}.left-0{left:0}.right-0{right:0}.grid{display:grid}.mb-16{margin-bottom:4rem}.mb-8{margin-bottom:2rem}.h-1\\/2{height:50%}.max-w-520px{max-width:520px}.min-h-screen{min-height:100vh}.place-content-center{place-content:center}.overflow-hidden{overflow:hidden}.bg-white{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.px-8{padding-left:2rem;padding-right:2rem}.text-center{text-align:center}.text-8xl{font-size:6rem;line-height:1}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-black{--un-text-opacity:1;color:rgb(0 0 0/var(--un-text-opacity))}.font-light{font-weight:300}.font-medium{font-weight:500}.leading-tight{line-height:1.25}.font-sans{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media (prefers-color-scheme:dark){.dark\\:bg-black{--un-bg-opacity:1;background-color:rgb(0 0 0/var(--un-bg-opacity))}.dark\\:text-white{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media (min-width:640px){.sm\\:px-0{padding-left:0;padding-right:0}.sm\\:text-4xl{font-size:2.25rem;line-height:2.5rem}}</style><script>!function(){const e=document.createElement("link").relList;if(!(e&&e.supports&&e.supports("modulepreload"))){for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver((e=>{for(const o of e)if("childList"===o.type)for(const e of o.addedNodes)"LINK"===e.tagName&&"modulepreload"===e.rel&&r(e)})).observe(document,{childList:!0,subtree:!0})}function r(e){if(e.ep)return;e.ep=!0;const r=function(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),"use-credentials"===e.crossOrigin?r.credentials="include":"anonymous"===e.crossOrigin?r.credentials="omit":r.credentials="same-origin",r}(e);fetch(e.href,r)}}();<\/script></head><body class="antialiased bg-white dark:bg-black dark:text-white font-sans grid min-h-screen overflow-hidden place-content-center text-black"><div class="-bottom-1/2 fixed h-1/2 left-0 right-0 spotlight"></div><div class="max-w-520px text-center"><h1 class="font-medium mb-8 sm:text-10xl text-8xl">` + t4.statusCode + '</h1><p class="font-light leading-tight mb-16 px-8 sm:px-0 sm:text-4xl text-xl">' + t4.description + "</p></div></body></html>", "template");
  }
});

// .output/server/chunks/build/client.manifest.mjs
var client_manifest_exports = {};
__export(client_manifest_exports, {
  default: () => e2
});
var e2;
var init_client_manifest = __esm({
  ".output/server/chunks/build/client.manifest.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    e2 = { "_BR7pUcao.js": { resourceType: "script", module: true, prefetch: true, preload: true, file: "BR7pUcao.js", name: "v3", imports: ["node_modules/nuxt/dist/app/entry.js"] }, "assets/img/Image2.webp": { resourceType: "image", prefetch: true, mimeType: "image/webp", file: "Image2.B8Xsd6n1.webp", src: "assets/img/Image2.webp" }, "assets/img/Image3.webp": { resourceType: "image", prefetch: true, mimeType: "image/webp", file: "Image3.CDnHpbYI.webp", src: "assets/img/Image3.webp" }, "assets/img/Image4.webp": { resourceType: "image", prefetch: true, mimeType: "image/webp", file: "Image4.DcTIBEHd.webp", src: "assets/img/Image4.webp" }, "assets/img/Image5.webp": { resourceType: "image", prefetch: true, mimeType: "image/webp", file: "Image5.BdFpaZAz.webp", src: "assets/img/Image5.webp" }, "assets/img/Image6.webp": { resourceType: "image", prefetch: true, mimeType: "image/webp", file: "Image6.CTQeLaf3.webp", src: "assets/img/Image6.webp" }, "assets/img/Image7.webp": { resourceType: "image", prefetch: true, mimeType: "image/webp", file: "Image7.C0Ypg4-_.webp", src: "assets/img/Image7.webp" }, "node_modules/nuxt/dist/app/components/error-404.vue": { resourceType: "script", module: true, prefetch: true, preload: true, file: "CikukMfK.js", name: "error-404", src: "node_modules/nuxt/dist/app/components/error-404.vue", isDynamicEntry: true, imports: ["node_modules/nuxt/dist/app/entry.js", "_BR7pUcao.js"], css: [] }, "error-404.C4u8F94N.css": { file: "error-404.C4u8F94N.css", resourceType: "style", prefetch: true, preload: true }, "node_modules/nuxt/dist/app/components/error-500.vue": { resourceType: "script", module: true, prefetch: true, preload: true, file: "B7fytT72.js", name: "error-500", src: "node_modules/nuxt/dist/app/components/error-500.vue", isDynamicEntry: true, imports: ["node_modules/nuxt/dist/app/entry.js", "_BR7pUcao.js"], css: [] }, "error-500.CLa2BtMT.css": { file: "error-500.CLa2BtMT.css", resourceType: "style", prefetch: true, preload: true }, "node_modules/nuxt/dist/app/entry.js": { resourceType: "script", module: true, prefetch: true, preload: true, file: "DoQZ4ME2.js", name: "entry", src: "node_modules/nuxt/dist/app/entry.js", isEntry: true, dynamicImports: ["node_modules/nuxt/dist/app/components/error-404.vue", "node_modules/nuxt/dist/app/components/error-500.vue"], css: ["entry.CktZD1Uu.css"], assets: ["Image2.B8Xsd6n1.webp", "Image3.CDnHpbYI.webp", "Image4.DcTIBEHd.webp", "Image5.BdFpaZAz.webp", "Image6.CTQeLaf3.webp", "Image7.C0Ypg4-_.webp"], _globalCSS: true }, "entry.CktZD1Uu.css": { file: "entry.CktZD1Uu.css", resourceType: "style", prefetch: true, preload: true }, "Image2.B8Xsd6n1.webp": { file: "Image2.B8Xsd6n1.webp", resourceType: "image", prefetch: true, mimeType: "image/webp" }, "Image3.CDnHpbYI.webp": { file: "Image3.CDnHpbYI.webp", resourceType: "image", prefetch: true, mimeType: "image/webp" }, "Image4.DcTIBEHd.webp": { file: "Image4.DcTIBEHd.webp", resourceType: "image", prefetch: true, mimeType: "image/webp" }, "Image5.BdFpaZAz.webp": { file: "Image5.BdFpaZAz.webp", resourceType: "image", prefetch: true, mimeType: "image/webp" }, "Image6.CTQeLaf3.webp": { file: "Image6.CTQeLaf3.webp", resourceType: "image", prefetch: true, mimeType: "image/webp" }, "Image7.C0Ypg4-_.webp": { file: "Image7.C0Ypg4-_.webp", resourceType: "image", prefetch: true, mimeType: "image/webp" } };
  }
});

// .output/server/chunks/build/entry-styles.CH8FZ25U.mjs
var entry_styles_CH8FZ25U_exports = {};
__export(entry_styles_CH8FZ25U_exports, {
  default: () => r
});
var r;
var init_entry_styles_CH8FZ25U = __esm({
  ".output/server/chunks/build/entry-styles.CH8FZ25U.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    r = [`@import"https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@400;500;600;700;800;900&display=swap";/*! tailwindcss v4.2.1 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,::backdrop,:after,:before{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-scroll-snap-strictness:proximity;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:host,:root{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-50:oklch(97.1% .013 17.38);--color-red-100:oklch(93.6% .032 17.717);--color-red-200:oklch(88.5% .062 18.334);--color-red-300:oklch(80.8% .114 19.571);--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-red-900:oklch(39.6% .141 25.723);--color-orange-50:oklch(98% .016 73.684);--color-orange-200:oklch(90.1% .076 70.697);--color-orange-500:oklch(70.5% .213 47.604);--color-orange-800:oklch(47% .157 37.304);--color-amber-50:oklch(98.7% .022 95.277);--color-amber-100:oklch(96.2% .059 95.617);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-700:oklch(55.5% .163 48.998);--color-amber-800:oklch(47.3% .137 46.201);--color-green-500:oklch(72.3% .219 149.579);--color-green-600:oklch(62.7% .194 149.214);--color-emerald-100:oklch(95% .052 163.051);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-emerald-700:oklch(50.8% .118 165.612);--color-emerald-900:oklch(37.8% .077 168.94);--color-sky-50:oklch(97.7% .013 236.62);--color-sky-100:oklch(95.1% .026 236.824);--color-sky-200:oklch(90.1% .058 230.902);--color-sky-500:oklch(68.5% .169 237.323);--color-sky-700:oklch(50% .134 242.749);--color-purple-50:oklch(97.7% .014 308.299);--color-purple-100:oklch(94.6% .033 307.174);--color-purple-200:oklch(90.2% .063 306.703);--color-purple-300:oklch(82.7% .119 306.383);--color-purple-400:oklch(71.4% .203 305.504);--color-purple-500:oklch(62.7% .265 303.9);--color-purple-600:oklch(55.8% .288 302.321);--color-purple-700:oklch(49.6% .265 301.924);--color-pink-50:oklch(97.1% .014 343.198);--color-pink-100:oklch(94.8% .028 342.258);--color-pink-300:oklch(82.3% .12 346.018);--color-pink-500:oklch(65.6% .241 354.308);--color-pink-600:oklch(59.2% .249 .584);--color-rose-50:oklch(96.9% .015 12.422);--color-rose-100:oklch(94.1% .03 12.58);--color-rose-200:oklch(89.2% .058 10.001);--color-rose-300:oklch(81% .117 11.638);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-700:oklch(51.4% .222 16.935);--color-rose-900:oklch(41% .159 10.272);--color-slate-50:oklch(98.4% .003 247.858);--color-slate-100:oklch(96.8% .007 247.896);--color-slate-200:oklch(92.9% .013 255.508);--color-slate-300:oklch(86.9% .022 252.894);--color-slate-400:oklch(70.4% .04 256.788);--color-slate-500:oklch(55.4% .046 257.417);--color-slate-600:oklch(44.6% .043 257.281);--color-slate-700:oklch(37.2% .044 257.287);--color-slate-800:oklch(27.9% .041 260.031);--color-slate-900:oklch(20.8% .042 265.755);--color-slate-950:oklch(12.9% .042 264.695);--color-gray-400:oklch(70.7% .022 261.325);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--container-lg:32rem;--container-xl:36rem;--container-2xl:42rem;--container-5xl:64rem;--text-xs:.75rem;--text-xs--line-height:1.33333;--text-sm:.875rem;--text-sm--line-height:1.42857;--text-base:1rem;--text-base--line-height:1.5;--text-lg:1.125rem;--text-lg--line-height:1.55556;--text-xl:1.25rem;--text-xl--line-height:1.4;--text-2xl:1.5rem;--text-2xl--line-height:1.33333;--text-3xl:1.875rem;--text-3xl--line-height:1.2;--text-4xl:2.25rem;--text-4xl--line-height:1.11111;--text-8xl:6rem;--text-8xl--line-height:1;--font-weight-light:300;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-black:900;--tracking-tighter:-.05em;--tracking-tight:-.025em;--tracking-wide:.025em;--tracking-wider:.05em;--tracking-widest:.1em;--leading-tight:1.25;--leading-relaxed:1.625;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--ease-in-out:cubic-bezier(.4,0,.2,1);--animate-pulse:pulse 2s cubic-bezier(.4,0,.6,1) infinite;--animate-bounce:bounce 1s infinite;--blur-sm:8px;--blur-md:12px;--blur-xl:24px;--blur-2xl:40px;--blur-3xl:64px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,::backdrop,:after,:before{border:0 solid;box-sizing:border-box;margin:0;padding:0}::file-selector-button{border:0 solid;box-sizing:border-box;margin:0;padding:0}:host,html{-webkit-text-size-adjust:100%;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);line-height:1.5;-moz-tab-size:4;-o-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-size:1em;font-variation-settings:var(--default-mono-font-variation-settings,normal)}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}menu,ol,ul{list-style:none}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}button,input,optgroup,select,textarea{background-color:#0000;border-radius:0;color:inherit;font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;opacity:1}::file-selector-button{background-color:#0000;border-radius:0;color:inherit;font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;opacity:1}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit,::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-day-field,::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-hour-field,::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-millisecond-field,::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)*0)}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.start{inset-inline-start:var(--spacing)}.end{inset-inline-end:var(--spacing)}.-top-20{top:calc(var(--spacing)*-20)}.-top-24{top:calc(var(--spacing)*-24)}.top-0{top:calc(var(--spacing)*0)}.top-1{top:calc(var(--spacing)*1)}.top-1\\/2{top:50%}.top-2{top:calc(var(--spacing)*2)}.top-20{top:calc(var(--spacing)*20)}.-right-12{right:calc(var(--spacing)*-12)}.-right-20{right:calc(var(--spacing)*-20)}.-right-24{right:calc(var(--spacing)*-24)}.right-0{right:calc(var(--spacing)*0)}.right-2{right:calc(var(--spacing)*2)}.right-3{right:calc(var(--spacing)*3)}.right-4{right:calc(var(--spacing)*4)}.-bottom-1{bottom:calc(var(--spacing)*-1)}.-bottom-1\\/2{bottom:-50%}.-bottom-24{bottom:calc(var(--spacing)*-24)}.bottom-0{bottom:calc(var(--spacing)*0)}.bottom-3{bottom:calc(var(--spacing)*3)}.bottom-4{bottom:calc(var(--spacing)*4)}.bottom-24{bottom:calc(var(--spacing)*24)}.-left-8{left:calc(var(--spacing)*-8)}.-left-20{left:calc(var(--spacing)*-20)}.left-0{left:calc(var(--spacing)*0)}.left-1{left:calc(var(--spacing)*1)}.left-1\\/2{left:50%}.left-3{left:calc(var(--spacing)*3)}.left-4{left:calc(var(--spacing)*4)}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.mx-auto{margin-inline:auto}.my-1{margin-block:calc(var(--spacing)*1)}.my-3{margin-block:calc(var(--spacing)*3)}.mt-0{margin-top:calc(var(--spacing)*0)}.mt-0\\.5{margin-top:calc(var(--spacing)*.5)}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-4{margin-top:calc(var(--spacing)*4)}.mt-5{margin-top:calc(var(--spacing)*5)}.mt-6{margin-top:calc(var(--spacing)*6)}.mt-8{margin-top:calc(var(--spacing)*8)}.mr-2{margin-right:calc(var(--spacing)*2)}.mb-0{margin-bottom:calc(var(--spacing)*0)}.mb-0\\.5{margin-bottom:calc(var(--spacing)*.5)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-5{margin-bottom:calc(var(--spacing)*5)}.mb-6{margin-bottom:calc(var(--spacing)*6)}.mb-8{margin-bottom:calc(var(--spacing)*8)}.mb-16{margin-bottom:calc(var(--spacing)*16)}.ml-2{margin-left:calc(var(--spacing)*2)}.ml-2\\.5{margin-left:calc(var(--spacing)*2.5)}.line-clamp-1{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.size-3{height:calc(var(--spacing)*3);width:calc(var(--spacing)*3)}.size-9{height:calc(var(--spacing)*9);width:calc(var(--spacing)*9)}.size-10{height:calc(var(--spacing)*10);width:calc(var(--spacing)*10)}.h-1{height:calc(var(--spacing)*1)}.h-1\\/2{height:50%}.h-2{height:calc(var(--spacing)*2)}.h-2\\.5{height:calc(var(--spacing)*2.5)}.h-3{height:calc(var(--spacing)*3)}.h-3\\.5{height:calc(var(--spacing)*3.5)}.h-4{height:calc(var(--spacing)*4)}.h-4\\.5{height:calc(var(--spacing)*4.5)}.h-5{height:calc(var(--spacing)*5)}.h-6{height:calc(var(--spacing)*6)}.h-8{height:calc(var(--spacing)*8)}.h-9{height:calc(var(--spacing)*9)}.h-10{height:calc(var(--spacing)*10)}.h-11{height:calc(var(--spacing)*11)}.h-12{height:calc(var(--spacing)*12)}.h-14{height:calc(var(--spacing)*14)}.h-24{height:calc(var(--spacing)*24)}.h-28{height:calc(var(--spacing)*28)}.h-36{height:calc(var(--spacing)*36)}.h-44{height:calc(var(--spacing)*44)}.h-64{height:calc(var(--spacing)*64)}.h-72{height:calc(var(--spacing)*72)}.h-\\[32rem\\]{height:32rem}.h-\\[100dvh\\]{height:100dvh}.h-full{height:100%}.max-h-56{max-height:calc(var(--spacing)*56)}.max-h-60{max-height:calc(var(--spacing)*60)}.max-h-64{max-height:calc(var(--spacing)*64)}.max-h-\\[96px\\]{max-height:96px}.min-h-0{min-height:calc(var(--spacing)*0)}.min-h-\\[38px\\]{min-height:38px}.min-h-\\[100dvh\\]{min-height:100dvh}.min-h-\\[420px\\]{min-height:420px}.min-h-screen{min-height:100vh}.w-2{width:calc(var(--spacing)*2)}.w-2\\.5{width:calc(var(--spacing)*2.5)}.w-3{width:calc(var(--spacing)*3)}.w-3\\.5{width:calc(var(--spacing)*3.5)}.w-4{width:calc(var(--spacing)*4)}.w-4\\.5{width:calc(var(--spacing)*4.5)}.w-5{width:calc(var(--spacing)*5)}.w-6{width:calc(var(--spacing)*6)}.w-8{width:calc(var(--spacing)*8)}.w-9{width:calc(var(--spacing)*9)}.w-10{width:calc(var(--spacing)*10)}.w-11{width:calc(var(--spacing)*11)}.w-12{width:calc(var(--spacing)*12)}.w-14{width:calc(var(--spacing)*14)}.w-20{width:calc(var(--spacing)*20)}.w-24{width:calc(var(--spacing)*24)}.w-36{width:calc(var(--spacing)*36)}.w-44{width:calc(var(--spacing)*44)}.w-64{width:calc(var(--spacing)*64)}.w-72{width:calc(var(--spacing)*72)}.w-\\[32rem\\]{width:32rem}.w-fit{width:-moz-fit-content;width:fit-content}.w-full{width:100%}.w-px{width:1px}.max-w-2xl{max-width:var(--container-2xl)}.max-w-5xl{max-width:var(--container-5xl)}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[82\\%\\]{max-width:82%}.max-w-\\[88\\%\\]{max-width:88%}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[260px\\]{max-width:260px}.max-w-lg{max-width:var(--container-lg)}.max-w-md{max-width:var(--container-md)}.max-w-none{max-width:none}.max-w-sm{max-width:var(--container-sm)}.max-w-xl{max-width:var(--container-xl)}.max-w-xs{max-width:var(--container-xs)}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-\\[4rem\\]{min-width:4rem}.min-w-\\[80\\%\\]{min-width:80%}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-x-1{--tw-translate-x:calc(var(--spacing)*-1)}.-translate-x-1,.-translate-x-1\\/2{translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x:-50%}.-translate-y-1{--tw-translate-y:calc(var(--spacing)*-1)}.-translate-y-1,.-translate-y-1\\/2{translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:-50%}.-translate-y-1\\/3{--tw-translate-y:-33.33333%;translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.animate-bounce{animation:var(--animate-bounce)}.animate-pulse{animation:var(--animate-pulse)}.cursor-pointer{cursor:pointer}.resize{resize:both}.snap-x{scroll-snap-type:x var(--tw-scroll-snap-strictness)}.snap-mandatory{--tw-scroll-snap-strictness:mandatory}.snap-center{scroll-snap-align:center}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.place-content-center{place-content:center}.place-items-center{place-items:center}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.justify-start{justify-content:flex-start}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-6{gap:calc(var(--spacing)*6)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-end:calc(var(--spacing)*1*(1 - var(--tw-space-y-reverse)));margin-block-start:calc(var(--spacing)*1*var(--tw-space-y-reverse))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-end:calc(var(--spacing)*2*(1 - var(--tw-space-y-reverse)));margin-block-start:calc(var(--spacing)*2*var(--tw-space-y-reverse))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-end:calc(var(--spacing)*3*(1 - var(--tw-space-y-reverse)));margin-block-start:calc(var(--spacing)*3*var(--tw-space-y-reverse))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-end:calc(var(--spacing)*4*(1 - var(--tw-space-y-reverse)));margin-block-start:calc(var(--spacing)*4*var(--tw-space-y-reverse))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-end:calc(var(--spacing)*5*(1 - var(--tw-space-y-reverse)));margin-block-start:calc(var(--spacing)*5*var(--tw-space-y-reverse))}.gap-x-6{-moz-column-gap:calc(var(--spacing)*6);column-gap:calc(var(--spacing)*6)}.gap-y-3{row-gap:calc(var(--spacing)*3)}.self-end{align-self:flex-end}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap}.overflow-hidden,.truncate{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-3xl{border-radius:var(--radius-3xl)}.rounded-\\[1\\.7rem\\]{border-radius:1.7rem}.rounded-\\[2rem\\]{border-radius:2rem}.rounded-\\[32px\\]{border-radius:32px}.rounded-full{border-radius:3.40282e+38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-t-\\[2\\.2rem\\]{border-top-left-radius:2.2rem;border-top-right-radius:2.2rem}.rounded-tl-none{border-top-left-radius:0}.rounded-tl-sm{border-top-left-radius:var(--radius-sm)}.rounded-tr-none{border-top-right-radius:0}.rounded-tr-sm{border-top-right-radius:var(--radius-sm)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-x-0{border-inline-style:var(--tw-border-style);border-inline-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-none{--tw-border-style:none;border-style:none}.border-\\[var\\(--purple-50\\)\\]{border-color:var(--purple-50)}.border-\\[var\\(--purple-200\\)\\]{border-color:var(--purple-200)}.border-\\[var\\(--purple-400\\)\\]{border-color:var(--purple-400)}.border-\\[var\\(--purple-600\\)\\]{border-color:var(--purple-600)}.border-amber-100{border-color:var(--color-amber-100)}.border-amber-200{border-color:var(--color-amber-200)}.border-black{border-color:var(--color-black)}.border-black\\/5{border-color:#0000000d}@supports (color:color-mix(in lab,red,red)){.border-black\\/5{border-color:color-mix(in oklab,var(--color-black) 5%,transparent)}}.border-black\\/10{border-color:#0000001a}@supports (color:color-mix(in lab,red,red)){.border-black\\/10{border-color:color-mix(in oklab,var(--color-black) 10%,transparent)}}.border-emerald-200{border-color:var(--color-emerald-200)}.border-emerald-200\\/70{border-color:#a4f4cfb3}@supports (color:color-mix(in lab,red,red)){.border-emerald-200\\/70{border-color:color-mix(in oklab,var(--color-emerald-200) 70%,transparent)}}.border-orange-200{border-color:var(--color-orange-200)}.border-pink-100{border-color:var(--color-pink-100)}.border-purple-100{border-color:var(--color-purple-100)}.border-purple-200{border-color:var(--color-purple-200)}.border-purple-500{border-color:var(--color-purple-500)}.border-red-200{border-color:var(--color-red-200)}.border-red-200\\/70{border-color:#ffcacab3}@supports (color:color-mix(in lab,red,red)){.border-red-200\\/70{border-color:color-mix(in oklab,var(--color-red-200) 70%,transparent)}}.border-red-300{border-color:var(--color-red-300)}.border-red-300\\/60{border-color:#ffa3a399}@supports (color:color-mix(in lab,red,red)){.border-red-300\\/60{border-color:color-mix(in oklab,var(--color-red-300) 60%,transparent)}}.border-rose-100{border-color:var(--color-rose-100)}.border-rose-200{border-color:var(--color-rose-200)}.border-rose-200\\/70{border-color:#ffccd3b3}@supports (color:color-mix(in lab,red,red)){.border-rose-200\\/70{border-color:color-mix(in oklab,var(--color-rose-200) 70%,transparent)}}.border-sky-100{border-color:var(--color-sky-100)}.border-sky-200{border-color:var(--color-sky-200)}.border-sky-200\\/70{border-color:#b8e6feb3}@supports (color:color-mix(in lab,red,red)){.border-sky-200\\/70{border-color:color-mix(in oklab,var(--color-sky-200) 70%,transparent)}}.border-slate-100{border-color:var(--color-slate-100)}.border-slate-200{border-color:var(--color-slate-200)}.border-slate-200\\/50{border-color:#e2e8f080}@supports (color:color-mix(in lab,red,red)){.border-slate-200\\/50{border-color:color-mix(in oklab,var(--color-slate-200) 50%,transparent)}}.border-slate-200\\/60{border-color:#e2e8f099}@supports (color:color-mix(in lab,red,red)){.border-slate-200\\/60{border-color:color-mix(in oklab,var(--color-slate-200) 60%,transparent)}}.border-slate-200\\/70{border-color:#e2e8f0b3}@supports (color:color-mix(in lab,red,red)){.border-slate-200\\/70{border-color:color-mix(in oklab,var(--color-slate-200) 70%,transparent)}}.border-slate-200\\/80{border-color:#e2e8f0cc}@supports (color:color-mix(in lab,red,red)){.border-slate-200\\/80{border-color:color-mix(in oklab,var(--color-slate-200) 80%,transparent)}}.border-slate-300{border-color:var(--color-slate-300)}.border-white{border-color:var(--color-white)}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab,red,red)){.border-white\\/10{border-color:color-mix(in oklab,var(--color-white) 10%,transparent)}}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.border-white\\/25{border-color:#ffffff40}@supports (color:color-mix(in lab,red,red)){.border-white\\/25{border-color:color-mix(in oklab,var(--color-white) 25%,transparent)}}.border-white\\/35{border-color:#ffffff59}@supports (color:color-mix(in lab,red,red)){.border-white\\/35{border-color:color-mix(in oklab,var(--color-white) 35%,transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab,red,red)){.border-white\\/40{border-color:color-mix(in oklab,var(--color-white) 40%,transparent)}}.border-white\\/70{border-color:#ffffffb3}@supports (color:color-mix(in lab,red,red)){.border-white\\/70{border-color:color-mix(in oklab,var(--color-white) 70%,transparent)}}.border-white\\/80{border-color:#fffc}@supports (color:color-mix(in lab,red,red)){.border-white\\/80{border-color:color-mix(in oklab,var(--color-white) 80%,transparent)}}.bg-\\[\\#f2f0eb\\]{background-color:#f2f0eb}.bg-\\[var\\(--purple-50\\)\\]{background-color:var(--purple-50)}.bg-\\[var\\(--purple-200\\)\\]{background-color:var(--purple-200)}.bg-\\[var\\(--purple-300\\)\\]\\/30{background-color:var(--purple-300)}@supports (color:color-mix(in lab,red,red)){.bg-\\[var\\(--purple-300\\)\\]\\/30{background-color:color-mix(in oklab,var(--purple-300) 30%,transparent)}}.bg-\\[var\\(--purple-300\\)\\]\\/55{background-color:var(--purple-300)}@supports (color:color-mix(in lab,red,red)){.bg-\\[var\\(--purple-300\\)\\]\\/55{background-color:color-mix(in oklab,var(--purple-300) 55%,transparent)}}.bg-\\[var\\(--purple-400\\)\\]\\/25{background-color:var(--purple-400)}@supports (color:color-mix(in lab,red,red)){.bg-\\[var\\(--purple-400\\)\\]\\/25{background-color:color-mix(in oklab,var(--purple-400) 25%,transparent)}}.bg-\\[var\\(--purple-400\\)\\]\\/45{background-color:var(--purple-400)}@supports (color:color-mix(in lab,red,red)){.bg-\\[var\\(--purple-400\\)\\]\\/45{background-color:color-mix(in oklab,var(--purple-400) 45%,transparent)}}.bg-\\[var\\(--purple-500\\)\\],.bg-\\[var\\(--purple-500\\)\\]\\/25{background-color:var(--purple-500)}@supports (color:color-mix(in lab,red,red)){.bg-\\[var\\(--purple-500\\)\\]\\/25{background-color:color-mix(in oklab,var(--purple-500) 25%,transparent)}}.bg-\\[var\\(--purple-600\\)\\]{background-color:var(--purple-600)}.bg-amber-50{background-color:var(--color-amber-50)}.bg-amber-50\\/80{background-color:#fffbebcc}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/80{background-color:color-mix(in oklab,var(--color-amber-50) 80%,transparent)}}.bg-amber-50\\/95{background-color:#fffbebf2}@supports (color:color-mix(in lab,red,red)){.bg-amber-50\\/95{background-color:color-mix(in oklab,var(--color-amber-50) 95%,transparent)}}.bg-black{background-color:var(--color-black)}.bg-black\\/35{background-color:#00000059}@supports (color:color-mix(in lab,red,red)){.bg-black\\/35{background-color:color-mix(in oklab,var(--color-black) 35%,transparent)}}.bg-black\\/45{background-color:#00000073}@supports (color:color-mix(in lab,red,red)){.bg-black\\/45{background-color:color-mix(in oklab,var(--color-black) 45%,transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab,red,red)){.bg-black\\/70{background-color:color-mix(in oklab,var(--color-black) 70%,transparent)}}.bg-emerald-100{background-color:var(--color-emerald-100)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-green-500{background-color:var(--color-green-500)}.bg-orange-50{background-color:var(--color-orange-50)}.bg-orange-50\\/95{background-color:#fff7edf2}@supports (color:color-mix(in lab,red,red)){.bg-orange-50\\/95{background-color:color-mix(in oklab,var(--color-orange-50) 95%,transparent)}}.bg-orange-500{background-color:var(--color-orange-500)}.bg-pink-50{background-color:var(--color-pink-50)}.bg-pink-50\\/40{background-color:#fdf2f866}@supports (color:color-mix(in lab,red,red)){.bg-pink-50\\/40{background-color:color-mix(in oklab,var(--color-pink-50) 40%,transparent)}}.bg-purple-50{background-color:var(--color-purple-50)}.bg-purple-50\\/40{background-color:#faf5ff66}@supports (color:color-mix(in lab,red,red)){.bg-purple-50\\/40{background-color:color-mix(in oklab,var(--color-purple-50) 40%,transparent)}}.bg-purple-50\\/70{background-color:#faf5ffb3}@supports (color:color-mix(in lab,red,red)){.bg-purple-50\\/70{background-color:color-mix(in oklab,var(--color-purple-50) 70%,transparent)}}.bg-purple-50\\/80{background-color:#faf5ffcc}@supports (color:color-mix(in lab,red,red)){.bg-purple-50\\/80{background-color:color-mix(in oklab,var(--color-purple-50) 80%,transparent)}}.bg-purple-100{background-color:var(--color-purple-100)}.bg-purple-300{background-color:var(--color-purple-300)}.bg-purple-300\\/20{background-color:#d9b3ff33}@supports (color:color-mix(in lab,red,red)){.bg-purple-300\\/20{background-color:color-mix(in oklab,var(--color-purple-300) 20%,transparent)}}.bg-purple-500{background-color:var(--color-purple-500)}.bg-purple-600{background-color:var(--color-purple-600)}.bg-red-50{background-color:var(--color-red-50)}.bg-red-100{background-color:var(--color-red-100)}.bg-red-500{background-color:var(--color-red-500)}.bg-red-500\\/20{background-color:#fb2c3633}@supports (color:color-mix(in lab,red,red)){.bg-red-500\\/20{background-color:color-mix(in oklab,var(--color-red-500) 20%,transparent)}}.bg-rose-50{background-color:var(--color-rose-50)}.bg-rose-50\\/70{background-color:#fff1f2b3}@supports (color:color-mix(in lab,red,red)){.bg-rose-50\\/70{background-color:color-mix(in oklab,var(--color-rose-50) 70%,transparent)}}.bg-rose-50\\/80{background-color:#fff1f2cc}@supports (color:color-mix(in lab,red,red)){.bg-rose-50\\/80{background-color:color-mix(in oklab,var(--color-rose-50) 80%,transparent)}}.bg-rose-100{background-color:var(--color-rose-100)}.bg-sky-50{background-color:var(--color-sky-50)}.bg-sky-50\\/80{background-color:#f0f9ffcc}@supports (color:color-mix(in lab,red,red)){.bg-sky-50\\/80{background-color:color-mix(in oklab,var(--color-sky-50) 80%,transparent)}}.bg-sky-100{background-color:var(--color-sky-100)}.bg-slate-50{background-color:var(--color-slate-50)}.bg-slate-50\\/70{background-color:#f8fafcb3}@supports (color:color-mix(in lab,red,red)){.bg-slate-50\\/70{background-color:color-mix(in oklab,var(--color-slate-50) 70%,transparent)}}.bg-slate-50\\/80{background-color:#f8fafccc}@supports (color:color-mix(in lab,red,red)){.bg-slate-50\\/80{background-color:color-mix(in oklab,var(--color-slate-50) 80%,transparent)}}.bg-slate-100{background-color:var(--color-slate-100)}.bg-slate-900{background-color:var(--color-slate-900)}.bg-slate-900\\/65{background-color:#0f172ba6}@supports (color:color-mix(in lab,red,red)){.bg-slate-900\\/65{background-color:color-mix(in oklab,var(--color-slate-900) 65%,transparent)}}.bg-slate-900\\/90{background-color:#0f172be6}@supports (color:color-mix(in lab,red,red)){.bg-slate-900\\/90{background-color:color-mix(in oklab,var(--color-slate-900) 90%,transparent)}}.bg-slate-950{background-color:var(--color-slate-950)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab,red,red)){.bg-white\\/5{background-color:color-mix(in oklab,var(--color-white) 5%,transparent)}}.bg-white\\/15{background-color:#ffffff26}@supports (color:color-mix(in lab,red,red)){.bg-white\\/15{background-color:color-mix(in oklab,var(--color-white) 15%,transparent)}}.bg-white\\/20{background-color:#fff3}@supports (color:color-mix(in lab,red,red)){.bg-white\\/20{background-color:color-mix(in oklab,var(--color-white) 20%,transparent)}}.bg-white\\/30{background-color:#ffffff4d}@supports (color:color-mix(in lab,red,red)){.bg-white\\/30{background-color:color-mix(in oklab,var(--color-white) 30%,transparent)}}.bg-white\\/75{background-color:#ffffffbf}@supports (color:color-mix(in lab,red,red)){.bg-white\\/75{background-color:color-mix(in oklab,var(--color-white) 75%,transparent)}}.bg-white\\/80{background-color:#fffc}@supports (color:color-mix(in lab,red,red)){.bg-white\\/80{background-color:color-mix(in oklab,var(--color-white) 80%,transparent)}}.bg-white\\/90{background-color:#ffffffe6}@supports (color:color-mix(in lab,red,red)){.bg-white\\/90{background-color:color-mix(in oklab,var(--color-white) 90%,transparent)}}.bg-white\\/95{background-color:#fffffff2}@supports (color:color-mix(in lab,red,red)){.bg-white\\/95{background-color:color-mix(in oklab,var(--color-white) 95%,transparent)}}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab}.bg-gradient-to-b,.bg-gradient-to-br{background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab}.bg-gradient-to-r{--tw-gradient-position:to right in oklab}.bg-gradient-to-r,.bg-gradient-to-t{background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-t{--tw-gradient-position:to top in oklab}.from-\\[var\\(--purple-500\\)\\]{--tw-gradient-from:var(--purple-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[var\\(--purple-600\\)\\]{--tw-gradient-from:var(--purple-600);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[var\\(--purple-900\\)\\]\\/75{--tw-gradient-from:var(--purple-900)}@supports (color:color-mix(in lab,red,red)){.from-\\[var\\(--purple-900\\)\\]\\/75{--tw-gradient-from:color-mix(in oklab,var(--purple-900) 75%,transparent)}}.from-\\[var\\(--purple-900\\)\\]\\/75{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-black{--tw-gradient-from:var(--color-black);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-black\\/35{--tw-gradient-from:#00000059}@supports (color:color-mix(in lab,red,red)){.from-black\\/35{--tw-gradient-from:color-mix(in oklab,var(--color-black) 35%,transparent)}}.from-black\\/35{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-black\\/50{--tw-gradient-from:#00000080}@supports (color:color-mix(in lab,red,red)){.from-black\\/50{--tw-gradient-from:color-mix(in oklab,var(--color-black) 50%,transparent)}}.from-black\\/50{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-black\\/55{--tw-gradient-from:#0000008c}@supports (color:color-mix(in lab,red,red)){.from-black\\/55{--tw-gradient-from:color-mix(in oklab,var(--color-black) 55%,transparent)}}.from-black\\/55{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-purple-600{--tw-gradient-from:var(--color-purple-600);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-rose-50{--tw-gradient-from:var(--color-rose-50);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-slate-50{--tw-gradient-from:var(--color-slate-50);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-slate-100{--tw-gradient-from:var(--color-slate-100);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-white{--tw-gradient-from:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-\\[var\\(--purple-50\\)\\]{--tw-gradient-via:var(--purple-50);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-\\[var\\(--purple-50\\)\\]\\/80{--tw-gradient-via:var(--purple-50)}@supports (color:color-mix(in lab,red,red)){.via-\\[var\\(--purple-50\\)\\]\\/80{--tw-gradient-via:color-mix(in oklab,var(--purple-50) 80%,transparent)}}.via-\\[var\\(--purple-50\\)\\]\\/80{--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-black{--tw-gradient-via:var(--color-black);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-black\\/5{--tw-gradient-via:#0000000d}@supports (color:color-mix(in lab,red,red)){.via-black\\/5{--tw-gradient-via:color-mix(in oklab,var(--color-black) 5%,transparent)}}.via-black\\/5{--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-black\\/10{--tw-gradient-via:#0000001a}@supports (color:color-mix(in lab,red,red)){.via-black\\/10{--tw-gradient-via:color-mix(in oklab,var(--color-black) 10%,transparent)}}.via-black\\/10{--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-black\\/15{--tw-gradient-via:#00000026}@supports (color:color-mix(in lab,red,red)){.via-black\\/15{--tw-gradient-via:color-mix(in oklab,var(--color-black) 15%,transparent)}}.via-black\\/15{--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-purple-50{--tw-gradient-via:var(--color-purple-50);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-slate-50{--tw-gradient-via:var(--color-slate-50);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-transparent{--tw-gradient-via:transparent;--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-white{--tw-gradient-via:var(--color-white);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-via) var(--tw-gradient-via-position),var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-\\[var\\(--purple-500\\)\\]{--tw-gradient-to:var(--purple-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[var\\(--purple-600\\)\\]{--tw-gradient-to:var(--purple-600);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-black{--tw-gradient-to:var(--color-black);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-black\\/70{--tw-gradient-to:#000000b3}@supports (color:color-mix(in lab,red,red)){.to-black\\/70{--tw-gradient-to:color-mix(in oklab,var(--color-black) 70%,transparent)}}.to-black\\/70{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-pink-500{--tw-gradient-to:var(--color-pink-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-purple-50{--tw-gradient-to:var(--color-purple-50);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-purple-100{--tw-gradient-to:var(--color-purple-100);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-purple-500{--tw-gradient-to:var(--color-purple-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-white{--tw-gradient-to:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from) var(--tw-gradient-from-position),var(--tw-gradient-to) var(--tw-gradient-to-position))}.bg-cover{background-size:cover}.bg-center{background-position:50%}.bg-no-repeat{background-repeat:no-repeat}.object-cover{-o-object-fit:cover;object-fit:cover}.p-1{padding:calc(var(--spacing)*1)}.p-1\\.5{padding:calc(var(--spacing)*1.5)}.p-2{padding:calc(var(--spacing)*2)}.p-2\\.5{padding:calc(var(--spacing)*2.5)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-5{padding:calc(var(--spacing)*5)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.px-1{padding-inline:calc(var(--spacing)*1)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-2\\.5{padding-inline:calc(var(--spacing)*2.5)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.px-5{padding-inline:calc(var(--spacing)*5)}.px-6{padding-inline:calc(var(--spacing)*6)}.px-8{padding-inline:calc(var(--spacing)*8)}.py-0{padding-block:calc(var(--spacing)*0)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-2{padding-block:calc(var(--spacing)*2)}.py-2\\.5{padding-block:calc(var(--spacing)*2.5)}.py-3{padding-block:calc(var(--spacing)*3)}.py-4{padding-block:calc(var(--spacing)*4)}.py-6{padding-block:calc(var(--spacing)*6)}.py-8{padding-block:calc(var(--spacing)*8)}.py-10{padding-block:calc(var(--spacing)*10)}.pt-2{padding-top:calc(var(--spacing)*2)}.pt-3{padding-top:calc(var(--spacing)*3)}.pt-4{padding-top:calc(var(--spacing)*4)}.pt-5{padding-top:calc(var(--spacing)*5)}.pt-6{padding-top:calc(var(--spacing)*6)}.pt-7{padding-top:calc(var(--spacing)*7)}.pt-\\[72px\\]{padding-top:72px}.pr-1{padding-right:calc(var(--spacing)*1)}.pr-2{padding-right:calc(var(--spacing)*2)}.pb-3{padding-bottom:calc(var(--spacing)*3)}.pb-4{padding-bottom:calc(var(--spacing)*4)}.pb-5{padding-bottom:calc(var(--spacing)*5)}.pb-6{padding-bottom:calc(var(--spacing)*6)}.pb-7{padding-bottom:calc(var(--spacing)*7)}.pb-8{padding-bottom:calc(var(--spacing)*8)}.pb-10{padding-bottom:calc(var(--spacing)*10)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-\\[\\'Rethink_Sans\\'\\]{font-family:Rethink Sans}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-8xl{font-size:var(--text-8xl);line-height:var(--tw-leading,var(--text-8xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-6{--tw-leading:calc(var(--spacing)*6);line-height:calc(var(--spacing)*6)}.leading-7{--tw-leading:calc(var(--spacing)*7);line-height:calc(var(--spacing)*7)}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-light{--tw-font-weight:var(--font-weight-light);font-weight:var(--font-weight-light)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[0\\.2em\\]{--tw-tracking:.2em;letter-spacing:.2em}.tracking-\\[0\\.08em\\]{--tw-tracking:.08em;letter-spacing:.08em}.tracking-\\[0\\.14em\\]{--tw-tracking:.14em;letter-spacing:.14em}.tracking-\\[0\\.16em\\]{--tw-tracking:.16em;letter-spacing:.16em}.tracking-\\[0\\.18em\\]{--tw-tracking:.18em;letter-spacing:.18em}.tracking-\\[0\\.24em\\]{--tw-tracking:.24em;letter-spacing:.24em}.tracking-\\[0\\.25em\\]{--tw-tracking:.25em;letter-spacing:.25em}.tracking-\\[0\\.28em\\]{--tw-tracking:.28em;letter-spacing:.28em}.tracking-\\[0\\.32em\\]{--tw-tracking:.32em;letter-spacing:.32em}.tracking-\\[0\\.35em\\]{--tw-tracking:.35em;letter-spacing:.35em}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-tighter{--tw-tracking:var(--tracking-tighter);letter-spacing:var(--tracking-tighter)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.tracking-widest{--tw-tracking:var(--tracking-widest);letter-spacing:var(--tracking-widest)}.break-words{overflow-wrap:break-word}.whitespace-pre-wrap{white-space:pre-wrap}.text-\\[var\\(--purple-100\\)\\]{color:var(--purple-100)}.text-\\[var\\(--purple-500\\)\\]{color:var(--purple-500)}.text-\\[var\\(--purple-600\\)\\]{color:var(--purple-600)}.text-\\[var\\(--purple-700\\)\\]{color:var(--purple-700)}.text-amber-500{color:var(--color-amber-500)}.text-amber-700{color:var(--color-amber-700)}.text-amber-800{color:var(--color-amber-800)}.text-black{color:var(--color-black)}.text-current{color:currentColor}.text-emerald-700{color:var(--color-emerald-700)}.text-gray-400{color:var(--color-gray-400)}.text-green-600{color:var(--color-green-600)}.text-orange-500{color:var(--color-orange-500)}.text-orange-800{color:var(--color-orange-800)}.text-pink-600{color:var(--color-pink-600)}.text-purple-400{color:var(--color-purple-400)}.text-purple-500{color:var(--color-purple-500)}.text-purple-600{color:var(--color-purple-600)}.text-purple-700{color:var(--color-purple-700)}.text-red-100{color:var(--color-red-100)}.text-red-400{color:var(--color-red-400)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-red-700{color:var(--color-red-700)}.text-rose-300{color:var(--color-rose-300)}.text-rose-400{color:var(--color-rose-400)}.text-rose-700{color:var(--color-rose-700)}.text-rose-900{color:var(--color-rose-900)}.text-sky-500{color:var(--color-sky-500)}.text-sky-700{color:var(--color-sky-700)}.text-slate-200{color:var(--color-slate-200)}.text-slate-300{color:var(--color-slate-300)}.text-slate-400{color:var(--color-slate-400)}.text-slate-500{color:var(--color-slate-500)}.text-slate-600{color:var(--color-slate-600)}.text-slate-700{color:var(--color-slate-700)}.text-slate-800{color:var(--color-slate-800)}.text-slate-900{color:var(--color-slate-900)}.text-slate-950{color:var(--color-slate-950)}.text-white{color:var(--color-white)}.text-white\\/70{color:#ffffffb3}@supports (color:color-mix(in lab,red,red)){.text-white\\/70{color:color-mix(in oklab,var(--color-white) 70%,transparent)}}.text-white\\/75{color:#ffffffbf}@supports (color:color-mix(in lab,red,red)){.text-white\\/75{color:color-mix(in oklab,var(--color-white) 75%,transparent)}}.text-white\\/85{color:#ffffffd9}@supports (color:color-mix(in lab,red,red)){.text-white\\/85{color:color-mix(in oklab,var(--color-white) 85%,transparent)}}.text-white\\/90{color:#ffffffe6}@supports (color:color-mix(in lab,red,red)){.text-white\\/90{color:color-mix(in oklab,var(--color-white) 90%,transparent)}}.capitalize{text-transform:capitalize}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.italic{font-style:italic}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-purple-600{accent-color:var(--color-purple-600)}.opacity-0{opacity:0}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.shadow-\\[var\\(--purple-900\\)\\]\\/30{--tw-shadow-alpha:30%;--tw-shadow:var(--purple-900)}.shadow-\\[var\\(--purple-900\\)\\]\\/30,.shadow-\\[var\\(--purple-900\\)\\]\\/40{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[var\\(--purple-900\\)\\]\\/40{--tw-shadow-alpha:40%;--tw-shadow:var(--purple-900)}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a)}.shadow,.shadow-2xl{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040)}.shadow-\\[0_-15px_40px_-15px_rgba\\(147\\,51\\,234\\,0\\.15\\)\\]{--tw-shadow:0 -15px 40px -15px var(--tw-shadow-color,#9333ea26)}.shadow-\\[0_-15px_40px_-15px_rgba\\(147\\,51\\,234\\,0\\.15\\)\\],.shadow-\\[0_0_12px_rgba\\(147\\,51\\,234\\,0\\.5\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_0_12px_rgba\\(147\\,51\\,234\\,0\\.5\\)\\]{--tw-shadow:0 0 12px var(--tw-shadow-color,#9333ea80)}.shadow-\\[0_24px_60px_rgba\\(15\\,23\\,42\\,0\\.08\\)\\]{--tw-shadow:0 24px 60px var(--tw-shadow-color,#0f172a14)}.shadow-\\[0_24px_60px_rgba\\(15\\,23\\,42\\,0\\.08\\)\\],.shadow-\\[0_30px_80px_rgba\\(15\\,23\\,42\\,0\\.08\\)\\]{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-\\[0_30px_80px_rgba\\(15\\,23\\,42\\,0\\.08\\)\\]{--tw-shadow:0 30px 80px var(--tw-shadow-color,#0f172a14)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d)}.shadow-inner,.shadow-lg{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a)}.shadow-md,.shadow-none{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-none{--tw-shadow:0 0 #0000}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a)}.shadow-sm,.shadow-xl{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a)}.ring{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor)}.ring,.ring-2{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-emerald-200{--tw-shadow-color:oklch(90.5% .093 164.15)}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-200{--tw-shadow-color:color-mix(in oklab,var(--color-emerald-200) var(--tw-shadow-alpha),transparent)}}.shadow-emerald-900{--tw-shadow-color:oklch(37.8% .077 168.94)}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-900{--tw-shadow-color:color-mix(in oklab,var(--color-emerald-900) var(--tw-shadow-alpha),transparent)}}.shadow-emerald-900\\/30{--tw-shadow-color:#004e3b4d}@supports (color:color-mix(in lab,red,red)){.shadow-emerald-900\\/30{--tw-shadow-color:color-mix(in oklab,color-mix(in oklab,var(--color-emerald-900) 30%,transparent) var(--tw-shadow-alpha),transparent)}}.shadow-purple-100{--tw-shadow-color:oklch(94.6% .033 307.174)}@supports (color:color-mix(in lab,red,red)){.shadow-purple-100{--tw-shadow-color:color-mix(in oklab,var(--color-purple-100) var(--tw-shadow-alpha),transparent)}}.shadow-purple-200{--tw-shadow-color:oklch(90.2% .063 306.703)}@supports (color:color-mix(in lab,red,red)){.shadow-purple-200{--tw-shadow-color:color-mix(in oklab,var(--color-purple-200) var(--tw-shadow-alpha),transparent)}}.shadow-purple-300{--tw-shadow-color:oklch(82.7% .119 306.383)}@supports (color:color-mix(in lab,red,red)){.shadow-purple-300{--tw-shadow-color:color-mix(in oklab,var(--color-purple-300) var(--tw-shadow-alpha),transparent)}}.shadow-red-200{--tw-shadow-color:oklch(88.5% .062 18.334)}@supports (color:color-mix(in lab,red,red)){.shadow-red-200{--tw-shadow-color:color-mix(in oklab,var(--color-red-200) var(--tw-shadow-alpha),transparent)}}.shadow-red-900{--tw-shadow-color:oklch(39.6% .141 25.723)}@supports (color:color-mix(in lab,red,red)){.shadow-red-900{--tw-shadow-color:color-mix(in oklab,var(--color-red-900) var(--tw-shadow-alpha),transparent)}}.shadow-red-900\\/30{--tw-shadow-color:#82181a4d}@supports (color:color-mix(in lab,red,red)){.shadow-red-900\\/30{--tw-shadow-color:color-mix(in oklab,color-mix(in oklab,var(--color-red-900) 30%,transparent) var(--tw-shadow-alpha),transparent)}}.ring-\\[var\\(--purple-500\\)\\]\\/50{--tw-ring-color:var(--purple-500)}@supports (color:color-mix(in lab,red,red)){.ring-\\[var\\(--purple-500\\)\\]\\/50{--tw-ring-color:color-mix(in oklab,var(--purple-500) 50%,transparent)}}.ring-pink-300{--tw-ring-color:var(--color-pink-300)}.ring-purple-100{--tw-ring-color:var(--color-purple-100)}.ring-purple-200{--tw-ring-color:var(--color-purple-200)}.ring-purple-300{--tw-ring-color:var(--color-purple-300)}.ring-white{--tw-ring-color:var(--color-white)}.blur-2xl{--tw-blur:blur(var(--blur-2xl))}.blur-2xl,.blur-3xl{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.blur-3xl{--tw-blur:blur(var(--blur-3xl))}.blur-xl{--tw-blur:blur(var(--blur-xl))}.blur-xl,.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px)}.backdrop-blur,.backdrop-blur-md{-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md))}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-duration:var(--tw-duration,var(--default-transition-duration));transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))}.transition-all{transition-duration:var(--tw-duration,var(--default-transition-duration));transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))}.transition-colors{transition-duration:var(--tw-duration,var(--default-transition-duration));transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))}.transition-opacity{transition-duration:var(--tw-duration,var(--default-transition-duration));transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))}.transition-transform{transition-duration:var(--tw-duration,var(--default-transition-duration));transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-700{--tw-duration:.7s;transition-duration:.7s}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.outline-none{--tw-outline-style:none;outline-style:none}@media(hover:hover){.group-hover\\:scale-105:is(:where(.group):hover *){--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:scale-110:is(:where(.group):hover *){--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}}.placeholder\\:text-slate-400::-moz-placeholder{color:var(--color-slate-400)}.placeholder\\:text-slate-400::placeholder{color:var(--color-slate-400)}.placeholder\\:text-slate-500::-moz-placeholder{color:var(--color-slate-500)}.placeholder\\:text-slate-500::placeholder{color:var(--color-slate-500)}@media(hover:hover){.hover\\:-translate-y-1:hover{--tw-translate-y:calc(var(--spacing)*-1);translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:border-purple-200:hover{border-color:var(--color-purple-200)}.hover\\:border-purple-300:hover{border-color:var(--color-purple-300)}.hover\\:border-slate-300:hover{border-color:var(--color-slate-300)}.hover\\:bg-\\[var\\(--purple-600\\)\\]:hover{background-color:var(--purple-600)}.hover\\:bg-\\[var\\(--purple-700\\)\\]:hover{background-color:var(--purple-700)}.hover\\:bg-emerald-600:hover{background-color:var(--color-emerald-600)}.hover\\:bg-purple-50:hover{background-color:var(--color-purple-50)}.hover\\:bg-purple-50\\/30:hover{background-color:#faf5ff4d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-purple-50\\/30:hover{background-color:color-mix(in oklab,var(--color-purple-50) 30%,transparent)}}.hover\\:bg-purple-100:hover{background-color:var(--color-purple-100)}.hover\\:bg-purple-700:hover{background-color:var(--color-purple-700)}.hover\\:bg-red-50:hover{background-color:var(--color-red-50)}.hover\\:bg-red-600:hover{background-color:var(--color-red-600)}.hover\\:bg-slate-50:hover{background-color:var(--color-slate-50)}.hover\\:bg-slate-100:hover{background-color:var(--color-slate-100)}.hover\\:bg-slate-800:hover{background-color:var(--color-slate-800)}.hover\\:bg-white\\/30:hover{background-color:#ffffff4d}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-white\\/30:hover{background-color:color-mix(in oklab,var(--color-white) 30%,transparent)}}.hover\\:text-\\[var\\(--purple-500\\)\\]:hover{color:var(--purple-500)}.hover\\:text-purple-500:hover{color:var(--color-purple-500)}.hover\\:text-red-500:hover{color:var(--color-red-500)}.hover\\:text-slate-600:hover{color:var(--color-slate-600)}.hover\\:text-slate-700:hover{color:var(--color-slate-700)}.hover\\:text-slate-900:hover{color:var(--color-slate-900)}.hover\\:text-white:hover{color:var(--color-white)}.hover\\:opacity-80:hover{opacity:.8}.hover\\:shadow-lg:hover{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus\\:ring:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor)}.focus\\:ring-2:focus,.focus\\:ring:focus{box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor)}.focus\\:ring-\\[var\\(--purple-500\\)\\]\\/50:focus{--tw-ring-color:var(--purple-500)}@supports (color:color-mix(in lab,red,red)){.focus\\:ring-\\[var\\(--purple-500\\)\\]\\/50:focus{--tw-ring-color:color-mix(in oklab,var(--purple-500) 50%,transparent)}}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-\\[0\\.99\\]:active{scale:.99}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-45:disabled{opacity:.45}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.disabled\\:active\\:scale-100:disabled:active{--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}@media(min-width:40rem){.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:px-0{padding-inline:calc(var(--spacing)*0)}.sm\\:px-6{padding-inline:calc(var(--spacing)*6)}.sm\\:py-3{padding-block:calc(var(--spacing)*3)}.sm\\:text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.sm\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}}@media(min-width:48rem){.md\\:max-w-md{max-width:var(--container-md)}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.md\\:shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}@media(min-width:64rem){.lg\\:flex-1{flex:1}.lg\\:flex-row{flex-direction:row}}@media(prefers-color-scheme:dark){.dark\\:bg-black{background-color:var(--color-black)}.dark\\:text-white{color:var(--color-white)}}}:root{--app-font-family:"Rethink Sans","Rethink_Sans","Segoe UI",sans-serif;--purple-50:#faf5ff;--purple-100:#f3e8ff;--purple-200:#e9d5ff;--purple-300:#d8b4fe;--purple-400:#c084fc;--purple-500:#a855f7;--purple-600:#9333ea;--purple-700:#7e22ce;--purple-800:#6b21a8;--purple-900:#581c87;--chat-bg:#f8f0ea;--chat-bg-deep:#efd9d5;--chat-surface:#fff8f5e0;--chat-line:#784f5b29;--chat-ink:#2e1422;--chat-muted:#7b5f6b;--chat-accent:#c24a6a;--chat-accent-strong:#8f2d55}#__nuxt,body,html{min-height:100%}#__nuxt,body,html{font-family:var(--app-font-family)}body{background:radial-gradient(circle at top,#ffffffb3,transparent 36%),linear-gradient(180deg,var(--chat-bg) 0,var(--chat-bg-deep) 100%);color:var(--chat-ink);margin:0}*{box-sizing:border-box}*,:after,:before{font-family:var(--app-font-family)}button,input,textarea{font:inherit}[role=button],a,button{touch-action:manipulation}.hide-scrollbar{-ms-overflow-style:none;scrollbar-width:none}.hide-scrollbar::-webkit-scrollbar{display:none}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-scroll-snap-strictness{syntax:"*";inherits:false;initial-value:proximity}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@keyframes pulse{50%{opacity:.5}}@keyframes bounce{0%,to{animation-timing-function:cubic-bezier(.8,0,1,1);transform:translateY(-25%)}50%{animation-timing-function:cubic-bezier(0,0,.2,1);transform:none}}`, ".fade-up-enter-active[data-v-43ed0fcd],.fade-up-leave-active[data-v-43ed0fcd]{transition:opacity .2s ease,transform .2s ease}.fade-up-enter-from[data-v-43ed0fcd],.fade-up-leave-to[data-v-43ed0fcd]{opacity:0;transform:translateY(8px)}", ".mic-wave[data-v-dedc2548]{align-items:flex-end;display:flex;gap:4px;height:20px}.mic-wave-bar[data-v-dedc2548]{background:#ffffffd9;border-radius:999px;height:18px;opacity:calc(.45 + var(--level, .18)*.55);transform:translateZ(0) scaleY(var(--level,.18));transform-origin:center bottom;transition:transform 80ms linear,opacity 80ms linear;width:4px;will-change:transform,opacity}", ".voice-reactive-wave[data-v-077bfe21]{align-items:flex-end;display:flex;gap:6px;height:64px;justify-content:center}.voice-reactive-wave-bar[data-v-077bfe21]{background:linear-gradient(0deg,#7e22cef2,#c084fce6);border-radius:999px;height:56px;opacity:calc(.4 + var(--level, .18)*.6);transform:translateZ(0) scaleY(var(--level,.18));transform-origin:center bottom;transition:transform 70ms linear,opacity 70ms linear;width:8px;will-change:transform,opacity}.pulse-ring-outer[data-v-077bfe21]{animation:pulse-outer-077bfe21 2.4s ease-in-out infinite;background:#9333ea14;height:calc(100% + 48px);width:calc(100% + 48px)}.pulse-ring-inner[data-v-077bfe21]{animation:pulse-inner-077bfe21 2.4s ease-in-out .4s infinite;background:#9333ea24;height:calc(100% + 24px);width:calc(100% + 24px)}@keyframes pulse-outer-077bfe21{0%,to{opacity:.6;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}@keyframes pulse-inner-077bfe21{0%,to{opacity:.7;transform:scale(.97)}50%{opacity:1;transform:scale(1.03)}}", ".banner-slide-enter-active[data-v-cc073164],.banner-slide-leave-active[data-v-cc073164]{transition:transform .3s cubic-bezier(.34,1.56,.64,1),opacity .25s ease}.banner-slide-enter-from[data-v-cc073164],.banner-slide-leave-to[data-v-cc073164]{opacity:0;transform:translateY(-100%)}.chat-bubble-me[data-v-cc073164]{border-bottom-right-radius:4px}.chat-bubble-partner[data-v-cc073164]{border-top-left-radius:4px}.custom-scrollbar[data-v-cc073164]::-webkit-scrollbar{width:4px}.custom-scrollbar[data-v-cc073164]::-webkit-scrollbar-track{background:transparent}.custom-scrollbar[data-v-cc073164]::-webkit-scrollbar-thumb{background:#0000001a;border-radius:10px}[data-placeholder][data-v-cc073164]:empty:before{color:#94a3b8;content:attr(data-placeholder);font-style:italic;pointer-events:none}[data-placeholder][data-v-cc073164]:focus:empty:before{content:none}"];
  }
});

// .output/server/chunks/build/error-404-styles-1.mjs.mjs
var t;
var init_error_404_styles_1_mjs = __esm({
  ".output/server/chunks/build/error-404-styles-1.mjs.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    t = '.spotlight[data-v-3fc41134]{background:linear-gradient(45deg,#00dc82,#36e4da 50%,#0047e1);bottom:-30vh;filter:blur(20vh);height:40vh}.gradient-border[data-v-3fc41134]{-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:.5rem;position:relative}@media(prefers-color-scheme:light){.gradient-border[data-v-3fc41134]{background-color:#ffffff4d}.gradient-border[data-v-3fc41134]:before{background:linear-gradient(90deg,#e2e2e2,#e2e2e2 25%,#00dc82,#36e4da 75%,#0047e1)}}@media(prefers-color-scheme:dark){.gradient-border[data-v-3fc41134]{background-color:#1414144d}.gradient-border[data-v-3fc41134]:before{background:linear-gradient(90deg,#303030,#303030 25%,#00dc82,#36e4da 75%,#0047e1)}}.gradient-border[data-v-3fc41134]:before{background-size:400% auto;border-radius:.5rem;bottom:0;content:"";left:0;-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:.5;padding:2px;position:absolute;right:0;top:0;transition:background-position .3s ease-in-out,opacity .2s ease-in-out;width:100%}.gradient-border[data-v-3fc41134]:hover:before{background-position:-50% 0;opacity:1}.fixed[data-v-3fc41134]{position:fixed}.left-0[data-v-3fc41134]{left:0}.right-0[data-v-3fc41134]{right:0}.z-10[data-v-3fc41134]{z-index:10}.z-20[data-v-3fc41134]{z-index:20}.grid[data-v-3fc41134]{display:grid}.mb-16[data-v-3fc41134]{margin-bottom:4rem}.mb-8[data-v-3fc41134]{margin-bottom:2rem}.max-w-520px[data-v-3fc41134]{max-width:520px}.min-h-screen[data-v-3fc41134]{min-height:100vh}.w-full[data-v-3fc41134]{width:100%}.flex[data-v-3fc41134]{display:flex}.cursor-pointer[data-v-3fc41134]{cursor:pointer}.place-content-center[data-v-3fc41134]{place-content:center}.items-center[data-v-3fc41134]{align-items:center}.justify-center[data-v-3fc41134]{justify-content:center}.overflow-hidden[data-v-3fc41134]{overflow:hidden}.bg-white[data-v-3fc41134]{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.px-4[data-v-3fc41134]{padding-left:1rem;padding-right:1rem}.px-8[data-v-3fc41134]{padding-left:2rem;padding-right:2rem}.py-2[data-v-3fc41134]{padding-bottom:.5rem;padding-top:.5rem}.text-center[data-v-3fc41134]{text-align:center}.text-8xl[data-v-3fc41134]{font-size:6rem;line-height:1}.text-xl[data-v-3fc41134]{font-size:1.25rem;line-height:1.75rem}.text-black[data-v-3fc41134]{--un-text-opacity:1;color:rgb(0 0 0/var(--un-text-opacity))}.font-light[data-v-3fc41134]{font-weight:300}.font-medium[data-v-3fc41134]{font-weight:500}.leading-tight[data-v-3fc41134]{line-height:1.25}.font-sans[data-v-3fc41134]{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.antialiased[data-v-3fc41134]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media(prefers-color-scheme:dark){.dark\\:bg-black[data-v-3fc41134]{--un-bg-opacity:1;background-color:rgb(0 0 0/var(--un-bg-opacity))}.dark\\:text-white[data-v-3fc41134]{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media(min-width:640px){.sm\\:px-0[data-v-3fc41134]{padding-left:0;padding-right:0}.sm\\:px-6[data-v-3fc41134]{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-3[data-v-3fc41134]{padding-bottom:.75rem;padding-top:.75rem}.sm\\:text-4xl[data-v-3fc41134]{font-size:2.25rem;line-height:2.5rem}.sm\\:text-xl[data-v-3fc41134]{font-size:1.25rem;line-height:1.75rem}}';
  }
});

// .output/server/chunks/build/error-404-styles.wRz_-Rw1.mjs
var error_404_styles_wRz_Rw1_exports = {};
__export(error_404_styles_wRz_Rw1_exports, {
  default: () => r2
});
var r2;
var init_error_404_styles_wRz_Rw1 = __esm({
  ".output/server/chunks/build/error-404-styles.wRz_-Rw1.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_error_404_styles_1_mjs();
    r2 = [t, t];
  }
});

// .output/server/chunks/build/error-500-styles-1.mjs.mjs
var t2;
var init_error_500_styles_1_mjs = __esm({
  ".output/server/chunks/build/error-500-styles-1.mjs.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    t2 = ".spotlight[data-v-bfd09c70]{background:linear-gradient(45deg,#00dc82,#36e4da 50%,#0047e1);filter:blur(20vh)}.fixed[data-v-bfd09c70]{position:fixed}.-bottom-1\\/2[data-v-bfd09c70]{bottom:-50%}.left-0[data-v-bfd09c70]{left:0}.right-0[data-v-bfd09c70]{right:0}.grid[data-v-bfd09c70]{display:grid}.mb-16[data-v-bfd09c70]{margin-bottom:4rem}.mb-8[data-v-bfd09c70]{margin-bottom:2rem}.h-1\\/2[data-v-bfd09c70]{height:50%}.max-w-520px[data-v-bfd09c70]{max-width:520px}.min-h-screen[data-v-bfd09c70]{min-height:100vh}.place-content-center[data-v-bfd09c70]{place-content:center}.overflow-hidden[data-v-bfd09c70]{overflow:hidden}.bg-white[data-v-bfd09c70]{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.px-8[data-v-bfd09c70]{padding-left:2rem;padding-right:2rem}.text-center[data-v-bfd09c70]{text-align:center}.text-8xl[data-v-bfd09c70]{font-size:6rem;line-height:1}.text-xl[data-v-bfd09c70]{font-size:1.25rem;line-height:1.75rem}.text-black[data-v-bfd09c70]{--un-text-opacity:1;color:rgb(0 0 0/var(--un-text-opacity))}.font-light[data-v-bfd09c70]{font-weight:300}.font-medium[data-v-bfd09c70]{font-weight:500}.leading-tight[data-v-bfd09c70]{line-height:1.25}.font-sans[data-v-bfd09c70]{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.antialiased[data-v-bfd09c70]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media(prefers-color-scheme:dark){.dark\\:bg-black[data-v-bfd09c70]{--un-bg-opacity:1;background-color:rgb(0 0 0/var(--un-bg-opacity))}.dark\\:text-white[data-v-bfd09c70]{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media(min-width:640px){.sm\\:px-0[data-v-bfd09c70]{padding-left:0;padding-right:0}.sm\\:text-4xl[data-v-bfd09c70]{font-size:2.25rem;line-height:2.5rem}}";
  }
});

// .output/server/chunks/build/error-500-styles.TwxDbBgG.mjs
var error_500_styles_TwxDbBgG_exports = {};
__export(error_500_styles_TwxDbBgG_exports, {
  default: () => r3
});
var r3;
var init_error_500_styles_TwxDbBgG = __esm({
  ".output/server/chunks/build/error-500-styles.TwxDbBgG.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_error_500_styles_1_mjs();
    r3 = [t2, t2];
  }
});

// .output/server/chunks/build/error-404-styles.BNmKahfp.mjs
var error_404_styles_BNmKahfp_exports = {};
__export(error_404_styles_BNmKahfp_exports, {
  default: () => r4
});
var r4;
var init_error_404_styles_BNmKahfp = __esm({
  ".output/server/chunks/build/error-404-styles.BNmKahfp.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_error_404_styles_1_mjs();
    r4 = [t];
  }
});

// .output/server/chunks/build/error-500-styles.Cx3AJg0u.mjs
var error_500_styles_Cx3AJg0u_exports = {};
__export(error_500_styles_Cx3AJg0u_exports, {
  default: () => r5
});
var r5;
var init_error_500_styles_Cx3AJg0u = __esm({
  ".output/server/chunks/build/error-500-styles.Cx3AJg0u.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_error_500_styles_1_mjs();
    r5 = [t2];
  }
});

// .output/server/chunks/build/styles.mjs
var styles_exports = {};
__export(styles_exports, {
  default: () => e3
});
var interopDefault, e3;
var init_styles = __esm({
  ".output/server/chunks/build/styles.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    interopDefault = /* @__PURE__ */ __name((e5) => e5.default || e5 || [], "interopDefault");
    e3 = { "node_modules/nuxt/dist/app/entry.js": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_entry_styles_CH8FZ25U(), entry_styles_CH8FZ25U_exports)).then(interopDefault), "node_modules/nuxt/dist/app/entry.js"), "node_modules/nuxt/dist/app/components/error-404.vue": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_error_404_styles_wRz_Rw1(), error_404_styles_wRz_Rw1_exports)).then(interopDefault), "node_modules/nuxt/dist/app/components/error-404.vue"), "node_modules/nuxt/dist/app/components/error-500.vue": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_error_500_styles_TwxDbBgG(), error_500_styles_TwxDbBgG_exports)).then(interopDefault), "node_modules/nuxt/dist/app/components/error-500.vue"), "node_modules/nuxt/dist/app/components/error-404.vue?vue&type=style&index=0&scoped=3fc41134&lang.css": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_error_404_styles_BNmKahfp(), error_404_styles_BNmKahfp_exports)).then(interopDefault), "node_modules/nuxt/dist/app/components/error-404.vue?vue&type=style&index=0&scoped=3fc41134&lang.css"), "node_modules/nuxt/dist/app/components/error-500.vue?vue&type=style&index=0&scoped=bfd09c70&lang.css": /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_error_500_styles_Cx3AJg0u(), error_500_styles_Cx3AJg0u_exports)).then(interopDefault), "node_modules/nuxt/dist/app/components/error-500.vue?vue&type=style&index=0&scoped=bfd09c70&lang.css") };
  }
});

// .output/server/chunks/build/v3.mjs
function useHead2(o4, s4 = {}) {
  const u2 = (function(r7) {
    var o5;
    const s5 = r7 || tryUseNuxtApp();
    return (null == (o5 = null == s5 ? void 0 : s5.ssrContext) ? void 0 : o5.head) || (null == s5 ? void 0 : s5.runWithContext(() => {
      if (Wt.hasInjectionContext()) return Wt.inject(pr);
    }));
  })(s4.nuxt);
  if (u2) return useHead(o4, { head: u2, ...s4 });
}
var _export_sfc;
var init_v3 = __esm({
  ".output/server/chunks/build/v3.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_server();
    init_renderer();
    _export_sfc = /* @__PURE__ */ __name((t4, n) => {
      const r7 = t4.__vccOpts || t4;
      for (const [t5, e5] of n) r7[t5] = e5;
      return r7;
    }, "_export_sfc");
    __name(useHead2, "useHead");
  }
});

// .output/server/chunks/build/error-404.vue.mjs
var error_404_vue_exports = {};
__export(error_404_vue_exports, {
  default: () => x
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
function defineNuxtLink(a7) {
  const n = a7.componentName || "NuxtLink";
  function isHashLinkWithoutHashMode(e5) {
    return "string" == typeof e5 && e5.startsWith("#");
  }
  __name(isHashLinkWithoutHashMode, "isHashLinkWithoutHashMode");
  function resolveTrailingSlashBehavior(e5, t4) {
    if (!e5 || "append" !== a7.trailingSlash && "remove" !== a7.trailingSlash) return e5;
    if ("string" == typeof e5) return applyTrailingSlashBehavior(e5, a7.trailingSlash);
    const r7 = "path" in e5 && void 0 !== e5.path ? e5.path : t4(e5).path;
    return { ...e5, name: void 0, path: applyTrailingSlashBehavior(r7, a7.trailingSlash) };
  }
  __name(resolveTrailingSlashBehavior, "resolveTrailingSlashBehavior");
  function useNuxtLink(e5) {
    const a8 = useRouter(), n2 = useRuntimeConfig(), l3 = Wt.computed(() => !!e5.target && "_self" !== e5.target), c3 = Wt.computed(() => {
      const r7 = e5.to || e5.href || "";
      return "string" == typeof r7 && hasProtocol(r7, { acceptRelative: true });
    }), p4 = Wt.resolveComponent("RouterLink"), f3 = p4 && "string" != typeof p4 ? p4.useLink : void 0, v3 = Wt.computed(() => {
      if (e5.external) return true;
      const t4 = e5.to || e5.href || "";
      return "object" != typeof t4 && ("" === t4 || c3.value);
    }), h3 = Wt.computed(() => {
      const t4 = e5.to || e5.href || "";
      return v3.value ? t4 : resolveTrailingSlashBehavior(t4, a8.resolve);
    }), m4 = v3.value || null == f3 ? void 0 : f3({ ...e5, to: h3 }), g4 = Wt.computed(() => {
      var e6;
      if (!h3.value || c3.value || isHashLinkWithoutHashMode(h3.value)) return h3.value;
      if (v3.value) {
        const e7 = "object" == typeof h3.value && "path" in h3.value ? resolveRouteObject(h3.value) : h3.value;
        return resolveTrailingSlashBehavior("object" == typeof e7 ? a8.resolve(e7).href : e7, a8.resolve);
      }
      return "object" == typeof h3.value ? (null == (e6 = a8.resolve(h3.value)) ? void 0 : e6.href) ?? null : resolveTrailingSlashBehavior(joinURL(n2.app.baseURL, h3.value), a8.resolve);
    });
    return { to: h3, hasTarget: l3, isAbsoluteUrl: c3, isExternal: v3, href: g4, isActive: (null == m4 ? void 0 : m4.isActive) ?? Wt.computed(() => h3.value === a8.currentRoute.value.path), isExactActive: (null == m4 ? void 0 : m4.isExactActive) ?? Wt.computed(() => h3.value === a8.currentRoute.value.path), route: (null == m4 ? void 0 : m4.route) ?? Wt.computed(() => a8.resolve(h3.value)), async navigate(t4) {
      await navigateTo(g4.value, { replace: e5.replace, external: v3.value || l3.value });
    } };
  }
  __name(useNuxtLink, "useNuxtLink");
  return Wt.defineComponent({ name: n, props: { to: { type: [String, Object], default: void 0, required: false }, href: { type: [String, Object], default: void 0, required: false }, target: { type: String, default: void 0, required: false }, rel: { type: String, default: void 0, required: false }, noRel: { type: Boolean, default: void 0, required: false }, prefetch: { type: Boolean, default: void 0, required: false }, prefetchOn: { type: [String, Object], default: void 0, required: false }, noPrefetch: { type: Boolean, default: void 0, required: false }, activeClass: { type: String, default: void 0, required: false }, exactActiveClass: { type: String, default: void 0, required: false }, prefetchedClass: { type: String, default: void 0, required: false }, replace: { type: Boolean, default: void 0, required: false }, ariaCurrentValue: { type: String, default: void 0, required: false }, external: { type: Boolean, default: void 0, required: false }, custom: { type: Boolean, default: void 0, required: false } }, useLink: useNuxtLink, setup(t4, { slots: r7 }) {
    useRouter();
    const { to: n2, href: s4, navigate: u2, isExternal: d3, hasTarget: c3, isAbsoluteUrl: p4 } = useNuxtLink(t4);
    Wt.ref(false);
    async function prefetch(e5 = useNuxtApp()) {
    }
    __name(prefetch, "prefetch");
    return () => {
      var i3;
      if (!d3.value && !c3.value && !isHashLinkWithoutHashMode(n2.value)) {
        const e5 = { ref: void 0, to: n2.value, activeClass: t4.activeClass || a7.activeClass, exactActiveClass: t4.exactActiveClass || a7.exactActiveClass, replace: t4.replace, ariaCurrentValue: t4.ariaCurrentValue, custom: t4.custom };
        return t4.custom || (e5.rel = t4.rel || void 0), Wt.h(Wt.resolveComponent("RouterLink"), e5, r7.default);
      }
      const l3 = t4.target || null, f3 = ((...e5) => e5.find((e6) => void 0 !== e6))(t4.noRel ? "" : t4.rel, a7.externalRelAttribute, p4.value || c3.value ? "noopener noreferrer" : "") || null;
      return t4.custom ? r7.default ? r7.default({ href: s4.value, navigate: u2, prefetch, get route() {
        if (!s4.value) return;
        const t5 = new URL(s4.value, "http://localhost");
        return { path: t5.pathname, fullPath: t5.pathname, get query() {
          return parseQuery(t5.search);
        }, hash: t5.hash, params: {}, name: void 0, matched: [], redirectedFrom: void 0, meta: {}, href: s4.value };
      }, rel: f3, target: l3, isExternal: d3.value || c3.value, isActive: false, isExactActive: false }) : null : Wt.h("a", { ref: void 0, href: s4.value || null, rel: f3, target: l3 }, null == (i3 = r7.default) ? void 0 : i3.call(r7));
    };
  } });
}
function applyTrailingSlashBehavior(e5, r7) {
  const o4 = "append" === r7 ? withTrailingSlash : withoutTrailingSlash;
  return hasProtocol(e5) && !e5.startsWith("http") ? e5 : o4(e5, true);
}
var g, y, b, x;
var init_error_404_vue = __esm({
  ".output/server/chunks/build/error-404.vue.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_server();
    init_v3();
    init_renderer();
    __name(defineNuxtLink, "defineNuxtLink");
    g = defineNuxtLink(Gt);
    __name(applyTrailingSlashBehavior, "applyTrailingSlashBehavior");
    y = { __name: "error-404", __ssrInlineRender: true, props: { appName: { type: String, default: "Nuxt" }, version: { type: String, default: "" }, statusCode: { type: Number, default: 404 }, statusMessage: { type: String, default: "Not Found" }, description: { type: String, default: "Sorry, the page you are looking for could not be found." }, backHome: { type: String, default: "Go back home" } }, setup(e5) {
      const t4 = e5;
      return useHead2({ title: `${t4.statusCode} - ${t4.statusMessage} | ${t4.appName}`, script: [{ innerHTML: `!function(){const e=document.createElement("link").relList;if(!(e&&e.supports&&e.supports("modulepreload"))){for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver((e=>{for(const o of e)if("childList"===o.type)for(const e of o.addedNodes)"LINK"===e.tagName&&"modulepreload"===e.rel&&r(e)})).observe(document,{childList:!0,subtree:!0})}function r(e){if(e.ep)return;e.ep=!0;const r=function(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),"use-credentials"===e.crossOrigin?r.credentials="include":"anonymous"===e.crossOrigin?r.credentials="omit":r.credentials="same-origin",r}(e);fetch(e.href,r)}}();` }], style: [{ innerHTML: '*,:after,:before{border-color:var(--un-default-border-color,#e5e7eb);border-style:solid;border-width:0;box-sizing:border-box}:after,:before{--un-content:""}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-moz-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}body{line-height:inherit;margin:0}h1{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}h1,p{margin:0}*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }' }] }), (t5, r7, a7, n) => {
        const i3 = g;
        r7(`<div${ssrRenderAttrs(Wt.mergeProps({ class: "antialiased bg-white dark:bg-black dark:text-white font-sans grid min-h-screen overflow-hidden place-content-center text-black" }, n))} data-v-3fc41134><div class="fixed left-0 right-0 spotlight z-10" data-v-3fc41134></div><div class="max-w-520px text-center z-20" data-v-3fc41134><h1 class="font-medium mb-8 sm:text-10xl text-8xl" data-v-3fc41134>${ssrInterpolate(e5.statusCode)}</h1><p class="font-light leading-tight mb-16 px-8 sm:px-0 sm:text-4xl text-xl" data-v-3fc41134>${ssrInterpolate(e5.description)}</p><div class="flex items-center justify-center w-full" data-v-3fc41134>`), r7(ssrRenderComponent(i3, { to: "/", class: "cursor-pointer gradient-border px-4 py-2 sm:px-6 sm:py-3 sm:text-xl text-md" }, { default: Wt.withCtx((t6, r8, a8, n2) => {
          if (!r8) return [Wt.createTextVNode(Wt.toDisplayString(e5.backHome), 1)];
          r8(`${ssrInterpolate(e5.backHome)}`);
        }), _: 1 }, a7)), r7("</div></div></div>");
      };
    } };
    b = y.setup;
    y.setup = (e5, t4) => {
      const r7 = Wt.useSSRContext();
      return (r7.modules || (r7.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/error-404.vue"), b ? b(e5, t4) : void 0;
    };
    x = _export_sfc(y, [["__scopeId", "data-v-3fc41134"]]);
  }
});

// .output/server/chunks/build/error-500.vue.mjs
var error_500_vue_exports = {};
__export(error_500_vue_exports, {
  default: () => a
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var s, i, a;
var init_error_500_vue = __esm({
  ".output/server/chunks/build/error-500.vue.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_v3();
    init_server();
    init_renderer();
    init_nitro();
    s = { __name: "error-500", __ssrInlineRender: true, props: { appName: { type: String, default: "Nuxt" }, version: { type: String, default: "" }, statusCode: { type: Number, default: 500 }, statusMessage: { type: String, default: "Server error" }, description: { type: String, default: "This page is temporarily unavailable." } }, setup(e5) {
      const s4 = e5;
      return useHead2({ title: `${s4.statusCode} - ${s4.statusMessage} | ${s4.appName}`, script: [{ innerHTML: `!function(){const e=document.createElement("link").relList;if(!(e&&e.supports&&e.supports("modulepreload"))){for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver((e=>{for(const o of e)if("childList"===o.type)for(const e of o.addedNodes)"LINK"===e.tagName&&"modulepreload"===e.rel&&r(e)})).observe(document,{childList:!0,subtree:!0})}function r(e){if(e.ep)return;e.ep=!0;const r=function(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),"use-credentials"===e.crossOrigin?r.credentials="include":"anonymous"===e.crossOrigin?r.credentials="omit":r.credentials="same-origin",r}(e);fetch(e.href,r)}}();` }], style: [{ innerHTML: '*,:after,:before{border-color:var(--un-default-border-color,#e5e7eb);border-style:solid;border-width:0;box-sizing:border-box}:after,:before{--un-content:""}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-moz-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}body{line-height:inherit;margin:0}h1{font-size:inherit;font-weight:inherit}h1,p{margin:0}*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }' }] }), (t4, s5, i3, a7) => {
        s5(`<div${ssrRenderAttrs(Wt.mergeProps({ class: "antialiased bg-white dark:bg-black dark:text-white font-sans grid min-h-screen overflow-hidden place-content-center text-black" }, a7))} data-v-bfd09c70><div class="-bottom-1/2 fixed h-1/2 left-0 right-0 spotlight" data-v-bfd09c70></div><div class="max-w-520px text-center" data-v-bfd09c70><h1 class="font-medium mb-8 sm:text-10xl text-8xl" data-v-bfd09c70>${ssrInterpolate(e5.statusCode)}</h1><p class="font-light leading-tight mb-16 px-8 sm:px-0 sm:text-4xl text-xl" data-v-bfd09c70>${ssrInterpolate(e5.description)}</p></div></div>`);
      };
    } };
    i = s.setup;
    s.setup = (e5, t4) => {
      const n = Wt.useSSRContext();
      return (n.modules || (n.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/error-500.vue"), i ? i(e5, t4) : void 0;
    };
    a = _export_sfc(s, [["__scopeId", "data-v-bfd09c70"]]);
  }
});

// .output/server/chunks/build/server.mjs
var server_exports = {};
__export(server_exports, {
  a: () => useNuxtApp,
  b: () => useRuntimeConfig,
  c: () => Gt,
  n: () => navigateTo,
  r: () => resolveRouteObject,
  s: () => _n,
  t: () => tryUseNuxtApp,
  u: () => useRouter,
  v: () => Wt
});
function registerRuntimeHelpers(e5) {
  Object.getOwnPropertySymbols(e5).forEach((t4) => {
    De[t4] = e5[t4];
  });
}
function createRoot(e5, t4 = "") {
  return { type: 0, source: t4, children: e5, helpers: /* @__PURE__ */ new Set(), components: [], directives: [], hoists: [], imports: [], cached: [], temps: 0, codegenNode: void 0, loc: we };
}
function createVNodeCall(e5, t4, n, s4, r7, o4, i3, a7 = false, c3 = false, l3 = false, p4 = we) {
  return e5 && (a7 ? (e5.helper(Z), e5.helper(getVNodeBlockHelper(e5.inSSR, l3))) : e5.helper(getVNodeHelper(e5.inSSR, l3)), i3 && e5.helper(de)), { type: 13, tag: t4, props: n, children: s4, patchFlag: r7, dynamicProps: o4, directives: i3, isBlock: a7, disableTracking: c3, isComponent: l3, loc: p4 };
}
function createArrayExpression(e5, t4 = we) {
  return { type: 17, loc: t4, elements: e5 };
}
function createObjectExpression(e5, t4 = we) {
  return { type: 15, loc: t4, properties: e5 };
}
function createObjectProperty(e5, t4) {
  return { type: 16, loc: we, key: isString(e5) ? createSimpleExpression(e5, true) : e5, value: t4 };
}
function createSimpleExpression(e5, t4 = false, n = we, s4 = 0) {
  return { type: 4, loc: n, content: e5, isStatic: t4, constType: t4 ? 3 : s4 };
}
function createCompoundExpression(e5, t4 = we) {
  return { type: 8, loc: t4, children: e5 };
}
function createCallExpression(e5, t4 = [], n = we) {
  return { type: 14, loc: n, callee: e5, arguments: t4 };
}
function createFunctionExpression(e5, t4 = void 0, n = false, s4 = false, r7 = we) {
  return { type: 18, params: e5, returns: t4, newline: n, isSlot: s4, loc: r7 };
}
function createConditionalExpression(e5, t4, n, s4 = true) {
  return { type: 19, test: e5, consequent: t4, alternate: n, newline: s4, loc: we };
}
function createCacheExpression(e5, t4, n = false, s4 = false) {
  return { type: 20, index: e5, value: t4, needPauseTracking: n, inVOnce: s4, needArraySpread: false, loc: we };
}
function createBlockStatement(e5) {
  return { type: 21, body: e5, loc: we };
}
function getVNodeHelper(e5, t4) {
  return e5 || t4 ? ne : se2;
}
function getVNodeBlockHelper(e5, t4) {
  return e5 || t4 ? ee : te;
}
function convertToBlock(e5, { helper: t4, removeHelper: n, inSSR: s4 }) {
  e5.isBlock || (e5.isBlock = true, n(getVNodeHelper(s4, e5.isComponent)), t4(Z), t4(getVNodeBlockHelper(s4, e5.isComponent)));
}
function isTagStartChar(e5) {
  return e5 >= 97 && e5 <= 122 || e5 >= 65 && e5 <= 90;
}
function isWhitespace(e5) {
  return 32 === e5 || 10 === e5 || 9 === e5 || 12 === e5 || 13 === e5;
}
function isEndOfTagSection(e5) {
  return 47 === e5 || 62 === e5 || isWhitespace(e5);
}
function toCharCodes(e5) {
  const t4 = new Uint8Array(e5.length);
  for (let n = 0; n < e5.length; n++) t4[n] = e5.charCodeAt(n);
  return t4;
}
function getCompatValue(e5, { compatConfig: t4 }) {
  const n = t4 && t4[e5];
  return "MODE" === e5 ? n || 3 : n;
}
function isCompatEnabled(e5, t4) {
  const n = getCompatValue("MODE", t4), s4 = getCompatValue(e5, t4);
  return 3 === n ? true === s4 : false !== s4;
}
function checkCompatEnabled(e5, t4, n, ...s4) {
  return isCompatEnabled(e5, t4);
}
function defaultOnError(e5) {
  throw e5;
}
function defaultOnWarn(e5) {
}
function createCompilerError(e5, t4, n, s4) {
  const r7 = new SyntaxError(String(`https://vuejs.org/error-reference/#compiler-${e5}`));
  return r7.code = e5, r7.loc = t4, r7;
}
function walkBlockDeclarations(e5, t4) {
  const n = "SwitchCase" === e5.type ? e5.consequent : e5.body;
  for (const e6 of n) if ("VariableDeclaration" === e6.type) {
    if (e6.declare) continue;
    for (const n2 of e6.declarations) for (const e7 of extractIdentifiers(n2.id)) t4(e7);
  } else if ("FunctionDeclaration" === e6.type || "ClassDeclaration" === e6.type) {
    if (e6.declare || !e6.id) continue;
    t4(e6.id);
  } else isForStatement(e6) ? walkForStatement(e6, true, t4) : "SwitchStatement" === e6.type && walkSwitchStatement(e6, true, t4);
}
function isForStatement(e5) {
  return "ForOfStatement" === e5.type || "ForInStatement" === e5.type || "ForStatement" === e5.type;
}
function walkForStatement(e5, t4, n) {
  const s4 = "ForStatement" === e5.type ? e5.init : e5.left;
  if (s4 && "VariableDeclaration" === s4.type && ("var" === s4.kind ? t4 : !t4)) for (const e6 of s4.declarations) for (const t5 of extractIdentifiers(e6.id)) n(t5);
}
function walkSwitchStatement(e5, t4, n) {
  for (const s4 of e5.cases) {
    for (const e6 of s4.consequent) if ("VariableDeclaration" === e6.type && ("var" === e6.kind ? t4 : !t4)) for (const t5 of e6.declarations) for (const e7 of extractIdentifiers(t5.id)) n(e7);
    walkBlockDeclarations(s4, n);
  }
}
function extractIdentifiers(e5, t4 = []) {
  switch (e5.type) {
    case "Identifier":
      t4.push(e5);
      break;
    case "MemberExpression":
      let n = e5;
      for (; "MemberExpression" === n.type; ) n = n.object;
      t4.push(n);
      break;
    case "ObjectPattern":
      for (const n2 of e5.properties) "RestElement" === n2.type ? extractIdentifiers(n2.argument, t4) : extractIdentifiers(n2.value, t4);
      break;
    case "ArrayPattern":
      e5.elements.forEach((e6) => {
        e6 && extractIdentifiers(e6, t4);
      });
      break;
    case "RestElement":
      extractIdentifiers(e5.argument, t4);
      break;
    case "AssignmentPattern":
      extractIdentifiers(e5.left, t4);
  }
  return t4;
}
function isCoreComponent(e5) {
  switch (e5) {
    case "Teleport":
    case "teleport":
      return K2;
    case "Suspense":
    case "suspense":
      return Y;
    case "KeepAlive":
    case "keep-alive":
      return z2;
    case "BaseTransition":
    case "base-transition":
      return Q;
  }
}
function advancePositionWithMutation(e5, t4, n = t4.length) {
  let s4 = 0, r7 = -1;
  for (let e6 = 0; e6 < n; e6++) 10 === t4.charCodeAt(e6) && (s4++, r7 = e6);
  return e5.offset += n, e5.line += s4, e5.column = -1 === r7 ? e5.column + n : n - r7, e5;
}
function findDir(e5, t4, n = false) {
  for (let s4 = 0; s4 < e5.props.length; s4++) {
    const r7 = e5.props[s4];
    if (7 === r7.type && (n || r7.exp) && (isString(t4) ? r7.name === t4 : t4.test(r7.name))) return r7;
  }
}
function findProp(e5, t4, n = false, s4 = false) {
  for (let r7 = 0; r7 < e5.props.length; r7++) {
    const o4 = e5.props[r7];
    if (6 === o4.type) {
      if (n) continue;
      if (o4.name === t4 && (o4.value || s4)) return o4;
    } else if ("bind" === o4.name && (o4.exp || s4) && isStaticArgOf(o4.arg, t4)) return o4;
  }
}
function isStaticArgOf(e5, t4) {
  return !(!e5 || !isStaticExp(e5) || e5.content !== t4);
}
function hasDynamicKeyVBind(e5) {
  return e5.props.some((e6) => !(7 !== e6.type || "bind" !== e6.name || e6.arg && 4 === e6.arg.type && e6.arg.isStatic));
}
function isText$1(e5) {
  return 5 === e5.type || 2 === e5.type;
}
function isVPre(e5) {
  return 7 === e5.type && "pre" === e5.name;
}
function isVSlot(e5) {
  return 7 === e5.type && "slot" === e5.name;
}
function isTemplateNode(e5) {
  return 1 === e5.type && 3 === e5.tagType;
}
function isSlotOutlet(e5) {
  return 1 === e5.type && 2 === e5.tagType;
}
function getUnnormalizedProps(e5, t4 = []) {
  if (e5 && !isString(e5) && 14 === e5.type) {
    const n = e5.callee;
    if (!isString(n) && Ye.has(n)) return getUnnormalizedProps(e5.arguments[0], t4.concat(e5));
  }
  return [e5, t4];
}
function injectProp(e5, t4, n) {
  let s4, r7, o4 = 13 === e5.type ? e5.props : e5.arguments[2], i3 = [];
  if (o4 && !isString(o4) && 14 === o4.type) {
    const e6 = getUnnormalizedProps(o4);
    o4 = e6[0], i3 = e6[1], r7 = i3[i3.length - 1];
  }
  if (null == o4 || isString(o4)) s4 = createObjectExpression([t4]);
  else if (14 === o4.type) {
    const e6 = o4.arguments[0];
    isString(e6) || 15 !== e6.type ? o4.callee === ye ? s4 = createCallExpression(n.helper(Ee), [createObjectExpression([t4]), o4]) : o4.arguments.unshift(createObjectExpression([t4])) : hasProp(t4, e6) || e6.properties.unshift(t4), !s4 && (s4 = o4);
  } else 15 === o4.type ? (hasProp(t4, o4) || o4.properties.unshift(t4), s4 = o4) : (s4 = createCallExpression(n.helper(Ee), [createObjectExpression([t4]), o4]), r7 && r7.callee === xe && (r7 = i3[i3.length - 2]));
  13 === e5.type ? r7 ? r7.arguments[0] = s4 : e5.props = s4 : r7 ? r7.arguments[0] = s4 : e5.arguments[2] = s4;
}
function hasProp(e5, t4) {
  let n = false;
  if (4 === e5.key.type) {
    const s4 = e5.key.content;
    n = t4.properties.some((e6) => 4 === e6.key.type && e6.key.content === s4);
  }
  return n;
}
function toValidAssetId(e5, t4) {
  return `_${t4}_${e5.replace(/[^\w]/g, (t5, n) => "-" === t5 ? "_" : e5.charCodeAt(n).toString())}`;
}
function getMemoedVNodeCall(e5) {
  return 14 === e5.type && e5.callee === Pe ? e5.arguments[1].returns : e5;
}
function isAllWhitespace(e5) {
  for (let t4 = 0; t4 < e5.length; t4++) if (!isWhitespace(e5.charCodeAt(t4))) return false;
  return true;
}
function isWhitespaceText(e5) {
  return 2 === e5.type && isAllWhitespace(e5.content) || 12 === e5.type && isWhitespaceText(e5.content);
}
function isCommentOrWhitespace(e5) {
  return 3 === e5.type || isWhitespaceText(e5);
}
function getSlice(e5, t4) {
  return tt.slice(e5, t4);
}
function endOpenTag(e5) {
  dt.inSFCRoot && (nt.innerLoc = getLoc(e5 + 1, e5 + 1)), addNode(nt);
  const { tag: t4, ns: n } = nt;
  0 === n && Ze.isPreTag(t4) && at++, Ze.isVoidTag(t4) ? onCloseTag(nt, e5) : (pt.unshift(nt), 1 !== n && 2 !== n || (dt.inXML = true)), nt = null;
}
function onText(e5, t4, n) {
  {
    const t5 = pt[0] && pt[0].tag;
    "script" !== t5 && "style" !== t5 && e5.includes("&") && (e5 = Ze.decodeEntities(e5, false));
  }
  const s4 = pt[0] || et, r7 = s4.children[s4.children.length - 1];
  r7 && 2 === r7.type ? (r7.content += e5, setLocEnd(r7.loc, n)) : s4.children.push({ type: 2, content: e5, loc: getLoc(t4, n) });
}
function onCloseTag(e5, t4, n = false) {
  setLocEnd(e5.loc, n ? backTrack(t4, 60) : (function(e6, t5) {
    let n2 = e6;
    for (; tt.charCodeAt(n2) !== t5 && n2 < tt.length - 1; ) n2++;
    return n2;
  })(t4, 62) + 1), dt.inSFCRoot && (e5.children.length ? e5.innerLoc.end = D({}, e5.children[e5.children.length - 1].loc.end) : e5.innerLoc.end = D({}, e5.innerLoc.start), e5.innerLoc.source = getSlice(e5.innerLoc.start.offset, e5.innerLoc.end.offset));
  const { tag: s4, ns: r7, children: o4 } = e5;
  if (ct || ("slot" === s4 ? e5.tagType = 2 : isFragmentTemplate(e5) ? e5.tagType = 3 : (function({ tag: e6, props: t5 }) {
    if (Ze.isCustomElement(e6)) return false;
    if ("component" === e6 || (n2 = e6.charCodeAt(0), n2 > 64 && n2 < 91) || isCoreComponent(e6) || Ze.isBuiltInComponent && Ze.isBuiltInComponent(e6) || Ze.isNativeTag && !Ze.isNativeTag(e6)) return true;
    var n2;
    for (let e7 = 0; e7 < t5.length; e7++) {
      const n3 = t5[e7];
      if (6 === n3.type) {
        if ("is" === n3.name && n3.value) {
          if (n3.value.content.startsWith("vue:")) return true;
          if (checkCompatEnabled("COMPILER_IS_ON_ELEMENT", Ze, n3.loc)) return true;
        }
      } else if ("bind" === n3.name && isStaticArgOf(n3.arg, "is") && checkCompatEnabled("COMPILER_IS_ON_ELEMENT", Ze, n3.loc)) return true;
    }
    return false;
  })(e5) && (e5.tagType = 1)), dt.inRCDATA || (e5.children = condenseWhitespace(o4)), 0 === r7 && Ze.isIgnoreNewlineTag(s4)) {
    const e6 = o4[0];
    e6 && 2 === e6.type && (e6.content = e6.content.replace(/^\r?\n/, ""));
  }
  0 === r7 && Ze.isPreTag(s4) && at--, lt === e5 && (ct = dt.inVPre = false, lt = null), dt.inXML && 0 === (pt[0] ? pt[0].ns : Ze.ns) && (dt.inXML = false);
  {
    const t5 = e5.props;
    if (!dt.inSFCRoot && isCompatEnabled("COMPILER_NATIVE_TEMPLATE", Ze) && "template" === e5.tag && !isFragmentTemplate(e5)) {
      const t6 = pt[0] || et, n3 = t6.children.indexOf(e5);
      t6.children.splice(n3, 1, ...e5.children);
    }
    const n2 = t5.find((e6) => 6 === e6.type && "inline-template" === e6.name);
    n2 && checkCompatEnabled("COMPILER_INLINE_TEMPLATE", Ze, n2.loc) && e5.children.length && (n2.value = { type: 2, content: getSlice(e5.children[0].loc.start.offset, e5.children[e5.children.length - 1].loc.end.offset), loc: n2.loc });
  }
}
function backTrack(e5, t4) {
  let n = e5;
  for (; tt.charCodeAt(n) !== t4 && n >= 0; ) n--;
  return n;
}
function isFragmentTemplate({ tag: e5, props: t4 }) {
  if ("template" === e5) {
    for (let e6 = 0; e6 < t4.length; e6++) if (7 === t4[e6].type && ft.has(t4[e6].name)) return true;
  }
  return false;
}
function condenseWhitespace(e5) {
  const t4 = "preserve" !== Ze.whitespace;
  let n = false;
  for (let s4 = 0; s4 < e5.length; s4++) {
    const r7 = e5[s4];
    if (2 === r7.type) if (at) r7.content = r7.content.replace(mt, "\n");
    else if (isAllWhitespace(r7.content)) {
      const o4 = e5[s4 - 1] && e5[s4 - 1].type, i3 = e5[s4 + 1] && e5[s4 + 1].type;
      !o4 || !i3 || t4 && (3 === o4 && (3 === i3 || 1 === i3) || 1 === o4 && (3 === i3 || 1 === i3 && hasNewlineChar(r7.content))) ? (n = true, e5[s4] = null) : r7.content = " ";
    } else t4 && (r7.content = condense(r7.content));
  }
  return n ? e5.filter(Boolean) : e5;
}
function hasNewlineChar(e5) {
  for (let t4 = 0; t4 < e5.length; t4++) {
    const n = e5.charCodeAt(t4);
    if (10 === n || 13 === n) return true;
  }
  return false;
}
function condense(e5) {
  let t4 = "", n = false;
  for (let s4 = 0; s4 < e5.length; s4++) isWhitespace(e5.charCodeAt(s4)) ? n || (t4 += " ", n = true) : (t4 += e5[s4], n = false);
  return t4;
}
function addNode(e5) {
  (pt[0] || et).children.push(e5);
}
function getLoc(e5, t4) {
  return { start: dt.getPos(e5), end: null == t4 ? t4 : dt.getPos(t4), source: null == t4 ? t4 : getSlice(e5, t4) };
}
function setLocEnd(e5, t4) {
  e5.end = dt.getPos(t4), e5.source = getSlice(e5.start.offset, t4);
}
function dirToAttr(e5) {
  const t4 = { type: 6, name: e5.rawName, nameLoc: getLoc(e5.loc.start.offset, e5.loc.start.offset + e5.rawName.length), value: void 0, loc: e5.loc };
  if (e5.exp) {
    const n = e5.exp.loc;
    n.end.offset < e5.loc.end.offset && (n.start.offset--, n.start.column--, n.end.offset++, n.end.column++), t4.value = { type: 2, content: e5.exp.content, loc: n };
  }
  return t4;
}
function createExp(e5, t4 = false, n, s4 = 0, r7 = 0) {
  return createSimpleExpression(e5, t4, n, s4);
}
function emitError(e5, t4, n) {
  Ze.onError(createCompilerError(e5, getLoc(t4, t4)));
}
function baseParse(e5, t4) {
  if (dt.reset(), nt = null, st = null, rt = "", ot = -1, it = -1, pt.length = 0, tt = e5, Ze = D({}, Qe), t4) {
    let e6;
    for (e6 in t4) null != t4[e6] && (Ze[e6] = t4[e6]);
  }
  dt.mode = "html" === Ze.parseMode ? 1 : "sfc" === Ze.parseMode ? 2 : 0, dt.inXML = 1 === Ze.ns || 2 === Ze.ns;
  const n = t4 && t4.delimiters;
  n && (dt.delimiterOpen = toCharCodes(n[0]), dt.delimiterClose = toCharCodes(n[1]));
  const s4 = et = createRoot([], e5);
  return dt.parse(tt), s4.loc = getLoc(0, e5.length), s4.children = condenseWhitespace(s4.children), et = null, s4;
}
function cacheStatic(e5, t4) {
  walk(e5, void 0, t4, !!getSingleElementRoot(e5));
}
function getSingleElementRoot(e5) {
  const t4 = e5.children.filter((e6) => 3 !== e6.type);
  return 1 !== t4.length || 1 !== t4[0].type || isSlotOutlet(t4[0]) ? null : t4[0];
}
function walk(e5, t4, n, s4 = false, r7 = false) {
  const { children: o4 } = e5, i3 = [];
  for (let t5 = 0; t5 < o4.length; t5++) {
    const a8 = o4[t5];
    if (1 === a8.type && 0 === a8.tagType) {
      const e6 = s4 ? 0 : getConstantType(a8, n);
      if (e6 > 0) {
        if (e6 >= 2) {
          a8.codegenNode.patchFlag = -1, i3.push(a8);
          continue;
        }
      } else {
        const e7 = a8.codegenNode;
        if (13 === e7.type) {
          const t6 = e7.patchFlag;
          if ((void 0 === t6 || 512 === t6 || 1 === t6) && getGeneratedPropsConstantType(a8, n) >= 2) {
            const t7 = getNodeProps(a8);
            t7 && (e7.props = n.hoist(t7));
          }
          e7.dynamicProps && (e7.dynamicProps = n.hoist(e7.dynamicProps));
        }
      }
    } else if (12 === a8.type) {
      if ((s4 ? 0 : getConstantType(a8, n)) >= 2) {
        14 === a8.codegenNode.type && a8.codegenNode.arguments.length > 0 && a8.codegenNode.arguments.push("-1"), i3.push(a8);
        continue;
      }
    }
    if (1 === a8.type) {
      const t6 = 1 === a8.tagType;
      t6 && n.scopes.vSlot++, walk(a8, e5, n, false, r7), t6 && n.scopes.vSlot--;
    } else if (11 === a8.type) walk(a8, e5, n, 1 === a8.children.length, true);
    else if (9 === a8.type) for (let t6 = 0; t6 < a8.branches.length; t6++) walk(a8.branches[t6], e5, n, 1 === a8.branches[t6].children.length, r7);
  }
  let a7 = false;
  if (i3.length === o4.length && 1 === e5.type) {
    if (0 === e5.tagType && e5.codegenNode && 13 === e5.codegenNode.type && I(e5.codegenNode.children)) e5.codegenNode.children = getCacheExpression(createArrayExpression(e5.codegenNode.children)), a7 = true;
    else if (1 === e5.tagType && e5.codegenNode && 13 === e5.codegenNode.type && e5.codegenNode.children && !I(e5.codegenNode.children) && 15 === e5.codegenNode.children.type) {
      const t5 = getSlotNode(e5.codegenNode, "default");
      t5 && (t5.returns = getCacheExpression(createArrayExpression(t5.returns)), a7 = true);
    } else if (3 === e5.tagType && t4 && 1 === t4.type && 1 === t4.tagType && t4.codegenNode && 13 === t4.codegenNode.type && t4.codegenNode.children && !I(t4.codegenNode.children) && 15 === t4.codegenNode.children.type) {
      const n2 = findDir(e5, "slot", true), s5 = n2 && n2.arg && getSlotNode(t4.codegenNode, n2.arg);
      s5 && (s5.returns = getCacheExpression(createArrayExpression(s5.returns)), a7 = true);
    }
  }
  if (!a7) for (const e6 of i3) e6.codegenNode = n.cache(e6.codegenNode);
  function getCacheExpression(e6) {
    const t5 = n.cache(e6);
    return t5.needArraySpread = true, t5;
  }
  __name(getCacheExpression, "getCacheExpression");
  function getSlotNode(e6, t5) {
    if (e6.children && !I(e6.children) && 15 === e6.children.type) {
      const n2 = e6.children.properties.find((e7) => e7.key === t5 || e7.key.content === t5);
      return n2 && n2.value;
    }
  }
  __name(getSlotNode, "getSlotNode");
  i3.length && n.transformHoist && n.transformHoist(o4, n, e5);
}
function getConstantType(e5, t4) {
  const { constantCache: n } = t4;
  switch (e5.type) {
    case 1:
      if (0 !== e5.tagType) return 0;
      const s4 = n.get(e5);
      if (void 0 !== s4) return s4;
      const r7 = e5.codegenNode;
      if (13 !== r7.type) return 0;
      if (r7.isBlock && "svg" !== e5.tag && "foreignObject" !== e5.tag && "math" !== e5.tag) return 0;
      if (void 0 === r7.patchFlag) {
        let s5 = 3;
        const o5 = getGeneratedPropsConstantType(e5, t4);
        if (0 === o5) return n.set(e5, 0), 0;
        o5 < s5 && (s5 = o5);
        for (let r8 = 0; r8 < e5.children.length; r8++) {
          const o6 = getConstantType(e5.children[r8], t4);
          if (0 === o6) return n.set(e5, 0), 0;
          o6 < s5 && (s5 = o6);
        }
        if (s5 > 1) for (let r8 = 0; r8 < e5.props.length; r8++) {
          const o6 = e5.props[r8];
          if (7 === o6.type && "bind" === o6.name && o6.exp) {
            const r9 = getConstantType(o6.exp, t4);
            if (0 === r9) return n.set(e5, 0), 0;
            r9 < s5 && (s5 = r9);
          }
        }
        if (r7.isBlock) {
          for (let t5 = 0; t5 < e5.props.length; t5++) {
            if (7 === e5.props[t5].type) return n.set(e5, 0), 0;
          }
          t4.removeHelper(Z), t4.removeHelper(getVNodeBlockHelper(t4.inSSR, r7.isComponent)), r7.isBlock = false, t4.helper(getVNodeHelper(t4.inSSR, r7.isComponent));
        }
        return n.set(e5, s5), s5;
      }
      return n.set(e5, 0), 0;
    case 2:
    case 3:
      return 3;
    case 9:
    case 11:
    case 10:
    default:
      return 0;
    case 5:
    case 12:
      return getConstantType(e5.content, t4);
    case 4:
      return e5.constType;
    case 8:
      let o4 = 3;
      for (let n2 = 0; n2 < e5.children.length; n2++) {
        const s5 = e5.children[n2];
        if (isString(s5) || isSymbol(s5)) continue;
        const r8 = getConstantType(s5, t4);
        if (0 === r8) return 0;
        r8 < o4 && (o4 = r8);
      }
      return o4;
    case 20:
      return 2;
  }
}
function getConstantTypeOfHelperCall(e5, t4) {
  if (14 === e5.type && !isString(e5.callee) && Et.has(e5.callee)) {
    const n = e5.arguments[0];
    if (4 === n.type) return getConstantType(n, t4);
    if (14 === n.type) return getConstantTypeOfHelperCall(n, t4);
  }
  return 0;
}
function getGeneratedPropsConstantType(e5, t4) {
  let n = 3;
  const s4 = getNodeProps(e5);
  if (s4 && 15 === s4.type) {
    const { properties: e6 } = s4;
    for (let s5 = 0; s5 < e6.length; s5++) {
      const { key: r7, value: o4 } = e6[s5], i3 = getConstantType(r7, t4);
      if (0 === i3) return i3;
      let a7;
      if (i3 < n && (n = i3), a7 = 4 === o4.type ? getConstantType(o4, t4) : 14 === o4.type ? getConstantTypeOfHelperCall(o4, t4) : 0, 0 === a7) return a7;
      a7 < n && (n = a7);
    }
  }
  return n;
}
function getNodeProps(e5) {
  const t4 = e5.codegenNode;
  if (13 === t4.type) return t4.props;
}
function createTransformContext(e5, { filename: t4 = "", prefixIdentifiers: n = false, hoistStatic: s4 = false, hmr: r7 = false, cacheHandlers: o4 = false, nodeTransforms: i3 = [], directiveTransforms: a7 = {}, transformHoist: c3 = null, isBuiltInComponent: l3 = NOOP, isCustomElement: p4 = NOOP, expressionPlugins: d3 = [], scopeId: u2 = null, slotted: h3 = true, ssr: f3 = false, inSSR: m4 = false, ssrCssVars: g4 = "", bindingMetadata: S3 = H, inline: x4 = false, isTS: y4 = false, onError: C3 = defaultOnError, onWarn: b4 = defaultOnWarn, compatConfig: I3 }) {
  const O3 = t4.replace(/\?.*$/, "").match(/([^/\\]+)\.\w+$/), A3 = { filename: t4, selfName: O3 && K(z(O3[1])), prefixIdentifiers: n, hoistStatic: s4, hmr: r7, cacheHandlers: o4, nodeTransforms: i3, directiveTransforms: a7, transformHoist: c3, isBuiltInComponent: l3, isCustomElement: p4, expressionPlugins: d3, scopeId: u2, slotted: h3, ssr: f3, inSSR: m4, ssrCssVars: g4, bindingMetadata: S3, inline: x4, isTS: y4, onError: C3, onWarn: b4, compatConfig: I3, root: e5, helpers: /* @__PURE__ */ new Map(), components: /* @__PURE__ */ new Set(), directives: /* @__PURE__ */ new Set(), hoists: [], imports: [], cached: [], constantCache: /* @__PURE__ */ new WeakMap(), temps: 0, identifiers: /* @__PURE__ */ Object.create(null), scopes: { vFor: 0, vSlot: 0, vPre: 0, vOnce: 0 }, parent: null, grandParent: null, currentNode: e5, childIndex: 0, inVOnce: false, helper(e6) {
    const t5 = A3.helpers.get(e6) || 0;
    return A3.helpers.set(e6, t5 + 1), e6;
  }, removeHelper(e6) {
    const t5 = A3.helpers.get(e6);
    if (t5) {
      const n2 = t5 - 1;
      n2 ? A3.helpers.set(e6, n2) : A3.helpers.delete(e6);
    }
  }, helperString: /* @__PURE__ */ __name((e6) => `_${De[A3.helper(e6)]}`, "helperString"), replaceNode(e6) {
    A3.parent.children[A3.childIndex] = A3.currentNode = e6;
  }, removeNode(e6) {
    const t5 = A3.parent.children, n2 = e6 ? t5.indexOf(e6) : A3.currentNode ? A3.childIndex : -1;
    e6 && e6 !== A3.currentNode ? A3.childIndex > n2 && (A3.childIndex--, A3.onNodeRemoved()) : (A3.currentNode = null, A3.onNodeRemoved()), A3.parent.children.splice(n2, 1);
  }, onNodeRemoved: NOOP, addIdentifiers(e6) {
  }, removeIdentifiers(e6) {
  }, hoist(e6) {
    isString(e6) && (e6 = createSimpleExpression(e6)), A3.hoists.push(e6);
    const t5 = createSimpleExpression(`_hoisted_${A3.hoists.length}`, false, e6.loc, 2);
    return t5.hoisted = e6, t5;
  }, cache(e6, t5 = false, n2 = false) {
    const s5 = createCacheExpression(A3.cached.length, e6, t5, n2);
    return A3.cached.push(s5), s5;
  } };
  return A3.filters = /* @__PURE__ */ new Set(), A3;
}
function transform(e5, t4) {
  const n = createTransformContext(e5, t4);
  traverseNode(e5, n), t4.hoistStatic && cacheStatic(e5, n), t4.ssr || (function(e6, t5) {
    const { helper: n2 } = t5, { children: s4 } = e6;
    if (1 === s4.length) {
      const n3 = getSingleElementRoot(e6);
      if (n3 && n3.codegenNode) {
        const s5 = n3.codegenNode;
        13 === s5.type && convertToBlock(s5, t5), e6.codegenNode = s5;
      } else e6.codegenNode = s4[0];
    } else if (s4.length > 1) {
      let s5 = 64;
      e6.codegenNode = createVNodeCall(t5, n2(J), void 0, e6.children, s5, void 0, void 0, true, void 0, false);
    }
  })(e5, n), e5.helpers = /* @__PURE__ */ new Set([...n.helpers.keys()]), e5.components = [...n.components], e5.directives = [...n.directives], e5.imports = n.imports, e5.hoists = n.hoists, e5.temps = n.temps, e5.cached = n.cached, e5.transformed = true, e5.filters = [...n.filters];
}
function traverseNode(e5, t4) {
  t4.currentNode = e5;
  const { nodeTransforms: n } = t4, s4 = [];
  for (let r8 = 0; r8 < n.length; r8++) {
    const o4 = n[r8](e5, t4);
    if (o4 && (I(o4) ? s4.push(...o4) : s4.push(o4)), !t4.currentNode) return;
    e5 = t4.currentNode;
  }
  switch (e5.type) {
    case 3:
      t4.ssr || t4.helper(re);
      break;
    case 5:
      t4.ssr || t4.helper(me);
      break;
    case 9:
      for (let n2 = 0; n2 < e5.branches.length; n2++) traverseNode(e5.branches[n2], t4);
      break;
    case 10:
    case 11:
    case 1:
    case 0:
      !(function(e6, t5) {
        let n2 = 0;
        const nodeRemoved = /* @__PURE__ */ __name(() => {
          n2--;
        }, "nodeRemoved");
        for (; n2 < e6.children.length; n2++) {
          const s5 = e6.children[n2];
          isString(s5) || (t5.grandParent = t5.parent, t5.parent = e6, t5.childIndex = n2, t5.onNodeRemoved = nodeRemoved, traverseNode(s5, t5));
        }
      })(e5, t4);
  }
  t4.currentNode = e5;
  let r7 = s4.length;
  for (; r7--; ) s4[r7]();
}
function createStructuralDirectiveTransform(e5, t4) {
  const n = isString(e5) ? (t5) => t5 === e5 : (t5) => e5.test(t5);
  return (e6, s4) => {
    if (1 === e6.type) {
      const { props: r7 } = e6;
      if (3 === e6.tagType && r7.some(isVSlot)) return;
      const o4 = [];
      for (let i3 = 0; i3 < r7.length; i3++) {
        const a7 = r7[i3];
        if (7 === a7.type && n(a7.name)) {
          r7.splice(i3, 1), i3--;
          const n2 = t4(e6, a7, s4);
          n2 && o4.push(n2);
        }
      }
      return o4;
    }
  };
}
function generate(e5, t4 = {}) {
  const n = (function(e6, { mode: t5 = "function", prefixIdentifiers: n2 = "module" === t5, sourceMap: s5 = false, filename: r8 = "template.vue.html", scopeId: o5 = null, optimizeImports: i4 = false, runtimeGlobalName: a8 = "Vue", runtimeModuleName: c4 = "vue", ssrRuntimeModuleName: l4 = "vue/server-renderer", ssr: p5 = false, isTS: d4 = false, inSSR: u3 = false }) {
    const h4 = { mode: t5, prefixIdentifiers: n2, sourceMap: s5, filename: r8, scopeId: o5, optimizeImports: i4, runtimeGlobalName: a8, runtimeModuleName: c4, ssrRuntimeModuleName: l4, ssr: p5, isTS: d4, inSSR: u3, source: e6.source, code: "", column: 1, line: 1, offset: 0, indentLevel: 0, pure: false, map: void 0, helper: /* @__PURE__ */ __name((e7) => `_${De[e7]}`, "helper"), push(e7, t6 = -2, n3) {
      h4.code += e7;
    }, indent() {
      newline(++h4.indentLevel);
    }, deindent(e7 = false) {
      e7 ? --h4.indentLevel : newline(--h4.indentLevel);
    }, newline() {
      newline(h4.indentLevel);
    } };
    function newline(e7) {
      h4.push("\n" + "  ".repeat(e7), 0);
    }
    __name(newline, "newline");
    return h4;
  })(e5, t4);
  t4.onContextCreated && t4.onContextCreated(n);
  const { mode: s4, push: r7, prefixIdentifiers: o4, indent: i3, deindent: a7, newline: c3, scopeId: l3, ssr: p4 } = n, d3 = Array.from(e5.helpers), u2 = d3.length > 0, h3 = !o4 && "module" !== s4;
  !(function(e6, t5) {
    const { ssr: n2, prefixIdentifiers: s5, push: r8, newline: o5, runtimeModuleName: i4, runtimeGlobalName: a8, ssrRuntimeModuleName: c4 } = t5, l4 = a8, p5 = Array.from(e6.helpers);
    if (p5.length > 0 && (r8(`const _Vue = ${l4}
`, -1), e6.hoists.length)) {
      r8(`const { ${[ne, se2, re, oe2, ie2].filter((e7) => p5.includes(e7)).map(aliasHelper).join(", ")} } = _Vue
`, -1);
    }
    (function(e7, t6) {
      if (!e7.length) return;
      t6.pure = true;
      const { push: n3, newline: s6 } = t6;
      s6();
      for (let r9 = 0; r9 < e7.length; r9++) {
        const o6 = e7[r9];
        o6 && (n3(`const _hoisted_${r9 + 1} = `), genNode(o6, t6), s6());
      }
      t6.pure = false;
    })(e6.hoists, t5), o5(), r8("return ");
  })(e5, n);
  if (r7(`function ${p4 ? "ssrRender" : "render"}(${(p4 ? ["_ctx", "_push", "_parent", "_attrs"] : ["_ctx", "_cache"]).join(", ")}) {`), i3(), h3 && (r7("with (_ctx) {"), i3(), u2 && (r7(`const { ${d3.map(aliasHelper).join(", ")} } = _Vue
`, -1), c3())), e5.components.length && (genAssets(e5.components, "component", n), (e5.directives.length || e5.temps > 0) && c3()), e5.directives.length && (genAssets(e5.directives, "directive", n), e5.temps > 0 && c3()), e5.filters && e5.filters.length && (c3(), genAssets(e5.filters, "filter", n), c3()), e5.temps > 0) {
    r7("let ");
    for (let t5 = 0; t5 < e5.temps; t5++) r7(`${t5 > 0 ? ", " : ""}_temp${t5}`);
  }
  return (e5.components.length || e5.directives.length || e5.temps) && (r7("\n", 0), c3()), p4 || r7("return "), e5.codegenNode ? genNode(e5.codegenNode, n) : r7("null"), h3 && (a7(), r7("}")), a7(), r7("}"), { ast: e5, code: n.code, preamble: "", map: n.map ? n.map.toJSON() : void 0 };
}
function genAssets(e5, t4, { helper: n, push: s4, newline: r7, isTS: o4 }) {
  const i3 = n("filter" === t4 ? pe : "component" === t4 ? ae2 : le);
  for (let n2 = 0; n2 < e5.length; n2++) {
    let a7 = e5[n2];
    const c3 = a7.endsWith("__self");
    c3 && (a7 = a7.slice(0, -6)), s4(`const ${toValidAssetId(a7, t4)} = ${i3}(${JSON.stringify(a7)}${c3 ? ", true" : ""})${o4 ? "!" : ""}`), n2 < e5.length - 1 && r7();
  }
}
function genNodeListAsArray(e5, t4) {
  const n = e5.length > 3 || false;
  t4.push("["), n && t4.indent(), genNodeList(e5, t4, n), n && t4.deindent(), t4.push("]");
}
function genNodeList(e5, t4, n = false, s4 = true) {
  const { push: r7, newline: o4 } = t4;
  for (let i3 = 0; i3 < e5.length; i3++) {
    const a7 = e5[i3];
    isString(a7) ? r7(a7, -3) : I(a7) ? genNodeListAsArray(a7, t4) : genNode(a7, t4), i3 < e5.length - 1 && (n ? (s4 && r7(","), o4()) : s4 && r7(", "));
  }
}
function genNode(e5, t4) {
  if (isString(e5)) t4.push(e5, -3);
  else if (isSymbol(e5)) t4.push(t4.helper(e5));
  else switch (e5.type) {
    case 1:
    case 9:
    case 11:
    case 12:
      genNode(e5.codegenNode, t4);
      break;
    case 2:
      !(function(e6, t5) {
        t5.push(JSON.stringify(e6.content), -3, e6);
      })(e5, t4);
      break;
    case 4:
      genExpression(e5, t4);
      break;
    case 5:
      !(function(e6, t5) {
        const { push: n, helper: s4, pure: r7 } = t5;
        r7 && n(gt);
        n(`${s4(me)}(`), genNode(e6.content, t5), n(")");
      })(e5, t4);
      break;
    case 8:
      genCompoundExpression(e5, t4);
      break;
    case 3:
      !(function(e6, t5) {
        const { push: n, helper: s4, pure: r7 } = t5;
        r7 && n(gt);
        n(`${s4(re)}(${JSON.stringify(e6.content)})`, -3, e6);
      })(e5, t4);
      break;
    case 13:
      !(function(e6, t5) {
        const { push: n, helper: s4, pure: r7 } = t5, { tag: o4, props: i3, children: a7, patchFlag: c3, dynamicProps: l3, directives: p4, isBlock: d3, disableTracking: u2, isComponent: h3 } = e6;
        let f3;
        c3 && (f3 = String(c3));
        p4 && n(s4(de) + "(");
        d3 && n(`(${s4(Z)}(${u2 ? "true" : ""}), `);
        r7 && n(gt);
        const m4 = d3 ? getVNodeBlockHelper(t5.inSSR, h3) : getVNodeHelper(t5.inSSR, h3);
        n(s4(m4) + "(", -2, e6), genNodeList((function(e7) {
          let t6 = e7.length;
          for (; t6-- && null == e7[t6]; ) ;
          return e7.slice(0, t6 + 1).map((e8) => e8 || "null");
        })([o4, i3, a7, f3, l3]), t5), n(")"), d3 && n(")");
        p4 && (n(", "), genNode(p4, t5), n(")"));
      })(e5, t4);
      break;
    case 14:
      !(function(e6, t5) {
        const { push: n, helper: s4, pure: r7 } = t5, o4 = isString(e6.callee) ? e6.callee : s4(e6.callee);
        r7 && n(gt);
        n(o4 + "(", -2, e6), genNodeList(e6.arguments, t5), n(")");
      })(e5, t4);
      break;
    case 15:
      !(function(e6, t5) {
        const { push: n, indent: s4, deindent: r7, newline: o4 } = t5, { properties: i3 } = e6;
        if (!i3.length) return void n("{}", -2, e6);
        const a7 = i3.length > 1 || false;
        n(a7 ? "{" : "{ "), a7 && s4();
        for (let e7 = 0; e7 < i3.length; e7++) {
          const { key: s5, value: r8 } = i3[e7];
          genExpressionAsPropertyKey(s5, t5), n(": "), genNode(r8, t5), e7 < i3.length - 1 && (n(","), o4());
        }
        a7 && r7(), n(a7 ? "}" : " }");
      })(e5, t4);
      break;
    case 17:
      !(function(e6, t5) {
        genNodeListAsArray(e6.elements, t5);
      })(e5, t4);
      break;
    case 18:
      !(function(e6, t5) {
        const { push: n, indent: s4, deindent: r7 } = t5, { params: o4, returns: i3, body: a7, newline: c3, isSlot: l3 } = e6;
        l3 && n(`_${De[Oe]}(`);
        n("(", -2, e6), I(o4) ? genNodeList(o4, t5) : o4 && genNode(o4, t5);
        n(") => "), (c3 || a7) && (n("{"), s4());
        i3 ? (c3 && n("return "), I(i3) ? genNodeListAsArray(i3, t5) : genNode(i3, t5)) : a7 && genNode(a7, t5);
        (c3 || a7) && (r7(), n("}"));
        l3 && (e6.isNonScopedSlot && n(", undefined, true"), n(")"));
      })(e5, t4);
      break;
    case 19:
      !(function(e6, t5) {
        const { test: n, consequent: s4, alternate: r7, newline: o4 } = e6, { push: i3, indent: a7, deindent: c3, newline: l3 } = t5;
        if (4 === n.type) {
          const e7 = !isSimpleIdentifier(n.content);
          e7 && i3("("), genExpression(n, t5), e7 && i3(")");
        } else i3("("), genNode(n, t5), i3(")");
        o4 && a7(), t5.indentLevel++, o4 || i3(" "), i3("? "), genNode(s4, t5), t5.indentLevel--, o4 && l3(), o4 || i3(" "), i3(": ");
        const p4 = 19 === r7.type;
        p4 || t5.indentLevel++;
        genNode(r7, t5), p4 || t5.indentLevel--;
        o4 && c3(true);
      })(e5, t4);
      break;
    case 20:
      !(function(e6, t5) {
        const { push: n, helper: s4, indent: r7, deindent: o4, newline: i3 } = t5, { needPauseTracking: a7, needArraySpread: c3 } = e6;
        c3 && n("[...(");
        n(`_cache[${e6.index}] || (`), a7 && (r7(), n(`${s4(Ce)}(-1`), e6.inVOnce && n(", true"), n("),"), i3(), n("("));
        n(`_cache[${e6.index}] = `), genNode(e6.value, t5), a7 && (n(`).cacheIndex = ${e6.index},`), i3(), n(`${s4(Ce)}(1),`), i3(), n(`_cache[${e6.index}]`), o4());
        n(")"), c3 && n(")]");
      })(e5, t4);
      break;
    case 21:
      genNodeList(e5.body, t4, true, false);
  }
}
function genExpression(e5, t4) {
  const { content: n, isStatic: s4 } = e5;
  t4.push(s4 ? JSON.stringify(n) : n, -3, e5);
}
function genCompoundExpression(e5, t4) {
  for (let n = 0; n < e5.children.length; n++) {
    const s4 = e5.children[n];
    isString(s4) ? t4.push(s4, -3) : genNode(s4, t4);
  }
}
function genExpressionAsPropertyKey(e5, t4) {
  const { push: n } = t4;
  if (8 === e5.type) n("["), genCompoundExpression(e5, t4), n("]");
  else if (e5.isStatic) {
    n(isSimpleIdentifier(e5.content) ? e5.content : JSON.stringify(e5.content), -2, e5);
  } else n(`[${e5.content}]`, -3, e5);
}
function processExpression(e5, t4, n = false, s4 = false, r7 = Object.create(t4.identifiers)) {
  return e5;
}
function processIf(e5, t4, n, s4) {
  if (!("else" === t4.name || t4.exp && t4.exp.content.trim())) {
    const s5 = t4.exp ? t4.exp.loc : e5.loc;
    n.onError(createCompilerError(28, t4.loc)), t4.exp = createSimpleExpression("true", false, s5);
  }
  if ("if" === t4.name) {
    const o4 = createIfBranch(e5, t4), i3 = { type: 9, loc: (r7 = e5.loc, getLoc(r7.start.offset, r7.end.offset)), branches: [o4] };
    if (n.replaceNode(i3), s4) return s4(i3, o4, true);
  } else {
    const r8 = n.parent.children;
    let o4 = r8.indexOf(e5);
    for (; o4-- >= -1; ) {
      const i3 = r8[o4];
      if (!i3 || !isCommentOrWhitespace(i3)) {
        if (i3 && 9 === i3.type) {
          "else-if" !== t4.name && "else" !== t4.name || void 0 !== i3.branches[i3.branches.length - 1].condition || n.onError(createCompilerError(30, e5.loc)), n.removeNode();
          const r9 = createIfBranch(e5, t4);
          i3.branches.push(r9);
          const o5 = s4 && s4(i3, r9, false);
          traverseNode(r9, n), o5 && o5(), n.currentNode = null;
        } else n.onError(createCompilerError(30, e5.loc));
        break;
      }
      n.removeNode(i3);
    }
  }
  var r7;
}
function createIfBranch(e5, t4) {
  const n = 3 === e5.tagType;
  return { type: 10, loc: e5.loc, condition: "else" === t4.name ? void 0 : t4.exp, children: n && !findDir(e5, "for") ? e5.children : [e5], userKey: findProp(e5, "key"), isTemplateIf: n };
}
function createCodegenNodeForBranch(e5, t4, n) {
  return e5.condition ? createConditionalExpression(e5.condition, createChildrenCodegenNode(e5, t4, n), createCallExpression(n.helper(re), ['""', "true"])) : createChildrenCodegenNode(e5, t4, n);
}
function createChildrenCodegenNode(e5, t4, n) {
  const { helper: s4 } = n, r7 = createObjectProperty("key", createSimpleExpression(`${t4}`, false, we, 2)), { children: o4 } = e5, i3 = o4[0];
  if (1 !== o4.length || 1 !== i3.type) {
    if (1 === o4.length && 11 === i3.type) {
      const e6 = i3.codegenNode;
      return injectProp(e6, r7, n), e6;
    }
    {
      let t5 = 64;
      return createVNodeCall(n, s4(J), createObjectExpression([r7]), o4, t5, void 0, void 0, true, false, false, e5.loc);
    }
  }
  {
    const e6 = i3.codegenNode, t5 = getMemoedVNodeCall(e6);
    return 13 === t5.type && convertToBlock(t5, n), injectProp(t5, r7, n), e6;
  }
}
function processFor(e5, t4, n, s4) {
  if (!t4.exp) return void n.onError(createCompilerError(31, t4.loc));
  const r7 = t4.forParseResult;
  if (!r7) return void n.onError(createCompilerError(32, t4.loc));
  finalizeForParseResult(r7);
  const { addIdentifiers: o4, removeIdentifiers: i3, scopes: a7 } = n, { source: c3, value: l3, key: p4, index: d3 } = r7, u2 = { type: 11, loc: t4.loc, source: c3, valueAlias: l3, keyAlias: p4, objectIndexAlias: d3, parseResult: r7, children: isTemplateNode(e5) ? e5.children : [e5] };
  n.replaceNode(u2), a7.vFor++;
  const h3 = s4 && s4(u2);
  return () => {
    a7.vFor--, h3 && h3();
  };
}
function finalizeForParseResult(e5, t4) {
  e5.finalized || (e5.finalized = true);
}
function createForLoopParams({ value: e5, key: t4, index: n }, s4 = []) {
  return (function(e6) {
    let t5 = e6.length;
    for (; t5-- && !e6[t5]; ) ;
    return e6.slice(0, t5 + 1).map((e7, t6) => e7 || createSimpleExpression("_".repeat(t6 + 1), false));
  })([e5, t4, n, ...s4]);
}
function buildSlots(e5, t4, n = buildClientSlotFn) {
  t4.helper(Oe);
  const { children: s4, loc: r7 } = e5, o4 = [], i3 = [];
  let a7 = t4.scopes.vSlot > 0 || t4.scopes.vFor > 0;
  const c3 = findDir(e5, "slot", true);
  if (c3) {
    const { arg: e6, exp: t5 } = c3;
    e6 && !isStaticExp(e6) && (a7 = true), o4.push(createObjectProperty(e6 || createSimpleExpression("default", true), n(t5, void 0, s4, r7)));
  }
  let l3 = false, p4 = false;
  const d3 = [], u2 = /* @__PURE__ */ new Set();
  let h3 = 0;
  for (let e6 = 0; e6 < s4.length; e6++) {
    const r8 = s4[e6];
    let f4;
    if (!isTemplateNode(r8) || !(f4 = findDir(r8, "slot", true))) {
      3 !== r8.type && d3.push(r8);
      continue;
    }
    if (c3) {
      t4.onError(createCompilerError(37, f4.loc));
      break;
    }
    l3 = true;
    const { children: m5, loc: E3 } = r8, { arg: g4 = createSimpleExpression("default", true), exp: _3, loc: S3 } = f4;
    let x4;
    isStaticExp(g4) ? x4 = g4 ? g4.content : "default" : a7 = true;
    const y4 = findDir(r8, "for"), N3 = n(_3, y4, m5, E3);
    let T3, v3;
    if (T3 = findDir(r8, "if")) a7 = true, i3.push(createConditionalExpression(T3.exp, buildDynamicSlot(g4, N3, h3++), xt));
    else if (v3 = findDir(r8, /^else(?:-if)?$/, true)) {
      let n2, r9 = e6;
      for (; r9-- && (n2 = s4[r9], isCommentOrWhitespace(n2)); ) ;
      if (n2 && isTemplateNode(n2) && findDir(n2, /^(?:else-)?if$/)) {
        let e7 = i3[i3.length - 1];
        for (; 19 === e7.alternate.type; ) e7 = e7.alternate;
        e7.alternate = v3.exp ? createConditionalExpression(v3.exp, buildDynamicSlot(g4, N3, h3++), xt) : buildDynamicSlot(g4, N3, h3++);
      } else t4.onError(createCompilerError(30, v3.loc));
    } else if (y4) {
      a7 = true;
      const e7 = y4.forParseResult;
      e7 ? (finalizeForParseResult(e7), i3.push(createCallExpression(t4.helper(ue), [e7.source, createFunctionExpression(createForLoopParams(e7), buildDynamicSlot(g4, N3), true)]))) : t4.onError(createCompilerError(32, y4.loc));
    } else {
      if (x4) {
        if (u2.has(x4)) {
          t4.onError(createCompilerError(38, S3));
          continue;
        }
        u2.add(x4), "default" === x4 && (p4 = true);
      }
      o4.push(createObjectProperty(g4, N3));
    }
  }
  if (!c3) {
    const buildDefaultSlotProperty = /* @__PURE__ */ __name((e6, s5) => {
      const o5 = n(e6, void 0, s5, r7);
      return t4.compatConfig && (o5.isNonScopedSlot = true), createObjectProperty("default", o5);
    }, "buildDefaultSlotProperty");
    l3 ? d3.length && !d3.every(isWhitespaceText) && (p4 ? t4.onError(createCompilerError(39, d3[0].loc)) : o4.push(buildDefaultSlotProperty(void 0, d3))) : o4.push(buildDefaultSlotProperty(void 0, s4));
  }
  const f3 = a7 ? 2 : hasForwardedSlots(e5.children) ? 3 : 1;
  let m4 = createObjectExpression(o4.concat(createObjectProperty("_", createSimpleExpression(f3 + "", false))), r7);
  return i3.length && (m4 = createCallExpression(t4.helper(fe), [m4, createArrayExpression(i3)])), { slots: m4, hasDynamicSlots: a7 };
}
function buildDynamicSlot(e5, t4, n) {
  const s4 = [createObjectProperty("name", e5), createObjectProperty("fn", t4)];
  return null != n && s4.push(createObjectProperty("key", createSimpleExpression(String(n), true))), createObjectExpression(s4);
}
function hasForwardedSlots(e5) {
  for (let t4 = 0; t4 < e5.length; t4++) {
    const n = e5[t4];
    switch (n.type) {
      case 1:
        if (2 === n.tagType || hasForwardedSlots(n.children)) return true;
        break;
      case 9:
        if (hasForwardedSlots(n.branches)) return true;
        break;
      case 10:
      case 11:
        if (hasForwardedSlots(n.children)) return true;
    }
  }
  return false;
}
function resolveComponentType(e5, t4, n = false) {
  let { tag: s4 } = e5;
  const r7 = isComponentTag(s4), o4 = findProp(e5, "is", false, true);
  if (o4) if (r7 || isCompatEnabled("COMPILER_IS_ON_ELEMENT", t4)) {
    let e6;
    if (6 === o4.type ? e6 = o4.value && createSimpleExpression(o4.value.content, true) : (e6 = o4.exp, e6 || (e6 = createSimpleExpression("is", false, o4.arg.loc))), e6) return createCallExpression(t4.helper(ce), [e6]);
  } else 6 === o4.type && o4.value.content.startsWith("vue:") && (s4 = o4.value.content.slice(4));
  const i3 = isCoreComponent(s4) || t4.isBuiltInComponent(s4);
  return i3 ? (n || t4.helper(i3), i3) : (t4.helper(ae2), t4.components.add(s4), toValidAssetId(s4, "component"));
}
function buildProps(e5, t4, n = e5.props, s4, r7, o4 = false) {
  const { tag: i3, loc: a7, children: c3 } = e5;
  let l3 = [];
  const p4 = [], d3 = [], u2 = c3.length > 0;
  let h3 = false, f3 = 0, m4 = false, E3 = false, g4 = false, _3 = false, S3 = false, N3 = false;
  const T3 = [], pushMergeArg = /* @__PURE__ */ __name((e6) => {
    l3.length && (p4.push(createObjectExpression(dedupeProperties(l3), a7)), l3 = []), e6 && p4.push(e6);
  }, "pushMergeArg"), pushRefVForMarker = /* @__PURE__ */ __name(() => {
    t4.scopes.vFor > 0 && l3.push(createObjectProperty(createSimpleExpression("ref_for", true), createSimpleExpression("true")));
  }, "pushRefVForMarker"), analyzePatchFlag = /* @__PURE__ */ __name(({ key: e6, value: n2 }) => {
    if (isStaticExp(e6)) {
      const o5 = e6.content, i4 = isOn(o5);
      if (!i4 || s4 && !r7 || "onclick" === o5.toLowerCase() || "onUpdate:modelValue" === o5 || F(o5) || (_3 = true), i4 && F(o5) && (N3 = true), i4 && 14 === n2.type && (n2 = n2.arguments[0]), 20 === n2.type || (4 === n2.type || 8 === n2.type) && getConstantType(n2, t4) > 0) return;
      "ref" === o5 ? m4 = true : "class" === o5 ? E3 = true : "style" === o5 ? g4 = true : "key" === o5 || T3.includes(o5) || T3.push(o5), !s4 || "class" !== o5 && "style" !== o5 || T3.includes(o5) || T3.push(o5);
    } else S3 = true;
  }, "analyzePatchFlag");
  for (let r8 = 0; r8 < n.length; r8++) {
    const c4 = n[r8];
    if (6 === c4.type) {
      const { loc: e6, name: n2, nameLoc: s5, value: r9 } = c4;
      let o5 = true;
      if ("ref" === n2 && (m4 = true, pushRefVForMarker()), "is" === n2 && (isComponentTag(i3) || r9 && r9.content.startsWith("vue:") || isCompatEnabled("COMPILER_IS_ON_ELEMENT", t4))) continue;
      l3.push(createObjectProperty(createSimpleExpression(n2, true, s5), createSimpleExpression(r9 ? r9.content : "", o5, r9 ? r9.loc : e6)));
    } else {
      const { name: n2, arg: r9, exp: m5, loc: E4, modifiers: g5 } = c4, _4 = "bind" === n2, N4 = "on" === n2;
      if ("slot" === n2) {
        s4 || t4.onError(createCompilerError(40, E4));
        continue;
      }
      if ("once" === n2 || "memo" === n2) continue;
      if ("is" === n2 || _4 && isStaticArgOf(r9, "is") && (isComponentTag(i3) || isCompatEnabled("COMPILER_IS_ON_ELEMENT", t4))) continue;
      if (N4 && o4) continue;
      if ((_4 && isStaticArgOf(r9, "key") || N4 && u2 && isStaticArgOf(r9, "vue:before-update")) && (h3 = true), _4 && isStaticArgOf(r9, "ref") && pushRefVForMarker(), !r9 && (_4 || N4)) {
        if (S3 = true, m5) if (_4) {
          if (pushMergeArg(), isCompatEnabled("COMPILER_V_BIND_OBJECT_ORDER", t4)) {
            p4.unshift(m5);
            continue;
          }
          pushRefVForMarker(), pushMergeArg(), p4.push(m5);
        } else pushMergeArg({ type: 14, loc: E4, callee: t4.helper(ye), arguments: s4 ? [m5] : [m5, "true"] });
        else t4.onError(createCompilerError(_4 ? 34 : 35, E4));
        continue;
      }
      _4 && g5.some((e6) => "prop" === e6.content) && (f3 |= 32);
      const T4 = t4.directiveTransforms[n2];
      if (T4) {
        const { props: n3, needRuntime: s5 } = T4(c4, e5, t4);
        !o4 && n3.forEach(analyzePatchFlag), N4 && r9 && !isStaticExp(r9) ? pushMergeArg(createObjectExpression(n3, a7)) : l3.push(...n3), s5 && (d3.push(c4), isSymbol(s5) && yt.set(c4, s5));
      } else B(n2) || (d3.push(c4), u2 && (h3 = true));
    }
  }
  let v3;
  if (p4.length ? (pushMergeArg(), v3 = p4.length > 1 ? createCallExpression(t4.helper(Ee), p4, a7) : p4[0]) : l3.length && (v3 = createObjectExpression(dedupeProperties(l3), a7)), S3 ? f3 |= 16 : (E3 && !s4 && (f3 |= 2), g4 && !s4 && (f3 |= 4), T3.length && (f3 |= 8), _3 && (f3 |= 32)), h3 || 0 !== f3 && 32 !== f3 || !(m4 || N3 || d3.length > 0) || (f3 |= 512), !t4.inSSR && v3) switch (v3.type) {
    case 15:
      let e6 = -1, n2 = -1, s5 = false;
      for (let t5 = 0; t5 < v3.properties.length; t5++) {
        const r9 = v3.properties[t5].key;
        isStaticExp(r9) ? "class" === r9.content ? e6 = t5 : "style" === r9.content && (n2 = t5) : r9.isHandlerKey || (s5 = true);
      }
      const r8 = v3.properties[e6], o5 = v3.properties[n2];
      s5 ? v3 = createCallExpression(t4.helper(Se), [v3]) : (r8 && !isStaticExp(r8.value) && (r8.value = createCallExpression(t4.helper(ge), [r8.value])), o5 && (g4 || 4 === o5.value.type && "[" === o5.value.content.trim()[0] || 17 === o5.value.type) && (o5.value = createCallExpression(t4.helper(_e), [o5.value])));
      break;
    case 14:
      break;
    default:
      v3 = createCallExpression(t4.helper(Se), [createCallExpression(t4.helper(xe), [v3])]);
  }
  return { props: v3, directives: d3, patchFlag: f3, dynamicPropNames: T3, shouldUseBlock: h3 };
}
function dedupeProperties(e5) {
  const t4 = /* @__PURE__ */ new Map(), n = [];
  for (let s4 = 0; s4 < e5.length; s4++) {
    const r7 = e5[s4];
    if (8 === r7.key.type || !r7.key.isStatic) {
      n.push(r7);
      continue;
    }
    const o4 = r7.key.content, i3 = t4.get(o4);
    i3 ? ("style" === o4 || "class" === o4 || isOn(o4)) && mergeAsArray(i3, r7) : (t4.set(o4, r7), n.push(r7));
  }
  return n;
}
function mergeAsArray(e5, t4) {
  17 === e5.value.type ? e5.value.elements.push(t4.value) : e5.value = createArrayExpression([e5.value, t4.value], e5.loc);
}
function buildDirectiveArgs(e5, t4) {
  const n = [], s4 = yt.get(e5);
  s4 ? n.push(t4.helperString(s4)) : (t4.helper(le), t4.directives.add(e5.name), n.push(toValidAssetId(e5.name, "directive")));
  const { loc: r7 } = e5;
  if (e5.exp && n.push(e5.exp), e5.arg && (e5.exp || n.push("void 0"), n.push(e5.arg)), Object.keys(e5.modifiers).length) {
    e5.arg || (e5.exp || n.push("void 0"), n.push("void 0"));
    const t5 = createSimpleExpression("true", false, r7);
    n.push(createObjectExpression(e5.modifiers.map((e6) => createObjectProperty(e6, t5)), r7));
  }
  return createArrayExpression(n, e5.loc);
}
function isComponentTag(e5) {
  return "component" === e5 || "Component" === e5;
}
function processSlotOutlet(e5, t4) {
  let n, s4 = '"default"';
  const r7 = [];
  for (let t5 = 0; t5 < e5.props.length; t5++) {
    const n2 = e5.props[t5];
    if (6 === n2.type) n2.value && ("name" === n2.name ? s4 = JSON.stringify(n2.value.content) : (n2.name = z(n2.name), r7.push(n2)));
    else if ("bind" === n2.name && isStaticArgOf(n2.arg, "name")) {
      if (n2.exp) s4 = n2.exp;
      else if (n2.arg && 4 === n2.arg.type) {
        const e6 = z(n2.arg.content);
        s4 = n2.exp = createSimpleExpression(e6, false, n2.arg.loc);
      }
    } else "bind" === n2.name && n2.arg && isStaticExp(n2.arg) && (n2.arg.content = z(n2.arg.content)), r7.push(n2);
  }
  if (r7.length > 0) {
    const { props: s5, directives: o4 } = buildProps(e5, t4, r7, false, false);
    n = s5, o4.length && t4.onError(createCompilerError(36, o4[0].loc));
  }
  return { slotName: s4, slotProps: n };
}
function createTransformProps(e5 = []) {
  return { props: e5 };
}
function rewriteFilter(e5, t4) {
  if (4 === e5.type) parseFilter(e5, t4);
  else for (let n = 0; n < e5.children.length; n++) {
    const s4 = e5.children[n];
    "object" == typeof s4 && (4 === s4.type ? parseFilter(s4, t4) : 8 === s4.type ? rewriteFilter(e5, t4) : 5 === s4.type && rewriteFilter(s4.content, t4));
  }
}
function parseFilter(e5, t4) {
  const n = e5.content;
  let s4, r7, o4, i3, a7 = false, c3 = false, l3 = false, p4 = false, d3 = 0, u2 = 0, h3 = 0, f3 = 0, m4 = [];
  for (o4 = 0; o4 < n.length; o4++) if (r7 = s4, s4 = n.charCodeAt(o4), a7) 39 === s4 && 92 !== r7 && (a7 = false);
  else if (c3) 34 === s4 && 92 !== r7 && (c3 = false);
  else if (l3) 96 === s4 && 92 !== r7 && (l3 = false);
  else if (p4) 47 === s4 && 92 !== r7 && (p4 = false);
  else if (124 !== s4 || 124 === n.charCodeAt(o4 + 1) || 124 === n.charCodeAt(o4 - 1) || d3 || u2 || h3) {
    switch (s4) {
      case 34:
        c3 = true;
        break;
      case 39:
        a7 = true;
        break;
      case 96:
        l3 = true;
        break;
      case 40:
        h3++;
        break;
      case 41:
        h3--;
        break;
      case 91:
        u2++;
        break;
      case 93:
        u2--;
        break;
      case 123:
        d3++;
        break;
      case 125:
        d3--;
    }
    if (47 === s4) {
      let e6, t5 = o4 - 1;
      for (; t5 >= 0 && (e6 = n.charAt(t5), " " === e6); t5--) ;
      e6 && Tt.test(e6) || (p4 = true);
    }
  } else void 0 === i3 ? (f3 = o4 + 1, i3 = n.slice(0, o4).trim()) : pushFilter();
  function pushFilter() {
    m4.push(n.slice(f3, o4).trim()), f3 = o4 + 1;
  }
  __name(pushFilter, "pushFilter");
  if (void 0 === i3 ? i3 = n.slice(0, o4).trim() : 0 !== f3 && pushFilter(), m4.length) {
    for (o4 = 0; o4 < m4.length; o4++) i3 = wrapFilter(i3, m4[o4], t4);
    e5.content = i3, e5.ast = void 0;
  }
}
function wrapFilter(e5, t4, n) {
  n.helper(pe);
  const s4 = t4.indexOf("(");
  if (s4 < 0) return n.filters.add(t4), `${toValidAssetId(t4, "filter")}(${e5})`;
  {
    const r7 = t4.slice(0, s4), o4 = t4.slice(s4 + 1);
    return n.filters.add(r7), `${toValidAssetId(r7, "filter")}(${e5}${")" !== o4 ? "," + o4 : o4}`;
  }
}
function getBaseTransformPreset(e5) {
  return [[transformVBindShorthand, transformOnce, _t, transformMemo, St, transformFilter, transformSlotOutlet, transformElement, trackSlotScopes, transformText], { on: transformOn$1, bind: transformBind, model: transformModel$1 }];
}
function baseCompile(e5, t4 = {}) {
  const n = t4.onError || defaultOnError, s4 = "module" === t4.mode;
  true === t4.prefixIdentifiers ? n(createCompilerError(48)) : s4 && n(createCompilerError(49));
  t4.cacheHandlers && n(createCompilerError(50)), t4.scopeId && !s4 && n(createCompilerError(51));
  const r7 = D({}, t4, { prefixIdentifiers: false }), o4 = isString(e5) ? baseParse(e5, r7) : e5, [i3, a7] = getBaseTransformPreset();
  return transform(o4, D({}, r7, { nodeTransforms: [...i3, ...t4.nodeTransforms || []], directiveTransforms: D({}, a7, t4.directiveTransforms || {}) })), generate(o4, r7);
}
function createDOMCompilerError(e5, t4) {
  return createCompilerError(e5, t4);
}
function getNuxtAppCtx(e5 = zt) {
  return getContext(e5, { asyncContext: false });
}
function registerPluginHooks(e5, t4) {
  t4.hooks && e5.hooks.addHooks(t4.hooks);
}
function defineNuxtPlugin(e5) {
  if ("function" == typeof e5) return e5;
  const t4 = e5._name || e5.name;
  return delete e5.name, Object.assign(e5.setup || (() => {
  }), e5, { [Qt]: true, _name: t4 });
}
function callWithNuxt(e5, t4, n) {
  const fn2 = /* @__PURE__ */ __name(() => t4(), "fn"), s4 = getNuxtAppCtx(e5._id);
  return e5.vueApp.runWithContext(() => s4.callAsync(e5, fn2));
}
function tryUseNuxtApp(e5) {
  var t4;
  let n;
  return Wt.hasInjectionContext() && (n = null == (t4 = Wt.getCurrentInstance()) ? void 0 : t4.appContext.app.$nuxt), n || (n = getNuxtAppCtx(e5).tryUse()), n || null;
}
function useNuxtApp(e5) {
  const t4 = tryUseNuxtApp(e5);
  if (!t4) throw new Error("[nuxt] instance unavailable");
  return t4;
}
function useRuntimeConfig(e5) {
  return useNuxtApp().$config;
}
function defineGetter(e5, t4, n) {
  Object.defineProperty(e5, t4, { get: /* @__PURE__ */ __name(() => n, "get") });
}
function resolveRouteObject(e5) {
  return withQuery(e5.path || "", e5.query || {}) + (e5.hash || "");
}
function getRouteFromPath(e5) {
  "object" == typeof e5 && (e5 = stringifyParsedURL({ pathname: e5.path || "", search: stringifyQuery(e5.query || {}), hash: e5.hash || "" }));
  const t4 = new URL(e5.toString(), "http://localhost");
  return { path: t4.pathname, fullPath: e5, query: parseQuery(t4.search), hash: t4.hash, params: {}, name: void 0, matched: [], redirectedFrom: void 0, meta: {}, href: e5 };
}
function definePayloadReducer(e5, t4) {
  useNuxtApp().ssrContext._payloadReducers[e5] = t4;
}
function useRequestFetch() {
  var e5;
  return (null == (e5 = (function(e6) {
    var t4;
    return e6 || (e6 = useNuxtApp()), null == (t4 = e6.ssrContext) ? void 0 : t4.event;
  })()) ? void 0 : e5.$fetch) || globalThis.$fetch;
}
function useAsyncData(...e5) {
  var t4;
  const n = "string" == typeof e5[e5.length - 1] ? e5.pop() : void 0;
  "string" != typeof e5[0] && e5.unshift(n);
  let [s4, r7, o4 = {}] = e5;
  if ("string" != typeof s4) throw new TypeError("[nuxt] [asyncData] key must be a string.");
  if ("function" != typeof r7) throw new TypeError("[nuxt] [asyncData] handler must be a function.");
  const i3 = useNuxtApp(), a7 = r7;
  o4.server ?? (o4.server = true), o4.default ?? (o4.default = () => qt), o4.getCachedData ?? (o4.getCachedData = () => i3.isHydrating ? i3.payload.data[s4] : i3.static.data[s4]), o4.lazy ?? (o4.lazy = false), o4.immediate ?? (o4.immediate = true), o4.deep ?? (o4.deep = Kt), o4.dedupe ?? (o4.dedupe = "cancel");
  const c3 = o4.getCachedData(s4, i3), l3 = null != c3;
  if (!i3._asyncData[s4] || !o4.immediate) {
    (t4 = i3.payload._errors)[s4] ?? (t4[s4] = Jt);
    const e6 = o4.deep ? Wt.ref : Wt.shallowRef;
    i3._asyncData[s4] = { data: e6(l3 ? c3 : o4.default()), pending: Wt.ref(!l3), error: Wt.toRef(i3.payload._errors, s4), status: Wt.ref("idle"), _default: o4.default };
  }
  const p4 = { ...i3._asyncData[s4] };
  delete p4._default, p4.refresh = p4.execute = (e6 = {}) => {
    if (i3._asyncDataPromises[s4]) {
      if ("defer" === (t5 = e6.dedupe ?? o4.dedupe) || false === t5) return i3._asyncDataPromises[s4];
      i3._asyncDataPromises[s4].cancelled = true;
    }
    var t5;
    if (e6._initial || i3.isHydrating && false !== e6._initial) {
      const t6 = e6._initial ? c3 : o4.getCachedData(s4, i3);
      if (null != t6) return Promise.resolve(t6);
    }
    p4.pending.value = true, p4.status.value = "pending";
    const n2 = new Promise((e7, t6) => {
      try {
        e7(a7(i3));
      } catch (e8) {
        t6(e8);
      }
    }).then(async (e7) => {
      if (n2.cancelled) return i3._asyncDataPromises[s4];
      let t6 = e7;
      o4.transform && (t6 = await o4.transform(e7)), o4.pick && (t6 = (function(e8, t7) {
        const n3 = {};
        for (const s5 of t7) n3[s5] = e8[s5];
        return n3;
      })(t6, o4.pick)), i3.payload.data[s4] = t6, p4.data.value = t6, p4.error.value = Jt, p4.status.value = "success";
    }).catch((e7) => {
      if (n2.cancelled) return i3._asyncDataPromises[s4];
      p4.error.value = createError2(e7), p4.data.value = Wt.unref(o4.default()), p4.status.value = "error";
    }).finally(() => {
      n2.cancelled || (p4.pending.value = false, delete i3._asyncDataPromises[s4]);
    });
    return i3._asyncDataPromises[s4] = n2, i3._asyncDataPromises[s4];
  }, p4.clear = () => (function(e6, t5) {
    t5 in e6.payload.data && (e6.payload.data[t5] = void 0);
    t5 in e6.payload._errors && (e6.payload._errors[t5] = Jt);
    e6._asyncData[t5] && (e6._asyncData[t5].data.value = void 0, e6._asyncData[t5].error.value = Jt, e6._asyncData[t5].pending.value = false, e6._asyncData[t5].status.value = "idle");
    t5 in e6._asyncDataPromises && (e6._asyncDataPromises[t5] && (e6._asyncDataPromises[t5].cancelled = true), e6._asyncDataPromises[t5] = void 0);
  })(i3, s4);
  if (false !== o4.server && i3.payload.serverRendered && o4.immediate) {
    const e6 = p4.refresh({ _initial: true });
    Wt.getCurrentInstance() ? Wt.onServerPrefetch(() => e6) : i3.hook("app:created", async () => {
      await e6;
    });
  }
  const d3 = Promise.resolve(i3._asyncDataPromises[s4]).then(() => p4);
  return Object.assign(d3, p4), d3;
}
function useFetch(e5, t4, n) {
  const [s4 = {}, r7] = "string" == typeof t4 ? [{}, t4] : [t4, n], o4 = Wt.computed(() => Wt.toValue(e5)), i3 = s4.key || hash$1([r7, "string" == typeof o4.value ? o4.value : "", ...generateOptionSegments(s4)]);
  if (!i3 || "string" != typeof i3) throw new TypeError("[nuxt] [useFetch] key must be a string: " + i3);
  if (!e5) throw new Error("[nuxt] [useFetch] request is missing.");
  const a7 = i3 === r7 ? "$f" + i3 : i3;
  if (!s4.baseURL && "string" == typeof o4.value && "/" === o4.value[0] && "/" === o4.value[1]) throw new Error('[nuxt] [useFetch] the request URL must not start with "//".');
  const { server: c3, lazy: l3, default: p4, transform: d3, pick: u2, watch: h3, immediate: f3, getCachedData: E3, deep: g4, dedupe: _3, ...S3 } = s4, x4 = Wt.reactive({ ...Yt, ...S3, cache: "boolean" == typeof s4.cache ? void 0 : s4.cache });
  let y4;
  return useAsyncData(a7, () => {
    var e6;
    null == (e6 = null == y4 ? void 0 : y4.abort) || e6.call(y4, new DOMException("Request aborted as another request to the same endpoint was initiated.", "AbortError")), y4 = "undefined" != typeof AbortController ? new AbortController() : {};
    const t5 = Wt.toValue(s4.timeout);
    let n2;
    t5 && (n2 = setTimeout(() => y4.abort(new DOMException("Request aborted due to timeout.", "AbortError")), t5), y4.signal.onabort = () => clearTimeout(n2));
    let r8 = s4.$fetch || globalThis.$fetch;
    if (!s4.$fetch) {
      "string" == typeof o4.value && "/" === o4.value[0] && (!Wt.toValue(s4.baseURL) || "/" === Wt.toValue(s4.baseURL)[0]) && (r8 = useRequestFetch());
    }
    return r8(o4.value, { signal: y4.signal, ...x4 }).finally(() => {
      clearTimeout(n2);
    });
  }, { server: c3, lazy: l3, default: p4, transform: d3, pick: u2, immediate: f3, getCachedData: E3, deep: g4, dedupe: _3, watch: false === h3 ? [] : [x4, o4, ...h3 || []] });
}
function generateOptionSegments(e5) {
  var t4;
  const n = [(null == (t4 = Wt.toValue(e5.method)) ? void 0 : t4.toUpperCase()) || "GET", Wt.toValue(e5.baseURL)];
  for (const t5 of [e5.params || e5.query]) {
    const e6 = Wt.toValue(t5);
    if (!e6) continue;
    const s4 = {};
    for (const [t6, n2] of Object.entries(e6)) s4[Wt.toValue(t6)] = Wt.toValue(n2);
    n.push(s4);
  }
  return n;
}
var G2, q, J, K2, Y, z2, Q, Z, ee, te, ne, se2, re, oe2, ie2, ae2, ce, le, pe, de, ue, he, fe, me, Ee, ge, _e, Se, xe, ye, Ne, Te, ve, Ce, be2, Ie, Oe, Ae, Re, Pe, Le, De, we, Me, ke, Ve, Fe, Xe, isStaticProperty, Ue, isStaticExp, Be, isSimpleIdentifier, $e, He, je, getExpSource, isMemberExpressionBrowser, We, Ge, qe, isFnExpressionBrowser, Je, Ke, Ye, ze, Qe, Ze, et, tt, nt, st, rt, ot, it, at, ct, lt, pt, dt, ut, ht, ft, mt, Et, gt, aliasHelper, _t, St, xt, trackSlotScopes, buildClientSlotFn, yt, transformElement, transformSlotOutlet, transformOn$1, transformBind, injectPrefix, transformText, Nt, transformOnce, transformModel$1, Tt, transformFilter, vt, transformMemo, transformVBindShorthand, noopDirectiveTransform, Ct, bt, It, Ot, At, Rt, Pt, Lt, Dt, wt, Mt, kt, transformStyle, parseInlineCSS, Vt, Ft, Xt, Ut, Bt2, transformClick, ignoreSideEffectTags, $t, Ht, jt, Wt, Gt, qt, Jt, Kt, Yt, zt, Qt, Zt, useRouter, en, navigateTo, tn, useError, showError, createError2, nn, sn, rn, on2, an, cn, ln, pn, dn, un, hn, mn, En, gn, _n;
var init_server = __esm({
  ".output/server/chunks/build/server.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_renderer();
    G2 = { exports: {} };
    q = {};
    J = /* @__PURE__ */ Symbol("");
    K2 = /* @__PURE__ */ Symbol("");
    Y = /* @__PURE__ */ Symbol("");
    z2 = /* @__PURE__ */ Symbol("");
    Q = /* @__PURE__ */ Symbol("");
    Z = /* @__PURE__ */ Symbol("");
    ee = /* @__PURE__ */ Symbol("");
    te = /* @__PURE__ */ Symbol("");
    ne = /* @__PURE__ */ Symbol("");
    se2 = /* @__PURE__ */ Symbol("");
    re = /* @__PURE__ */ Symbol("");
    oe2 = /* @__PURE__ */ Symbol("");
    ie2 = /* @__PURE__ */ Symbol("");
    ae2 = /* @__PURE__ */ Symbol("");
    ce = /* @__PURE__ */ Symbol("");
    le = /* @__PURE__ */ Symbol("");
    pe = /* @__PURE__ */ Symbol("");
    de = /* @__PURE__ */ Symbol("");
    ue = /* @__PURE__ */ Symbol("");
    he = /* @__PURE__ */ Symbol("");
    fe = /* @__PURE__ */ Symbol("");
    me = /* @__PURE__ */ Symbol("");
    Ee = /* @__PURE__ */ Symbol("");
    ge = /* @__PURE__ */ Symbol("");
    _e = /* @__PURE__ */ Symbol("");
    Se = /* @__PURE__ */ Symbol("");
    xe = /* @__PURE__ */ Symbol("");
    ye = /* @__PURE__ */ Symbol("");
    Ne = /* @__PURE__ */ Symbol("");
    Te = /* @__PURE__ */ Symbol("");
    ve = /* @__PURE__ */ Symbol("");
    Ce = /* @__PURE__ */ Symbol("");
    be2 = /* @__PURE__ */ Symbol("");
    Ie = /* @__PURE__ */ Symbol("");
    Oe = /* @__PURE__ */ Symbol("");
    Ae = /* @__PURE__ */ Symbol("");
    Re = /* @__PURE__ */ Symbol("");
    Pe = /* @__PURE__ */ Symbol("");
    Le = /* @__PURE__ */ Symbol("");
    De = { [J]: "Fragment", [K2]: "Teleport", [Y]: "Suspense", [z2]: "KeepAlive", [Q]: "BaseTransition", [Z]: "openBlock", [ee]: "createBlock", [te]: "createElementBlock", [ne]: "createVNode", [se2]: "createElementVNode", [re]: "createCommentVNode", [oe2]: "createTextVNode", [ie2]: "createStaticVNode", [ae2]: "resolveComponent", [ce]: "resolveDynamicComponent", [le]: "resolveDirective", [pe]: "resolveFilter", [de]: "withDirectives", [ue]: "renderList", [he]: "renderSlot", [fe]: "createSlots", [me]: "toDisplayString", [Ee]: "mergeProps", [ge]: "normalizeClass", [_e]: "normalizeStyle", [Se]: "normalizeProps", [xe]: "guardReactiveProps", [ye]: "toHandlers", [Ne]: "camelize", [Te]: "capitalize", [ve]: "toHandlerKey", [Ce]: "setBlockTracking", [be2]: "pushScopeId", [Ie]: "popScopeId", [Oe]: "withCtx", [Ae]: "unref", [Re]: "isRef", [Pe]: "withMemo", [Le]: "isMemoSame" };
    __name(registerRuntimeHelpers, "registerRuntimeHelpers");
    we = { start: { line: 1, column: 1, offset: 0 }, end: { line: 1, column: 1, offset: 0 }, source: "" };
    __name(createRoot, "createRoot");
    __name(createVNodeCall, "createVNodeCall");
    __name(createArrayExpression, "createArrayExpression");
    __name(createObjectExpression, "createObjectExpression");
    __name(createObjectProperty, "createObjectProperty");
    __name(createSimpleExpression, "createSimpleExpression");
    __name(createCompoundExpression, "createCompoundExpression");
    __name(createCallExpression, "createCallExpression");
    __name(createFunctionExpression, "createFunctionExpression");
    __name(createConditionalExpression, "createConditionalExpression");
    __name(createCacheExpression, "createCacheExpression");
    __name(createBlockStatement, "createBlockStatement");
    __name(getVNodeHelper, "getVNodeHelper");
    __name(getVNodeBlockHelper, "getVNodeBlockHelper");
    __name(convertToBlock, "convertToBlock");
    Me = new Uint8Array([123, 123]);
    ke = new Uint8Array([125, 125]);
    __name(isTagStartChar, "isTagStartChar");
    __name(isWhitespace, "isWhitespace");
    __name(isEndOfTagSection, "isEndOfTagSection");
    __name(toCharCodes, "toCharCodes");
    Ve = { Cdata: new Uint8Array([67, 68, 65, 84, 65, 91]), CdataEnd: new Uint8Array([93, 93, 62]), CommentEnd: new Uint8Array([45, 45, 62]), ScriptEnd: new Uint8Array([60, 47, 115, 99, 114, 105, 112, 116]), StyleEnd: new Uint8Array([60, 47, 115, 116, 121, 108, 101]), TitleEnd: new Uint8Array([60, 47, 116, 105, 116, 108, 101]), TextareaEnd: new Uint8Array([60, 47, 116, 101, 120, 116, 97, 114, 101, 97]) };
    Fe = { COMPILER_IS_ON_ELEMENT: { message: 'Platform-native elements with "is" prop will no longer be treated as components in Vue 3 unless the "is" value is explicitly prefixed with "vue:".', link: "https://v3-migration.vuejs.org/breaking-changes/custom-elements-interop.html" }, COMPILER_V_BIND_SYNC: { message: /* @__PURE__ */ __name((e5) => `.sync modifier for v-bind has been removed. Use v-model with argument instead. \`v-bind:${e5}.sync\` should be changed to \`v-model:${e5}\`.`, "message"), link: "https://v3-migration.vuejs.org/breaking-changes/v-model.html" }, COMPILER_V_BIND_OBJECT_ORDER: { message: 'v-bind="obj" usage is now order sensitive and behaves like JavaScript object spread: it will now overwrite an existing non-mergeable attribute that appears before v-bind in the case of conflict. To retain 2.x behavior, move v-bind to make it the first attribute. You can also suppress this warning if the usage is intended.', link: "https://v3-migration.vuejs.org/breaking-changes/v-bind.html" }, COMPILER_V_ON_NATIVE: { message: ".native modifier for v-on has been removed as is no longer necessary.", link: "https://v3-migration.vuejs.org/breaking-changes/v-on-native-modifier-removed.html" }, COMPILER_V_IF_V_FOR_PRECEDENCE: { message: "v-if / v-for precedence when used on the same element has changed in Vue 3: v-if now takes higher precedence and will no longer have access to v-for scope variables. It is best to avoid the ambiguity with <template> tags or use a computed property that filters v-for data source.", link: "https://v3-migration.vuejs.org/breaking-changes/v-if-v-for.html" }, COMPILER_NATIVE_TEMPLATE: { message: "<template> with no special directives will render as a native template element instead of its inner content in Vue 3." }, COMPILER_INLINE_TEMPLATE: { message: '"inline-template" has been removed in Vue 3.', link: "https://v3-migration.vuejs.org/breaking-changes/inline-template-attribute.html" }, COMPILER_FILTERS: { message: 'filters have been removed in Vue 3. The "|" symbol will be treated as native JavaScript bitwise OR operator. Use method calls or computed properties instead.', link: "https://v3-migration.vuejs.org/breaking-changes/filters.html" } };
    __name(getCompatValue, "getCompatValue");
    __name(isCompatEnabled, "isCompatEnabled");
    __name(checkCompatEnabled, "checkCompatEnabled");
    __name(defaultOnError, "defaultOnError");
    __name(defaultOnWarn, "defaultOnWarn");
    __name(createCompilerError, "createCompilerError");
    Xe = { 0: "Illegal comment.", 1: "CDATA section is allowed only in XML context.", 2: "Duplicate attribute.", 3: "End tag cannot have attributes.", 4: "Illegal '/' in tags.", 5: "Unexpected EOF in tag.", 6: "Unexpected EOF in CDATA section.", 7: "Unexpected EOF in comment.", 8: "Unexpected EOF in script.", 9: "Unexpected EOF in tag.", 10: "Incorrectly closed comment.", 11: "Incorrectly opened comment.", 12: "Illegal tag name. Use '&lt;' to print '<'.", 13: "Attribute value was expected.", 14: "End tag name was expected.", 15: "Whitespace was expected.", 16: "Unexpected '<!--' in comment.", 17: `Attribute name cannot contain U+0022 ("), U+0027 ('), and U+003C (<).`, 18: "Unquoted attribute value cannot contain U+0022 (\"), U+0027 ('), U+003C (<), U+003D (=), and U+0060 (`).", 19: "Attribute name cannot start with '='.", 21: "'<?' is allowed only in XML context.", 20: "Unexpected null character.", 22: "Illegal '/' in tags.", 23: "Invalid end tag.", 24: "Element is missing end tag.", 25: "Interpolation end sign was not found.", 27: "End bracket for dynamic directive argument was not found. Note that dynamic directive argument cannot contain spaces.", 26: "Legal directive name was expected.", 28: "v-if/v-else-if is missing expression.", 29: "v-if/else branches must use unique keys.", 30: "v-else/v-else-if has no adjacent v-if or v-else-if.", 31: "v-for is missing expression.", 32: "v-for has invalid expression.", 33: "<template v-for> key should be placed on the <template> tag.", 34: "v-bind is missing expression.", 53: "v-bind with same-name shorthand only allows static argument.", 35: "v-on is missing expression.", 36: "Unexpected custom directive on <slot> outlet.", 37: "Mixed v-slot usage on both the component and nested <template>. When there are multiple named slots, all slots should use <template> syntax to avoid scope ambiguity.", 38: "Duplicate slot names found. ", 39: "Extraneous children found when component already has explicitly named default slot. These children will be ignored.", 40: "v-slot can only be used on components or <template> tags.", 41: "v-model is missing expression.", 42: "v-model value must be a valid JavaScript member expression.", 43: "v-model cannot be used on v-for or v-slot scope variables because they are not writable.", 44: "v-model cannot be used on a prop, because local prop bindings are not writable.\nUse a v-bind binding combined with a v-on listener that emits update:x event instead.", 45: "v-model cannot be used on a const binding because it is not writable.", 46: "Error parsing JavaScript expression: ", 47: "<KeepAlive> expects exactly one child component.", 52: "@vnode-* hooks in templates are no longer supported. Use the vue: prefix instead. For example, @vnode-mounted should be changed to @vue:mounted. @vnode-* hooks support has been removed in 3.4.", 48: '"prefixIdentifiers" option is not supported in this build of compiler.', 49: "ES module mode is not supported in this build of compiler.", 50: '"cacheHandlers" option is only supported when the "prefixIdentifiers" option is enabled.', 51: '"scopeId" option is only supported in module mode.', 54: "" };
    __name(walkBlockDeclarations, "walkBlockDeclarations");
    __name(isForStatement, "isForStatement");
    __name(walkForStatement, "walkForStatement");
    __name(walkSwitchStatement, "walkSwitchStatement");
    __name(extractIdentifiers, "extractIdentifiers");
    isStaticProperty = /* @__PURE__ */ __name((e5) => e5 && ("ObjectProperty" === e5.type || "ObjectMethod" === e5.type) && !e5.computed, "isStaticProperty");
    Ue = ["TSAsExpression", "TSTypeAssertion", "TSNonNullExpression", "TSInstantiationExpression", "TSSatisfiesExpression"];
    isStaticExp = /* @__PURE__ */ __name((e5) => 4 === e5.type && e5.isStatic, "isStaticExp");
    __name(isCoreComponent, "isCoreComponent");
    Be = /^$|^\d|[^\$\w\xA0-\uFFFF]/;
    isSimpleIdentifier = /* @__PURE__ */ __name((e5) => !Be.test(e5), "isSimpleIdentifier");
    $e = /[A-Za-z_$\xA0-\uFFFF]/;
    He = /[\.\?\w$\xA0-\uFFFF]/;
    je = /\s+[.[]\s*|\s*[.[]\s+/g;
    getExpSource = /* @__PURE__ */ __name((e5) => 4 === e5.type ? e5.content : e5.loc.source, "getExpSource");
    isMemberExpressionBrowser = /* @__PURE__ */ __name((e5) => {
      const t4 = getExpSource(e5).trim().replace(je, (e6) => e6.trim());
      let n = 0, s4 = [], r7 = 0, o4 = 0, i3 = null;
      for (let e6 = 0; e6 < t4.length; e6++) {
        const a7 = t4.charAt(e6);
        switch (n) {
          case 0:
            if ("[" === a7) s4.push(n), n = 1, r7++;
            else if ("(" === a7) s4.push(n), n = 2, o4++;
            else if (!(0 === e6 ? $e : He).test(a7)) return false;
            break;
          case 1:
            "'" === a7 || '"' === a7 || "`" === a7 ? (s4.push(n), n = 3, i3 = a7) : "[" === a7 ? r7++ : "]" === a7 && (--r7 || (n = s4.pop()));
            break;
          case 2:
            if ("'" === a7 || '"' === a7 || "`" === a7) s4.push(n), n = 3, i3 = a7;
            else if ("(" === a7) o4++;
            else if (")" === a7) {
              if (e6 === t4.length - 1) return false;
              --o4 || (n = s4.pop());
            }
            break;
          case 3:
            a7 === i3 && (n = s4.pop(), i3 = null);
        }
      }
      return !r7 && !o4;
    }, "isMemberExpressionBrowser");
    We = NOOP;
    Ge = isMemberExpressionBrowser;
    qe = /^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/;
    isFnExpressionBrowser = /* @__PURE__ */ __name((e5) => qe.test(getExpSource(e5)), "isFnExpressionBrowser");
    Je = NOOP;
    Ke = isFnExpressionBrowser;
    __name(advancePositionWithMutation, "advancePositionWithMutation");
    __name(findDir, "findDir");
    __name(findProp, "findProp");
    __name(isStaticArgOf, "isStaticArgOf");
    __name(hasDynamicKeyVBind, "hasDynamicKeyVBind");
    __name(isText$1, "isText$1");
    __name(isVPre, "isVPre");
    __name(isVSlot, "isVSlot");
    __name(isTemplateNode, "isTemplateNode");
    __name(isSlotOutlet, "isSlotOutlet");
    Ye = /* @__PURE__ */ new Set([Se, xe]);
    __name(getUnnormalizedProps, "getUnnormalizedProps");
    __name(injectProp, "injectProp");
    __name(hasProp, "hasProp");
    __name(toValidAssetId, "toValidAssetId");
    __name(getMemoedVNodeCall, "getMemoedVNodeCall");
    ze = /([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;
    __name(isAllWhitespace, "isAllWhitespace");
    __name(isWhitespaceText, "isWhitespaceText");
    __name(isCommentOrWhitespace, "isCommentOrWhitespace");
    Qe = { parseMode: "base", ns: 0, delimiters: ["{{", "}}"], getNamespace: /* @__PURE__ */ __name(() => 0, "getNamespace"), isVoidTag: NO, isPreTag: NO, isIgnoreNewlineTag: NO, isCustomElement: NO, onError: defaultOnError, onWarn: defaultOnWarn, comments: false, prefixIdentifiers: false };
    Ze = Qe;
    et = null;
    tt = "";
    nt = null;
    st = null;
    rt = "";
    ot = -1;
    it = -1;
    at = 0;
    ct = false;
    lt = null;
    pt = [];
    dt = new class {
      constructor(e5, t4) {
        this.stack = e5, this.cbs = t4, this.state = 1, this.buffer = "", this.sectionStart = 0, this.index = 0, this.entityStart = 0, this.baseState = 1, this.inRCDATA = false, this.inXML = false, this.inVPre = false, this.newlines = [], this.mode = 0, this.delimiterOpen = Me, this.delimiterClose = ke, this.delimiterIndex = -1, this.currentSequence = void 0, this.sequenceIndex = 0;
      }
      get inSFCRoot() {
        return 2 === this.mode && 0 === this.stack.length;
      }
      reset() {
        this.state = 1, this.mode = 0, this.buffer = "", this.sectionStart = 0, this.index = 0, this.baseState = 1, this.inRCDATA = false, this.currentSequence = void 0, this.newlines.length = 0, this.delimiterOpen = Me, this.delimiterClose = ke;
      }
      getPos(e5) {
        let t4 = 1, n = e5 + 1;
        const s4 = this.newlines.length;
        let r7 = -1;
        if (s4 > 100) {
          let t5 = -1, n2 = s4;
          for (; t5 + 1 < n2; ) {
            const s5 = t5 + n2 >>> 1;
            this.newlines[s5] < e5 ? t5 = s5 : n2 = s5;
          }
          r7 = t5;
        } else for (let t5 = s4 - 1; t5 >= 0; t5--) if (e5 > this.newlines[t5]) {
          r7 = t5;
          break;
        }
        return r7 >= 0 && (t4 = r7 + 2, n = e5 - this.newlines[r7]), { column: n, line: t4, offset: e5 };
      }
      peek() {
        return this.buffer.charCodeAt(this.index + 1);
      }
      stateText(e5) {
        60 === e5 ? (this.index > this.sectionStart && this.cbs.ontext(this.sectionStart, this.index), this.state = 5, this.sectionStart = this.index) : this.inVPre || e5 !== this.delimiterOpen[0] || (this.state = 2, this.delimiterIndex = 0, this.stateInterpolationOpen(e5));
      }
      stateInterpolationOpen(e5) {
        if (e5 === this.delimiterOpen[this.delimiterIndex]) if (this.delimiterIndex === this.delimiterOpen.length - 1) {
          const e6 = this.index + 1 - this.delimiterOpen.length;
          e6 > this.sectionStart && this.cbs.ontext(this.sectionStart, e6), this.state = 3, this.sectionStart = e6;
        } else this.delimiterIndex++;
        else this.inRCDATA ? (this.state = 32, this.stateInRCDATA(e5)) : (this.state = 1, this.stateText(e5));
      }
      stateInterpolation(e5) {
        e5 === this.delimiterClose[0] && (this.state = 4, this.delimiterIndex = 0, this.stateInterpolationClose(e5));
      }
      stateInterpolationClose(e5) {
        e5 === this.delimiterClose[this.delimiterIndex] ? this.delimiterIndex === this.delimiterClose.length - 1 ? (this.cbs.oninterpolation(this.sectionStart, this.index + 1), this.inRCDATA ? this.state = 32 : this.state = 1, this.sectionStart = this.index + 1) : this.delimiterIndex++ : (this.state = 3, this.stateInterpolation(e5));
      }
      stateSpecialStartSequence(e5) {
        const t4 = this.sequenceIndex === this.currentSequence.length;
        if (t4 ? isEndOfTagSection(e5) : (32 | e5) === this.currentSequence[this.sequenceIndex]) {
          if (!t4) return void this.sequenceIndex++;
        } else this.inRCDATA = false;
        this.sequenceIndex = 0, this.state = 6, this.stateInTagName(e5);
      }
      stateInRCDATA(e5) {
        if (this.sequenceIndex === this.currentSequence.length) {
          if (62 === e5 || isWhitespace(e5)) {
            const t4 = this.index - this.currentSequence.length;
            if (this.sectionStart < t4) {
              const e6 = this.index;
              this.index = t4, this.cbs.ontext(this.sectionStart, t4), this.index = e6;
            }
            return this.sectionStart = t4 + 2, this.stateInClosingTagName(e5), void (this.inRCDATA = false);
          }
          this.sequenceIndex = 0;
        }
        (32 | e5) === this.currentSequence[this.sequenceIndex] ? this.sequenceIndex += 1 : 0 === this.sequenceIndex ? this.currentSequence === Ve.TitleEnd || this.currentSequence === Ve.TextareaEnd && !this.inSFCRoot ? this.inVPre || e5 !== this.delimiterOpen[0] || (this.state = 2, this.delimiterIndex = 0, this.stateInterpolationOpen(e5)) : this.fastForwardTo(60) && (this.sequenceIndex = 1) : this.sequenceIndex = Number(60 === e5);
      }
      stateCDATASequence(e5) {
        e5 === Ve.Cdata[this.sequenceIndex] ? ++this.sequenceIndex === Ve.Cdata.length && (this.state = 28, this.currentSequence = Ve.CdataEnd, this.sequenceIndex = 0, this.sectionStart = this.index + 1) : (this.sequenceIndex = 0, this.state = 23, this.stateInDeclaration(e5));
      }
      fastForwardTo(e5) {
        for (; ++this.index < this.buffer.length; ) {
          const t4 = this.buffer.charCodeAt(this.index);
          if (10 === t4 && this.newlines.push(this.index), t4 === e5) return true;
        }
        return this.index = this.buffer.length - 1, false;
      }
      stateInCommentLike(e5) {
        e5 === this.currentSequence[this.sequenceIndex] ? ++this.sequenceIndex === this.currentSequence.length && (this.currentSequence === Ve.CdataEnd ? this.cbs.oncdata(this.sectionStart, this.index - 2) : this.cbs.oncomment(this.sectionStart, this.index - 2), this.sequenceIndex = 0, this.sectionStart = this.index + 1, this.state = 1) : 0 === this.sequenceIndex ? this.fastForwardTo(this.currentSequence[0]) && (this.sequenceIndex = 1) : e5 !== this.currentSequence[this.sequenceIndex - 1] && (this.sequenceIndex = 0);
      }
      startSpecial(e5, t4) {
        this.enterRCDATA(e5, t4), this.state = 31;
      }
      enterRCDATA(e5, t4) {
        this.inRCDATA = true, this.currentSequence = e5, this.sequenceIndex = t4;
      }
      stateBeforeTagName(e5) {
        33 === e5 ? (this.state = 22, this.sectionStart = this.index + 1) : 63 === e5 ? (this.state = 24, this.sectionStart = this.index + 1) : isTagStartChar(e5) ? (this.sectionStart = this.index, 0 === this.mode ? this.state = 6 : this.inSFCRoot ? this.state = 34 : this.inXML ? this.state = 6 : this.state = 116 === e5 ? 30 : 115 === e5 ? 29 : 6) : 47 === e5 ? this.state = 8 : (this.state = 1, this.stateText(e5));
      }
      stateInTagName(e5) {
        isEndOfTagSection(e5) && this.handleTagName(e5);
      }
      stateInSFCRootTagName(e5) {
        if (isEndOfTagSection(e5)) {
          const t4 = this.buffer.slice(this.sectionStart, this.index);
          "template" !== t4 && this.enterRCDATA(toCharCodes("</" + t4), 0), this.handleTagName(e5);
        }
      }
      handleTagName(e5) {
        this.cbs.onopentagname(this.sectionStart, this.index), this.sectionStart = -1, this.state = 11, this.stateBeforeAttrName(e5);
      }
      stateBeforeClosingTagName(e5) {
        isWhitespace(e5) || (62 === e5 ? (this.state = 1, this.sectionStart = this.index + 1) : (this.state = isTagStartChar(e5) ? 9 : 27, this.sectionStart = this.index));
      }
      stateInClosingTagName(e5) {
        (62 === e5 || isWhitespace(e5)) && (this.cbs.onclosetag(this.sectionStart, this.index), this.sectionStart = -1, this.state = 10, this.stateAfterClosingTagName(e5));
      }
      stateAfterClosingTagName(e5) {
        62 === e5 && (this.state = 1, this.sectionStart = this.index + 1);
      }
      stateBeforeAttrName(e5) {
        62 === e5 ? (this.cbs.onopentagend(this.index), this.inRCDATA ? this.state = 32 : this.state = 1, this.sectionStart = this.index + 1) : 47 === e5 ? this.state = 7 : 60 === e5 && 47 === this.peek() ? (this.cbs.onopentagend(this.index), this.state = 5, this.sectionStart = this.index) : isWhitespace(e5) || this.handleAttrStart(e5);
      }
      handleAttrStart(e5) {
        118 === e5 && 45 === this.peek() ? (this.state = 13, this.sectionStart = this.index) : 46 === e5 || 58 === e5 || 64 === e5 || 35 === e5 ? (this.cbs.ondirname(this.index, this.index + 1), this.state = 14, this.sectionStart = this.index + 1) : (this.state = 12, this.sectionStart = this.index);
      }
      stateInSelfClosingTag(e5) {
        62 === e5 ? (this.cbs.onselfclosingtag(this.index), this.state = 1, this.sectionStart = this.index + 1, this.inRCDATA = false) : isWhitespace(e5) || (this.state = 11, this.stateBeforeAttrName(e5));
      }
      stateInAttrName(e5) {
        (61 === e5 || isEndOfTagSection(e5)) && (this.cbs.onattribname(this.sectionStart, this.index), this.handleAttrNameEnd(e5));
      }
      stateInDirName(e5) {
        61 === e5 || isEndOfTagSection(e5) ? (this.cbs.ondirname(this.sectionStart, this.index), this.handleAttrNameEnd(e5)) : 58 === e5 ? (this.cbs.ondirname(this.sectionStart, this.index), this.state = 14, this.sectionStart = this.index + 1) : 46 === e5 && (this.cbs.ondirname(this.sectionStart, this.index), this.state = 16, this.sectionStart = this.index + 1);
      }
      stateInDirArg(e5) {
        61 === e5 || isEndOfTagSection(e5) ? (this.cbs.ondirarg(this.sectionStart, this.index), this.handleAttrNameEnd(e5)) : 91 === e5 ? this.state = 15 : 46 === e5 && (this.cbs.ondirarg(this.sectionStart, this.index), this.state = 16, this.sectionStart = this.index + 1);
      }
      stateInDynamicDirArg(e5) {
        93 === e5 ? this.state = 14 : (61 === e5 || isEndOfTagSection(e5)) && (this.cbs.ondirarg(this.sectionStart, this.index + 1), this.handleAttrNameEnd(e5));
      }
      stateInDirModifier(e5) {
        61 === e5 || isEndOfTagSection(e5) ? (this.cbs.ondirmodifier(this.sectionStart, this.index), this.handleAttrNameEnd(e5)) : 46 === e5 && (this.cbs.ondirmodifier(this.sectionStart, this.index), this.sectionStart = this.index + 1);
      }
      handleAttrNameEnd(e5) {
        this.sectionStart = this.index, this.state = 17, this.cbs.onattribnameend(this.index), this.stateAfterAttrName(e5);
      }
      stateAfterAttrName(e5) {
        61 === e5 ? this.state = 18 : 47 === e5 || 62 === e5 ? (this.cbs.onattribend(0, this.sectionStart), this.sectionStart = -1, this.state = 11, this.stateBeforeAttrName(e5)) : isWhitespace(e5) || (this.cbs.onattribend(0, this.sectionStart), this.handleAttrStart(e5));
      }
      stateBeforeAttrValue(e5) {
        34 === e5 ? (this.state = 19, this.sectionStart = this.index + 1) : 39 === e5 ? (this.state = 20, this.sectionStart = this.index + 1) : isWhitespace(e5) || (this.sectionStart = this.index, this.state = 21, this.stateInAttrValueNoQuotes(e5));
      }
      handleInAttrValue(e5, t4) {
        (e5 === t4 || this.fastForwardTo(t4)) && (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = -1, this.cbs.onattribend(34 === t4 ? 3 : 2, this.index + 1), this.state = 11);
      }
      stateInAttrValueDoubleQuotes(e5) {
        this.handleInAttrValue(e5, 34);
      }
      stateInAttrValueSingleQuotes(e5) {
        this.handleInAttrValue(e5, 39);
      }
      stateInAttrValueNoQuotes(e5) {
        isWhitespace(e5) || 62 === e5 ? (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = -1, this.cbs.onattribend(1, this.index), this.state = 11, this.stateBeforeAttrName(e5)) : 39 !== e5 && 60 !== e5 && 61 !== e5 && 96 !== e5 || this.cbs.onerr(18, this.index);
      }
      stateBeforeDeclaration(e5) {
        91 === e5 ? (this.state = 26, this.sequenceIndex = 0) : this.state = 45 === e5 ? 25 : 23;
      }
      stateInDeclaration(e5) {
        (62 === e5 || this.fastForwardTo(62)) && (this.state = 1, this.sectionStart = this.index + 1);
      }
      stateInProcessingInstruction(e5) {
        (62 === e5 || this.fastForwardTo(62)) && (this.cbs.onprocessinginstruction(this.sectionStart, this.index), this.state = 1, this.sectionStart = this.index + 1);
      }
      stateBeforeComment(e5) {
        45 === e5 ? (this.state = 28, this.currentSequence = Ve.CommentEnd, this.sequenceIndex = 2, this.sectionStart = this.index + 1) : this.state = 23;
      }
      stateInSpecialComment(e5) {
        (62 === e5 || this.fastForwardTo(62)) && (this.cbs.oncomment(this.sectionStart, this.index), this.state = 1, this.sectionStart = this.index + 1);
      }
      stateBeforeSpecialS(e5) {
        e5 === Ve.ScriptEnd[3] ? this.startSpecial(Ve.ScriptEnd, 4) : e5 === Ve.StyleEnd[3] ? this.startSpecial(Ve.StyleEnd, 4) : (this.state = 6, this.stateInTagName(e5));
      }
      stateBeforeSpecialT(e5) {
        e5 === Ve.TitleEnd[3] ? this.startSpecial(Ve.TitleEnd, 4) : e5 === Ve.TextareaEnd[3] ? this.startSpecial(Ve.TextareaEnd, 4) : (this.state = 6, this.stateInTagName(e5));
      }
      startEntity() {
      }
      stateInEntity() {
      }
      parse(e5) {
        for (this.buffer = e5; this.index < this.buffer.length; ) {
          const e6 = this.buffer.charCodeAt(this.index);
          switch (10 === e6 && 33 !== this.state && this.newlines.push(this.index), this.state) {
            case 1:
              this.stateText(e6);
              break;
            case 2:
              this.stateInterpolationOpen(e6);
              break;
            case 3:
              this.stateInterpolation(e6);
              break;
            case 4:
              this.stateInterpolationClose(e6);
              break;
            case 31:
              this.stateSpecialStartSequence(e6);
              break;
            case 32:
              this.stateInRCDATA(e6);
              break;
            case 26:
              this.stateCDATASequence(e6);
              break;
            case 19:
              this.stateInAttrValueDoubleQuotes(e6);
              break;
            case 12:
              this.stateInAttrName(e6);
              break;
            case 13:
              this.stateInDirName(e6);
              break;
            case 14:
              this.stateInDirArg(e6);
              break;
            case 15:
              this.stateInDynamicDirArg(e6);
              break;
            case 16:
              this.stateInDirModifier(e6);
              break;
            case 28:
              this.stateInCommentLike(e6);
              break;
            case 27:
              this.stateInSpecialComment(e6);
              break;
            case 11:
              this.stateBeforeAttrName(e6);
              break;
            case 6:
              this.stateInTagName(e6);
              break;
            case 34:
              this.stateInSFCRootTagName(e6);
              break;
            case 9:
              this.stateInClosingTagName(e6);
              break;
            case 5:
              this.stateBeforeTagName(e6);
              break;
            case 17:
              this.stateAfterAttrName(e6);
              break;
            case 20:
              this.stateInAttrValueSingleQuotes(e6);
              break;
            case 18:
              this.stateBeforeAttrValue(e6);
              break;
            case 8:
              this.stateBeforeClosingTagName(e6);
              break;
            case 10:
              this.stateAfterClosingTagName(e6);
              break;
            case 29:
              this.stateBeforeSpecialS(e6);
              break;
            case 30:
              this.stateBeforeSpecialT(e6);
              break;
            case 21:
              this.stateInAttrValueNoQuotes(e6);
              break;
            case 7:
              this.stateInSelfClosingTag(e6);
              break;
            case 23:
              this.stateInDeclaration(e6);
              break;
            case 22:
              this.stateBeforeDeclaration(e6);
              break;
            case 25:
              this.stateBeforeComment(e6);
              break;
            case 24:
              this.stateInProcessingInstruction(e6);
              break;
            case 33:
              this.stateInEntity();
          }
          this.index++;
        }
        this.cleanup(), this.finish();
      }
      cleanup() {
        this.sectionStart !== this.index && (1 === this.state || 32 === this.state && 0 === this.sequenceIndex ? (this.cbs.ontext(this.sectionStart, this.index), this.sectionStart = this.index) : 19 !== this.state && 20 !== this.state && 21 !== this.state || (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = this.index));
      }
      finish() {
        this.handleTrailingData(), this.cbs.onend();
      }
      handleTrailingData() {
        const e5 = this.buffer.length;
        this.sectionStart >= e5 || (28 === this.state ? this.currentSequence === Ve.CdataEnd ? this.cbs.oncdata(this.sectionStart, e5) : this.cbs.oncomment(this.sectionStart, e5) : 6 === this.state || 11 === this.state || 18 === this.state || 17 === this.state || 12 === this.state || 13 === this.state || 14 === this.state || 15 === this.state || 16 === this.state || 20 === this.state || 19 === this.state || 21 === this.state || 9 === this.state || this.cbs.ontext(this.sectionStart, e5));
      }
      emitCodePoint(e5, t4) {
      }
    }(pt, { onerr: emitError, ontext(e5, t4) {
      onText(getSlice(e5, t4), e5, t4);
    }, ontextentity(e5, t4, n) {
      onText(e5, t4, n);
    }, oninterpolation(e5, t4) {
      if (ct) return onText(getSlice(e5, t4), e5, t4);
      let n = e5 + dt.delimiterOpen.length, s4 = t4 - dt.delimiterClose.length;
      for (; isWhitespace(tt.charCodeAt(n)); ) n++;
      for (; isWhitespace(tt.charCodeAt(s4 - 1)); ) s4--;
      let r7 = getSlice(n, s4);
      r7.includes("&") && (r7 = Ze.decodeEntities(r7, false)), addNode({ type: 5, content: createExp(r7, false, getLoc(n, s4)), loc: getLoc(e5, t4) });
    }, onopentagname(e5, t4) {
      const n = getSlice(e5, t4);
      nt = { type: 1, tag: n, ns: Ze.getNamespace(n, pt[0], Ze.ns), tagType: 0, props: [], children: [], loc: getLoc(e5 - 1, t4), codegenNode: void 0 };
    }, onopentagend(e5) {
      endOpenTag(e5);
    }, onclosetag(e5, t4) {
      const n = getSlice(e5, t4);
      if (!Ze.isVoidTag(n)) {
        let s4 = false;
        for (let e6 = 0; e6 < pt.length; e6++) {
          if (pt[e6].tag.toLowerCase() === n.toLowerCase()) {
            s4 = true, e6 > 0 && emitError(24, pt[0].loc.start.offset);
            for (let n2 = 0; n2 <= e6; n2++) {
              onCloseTag(pt.shift(), t4, n2 < e6);
            }
            break;
          }
        }
        s4 || emitError(23, backTrack(e5, 60));
      }
    }, onselfclosingtag(e5) {
      const t4 = nt.tag;
      nt.isSelfClosing = true, endOpenTag(e5), pt[0] && pt[0].tag === t4 && onCloseTag(pt.shift(), e5);
    }, onattribname(e5, t4) {
      st = { type: 6, name: getSlice(e5, t4), nameLoc: getLoc(e5, t4), value: void 0, loc: getLoc(e5) };
    }, ondirname(e5, t4) {
      const n = getSlice(e5, t4), s4 = "." === n || ":" === n ? "bind" : "@" === n ? "on" : "#" === n ? "slot" : n.slice(2);
      if (ct || "" !== s4 || emitError(26, e5), ct || "" === s4) st = { type: 6, name: n, nameLoc: getLoc(e5, t4), value: void 0, loc: getLoc(e5) };
      else if (st = { type: 7, name: s4, rawName: n, exp: void 0, arg: void 0, modifiers: "." === n ? [createSimpleExpression("prop")] : [], loc: getLoc(e5) }, "pre" === s4) {
        ct = dt.inVPre = true, lt = nt;
        const e6 = nt.props;
        for (let t5 = 0; t5 < e6.length; t5++) 7 === e6[t5].type && (e6[t5] = dirToAttr(e6[t5]));
      }
    }, ondirarg(e5, t4) {
      if (e5 === t4) return;
      const n = getSlice(e5, t4);
      if (ct && !isVPre(st)) st.name += n, setLocEnd(st.nameLoc, t4);
      else {
        const s4 = "[" !== n[0];
        st.arg = createExp(s4 ? n : n.slice(1, -1), s4, getLoc(e5, t4), s4 ? 3 : 0);
      }
    }, ondirmodifier(e5, t4) {
      const n = getSlice(e5, t4);
      if (ct && !isVPre(st)) st.name += "." + n, setLocEnd(st.nameLoc, t4);
      else if ("slot" === st.name) {
        const e6 = st.arg;
        e6 && (e6.content += "." + n, setLocEnd(e6.loc, t4));
      } else {
        const s4 = createSimpleExpression(n, true, getLoc(e5, t4));
        st.modifiers.push(s4);
      }
    }, onattribdata(e5, t4) {
      rt += getSlice(e5, t4), ot < 0 && (ot = e5), it = t4;
    }, onattribentity(e5, t4, n) {
      rt += e5, ot < 0 && (ot = t4), it = n;
    }, onattribnameend(e5) {
      const t4 = st.loc.start.offset, n = getSlice(t4, e5);
      7 === st.type && (st.rawName = n), nt.props.some((e6) => (7 === e6.type ? e6.rawName : e6.name) === n) && emitError(2, t4);
    }, onattribend(e5, t4) {
      if (nt && st) {
        if (setLocEnd(st.loc, t4), 0 !== e5) if (rt.includes("&") && (rt = Ze.decodeEntities(rt, true)), 6 === st.type) "class" === st.name && (rt = condense(rt).trim()), 1 !== e5 || rt || emitError(13, t4), st.value = { type: 2, content: rt, loc: 1 === e5 ? getLoc(ot, it) : getLoc(ot - 1, it + 1) }, dt.inSFCRoot && "template" === nt.tag && "lang" === st.name && rt && "html" !== rt && dt.enterRCDATA(toCharCodes("</template"), 0);
        else {
          let e6 = 0;
          st.exp = createExp(rt, false, getLoc(ot, it), 0, e6), "for" === st.name && (st.forParseResult = (function(e7) {
            const t6 = e7.loc, n = e7.content, s4 = n.match(ze);
            if (!s4) return;
            const [, r7, o4] = s4, createAliasExpression = /* @__PURE__ */ __name((e8, n2, s5 = false) => {
              const r8 = t6.start.offset + n2;
              return createExp(e8, false, getLoc(r8, r8 + e8.length), 0, s5 ? 1 : 0);
            }, "createAliasExpression"), i3 = { source: createAliasExpression(o4.trim(), n.indexOf(o4, r7.length)), value: void 0, key: void 0, index: void 0, finalized: false };
            let a7 = r7.trim().replace(ht, "").trim();
            const c3 = r7.indexOf(a7), l3 = a7.match(ut);
            if (l3) {
              a7 = a7.replace(ut, "").trim();
              const e8 = l3[1].trim();
              let t7;
              if (e8 && (t7 = n.indexOf(e8, c3 + a7.length), i3.key = createAliasExpression(e8, t7, true)), l3[2]) {
                const s5 = l3[2].trim();
                s5 && (i3.index = createAliasExpression(s5, n.indexOf(s5, i3.key ? t7 + e8.length : c3 + a7.length), true));
              }
            }
            a7 && (i3.value = createAliasExpression(a7, c3, true));
            return i3;
          })(st.exp));
          let t5 = -1;
          "bind" === st.name && (t5 = st.modifiers.findIndex((e7) => "sync" === e7.content)) > -1 && checkCompatEnabled("COMPILER_V_BIND_SYNC", Ze, st.loc, st.arg.loc.source) && (st.name = "model", st.modifiers.splice(t5, 1));
        }
        7 === st.type && "pre" === st.name || nt.props.push(st);
      }
      rt = "", ot = it = -1;
    }, oncomment(e5, t4) {
      Ze.comments && addNode({ type: 3, content: getSlice(e5, t4), loc: getLoc(e5 - 4, t4 + 3) });
    }, onend() {
      const e5 = tt.length;
      for (let t4 = 0; t4 < pt.length; t4++) onCloseTag(pt[t4], e5 - 1), emitError(24, pt[t4].loc.start.offset);
    }, oncdata(e5, t4) {
      0 !== pt[0].ns ? onText(getSlice(e5, t4), e5, t4) : emitError(1, e5 - 9);
    }, onprocessinginstruction(e5) {
      0 === (pt[0] ? pt[0].ns : Ze.ns) && emitError(21, e5 - 1);
    } });
    ut = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/;
    ht = /^\(|\)$/g;
    __name(getSlice, "getSlice");
    __name(endOpenTag, "endOpenTag");
    __name(onText, "onText");
    __name(onCloseTag, "onCloseTag");
    __name(backTrack, "backTrack");
    ft = /* @__PURE__ */ new Set(["if", "else", "else-if", "for", "slot"]);
    __name(isFragmentTemplate, "isFragmentTemplate");
    mt = /\r\n/g;
    __name(condenseWhitespace, "condenseWhitespace");
    __name(hasNewlineChar, "hasNewlineChar");
    __name(condense, "condense");
    __name(addNode, "addNode");
    __name(getLoc, "getLoc");
    __name(setLocEnd, "setLocEnd");
    __name(dirToAttr, "dirToAttr");
    __name(createExp, "createExp");
    __name(emitError, "emitError");
    __name(baseParse, "baseParse");
    __name(cacheStatic, "cacheStatic");
    __name(getSingleElementRoot, "getSingleElementRoot");
    __name(walk, "walk");
    __name(getConstantType, "getConstantType");
    Et = /* @__PURE__ */ new Set([ge, _e, Se, xe]);
    __name(getConstantTypeOfHelperCall, "getConstantTypeOfHelperCall");
    __name(getGeneratedPropsConstantType, "getGeneratedPropsConstantType");
    __name(getNodeProps, "getNodeProps");
    __name(createTransformContext, "createTransformContext");
    __name(transform, "transform");
    __name(traverseNode, "traverseNode");
    __name(createStructuralDirectiveTransform, "createStructuralDirectiveTransform");
    gt = "/*@__PURE__*/";
    aliasHelper = /* @__PURE__ */ __name((e5) => `${De[e5]}: _${De[e5]}`, "aliasHelper");
    __name(generate, "generate");
    __name(genAssets, "genAssets");
    __name(genNodeListAsArray, "genNodeListAsArray");
    __name(genNodeList, "genNodeList");
    __name(genNode, "genNode");
    __name(genExpression, "genExpression");
    __name(genCompoundExpression, "genCompoundExpression");
    __name(genExpressionAsPropertyKey, "genExpressionAsPropertyKey");
    new RegExp("\\b" + "arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b") + "\\b");
    __name(processExpression, "processExpression");
    _t = createStructuralDirectiveTransform(/^(?:if|else|else-if)$/, (e5, t4, n) => processIf(e5, t4, n, (e6, t5, s4) => {
      const r7 = n.parent.children;
      let o4 = r7.indexOf(e6), i3 = 0;
      for (; o4-- >= 0; ) {
        const e7 = r7[o4];
        e7 && 9 === e7.type && (i3 += e7.branches.length);
      }
      return () => {
        if (s4) e6.codegenNode = createCodegenNodeForBranch(t5, i3, n);
        else {
          const s5 = (function(e7) {
            for (; ; ) if (19 === e7.type) {
              if (19 !== e7.alternate.type) return e7;
              e7 = e7.alternate;
            } else 20 === e7.type && (e7 = e7.value);
          })(e6.codegenNode);
          s5.alternate = createCodegenNodeForBranch(t5, i3 + e6.branches.length - 1, n);
        }
      };
    }));
    __name(processIf, "processIf");
    __name(createIfBranch, "createIfBranch");
    __name(createCodegenNodeForBranch, "createCodegenNodeForBranch");
    __name(createChildrenCodegenNode, "createChildrenCodegenNode");
    St = createStructuralDirectiveTransform("for", (e5, t4, n) => {
      const { helper: s4, removeHelper: r7 } = n;
      return processFor(e5, t4, n, (t5) => {
        const o4 = createCallExpression(s4(ue), [t5.source]), i3 = isTemplateNode(e5), a7 = findDir(e5, "memo"), c3 = findProp(e5, "key", false, true);
        c3 && c3.type;
        let l3 = c3 && (6 === c3.type ? c3.value ? createSimpleExpression(c3.value.content, true) : void 0 : c3.exp);
        const p4 = c3 && l3 ? createObjectProperty("key", l3) : null, d3 = 4 === t5.source.type && t5.source.constType > 0, u2 = d3 ? 64 : c3 ? 128 : 256;
        return t5.codegenNode = createVNodeCall(n, s4(J), void 0, o4, u2, void 0, void 0, true, !d3, false, e5.loc), () => {
          let c4;
          const { children: u3 } = t5, h3 = 1 !== u3.length || 1 !== u3[0].type, f3 = isSlotOutlet(e5) ? e5 : i3 && 1 === e5.children.length && isSlotOutlet(e5.children[0]) ? e5.children[0] : null;
          if (f3 ? (c4 = f3.codegenNode, i3 && p4 && injectProp(c4, p4, n)) : h3 ? c4 = createVNodeCall(n, s4(J), p4 ? createObjectExpression([p4]) : void 0, e5.children, 64, void 0, void 0, true, void 0, false) : (c4 = u3[0].codegenNode, i3 && p4 && injectProp(c4, p4, n), c4.isBlock !== !d3 && (c4.isBlock ? (r7(Z), r7(getVNodeBlockHelper(n.inSSR, c4.isComponent))) : r7(getVNodeHelper(n.inSSR, c4.isComponent))), c4.isBlock = !d3, c4.isBlock ? (s4(Z), s4(getVNodeBlockHelper(n.inSSR, c4.isComponent))) : s4(getVNodeHelper(n.inSSR, c4.isComponent))), a7) {
            const e6 = createFunctionExpression(createForLoopParams(t5.parseResult, [createSimpleExpression("_cached")]));
            e6.body = createBlockStatement([createCompoundExpression(["const _memo = (", a7.exp, ")"]), createCompoundExpression(["if (_cached", ...l3 ? [" && _cached.key === ", l3] : [], ` && ${n.helperString(Le)}(_cached, _memo)) return _cached`]), createCompoundExpression(["const _item = ", c4]), createSimpleExpression("_item.memo = _memo"), createSimpleExpression("return _item")]), o4.arguments.push(e6, createSimpleExpression("_cache"), createSimpleExpression(String(n.cached.length))), n.cached.push(null);
          } else o4.arguments.push(createFunctionExpression(createForLoopParams(t5.parseResult), c4, true));
        };
      });
    });
    __name(processFor, "processFor");
    __name(finalizeForParseResult, "finalizeForParseResult");
    __name(createForLoopParams, "createForLoopParams");
    xt = createSimpleExpression("undefined", false);
    trackSlotScopes = /* @__PURE__ */ __name((e5, t4) => {
      if (1 === e5.type && (1 === e5.tagType || 3 === e5.tagType)) {
        const n = findDir(e5, "slot");
        if (n) return n.exp, t4.scopes.vSlot++, () => {
          t4.scopes.vSlot--;
        };
      }
    }, "trackSlotScopes");
    buildClientSlotFn = /* @__PURE__ */ __name((e5, t4, n, s4) => createFunctionExpression(e5, n, false, true, n.length ? n[0].loc : s4), "buildClientSlotFn");
    __name(buildSlots, "buildSlots");
    __name(buildDynamicSlot, "buildDynamicSlot");
    __name(hasForwardedSlots, "hasForwardedSlots");
    yt = /* @__PURE__ */ new WeakMap();
    transformElement = /* @__PURE__ */ __name((e5, t4) => function() {
      if (1 !== (e5 = t4.currentNode).type || 0 !== e5.tagType && 1 !== e5.tagType) return;
      const { tag: n, props: s4 } = e5, r7 = 1 === e5.tagType;
      let o4 = r7 ? resolveComponentType(e5, t4) : `"${n}"`;
      const i3 = isObject(o4) && o4.callee === ce;
      let a7, c3, l3, p4, d3, u2 = 0, h3 = i3 || o4 === K2 || o4 === Y || !r7 && ("svg" === n || "foreignObject" === n || "math" === n);
      if (s4.length > 0) {
        const n2 = buildProps(e5, t4, void 0, r7, i3);
        a7 = n2.props, u2 = n2.patchFlag, p4 = n2.dynamicPropNames;
        const s5 = n2.directives;
        d3 = s5 && s5.length ? createArrayExpression(s5.map((e6) => buildDirectiveArgs(e6, t4))) : void 0, n2.shouldUseBlock && (h3 = true);
      }
      if (e5.children.length > 0) {
        o4 === z2 && (h3 = true, u2 |= 1024);
        if (r7 && o4 !== K2 && o4 !== z2) {
          const { slots: n2, hasDynamicSlots: s5 } = buildSlots(e5, t4);
          c3 = n2, s5 && (u2 |= 1024);
        } else if (1 === e5.children.length && o4 !== K2) {
          const n2 = e5.children[0], s5 = n2.type, r8 = 5 === s5 || 8 === s5;
          r8 && 0 === getConstantType(n2, t4) && (u2 |= 1), c3 = r8 || 2 === s5 ? n2 : e5.children;
        } else c3 = e5.children;
      }
      p4 && p4.length && (l3 = (function(e6) {
        let t5 = "[";
        for (let n2 = 0, s5 = e6.length; n2 < s5; n2++) t5 += JSON.stringify(e6[n2]), n2 < s5 - 1 && (t5 += ", ");
        return t5 + "]";
      })(p4)), e5.codegenNode = createVNodeCall(t4, o4, a7, c3, 0 === u2 ? void 0 : u2, l3, d3, !!h3, false, r7, e5.loc);
    }, "transformElement");
    __name(resolveComponentType, "resolveComponentType");
    __name(buildProps, "buildProps");
    __name(dedupeProperties, "dedupeProperties");
    __name(mergeAsArray, "mergeAsArray");
    __name(buildDirectiveArgs, "buildDirectiveArgs");
    __name(isComponentTag, "isComponentTag");
    transformSlotOutlet = /* @__PURE__ */ __name((e5, t4) => {
      if (isSlotOutlet(e5)) {
        const { children: n, loc: s4 } = e5, { slotName: r7, slotProps: o4 } = processSlotOutlet(e5, t4), i3 = [t4.prefixIdentifiers ? "_ctx.$slots" : "$slots", r7, "{}", "undefined", "true"];
        let a7 = 2;
        o4 && (i3[2] = o4, a7 = 3), n.length && (i3[3] = createFunctionExpression([], n, false, false, s4), a7 = 4), t4.scopeId && !t4.slotted && (a7 = 5), i3.splice(a7), e5.codegenNode = createCallExpression(t4.helper(he), i3, s4);
      }
    }, "transformSlotOutlet");
    __name(processSlotOutlet, "processSlotOutlet");
    transformOn$1 = /* @__PURE__ */ __name((e5, t4, n, s4) => {
      const { loc: r7, modifiers: o4, arg: i3 } = e5;
      let a7;
      if (e5.exp || o4.length || n.onError(createCompilerError(35, r7)), 4 === i3.type) if (i3.isStatic) {
        let e6 = i3.content;
        e6.startsWith("vue:") && (e6 = `vnode-${e6.slice(4)}`);
        a7 = createSimpleExpression(0 !== t4.tagType || e6.startsWith("vnode") || !/[A-Z]/.test(e6) ? G(z(e6)) : `on:${e6}`, true, i3.loc);
      } else a7 = createCompoundExpression([`${n.helperString(ve)}(`, i3, ")"]);
      else a7 = i3, a7.children.unshift(`${n.helperString(ve)}(`), a7.children.push(")");
      let c3 = e5.exp;
      c3 && !c3.content.trim() && (c3 = void 0);
      let l3 = n.cacheHandlers && !c3 && !n.inVOnce;
      if (c3) {
        const e6 = Ge(c3), t5 = !(e6 || Ke(c3)), n2 = c3.content.includes(";");
        (t5 || l3 && e6) && (c3 = createCompoundExpression([`${t5 ? "$event" : "(...args)"} => ${n2 ? "{" : "("}`, c3, n2 ? "}" : ")"]));
      }
      let p4 = { props: [createObjectProperty(a7, c3 || createSimpleExpression("() => {}", false, r7))] };
      return s4 && (p4 = s4(p4)), l3 && (p4.props[0].value = n.cache(p4.props[0].value)), p4.props.forEach((e6) => e6.key.isHandlerKey = true), p4;
    }, "transformOn$1");
    transformBind = /* @__PURE__ */ __name((e5, t4, n) => {
      const { modifiers: s4, loc: r7 } = e5, o4 = e5.arg;
      let { exp: i3 } = e5;
      return i3 && 4 === i3.type && !i3.content.trim() && (i3 = void 0), 4 !== o4.type ? (o4.children.unshift("("), o4.children.push(') || ""')) : o4.isStatic || (o4.content = o4.content ? `${o4.content} || ""` : '""'), s4.some((e6) => "camel" === e6.content) && (4 === o4.type ? o4.isStatic ? o4.content = z(o4.content) : o4.content = `${n.helperString(Ne)}(${o4.content})` : (o4.children.unshift(`${n.helperString(Ne)}(`), o4.children.push(")"))), n.inSSR || (s4.some((e6) => "prop" === e6.content) && injectPrefix(o4, "."), s4.some((e6) => "attr" === e6.content) && injectPrefix(o4, "^")), { props: [createObjectProperty(o4, i3)] };
    }, "transformBind");
    injectPrefix = /* @__PURE__ */ __name((e5, t4) => {
      4 === e5.type ? e5.isStatic ? e5.content = t4 + e5.content : e5.content = `\`${t4}\${${e5.content}}\`` : (e5.children.unshift(`'${t4}' + (`), e5.children.push(")"));
    }, "injectPrefix");
    transformText = /* @__PURE__ */ __name((e5, t4) => {
      if (0 === e5.type || 1 === e5.type || 11 === e5.type || 10 === e5.type) return () => {
        const n = e5.children;
        let s4, r7 = false;
        for (let e6 = 0; e6 < n.length; e6++) {
          const t5 = n[e6];
          if (isText$1(t5)) {
            r7 = true;
            for (let r8 = e6 + 1; r8 < n.length; r8++) {
              const o4 = n[r8];
              if (!isText$1(o4)) {
                s4 = void 0;
                break;
              }
              s4 || (s4 = n[e6] = createCompoundExpression([t5], t5.loc)), s4.children.push(" + ", o4), n.splice(r8, 1), r8--;
            }
          }
        }
        if (r7 && (1 !== n.length || 0 !== e5.type && (1 !== e5.type || 0 !== e5.tagType || e5.props.find((e6) => 7 === e6.type && !t4.directiveTransforms[e6.name]) || "template" === e5.tag))) for (let e6 = 0; e6 < n.length; e6++) {
          const s5 = n[e6];
          if (isText$1(s5) || 8 === s5.type) {
            const r8 = [];
            2 === s5.type && " " === s5.content || r8.push(s5), t4.ssr || 0 !== getConstantType(s5, t4) || r8.push("1"), n[e6] = { type: 12, content: s5, loc: s5.loc, codegenNode: createCallExpression(t4.helper(oe2), r8) };
          }
        }
      };
    }, "transformText");
    Nt = /* @__PURE__ */ new WeakSet();
    transformOnce = /* @__PURE__ */ __name((e5, t4) => {
      if (1 === e5.type && findDir(e5, "once", true)) {
        if (Nt.has(e5) || t4.inVOnce || t4.inSSR) return;
        return Nt.add(e5), t4.inVOnce = true, t4.helper(Ce), () => {
          t4.inVOnce = false;
          const e6 = t4.currentNode;
          e6.codegenNode && (e6.codegenNode = t4.cache(e6.codegenNode, true, true));
        };
      }
    }, "transformOnce");
    transformModel$1 = /* @__PURE__ */ __name((e5, t4, n) => {
      const { exp: s4, arg: r7 } = e5;
      if (!s4) return n.onError(createCompilerError(41, e5.loc)), createTransformProps();
      const o4 = s4.loc.source.trim(), i3 = 4 === s4.type ? s4.content : o4, a7 = n.bindingMetadata[o4];
      if ("props" === a7 || "props-aliased" === a7) return n.onError(createCompilerError(44, s4.loc)), createTransformProps();
      if ("literal-const" === a7 || "setup-const" === a7) return n.onError(createCompilerError(45, s4.loc)), createTransformProps();
      if (!i3.trim() || !Ge(s4)) return n.onError(createCompilerError(42, s4.loc)), createTransformProps();
      const c3 = r7 || createSimpleExpression("modelValue", true), l3 = r7 ? isStaticExp(r7) ? `onUpdate:${z(r7.content)}` : createCompoundExpression(['"onUpdate:" + ', r7]) : "onUpdate:modelValue";
      let p4;
      p4 = createCompoundExpression([`${n.isTS ? "($event: any)" : "$event"} => ((`, s4, ") = $event)"]);
      const d3 = [createObjectProperty(c3, e5.exp), createObjectProperty(l3, p4)];
      if (e5.modifiers.length && 1 === t4.tagType) {
        const t5 = e5.modifiers.map((e6) => e6.content).map((e6) => (isSimpleIdentifier(e6) ? e6 : JSON.stringify(e6)) + ": true").join(", "), n2 = r7 ? isStaticExp(r7) ? `${r7.content}Modifiers` : createCompoundExpression([r7, ' + "Modifiers"']) : "modelModifiers";
        d3.push(createObjectProperty(n2, createSimpleExpression(`{ ${t5} }`, false, e5.loc, 2)));
      }
      return createTransformProps(d3);
    }, "transformModel$1");
    __name(createTransformProps, "createTransformProps");
    Tt = /[\w).+\-_$\]]/;
    transformFilter = /* @__PURE__ */ __name((e5, t4) => {
      isCompatEnabled("COMPILER_FILTERS", t4) && (5 === e5.type ? rewriteFilter(e5.content, t4) : 1 === e5.type && e5.props.forEach((e6) => {
        7 === e6.type && "for" !== e6.name && e6.exp && rewriteFilter(e6.exp, t4);
      }));
    }, "transformFilter");
    __name(rewriteFilter, "rewriteFilter");
    __name(parseFilter, "parseFilter");
    __name(wrapFilter, "wrapFilter");
    vt = /* @__PURE__ */ new WeakSet();
    transformMemo = /* @__PURE__ */ __name((e5, t4) => {
      if (1 === e5.type) {
        const n = findDir(e5, "memo");
        if (!n || vt.has(e5) || t4.inSSR) return;
        return vt.add(e5), () => {
          const s4 = e5.codegenNode || t4.currentNode.codegenNode;
          s4 && 13 === s4.type && (1 !== e5.tagType && convertToBlock(s4, t4), e5.codegenNode = createCallExpression(t4.helper(Pe), [n.exp, createFunctionExpression(void 0, s4), "_cache", String(t4.cached.length)]), t4.cached.push(null));
        };
      }
    }, "transformMemo");
    transformVBindShorthand = /* @__PURE__ */ __name((e5, t4) => {
      if (1 === e5.type) {
        for (const n of e5.props) if (7 === n.type && "bind" === n.name && (!n.exp || 4 === n.exp.type && !n.exp.content.trim()) && n.arg) {
          const e6 = n.arg;
          if (4 === e6.type && e6.isStatic) {
            const t5 = z(e6.content);
            ($e.test(t5[0]) || "-" === t5[0]) && (n.exp = createSimpleExpression(t5, false, e6.loc));
          } else t4.onError(createCompilerError(53, e6.loc)), n.exp = createSimpleExpression("", true, e6.loc);
        }
      }
    }, "transformVBindShorthand");
    __name(getBaseTransformPreset, "getBaseTransformPreset");
    __name(baseCompile, "baseCompile");
    noopDirectiveTransform = /* @__PURE__ */ __name(() => ({ props: [] }), "noopDirectiveTransform");
    Ct = /* @__PURE__ */ Symbol("");
    bt = /* @__PURE__ */ Symbol("");
    It = /* @__PURE__ */ Symbol("");
    Ot = /* @__PURE__ */ Symbol("");
    At = /* @__PURE__ */ Symbol("");
    Rt = /* @__PURE__ */ Symbol("");
    Pt = /* @__PURE__ */ Symbol("");
    Lt = /* @__PURE__ */ Symbol("");
    Dt = /* @__PURE__ */ Symbol("");
    wt = /* @__PURE__ */ Symbol("");
    registerRuntimeHelpers({ [Ct]: "vModelRadio", [bt]: "vModelCheckbox", [It]: "vModelText", [Ot]: "vModelSelect", [At]: "vModelDynamic", [Rt]: "withModifiers", [Pt]: "withKeys", [Lt]: "vShow", [Dt]: "Transition", [wt]: "TransitionGroup" });
    kt = { parseMode: "html", isVoidTag: ae, isNativeTag: /* @__PURE__ */ __name((e5) => oe(e5) || se(e5) || ie(e5), "isNativeTag"), isPreTag: /* @__PURE__ */ __name((e5) => "pre" === e5, "isPreTag"), isIgnoreNewlineTag: /* @__PURE__ */ __name((e5) => "pre" === e5 || "textarea" === e5, "isIgnoreNewlineTag"), decodeEntities: /* @__PURE__ */ __name(function(e5, t4 = false) {
      return Mt || (Mt = document.createElement("div")), t4 ? (Mt.innerHTML = `<div foo="${e5.replace(/"/g, "&quot;")}">`, Mt.children[0].getAttribute("foo")) : (Mt.innerHTML = e5, Mt.textContent);
    }, "decodeEntities"), isBuiltInComponent: /* @__PURE__ */ __name((e5) => "Transition" === e5 || "transition" === e5 ? Dt : "TransitionGroup" === e5 || "transition-group" === e5 ? wt : void 0, "isBuiltInComponent"), getNamespace(e5, t4, n) {
      let s4 = t4 ? t4.ns : n;
      if (t4 && 2 === s4) if ("annotation-xml" === t4.tag) {
        if ("svg" === e5) return 1;
        t4.props.some((e6) => 6 === e6.type && "encoding" === e6.name && null != e6.value && ("text/html" === e6.value.content || "application/xhtml+xml" === e6.value.content)) && (s4 = 0);
      } else /^m(?:[ions]|text)$/.test(t4.tag) && "mglyph" !== e5 && "malignmark" !== e5 && (s4 = 0);
      else t4 && 1 === s4 && ("foreignObject" !== t4.tag && "desc" !== t4.tag && "title" !== t4.tag || (s4 = 0));
      if (0 === s4) {
        if ("svg" === e5) return 1;
        if ("math" === e5) return 2;
      }
      return s4;
    } };
    transformStyle = /* @__PURE__ */ __name((e5) => {
      1 === e5.type && e5.props.forEach((t4, n) => {
        6 === t4.type && "style" === t4.name && t4.value && (e5.props[n] = { type: 7, name: "bind", arg: createSimpleExpression("style", true, t4.loc), exp: parseInlineCSS(t4.value.content, t4.loc), modifiers: [], loc: t4.loc });
      });
    }, "transformStyle");
    parseInlineCSS = /* @__PURE__ */ __name((e5, t4) => {
      const n = parseStringStyle(e5);
      return createSimpleExpression(JSON.stringify(n), false, t4, 3);
    }, "parseInlineCSS");
    __name(createDOMCompilerError, "createDOMCompilerError");
    Vt = { 54: "v-html is missing expression.", 55: "v-html will override element children.", 56: "v-text is missing expression.", 57: "v-text will override element children.", 58: "v-model can only be used on <input>, <textarea> and <select> elements.", 59: "v-model argument is not supported on plain elements.", 60: "v-model cannot be used on file inputs since they are read-only. Use a v-on:change listener instead.", 61: "Unnecessary value binding used alongside v-model. It will interfere with v-model's behavior.", 62: "v-show is missing expression.", 63: "<Transition> expects exactly one child element or component.", 64: "Tags with side effect (<script> and <style>) are ignored in client component templates." };
    Ft = makeMap("passive,once,capture");
    Xt = makeMap("stop,prevent,self,ctrl,shift,alt,meta,exact,middle");
    Ut = makeMap("left,right");
    Bt2 = makeMap("onkeyup,onkeydown,onkeypress");
    transformClick = /* @__PURE__ */ __name((e5, t4) => isStaticExp(e5) && "onclick" === e5.content.toLowerCase() ? createSimpleExpression(t4, true) : 4 !== e5.type ? createCompoundExpression(["(", e5, `) === "onClick" ? "${t4}" : (`, e5, ")"]) : e5, "transformClick");
    ignoreSideEffectTags = /* @__PURE__ */ __name((e5, t4) => {
      1 !== e5.type || 0 !== e5.tagType || "script" !== e5.tag && "style" !== e5.tag || t4.removeNode();
    }, "ignoreSideEffectTags");
    $t = [transformStyle];
    Ht = { cloak: noopDirectiveTransform, html: /* @__PURE__ */ __name((e5, t4, n) => {
      const { exp: s4, loc: r7 } = e5;
      return s4 || n.onError(createDOMCompilerError(54, r7)), t4.children.length && (n.onError(createDOMCompilerError(55, r7)), t4.children.length = 0), { props: [createObjectProperty(createSimpleExpression("innerHTML", true, r7), s4 || createSimpleExpression("", true))] };
    }, "html"), text: /* @__PURE__ */ __name((e5, t4, n) => {
      const { exp: s4, loc: r7 } = e5;
      return s4 || n.onError(createDOMCompilerError(56, r7)), t4.children.length && (n.onError(createDOMCompilerError(57, r7)), t4.children.length = 0), { props: [createObjectProperty(createSimpleExpression("textContent", true), s4 ? getConstantType(s4, n) > 0 ? s4 : createCallExpression(n.helperString(me), [s4], r7) : createSimpleExpression("", true))] };
    }, "text"), model: /* @__PURE__ */ __name((e5, t4, n) => {
      const s4 = transformModel$1(e5, t4, n);
      if (!s4.props.length || 1 === t4.tagType) return s4;
      e5.arg && n.onError(createDOMCompilerError(59, e5.arg.loc));
      const { tag: r7 } = t4, o4 = n.isCustomElement(r7);
      if ("input" === r7 || "textarea" === r7 || "select" === r7 || o4) {
        let i3 = It, a7 = false;
        if ("input" === r7 || o4) {
          const s5 = findProp(t4, "type");
          if (s5) {
            if (7 === s5.type) i3 = At;
            else if (s5.value) switch (s5.value.content) {
              case "radio":
                i3 = Ct;
                break;
              case "checkbox":
                i3 = bt;
                break;
              case "file":
                a7 = true, n.onError(createDOMCompilerError(60, e5.loc));
            }
          } else hasDynamicKeyVBind(t4) && (i3 = At);
        } else "select" === r7 && (i3 = Ot);
        a7 || (s4.needRuntime = n.helper(i3));
      } else n.onError(createDOMCompilerError(58, e5.loc));
      return s4.props = s4.props.filter((e6) => !(4 === e6.key.type && "modelValue" === e6.key.content)), s4;
    }, "model"), on: /* @__PURE__ */ __name((e5, t4, n) => transformOn$1(e5, t4, n, (t5) => {
      const { modifiers: s4 } = e5;
      if (!s4.length) return t5;
      let { key: r7, value: o4 } = t5.props[0];
      const { keyModifiers: i3, nonKeyModifiers: a7, eventOptionModifiers: c3 } = ((e6, t6, n2) => {
        const s5 = [], r8 = [], o5 = [];
        for (let i4 = 0; i4 < t6.length; i4++) {
          const a8 = t6[i4].content;
          "native" === a8 && checkCompatEnabled("COMPILER_V_ON_NATIVE", n2) || Ft(a8) ? o5.push(a8) : Ut(a8) ? isStaticExp(e6) ? Bt2(e6.content.toLowerCase()) ? s5.push(a8) : r8.push(a8) : (s5.push(a8), r8.push(a8)) : Xt(a8) ? r8.push(a8) : s5.push(a8);
        }
        return { keyModifiers: s5, nonKeyModifiers: r8, eventOptionModifiers: o5 };
      })(r7, s4, n, e5.loc);
      if (a7.includes("right") && (r7 = transformClick(r7, "onContextmenu")), a7.includes("middle") && (r7 = transformClick(r7, "onMouseup")), a7.length && (o4 = createCallExpression(n.helper(Rt), [o4, JSON.stringify(a7)])), !i3.length || isStaticExp(r7) && !Bt2(r7.content.toLowerCase()) || (o4 = createCallExpression(n.helper(Pt), [o4, JSON.stringify(i3)])), c3.length) {
        const e6 = c3.map(K).join("");
        r7 = isStaticExp(r7) ? createSimpleExpression(`${r7.content}${e6}`, true) : createCompoundExpression(["(", r7, `) + "${e6}"`]);
      }
      return { props: [createObjectProperty(r7, o4)] };
    }), "on"), show: /* @__PURE__ */ __name((e5, t4, n) => {
      const { exp: s4, loc: r7 } = e5;
      return s4 || n.onError(createDOMCompilerError(62, r7)), { props: [], needRuntime: n.helper(Lt) };
    }, "show") };
    jt = Object.freeze(Object.defineProperty({ __proto__: null, BASE_TRANSITION: Q, BindingTypes: { DATA: "data", PROPS: "props", PROPS_ALIASED: "props-aliased", SETUP_LET: "setup-let", SETUP_CONST: "setup-const", SETUP_REACTIVE_CONST: "setup-reactive-const", SETUP_MAYBE_REF: "setup-maybe-ref", SETUP_REF: "setup-ref", OPTIONS: "options", LITERAL_CONST: "literal-const" }, CAMELIZE: Ne, CAPITALIZE: Te, CREATE_BLOCK: ee, CREATE_COMMENT: re, CREATE_ELEMENT_BLOCK: te, CREATE_ELEMENT_VNODE: se2, CREATE_SLOTS: fe, CREATE_STATIC: ie2, CREATE_TEXT: oe2, CREATE_VNODE: ne, CompilerDeprecationTypes: { COMPILER_IS_ON_ELEMENT: "COMPILER_IS_ON_ELEMENT", COMPILER_V_BIND_SYNC: "COMPILER_V_BIND_SYNC", COMPILER_V_BIND_OBJECT_ORDER: "COMPILER_V_BIND_OBJECT_ORDER", COMPILER_V_ON_NATIVE: "COMPILER_V_ON_NATIVE", COMPILER_V_IF_V_FOR_PRECEDENCE: "COMPILER_V_IF_V_FOR_PRECEDENCE", COMPILER_NATIVE_TEMPLATE: "COMPILER_NATIVE_TEMPLATE", COMPILER_INLINE_TEMPLATE: "COMPILER_INLINE_TEMPLATE", COMPILER_FILTERS: "COMPILER_FILTERS" }, ConstantTypes: { NOT_CONSTANT: 0, 0: "NOT_CONSTANT", CAN_SKIP_PATCH: 1, 1: "CAN_SKIP_PATCH", CAN_CACHE: 2, 2: "CAN_CACHE", CAN_STRINGIFY: 3, 3: "CAN_STRINGIFY" }, DOMDirectiveTransforms: Ht, DOMErrorCodes: { X_V_HTML_NO_EXPRESSION: 54, 54: "X_V_HTML_NO_EXPRESSION", X_V_HTML_WITH_CHILDREN: 55, 55: "X_V_HTML_WITH_CHILDREN", X_V_TEXT_NO_EXPRESSION: 56, 56: "X_V_TEXT_NO_EXPRESSION", X_V_TEXT_WITH_CHILDREN: 57, 57: "X_V_TEXT_WITH_CHILDREN", X_V_MODEL_ON_INVALID_ELEMENT: 58, 58: "X_V_MODEL_ON_INVALID_ELEMENT", X_V_MODEL_ARG_ON_ELEMENT: 59, 59: "X_V_MODEL_ARG_ON_ELEMENT", X_V_MODEL_ON_FILE_INPUT_ELEMENT: 60, 60: "X_V_MODEL_ON_FILE_INPUT_ELEMENT", X_V_MODEL_UNNECESSARY_VALUE: 61, 61: "X_V_MODEL_UNNECESSARY_VALUE", X_V_SHOW_NO_EXPRESSION: 62, 62: "X_V_SHOW_NO_EXPRESSION", X_TRANSITION_INVALID_CHILDREN: 63, 63: "X_TRANSITION_INVALID_CHILDREN", X_IGNORED_SIDE_EFFECT_TAG: 64, 64: "X_IGNORED_SIDE_EFFECT_TAG", __EXTEND_POINT__: 65, 65: "__EXTEND_POINT__" }, DOMErrorMessages: Vt, DOMNodeTransforms: $t, ElementTypes: { ELEMENT: 0, 0: "ELEMENT", COMPONENT: 1, 1: "COMPONENT", SLOT: 2, 2: "SLOT", TEMPLATE: 3, 3: "TEMPLATE" }, ErrorCodes: { ABRUPT_CLOSING_OF_EMPTY_COMMENT: 0, 0: "ABRUPT_CLOSING_OF_EMPTY_COMMENT", CDATA_IN_HTML_CONTENT: 1, 1: "CDATA_IN_HTML_CONTENT", DUPLICATE_ATTRIBUTE: 2, 2: "DUPLICATE_ATTRIBUTE", END_TAG_WITH_ATTRIBUTES: 3, 3: "END_TAG_WITH_ATTRIBUTES", END_TAG_WITH_TRAILING_SOLIDUS: 4, 4: "END_TAG_WITH_TRAILING_SOLIDUS", EOF_BEFORE_TAG_NAME: 5, 5: "EOF_BEFORE_TAG_NAME", EOF_IN_CDATA: 6, 6: "EOF_IN_CDATA", EOF_IN_COMMENT: 7, 7: "EOF_IN_COMMENT", EOF_IN_SCRIPT_HTML_COMMENT_LIKE_TEXT: 8, 8: "EOF_IN_SCRIPT_HTML_COMMENT_LIKE_TEXT", EOF_IN_TAG: 9, 9: "EOF_IN_TAG", INCORRECTLY_CLOSED_COMMENT: 10, 10: "INCORRECTLY_CLOSED_COMMENT", INCORRECTLY_OPENED_COMMENT: 11, 11: "INCORRECTLY_OPENED_COMMENT", INVALID_FIRST_CHARACTER_OF_TAG_NAME: 12, 12: "INVALID_FIRST_CHARACTER_OF_TAG_NAME", MISSING_ATTRIBUTE_VALUE: 13, 13: "MISSING_ATTRIBUTE_VALUE", MISSING_END_TAG_NAME: 14, 14: "MISSING_END_TAG_NAME", MISSING_WHITESPACE_BETWEEN_ATTRIBUTES: 15, 15: "MISSING_WHITESPACE_BETWEEN_ATTRIBUTES", NESTED_COMMENT: 16, 16: "NESTED_COMMENT", UNEXPECTED_CHARACTER_IN_ATTRIBUTE_NAME: 17, 17: "UNEXPECTED_CHARACTER_IN_ATTRIBUTE_NAME", UNEXPECTED_CHARACTER_IN_UNQUOTED_ATTRIBUTE_VALUE: 18, 18: "UNEXPECTED_CHARACTER_IN_UNQUOTED_ATTRIBUTE_VALUE", UNEXPECTED_EQUALS_SIGN_BEFORE_ATTRIBUTE_NAME: 19, 19: "UNEXPECTED_EQUALS_SIGN_BEFORE_ATTRIBUTE_NAME", UNEXPECTED_NULL_CHARACTER: 20, 20: "UNEXPECTED_NULL_CHARACTER", UNEXPECTED_QUESTION_MARK_INSTEAD_OF_TAG_NAME: 21, 21: "UNEXPECTED_QUESTION_MARK_INSTEAD_OF_TAG_NAME", UNEXPECTED_SOLIDUS_IN_TAG: 22, 22: "UNEXPECTED_SOLIDUS_IN_TAG", X_INVALID_END_TAG: 23, 23: "X_INVALID_END_TAG", X_MISSING_END_TAG: 24, 24: "X_MISSING_END_TAG", X_MISSING_INTERPOLATION_END: 25, 25: "X_MISSING_INTERPOLATION_END", X_MISSING_DIRECTIVE_NAME: 26, 26: "X_MISSING_DIRECTIVE_NAME", X_MISSING_DYNAMIC_DIRECTIVE_ARGUMENT_END: 27, 27: "X_MISSING_DYNAMIC_DIRECTIVE_ARGUMENT_END", X_V_IF_NO_EXPRESSION: 28, 28: "X_V_IF_NO_EXPRESSION", X_V_IF_SAME_KEY: 29, 29: "X_V_IF_SAME_KEY", X_V_ELSE_NO_ADJACENT_IF: 30, 30: "X_V_ELSE_NO_ADJACENT_IF", X_V_FOR_NO_EXPRESSION: 31, 31: "X_V_FOR_NO_EXPRESSION", X_V_FOR_MALFORMED_EXPRESSION: 32, 32: "X_V_FOR_MALFORMED_EXPRESSION", X_V_FOR_TEMPLATE_KEY_PLACEMENT: 33, 33: "X_V_FOR_TEMPLATE_KEY_PLACEMENT", X_V_BIND_NO_EXPRESSION: 34, 34: "X_V_BIND_NO_EXPRESSION", X_V_ON_NO_EXPRESSION: 35, 35: "X_V_ON_NO_EXPRESSION", X_V_SLOT_UNEXPECTED_DIRECTIVE_ON_SLOT_OUTLET: 36, 36: "X_V_SLOT_UNEXPECTED_DIRECTIVE_ON_SLOT_OUTLET", X_V_SLOT_MIXED_SLOT_USAGE: 37, 37: "X_V_SLOT_MIXED_SLOT_USAGE", X_V_SLOT_DUPLICATE_SLOT_NAMES: 38, 38: "X_V_SLOT_DUPLICATE_SLOT_NAMES", X_V_SLOT_EXTRANEOUS_DEFAULT_SLOT_CHILDREN: 39, 39: "X_V_SLOT_EXTRANEOUS_DEFAULT_SLOT_CHILDREN", X_V_SLOT_MISPLACED: 40, 40: "X_V_SLOT_MISPLACED", X_V_MODEL_NO_EXPRESSION: 41, 41: "X_V_MODEL_NO_EXPRESSION", X_V_MODEL_MALFORMED_EXPRESSION: 42, 42: "X_V_MODEL_MALFORMED_EXPRESSION", X_V_MODEL_ON_SCOPE_VARIABLE: 43, 43: "X_V_MODEL_ON_SCOPE_VARIABLE", X_V_MODEL_ON_PROPS: 44, 44: "X_V_MODEL_ON_PROPS", X_V_MODEL_ON_CONST: 45, 45: "X_V_MODEL_ON_CONST", X_INVALID_EXPRESSION: 46, 46: "X_INVALID_EXPRESSION", X_KEEP_ALIVE_INVALID_CHILDREN: 47, 47: "X_KEEP_ALIVE_INVALID_CHILDREN", X_PREFIX_ID_NOT_SUPPORTED: 48, 48: "X_PREFIX_ID_NOT_SUPPORTED", X_MODULE_MODE_NOT_SUPPORTED: 49, 49: "X_MODULE_MODE_NOT_SUPPORTED", X_CACHE_HANDLER_NOT_SUPPORTED: 50, 50: "X_CACHE_HANDLER_NOT_SUPPORTED", X_SCOPE_ID_NOT_SUPPORTED: 51, 51: "X_SCOPE_ID_NOT_SUPPORTED", X_VNODE_HOOKS: 52, 52: "X_VNODE_HOOKS", X_V_BIND_INVALID_SAME_NAME_ARGUMENT: 53, 53: "X_V_BIND_INVALID_SAME_NAME_ARGUMENT", __EXTEND_POINT__: 54, 54: "__EXTEND_POINT__" }, FRAGMENT: J, GUARD_REACTIVE_PROPS: xe, IS_MEMO_SAME: Le, IS_REF: Re, KEEP_ALIVE: z2, MERGE_PROPS: Ee, NORMALIZE_CLASS: ge, NORMALIZE_PROPS: Se, NORMALIZE_STYLE: _e, Namespaces: { HTML: 0, 0: "HTML", SVG: 1, 1: "SVG", MATH_ML: 2, 2: "MATH_ML" }, NodeTypes: { ROOT: 0, 0: "ROOT", ELEMENT: 1, 1: "ELEMENT", TEXT: 2, 2: "TEXT", COMMENT: 3, 3: "COMMENT", SIMPLE_EXPRESSION: 4, 4: "SIMPLE_EXPRESSION", INTERPOLATION: 5, 5: "INTERPOLATION", ATTRIBUTE: 6, 6: "ATTRIBUTE", DIRECTIVE: 7, 7: "DIRECTIVE", COMPOUND_EXPRESSION: 8, 8: "COMPOUND_EXPRESSION", IF: 9, 9: "IF", IF_BRANCH: 10, 10: "IF_BRANCH", FOR: 11, 11: "FOR", TEXT_CALL: 12, 12: "TEXT_CALL", VNODE_CALL: 13, 13: "VNODE_CALL", JS_CALL_EXPRESSION: 14, 14: "JS_CALL_EXPRESSION", JS_OBJECT_EXPRESSION: 15, 15: "JS_OBJECT_EXPRESSION", JS_PROPERTY: 16, 16: "JS_PROPERTY", JS_ARRAY_EXPRESSION: 17, 17: "JS_ARRAY_EXPRESSION", JS_FUNCTION_EXPRESSION: 18, 18: "JS_FUNCTION_EXPRESSION", JS_CONDITIONAL_EXPRESSION: 19, 19: "JS_CONDITIONAL_EXPRESSION", JS_CACHE_EXPRESSION: 20, 20: "JS_CACHE_EXPRESSION", JS_BLOCK_STATEMENT: 21, 21: "JS_BLOCK_STATEMENT", JS_TEMPLATE_LITERAL: 22, 22: "JS_TEMPLATE_LITERAL", JS_IF_STATEMENT: 23, 23: "JS_IF_STATEMENT", JS_ASSIGNMENT_EXPRESSION: 24, 24: "JS_ASSIGNMENT_EXPRESSION", JS_SEQUENCE_EXPRESSION: 25, 25: "JS_SEQUENCE_EXPRESSION", JS_RETURN_STATEMENT: 26, 26: "JS_RETURN_STATEMENT" }, OPEN_BLOCK: Z, POP_SCOPE_ID: Ie, PUSH_SCOPE_ID: be2, RENDER_LIST: ue, RENDER_SLOT: he, RESOLVE_COMPONENT: ae2, RESOLVE_DIRECTIVE: le, RESOLVE_DYNAMIC_COMPONENT: ce, RESOLVE_FILTER: pe, SET_BLOCK_TRACKING: Ce, SUSPENSE: Y, TELEPORT: K2, TO_DISPLAY_STRING: me, TO_HANDLERS: ye, TO_HANDLER_KEY: ve, TRANSITION: Dt, TRANSITION_GROUP: wt, TS_NODE_TYPES: Ue, UNREF: Ae, V_MODEL_CHECKBOX: bt, V_MODEL_DYNAMIC: At, V_MODEL_RADIO: Ct, V_MODEL_SELECT: Ot, V_MODEL_TEXT: It, V_ON_WITH_KEYS: Pt, V_ON_WITH_MODIFIERS: Rt, V_SHOW: Lt, WITH_CTX: Oe, WITH_DIRECTIVES: de, WITH_MEMO: Pe, advancePositionWithClone: /* @__PURE__ */ __name(function(e5, t4, n = t4.length) {
      return advancePositionWithMutation({ offset: e5.offset, line: e5.line, column: e5.column }, t4, n);
    }, "advancePositionWithClone"), advancePositionWithMutation, assert: /* @__PURE__ */ __name(function(e5, t4) {
      if (!e5) throw new Error(t4 || "unexpected compiler condition");
    }, "assert"), baseCompile, baseParse, buildDirectiveArgs, buildProps, buildSlots, checkCompatEnabled, compile: /* @__PURE__ */ __name(function(e5, t4 = {}) {
      return baseCompile(e5, D({}, kt, t4, { nodeTransforms: [ignoreSideEffectTags, ...$t, ...t4.nodeTransforms || []], directiveTransforms: D({}, Ht, t4.directiveTransforms || {}), transformHoist: null }));
    }, "compile"), convertToBlock, createArrayExpression, createAssignmentExpression: /* @__PURE__ */ __name(function(e5, t4) {
      return { type: 24, left: e5, right: t4, loc: we };
    }, "createAssignmentExpression"), createBlockStatement, createCacheExpression, createCallExpression, createCompilerError, createCompoundExpression, createConditionalExpression, createDOMCompilerError, createForLoopParams, createFunctionExpression, createIfStatement: /* @__PURE__ */ __name(function(e5, t4, n) {
      return { type: 23, test: e5, consequent: t4, alternate: n, loc: we };
    }, "createIfStatement"), createInterpolation: /* @__PURE__ */ __name(function(e5, t4) {
      return { type: 5, loc: t4, content: isString(e5) ? createSimpleExpression(e5, false, t4) : e5 };
    }, "createInterpolation"), createObjectExpression, createObjectProperty, createReturnStatement: /* @__PURE__ */ __name(function(e5) {
      return { type: 26, returns: e5, loc: we };
    }, "createReturnStatement"), createRoot, createSequenceExpression: /* @__PURE__ */ __name(function(e5) {
      return { type: 25, expressions: e5, loc: we };
    }, "createSequenceExpression"), createSimpleExpression, createStructuralDirectiveTransform, createTemplateLiteral: /* @__PURE__ */ __name(function(e5) {
      return { type: 22, elements: e5, loc: we };
    }, "createTemplateLiteral"), createTransformContext, createVNodeCall, errorMessages: Xe, extractIdentifiers, findDir, findProp, forAliasRE: ze, generate, generateCodeFrame, getBaseTransformPreset, getConstantType, getMemoedVNodeCall, getVNodeBlockHelper, getVNodeHelper, hasDynamicKeyVBind, hasScopeRef: /* @__PURE__ */ __name(function hasScopeRef(e5, t4) {
      if (!e5 || 0 === Object.keys(t4).length) return false;
      switch (e5.type) {
        case 1:
          for (let n = 0; n < e5.props.length; n++) {
            const s4 = e5.props[n];
            if (7 === s4.type && (hasScopeRef(s4.arg, t4) || hasScopeRef(s4.exp, t4))) return true;
          }
          return e5.children.some((e6) => hasScopeRef(e6, t4));
        case 11:
          return !!hasScopeRef(e5.source, t4) || e5.children.some((e6) => hasScopeRef(e6, t4));
        case 9:
          return e5.branches.some((e6) => hasScopeRef(e6, t4));
        case 10:
          return !!hasScopeRef(e5.condition, t4) || e5.children.some((e6) => hasScopeRef(e6, t4));
        case 4:
          return !e5.isStatic && isSimpleIdentifier(e5.content) && !!t4[e5.content];
        case 8:
          return e5.children.some((e6) => isObject(e6) && hasScopeRef(e6, t4));
        case 5:
        case 12:
          return hasScopeRef(e5.content, t4);
        default:
          return false;
      }
    }, "hasScopeRef"), helperNameMap: De, injectProp, isAllWhitespace, isCommentOrWhitespace, isCoreComponent, isFnExpression: Ke, isFnExpressionBrowser, isFnExpressionNode: Je, isFunctionType: /* @__PURE__ */ __name((e5) => /Function(?:Expression|Declaration)$|Method$/.test(e5.type), "isFunctionType"), isInDestructureAssignment: /* @__PURE__ */ __name(function(e5, t4) {
      if (e5 && ("ObjectProperty" === e5.type || "ArrayPattern" === e5.type)) {
        let e6 = t4.length;
        for (; e6--; ) {
          const n = t4[e6];
          if ("AssignmentExpression" === n.type) return true;
          if ("ObjectProperty" !== n.type && !n.type.endsWith("Pattern")) break;
        }
      }
      return false;
    }, "isInDestructureAssignment"), isInNewExpression: /* @__PURE__ */ __name(function(e5) {
      let t4 = e5.length;
      for (; t4--; ) {
        const n = e5[t4];
        if ("NewExpression" === n.type) return true;
        if ("MemberExpression" !== n.type) break;
      }
      return false;
    }, "isInNewExpression"), isMemberExpression: Ge, isMemberExpressionBrowser, isMemberExpressionNode: We, isReferencedIdentifier: /* @__PURE__ */ __name(function(e5, t4, n) {
      return false;
    }, "isReferencedIdentifier"), isSimpleIdentifier, isSlotOutlet, isStaticArgOf, isStaticExp, isStaticProperty, isStaticPropertyKey: /* @__PURE__ */ __name((e5, t4) => isStaticProperty(t4) && t4.key === e5, "isStaticPropertyKey"), isTemplateNode, isText: isText$1, isVPre, isVSlot, isWhitespaceText, locStub: we, noopDirectiveTransform, parse: /* @__PURE__ */ __name(function(e5, t4 = {}) {
      return baseParse(e5, D({}, kt, t4));
    }, "parse"), parserOptions: kt, processExpression, processFor, processIf, processSlotOutlet, registerRuntimeHelpers, resolveComponentType, stringifyExpression: /* @__PURE__ */ __name(function stringifyExpression(e5) {
      return isString(e5) ? e5 : 4 === e5.type ? e5.content : e5.children.map(stringifyExpression).join("");
    }, "stringifyExpression"), toValidAssetId, trackSlotScopes, trackVForSlotScopes: /* @__PURE__ */ __name((e5, t4) => {
      let n;
      if (isTemplateNode(e5) && e5.props.some(isVSlot) && (n = findDir(e5, "for"))) {
        const e6 = n.forParseResult;
        if (e6) {
          finalizeForParseResult(e6);
          const { value: n2, key: s4, index: r7 } = e6, { addIdentifiers: o4, removeIdentifiers: i3 } = t4;
          return n2 && o4(n2), s4 && o4(s4), r7 && o4(r7), () => {
            n2 && i3(n2), s4 && i3(s4), r7 && i3(r7);
          };
        }
      }
    }, "trackVForSlotScopes"), transform, transformBind, transformElement, transformExpression: /* @__PURE__ */ __name((e5, t4) => {
      if (5 === e5.type) e5.content = processExpression(e5.content, t4);
      else if (1 === e5.type) {
        const n = findDir(e5, "memo");
        for (let s4 = 0; s4 < e5.props.length; s4++) {
          const r7 = e5.props[s4];
          if (7 === r7.type && "for" !== r7.name) {
            const e6 = r7.exp, s5 = r7.arg;
            !e6 || 4 !== e6.type || "on" === r7.name && s5 || n && s5 && 4 === s5.type && "key" === s5.content || (r7.exp = processExpression(e6, t4, "slot" === r7.name)), s5 && 4 === s5.type && !s5.isStatic && (r7.arg = processExpression(s5, t4));
          }
        }
      }
    }, "transformExpression"), transformModel: transformModel$1, transformOn: transformOn$1, transformStyle, transformVBindShorthand, traverseNode, unwrapTSNode: /* @__PURE__ */ __name(function unwrapTSNode(e5) {
      return Ue.includes(e5.type) ? unwrapTSNode(e5.expression) : e5;
    }, "unwrapTSNode"), validFirstIdentCharRE: $e, walkBlockDeclarations, walkFunctionParams: /* @__PURE__ */ __name(function(e5, t4) {
      for (const n of e5.params) for (const e6 of extractIdentifiers(n)) t4(e6);
    }, "walkFunctionParams"), walkIdentifiers: /* @__PURE__ */ __name(function(e5, t4, n = false, s4 = [], r7 = /* @__PURE__ */ Object.create(null)) {
    }, "walkIdentifiers"), warnDeprecation: /* @__PURE__ */ __name(function(e5, t4, n, ...s4) {
      if ("suppress-warning" === getCompatValue(e5, t4)) return;
      const { message: r7, link: o4 } = Fe[e5], i3 = `(deprecation ${e5}) ${"function" == typeof r7 ? r7(...s4) : r7}${o4 ? `
  Details: ${o4}` : ""}`, a7 = new SyntaxError(i3);
      a7.code = e5, n && (a7.loc = n), t4.onWarn(a7);
    }, "warnDeprecation") }, Symbol.toStringTag, { value: "Module" }));
    !(function(e5) {
      Object.defineProperty(e5, "__esModule", { value: true });
      var t4 = jt, n = ur, s4 = be;
      function _interopNamespaceDefault(e6) {
        var t5 = /* @__PURE__ */ Object.create(null);
        if (e6) for (var n2 in e6) t5[n2] = e6[n2];
        return t5.default = e6, Object.freeze(t5);
      }
      __name(_interopNamespaceDefault, "_interopNamespaceDefault");
      var r7 = _interopNamespaceDefault(n);
      const o4 = /* @__PURE__ */ Object.create(null);
      function compileToFunction(e6, n2) {
        if (!s4.isString(e6)) {
          if (!e6.nodeType) return s4.NOOP;
          e6 = e6.innerHTML;
        }
        const i3 = s4.genCacheKey(e6, n2), a7 = o4[i3];
        if (a7) return a7;
        if ("#" === e6[0]) {
          const t5 = document.querySelector(e6);
          e6 = t5 ? t5.innerHTML : "";
        }
        const c3 = s4.extend({ hoistStatic: true, onError: void 0, onWarn: s4.NOOP }, n2);
        c3.isCustomElement || "undefined" == typeof customElements || (c3.isCustomElement = (e7) => !!customElements.get(e7));
        const { code: l3 } = t4.compile(e6, c3), p4 = new Function("Vue", l3)(r7);
        return p4._rc = true, o4[i3] = p4;
      }
      __name(compileToFunction, "compileToFunction");
      n.registerRuntimeCompiler(compileToFunction), e5.compile = compileToFunction, Object.keys(n).forEach(function(t5) {
        "default" === t5 || Object.prototype.hasOwnProperty.call(e5, t5) || (e5[t5] = n[t5]);
      });
    })(q), G2.exports = q;
    Wt = G2.exports;
    Gt = { componentName: "NuxtLink" };
    qt = null;
    Jt = null;
    Kt = true;
    Yt = {};
    zt = "nuxt-app";
    __name(getNuxtAppCtx, "getNuxtAppCtx");
    Qt = "__nuxt_plugin";
    __name(registerPluginHooks, "registerPluginHooks");
    __name(defineNuxtPlugin, "defineNuxtPlugin");
    __name(callWithNuxt, "callWithNuxt");
    __name(tryUseNuxtApp, "tryUseNuxtApp");
    __name(useNuxtApp, "useNuxtApp");
    __name(useRuntimeConfig, "useRuntimeConfig");
    __name(defineGetter, "defineGetter");
    Zt = /* @__PURE__ */ Symbol("route");
    useRouter = /* @__PURE__ */ __name(() => {
      var e5;
      return null == (e5 = useNuxtApp()) ? void 0 : e5.$router;
    }, "useRouter");
    en = /"/g;
    navigateTo = /* @__PURE__ */ __name((e5, t4) => {
      e5 || (e5 = "/");
      const r7 = "string" == typeof e5 ? e5 : "path" in e5 ? resolveRouteObject(e5) : useRouter().resolve(e5).href, a7 = hasProtocol(r7, { acceptRelative: true }), c3 = (null == t4 ? void 0 : t4.external) || a7;
      if (c3) {
        if (!(null == t4 ? void 0 : t4.external)) throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
        const { protocol: e6 } = new URL(r7, "http://localhost");
        if (e6 && isScriptProtocol(e6)) throw new Error(`Cannot navigate to a URL with '${e6}' protocol.`);
      }
      const l3 = (() => {
        try {
          if (useNuxtApp()._processingMiddleware) return true;
        } catch {
          return false;
        }
        return false;
      })(), p4 = useRouter(), d3 = useNuxtApp();
      if (d3.ssrContext) {
        const n = "string" == typeof e5 || c3 ? r7 : p4.resolve(e5).fullPath || "/", i3 = c3 ? r7 : joinURL(useRuntimeConfig().app.baseURL, n), redirect = /* @__PURE__ */ __name(async function(e6) {
          await d3.callHook("app:redirected");
          const n2 = i3.replace(en, "%22"), s4 = (function(e7, t5 = false) {
            const n3 = new URL(e7, "http://localhost");
            if (!t5) return n3.pathname + n3.search + n3.hash;
            if (e7.startsWith("//")) return n3.toString().replace(n3.protocol, "");
            return n3.toString();
          })(i3, a7);
          return d3.ssrContext._renderResponse = { statusCode: sanitizeStatusCode((null == t4 ? void 0 : t4.redirectCode) || 302, 302), body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${n2}"></head></html>`, headers: { location: s4 } }, e6;
        }, "redirect");
        return !c3 && l3 ? (p4.afterEach((e6) => e6.fullPath === n ? redirect(false) : void 0), e5) : redirect(!l3 && void 0);
      }
      return c3 ? (d3._scope.stop(), (null == t4 ? void 0 : t4.replace) ? (void 0).replace(r7) : (void 0).href = r7, l3 ? !!d3.isHydrating && new Promise(() => {
      }) : Promise.resolve()) : (null == t4 ? void 0 : t4.replace) ? p4.replace(e5) : p4.push(e5);
    }, "navigateTo");
    __name(resolveRouteObject, "resolveRouteObject");
    tn = "__nuxt_error";
    useError = /* @__PURE__ */ __name(() => Wt.toRef(useNuxtApp().payload, "error"), "useError");
    showError = /* @__PURE__ */ __name((e5) => {
      const t4 = createError2(e5);
      try {
        useNuxtApp();
        const e6 = useError();
        0, e6.value || (e6.value = t4);
      } catch {
        throw t4;
      }
      return t4;
    }, "showError");
    createError2 = /* @__PURE__ */ __name((e5) => {
      const t4 = createError(e5);
      return Object.defineProperty(t4, tn, { value: true, configurable: false, writable: false }), t4;
    }, "createError");
    nn = defineNuxtPlugin({ name: "nuxt:head", enforce: "pre", setup(e5) {
      const t4 = e5.ssrContext.head;
      e5.vueApp.use(t4);
    } });
    sn = [async (e5) => {
    }];
    __name(getRouteFromPath, "getRouteFromPath");
    rn = defineNuxtPlugin({ name: "nuxt:router", enforce: "pre", setup(e5) {
      const t4 = e5.ssrContext.url, n = [], s4 = { "navigate:before": [], "resolve:before": [], "navigate:after": [], error: [] }, registerHook = /* @__PURE__ */ __name((e6, t5) => (s4[e6].push(t5), () => s4[e6].splice(s4[e6].indexOf(t5), 1)), "registerHook");
      useRuntimeConfig().app.baseURL;
      const r7 = Wt.reactive(getRouteFromPath(t4));
      async function handleNavigation(e6, t5) {
        try {
          const t6 = getRouteFromPath(e6);
          for (const e7 of s4["navigate:before"]) {
            const n2 = await e7(t6, r7);
            if (false === n2 || n2 instanceof Error) return;
            if ("string" == typeof n2 && n2.length) return handleNavigation(n2, true);
          }
          for (const e7 of s4["resolve:before"]) await e7(t6, r7);
          Object.assign(r7, t6);
          for (const e7 of s4["navigate:after"]) await e7(t6, r7);
        } catch (e7) {
          for (const t6 of s4.error) await t6(e7);
        }
      }
      __name(handleNavigation, "handleNavigation");
      const o4 = { currentRoute: Wt.computed(() => r7), isReady: /* @__PURE__ */ __name(() => Promise.resolve(), "isReady"), options: {}, install: /* @__PURE__ */ __name(() => Promise.resolve(), "install"), push: /* @__PURE__ */ __name((e6) => handleNavigation(e6), "push"), replace: /* @__PURE__ */ __name((e6) => handleNavigation(e6), "replace"), back: /* @__PURE__ */ __name(() => (void 0).history.go(-1), "back"), go: /* @__PURE__ */ __name((e6) => (void 0).history.go(e6), "go"), forward: /* @__PURE__ */ __name(() => (void 0).history.go(1), "forward"), beforeResolve: /* @__PURE__ */ __name((e6) => registerHook("resolve:before", e6), "beforeResolve"), beforeEach: /* @__PURE__ */ __name((e6) => registerHook("navigate:before", e6), "beforeEach"), afterEach: /* @__PURE__ */ __name((e6) => registerHook("navigate:after", e6), "afterEach"), onError: /* @__PURE__ */ __name((e6) => registerHook("error", e6), "onError"), resolve: getRouteFromPath, addRoute: /* @__PURE__ */ __name((e6, t5) => {
        n.push(t5);
      }, "addRoute"), getRoutes: /* @__PURE__ */ __name(() => n, "getRoutes"), hasRoute: /* @__PURE__ */ __name((e6) => n.some((t5) => t5.name === e6), "hasRoute"), removeRoute: /* @__PURE__ */ __name((e6) => {
        const t5 = n.findIndex((t6) => t6.name === e6);
        -1 !== t5 && n.splice(t5, 1);
      }, "removeRoute") };
      e5.vueApp.component("RouterLink", Wt.defineComponent({ functional: true, props: { to: { type: String, required: true }, custom: Boolean, replace: Boolean, activeClass: String, exactActiveClass: String, ariaCurrentValue: String }, setup: /* @__PURE__ */ __name((e6, { slots: t5 }) => {
        const navigate = /* @__PURE__ */ __name(() => handleNavigation(e6.to, e6.replace), "navigate");
        return () => {
          var n2;
          const s5 = o4.resolve(e6.to);
          return e6.custom ? null == (n2 = t5.default) ? void 0 : n2.call(t5, { href: e6.to, navigate, route: s5 }) : Wt.h("a", { href: e6.to, onClick: /* @__PURE__ */ __name((e7) => (e7.preventDefault(), navigate()), "onClick") }, t5);
        };
      }, "setup") })), e5._route = r7, e5._middleware || (e5._middleware = { global: [], named: {} });
      const i3 = e5.payload.state._layout;
      return e5.hooks.hookOnce("app:created", async () => {
        o4.beforeEach(async (n2, s5) => {
          var r8;
          if (n2.meta = Wt.reactive(n2.meta || {}), e5.isHydrating && i3 && !Wt.isReadonly(n2.meta.layout) && (n2.meta.layout = i3), e5._processingMiddleware = true, !(null == (r8 = e5.ssrContext) ? void 0 : r8.islandContext)) {
            const r9 = /* @__PURE__ */ new Set([...sn, ...e5._middleware.global]);
            {
              const t5 = await e5.runWithContext(() => (async function(e6) {
                const t6 = "string" == typeof e6 ? e6 : e6.path;
                {
                  useNuxtApp().ssrContext._preloadManifest = true;
                  const e7 = toRouteMatcher(createRouter$1({ routes: useRuntimeConfig().nitro.routeRules }));
                  return Bt({}, ...e7.matchAll(t6).reverse());
                }
              })({ path: n2.path }));
              if (t5.appMiddleware) for (const n3 in t5.appMiddleware) {
                const s6 = e5._middleware.named[n3];
                if (!s6) return;
                t5.appMiddleware[n3] ? r9.add(s6) : r9.delete(s6);
              }
            }
            for (const o5 of r9) {
              const r10 = await e5.runWithContext(() => o5(n2, s5));
              if (false === r10 || r10 instanceof Error) {
                const n3 = r10 || createError({ statusCode: 404, statusMessage: `Page Not Found: ${t4}`, data: { path: t4 } });
                return delete e5._processingMiddleware, e5.runWithContext(() => showError(n3));
              }
              if (true !== r10 && (r10 || false === r10)) return r10;
            }
          }
        }), o4.afterEach(() => {
          delete e5._processingMiddleware;
        }), await o4.replace(t4), isEqual(r7.fullPath, t4) || await e5.runWithContext(() => navigateTo(r7.fullPath));
      }), { provide: { route: r7, router: o4 } };
    } });
    __name(definePayloadReducer, "definePayloadReducer");
    on2 = [["NuxtError", (e5) => {
      return !!(t4 = e5) && "object" == typeof t4 && tn in t4 && e5.toJSON();
      var t4;
    }], ["EmptyShallowRef", (e5) => Wt.isRef(e5) && Wt.isShallow(e5) && !e5.value && ("bigint" == typeof e5.value ? "0n" : JSON.stringify(e5.value) || "_")], ["EmptyRef", (e5) => Wt.isRef(e5) && !e5.value && ("bigint" == typeof e5.value ? "0n" : JSON.stringify(e5.value) || "_")], ["ShallowRef", (e5) => Wt.isRef(e5) && Wt.isShallow(e5) && e5.value], ["ShallowReactive", (e5) => Wt.isReactive(e5) && Wt.isShallow(e5) && Wt.toRaw(e5)], ["Ref", (e5) => Wt.isRef(e5) && e5.value], ["Reactive", (e5) => Wt.isReactive(e5) && Wt.toRaw(e5)]];
    an = [nn, rn, defineNuxtPlugin({ name: "nuxt:revive-payload:server", setup() {
      for (const [e5, t4] of on2) definePayloadReducer(e5, t4);
    } }), defineNuxtPlugin({ name: "nuxt:global-components" })];
    __name(useRequestFetch, "useRequestFetch");
    __name(useAsyncData, "useAsyncData");
    __name(useFetch, "useFetch");
    __name(generateOptionSegments, "generateOptionSegments");
    cn = Wt.defineComponent({ __name: "ControlPlaneDashboard", __ssrInlineRender: true, async setup(e5) {
      let t4, n;
      const { data: s4, pending: r7, refresh: o4 } = ([t4, n] = Wt.withAsyncContext(() => useFetch("/api/control-plane/dashboard", "$s8vMqxTlte")), t4 = await t4, n(), t4), i3 = Wt.reactive({ subdomain: "", firstName: "", firstPin: "", secondName: "", secondPin: "" }), a7 = Wt.ref(false), c3 = Wt.ref(""), l3 = Wt.ref(null);
      return Wt.watch(s4, (e6) => {
        (null == e6 ? void 0 : e6.tenant) && (i3.subdomain = e6.tenant.subdomain, i3.firstName = e6.tenant.firstName ?? "", i3.secondName = e6.tenant.secondName ?? "");
      }, { immediate: true }), (e6, t5, n2, o5) => {
        var p4, d3, u2, h3, f3;
        t5(`<div${ssrRenderAttrs(Wt.mergeProps({ class: "min-h-screen bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.18),transparent_35%),linear-gradient(180deg,#fffafc_0%,#fffdf9_45%,#fff 100%)] px-4 py-8 text-slate-900" }, o5))}><div class="mx-auto flex w-full max-w-5xl flex-col gap-6 lg:flex-row"><section class="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur lg:flex-1"><p class="text-xs font-semibold uppercase tracking-[0.28em] text-rose-400"> DACE Control Plane </p><h1 class="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-slate-950"> Create one private DACE for your relationship. </h1><p class="mt-4 max-w-2xl text-base leading-7 text-slate-600"> Sign in with Google on <span class="font-semibold text-slate-900">dace.lol</span>, claim your subdomain, set the two chat names and PINs once, then launch straight into your own DACE. </p><div class="mt-8 grid gap-4 text-sm text-slate-600 sm:grid-cols-3"><div class="rounded-2xl border border-rose-100 bg-rose-50/80 p-4"><p class="font-semibold text-slate-900">1. Own the space</p><p class="mt-2"> Google sign-in controls who can create the tenant before the subdomain ever goes live. </p></div><div class="rounded-2xl border border-amber-100 bg-amber-50/80 p-4"><p class="font-semibold text-slate-900">2. Preload the chat</p><p class="mt-2"> The dashboard collects both names and the two 4-digit PINs for the initial bootstrap. </p></div><div class="rounded-2xl border border-sky-100 bg-sky-50/80 p-4"><p class="font-semibold text-slate-900">3. Open your link</p><p class="mt-2"> Once provisioning finishes, both people log in on the tenant app with their PINs. </p></div></div></section><section class="w-full max-w-xl rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">`), Wt.unref(r7) ? t5('<div class="grid min-h-[420px] place-items-center text-sm text-slate-500"> Loading your dashboard... </div>') : (null == (p4 = Wt.unref(s4)) ? void 0 : p4.authenticated) ? (t5('<!--[--><div class="flex items-start justify-between gap-4"><div class="flex items-center gap-3">'), (null == (d3 = Wt.unref(s4).user) ? void 0 : d3.picture) ? t5(`<img${ssrRenderAttr("src", Wt.unref(s4).user.picture)}${ssrRenderAttr("alt", Wt.unref(s4).user.name)} class="h-12 w-12 rounded-full border border-slate-200 object-cover">`) : t5("<!---->"), t5(`<div><p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"> Signed in as </p><p class="text-base font-semibold text-slate-950">${ssrInterpolate(null == (u2 = Wt.unref(s4).user) ? void 0 : u2.name)}</p><p class="text-sm text-slate-500">${ssrInterpolate(null == (h3 = Wt.unref(s4).user) ? void 0 : h3.email)}</p></div></div><button type="button" class="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"> Sign out </button></div>`), Wt.unref(s4).tenant && "failed" !== Wt.unref(s4).tenant.status ? (t5(`<div class="mt-8 rounded-3xl border border-slate-200 bg-slate-50/80 p-5"><div class="flex items-start justify-between gap-4"><div><p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"> Your DACE </p><p class="mt-2 text-xl font-semibold text-slate-950">${ssrInterpolate(Wt.unref(s4).tenant.subdomain)}.dace.lol </p><p class="mt-2 text-sm text-slate-600"> Status: <span class="font-semibold capitalize text-slate-900">${ssrInterpolate(Wt.unref(s4).tenant.status)}</span></p></div>`), Wt.unref(s4).tenantUrl && "active" === Wt.unref(s4).tenant.status ? t5(`<a${ssrRenderAttr("href", Wt.unref(s4).tenantUrl)} class="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"> Open DACE </a>`) : t5("<!---->"), t5("</div>"), Wt.unref(s4).tenant.provisioningError ? t5(`<p class="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">${ssrInterpolate(Wt.unref(s4).tenant.provisioningError)}</p>`) : t5("<!---->"), t5(`<div class="mt-4 text-sm text-slate-600"><p> Chat names: <span class="font-semibold text-slate-900">${ssrInterpolate(Wt.unref(s4).tenant.firstName)} &amp; ${ssrInterpolate(Wt.unref(s4).tenant.secondName)}</span></p>`), "active" === Wt.unref(s4).tenant.status ? t5('<p class="mt-2"> Your tenant is live. Both people can now log in on the tenant app using the 4-digit PINs that were entered during setup. </p>') : t5("<!---->"), t5("</div>"), l3.value && "active" === Wt.unref(s4).tenant.status ? t5(`<div class="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"> Save these setup PINs now: <span class="font-semibold">${ssrInterpolate(l3.value.firstPin)}</span> and <span class="font-semibold">${ssrInterpolate(l3.value.secondPin)}</span>. They are not shown again after you leave this page. </div>`) : t5("<!---->"), t5("</div>")) : t5("<!---->"), "failed" === (null == (f3 = Wt.unref(s4).tenant) ? void 0 : f3.status) ? t5('<div class="mt-8 rounded-3xl border border-rose-200 bg-rose-50/70 p-5"><p class="text-sm font-semibold text-rose-900"> Provisioning hit an error, but you can retry. </p><p class="mt-2 text-sm leading-6 text-rose-700"> Re-enter the two PINs below and we will retry the same subdomain with the stored chat names. </p></div>') : t5("<!---->"), Wt.unref(s4).tenant && "failed" !== Wt.unref(s4).tenant.status ? t5("<!---->") : (t5(`<form class="mt-8 space-y-5"><div class="space-y-2"><label class="text-sm font-medium text-slate-700" for="subdomain">Subdomain</label><div class="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"><input id="subdomain"${ssrRenderAttr("value", i3.subdomain)} type="text" inputmode="text" autocomplete="off" spellcheck="false" class="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400" placeholder="alex-jamie"><span class="text-sm font-medium text-slate-400">.dace.lol</span></div></div><div class="grid gap-4 md:grid-cols-2"><div class="space-y-2"><label class="text-sm font-medium text-slate-700" for="first-name">First chat name</label><input id="first-name"${ssrRenderAttr("value", i3.firstName)} type="text" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400" placeholder="David"></div><div class="space-y-2"><label class="text-sm font-medium text-slate-700" for="first-pin">First 4-digit PIN</label><input id="first-pin"${ssrRenderAttr("value", i3.firstPin)} type="password" inputmode="numeric" maxlength="4" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400" placeholder="1234"></div><div class="space-y-2"><label class="text-sm font-medium text-slate-700" for="second-name">Second chat name</label><input id="second-name"${ssrRenderAttr("value", i3.secondName)} type="text" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400" placeholder="Grace"></div><div class="space-y-2"><label class="text-sm font-medium text-slate-700" for="second-pin">Second 4-digit PIN</label><input id="second-pin"${ssrRenderAttr("value", i3.secondPin)} type="password" inputmode="numeric" maxlength="4" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400" placeholder="5678"></div></div>`), c3.value ? t5(`<p class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">${ssrInterpolate(c3.value)}</p>`) : t5("<!---->"), t5(`<button type="submit" class="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"${includeBooleanAttr(a7.value) ? " disabled" : ""}>${ssrInterpolate(a7.value ? "Provisioning your DACE..." : "Create my DACE")}</button></form>`)), t5("<!--]-->")) : t5('<!--[--><p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">Beta Access</p><h2 class="mt-3 text-2xl font-semibold text-slate-950">Sign in to claim your DACE.</h2><p class="mt-3 text-sm leading-6 text-slate-600"> The beta control plane uses Google sign-in only. That gives each account exactly one subdomain and prevents someone else from taking it first. </p><button type="button" class="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"> Continue with Google </button><!--]-->'), t5("</section></div></div>");
      };
    } });
    ln = /* @__PURE__ */ Symbol.for("nuxt:client-only");
    pn = Wt.defineComponent({ name: "ClientOnly", inheritAttrs: false, props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"], setup(e5, { slots: t4, attrs: n }) {
      const s4 = Wt.ref(false);
      return Wt.provide(ln, true), (e6) => {
        var r7;
        if (s4.value) return null == (r7 = t4.default) ? void 0 : r7.call(t4);
        const o4 = t4.fallback || t4.placeholder;
        if (o4) return o4();
        const i3 = e6.fallback || e6.placeholder || "", a7 = e6.fallbackTag || e6.placeholderTag || "span";
        return Wt.createElementBlock(a7, n, i3);
      };
    } });
    dn = Wt.defineComponent({ __name: "app", __ssrInlineRender: true, async setup(e5) {
      let t4, n;
      const { data: s4 } = ([t4, n] = Wt.withAsyncContext(() => useFetch("/api/app-context", "$aTUEVnxcOx")), t4 = await t4, n(), t4), r7 = useRuntimeConfig(), o4 = (r7.public.spacetimeHost ?? "https://maincloud.spacetimedb.com").replace(/^wss:\/\//, "https://").replace(/^ws:\/\//, "http://"), i3 = Wt.computed(() => {
        var e6;
        return "tenant" === (null == (e6 = s4.value) ? void 0 : e6.mode) && "active" === s4.value.tenant.status ? s4.value.tenant : null;
      }), a7 = Wt.computed(() => {
        var e6;
        return (null == (e6 = i3.value) ? void 0 : e6.databaseName) ?? r7.public.defaultSpacetimeDbName ?? "dace";
      });
      return Wt.computed(() => `${o4}/${a7.value}/auth_token`), Wt.computed(() => {
        var e6;
        return "tenant" === (null == (e6 = s4.value) ? void 0 : e6.mode) && s4.value.spacetimeToken ? s4.value.spacetimeToken : null;
      }), (e6, t5, n2, r8) => {
        var o5, i4, a8;
        const c3 = cn, l3 = Wt.resolveComponent("TenantPendingScreen"), p4 = Wt.resolveComponent("UnknownTenantScreen"), d3 = pn;
        "control" === (null == (o5 = Wt.unref(s4)) ? void 0 : o5.mode) ? t5(ssrRenderComponent(c3, r8, null, n2)) : "tenant" === (null == (i4 = Wt.unref(s4)) ? void 0 : i4.mode) && "active" !== Wt.unref(s4).tenant.status ? t5(ssrRenderComponent(l3, Wt.mergeProps({ details: Wt.unref(s4).tenant }, r8), null, n2)) : "unknown" === (null == (a8 = Wt.unref(s4)) ? void 0 : a8.mode) ? t5(ssrRenderComponent(p4, Wt.mergeProps({ host: Wt.unref(s4).host }, r8), null, n2)) : t5(ssrRenderComponent(d3, r8, { fallback: Wt.withCtx((e7, t6, n3, s5) => {
          if (!t6) return [Wt.createVNode("div", null, "Starting DACE...")];
          t6(`<div${s5}>Starting DACE...</div>`);
        }) }, n2));
      };
    } });
    un = { __name: "nuxt-error-page", __ssrInlineRender: true, props: { error: Object }, setup(e5) {
      const t4 = e5.error;
      t4.stack && t4.stack.split("\n").splice(1).map((e6) => ({ text: e6.replace("webpack:/", "").replace(".vue", ".js").trim(), internal: e6.includes("node_modules") && !e6.includes(".cache") || e6.includes("internal") || e6.includes("new Promise") })).map((e6) => `<span class="stack${e6.internal ? " internal" : ""}">${e6.text}</span>`).join("\n");
      const n = Number(t4.statusCode || 500), s4 = 404 === n, r7 = t4.statusMessage ?? (s4 ? "Page Not Found" : "Internal Server Error"), o4 = t4.message || t4.toString(), i3 = Wt.defineAsyncComponent(() => Promise.resolve().then(() => (init_error_404_vue(), error_404_vue_exports))), a7 = Wt.defineAsyncComponent(() => Promise.resolve().then(() => (init_error_500_vue(), error_500_vue_exports))), c3 = s4 ? i3 : a7;
      return (e6, t5, s5, i4) => {
        t5(ssrRenderComponent(Wt.unref(c3), Wt.mergeProps({ statusCode: Wt.unref(n), statusMessage: Wt.unref(r7), description: Wt.unref(o4), stack: Wt.unref(void 0) }, i4), null, s5));
      };
    } };
    hn = un.setup;
    un.setup = (e5, t4) => {
      const n = Wt.useSSRContext();
      return (n.modules || (n.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-error-page.vue"), hn ? hn(e5, t4) : void 0;
    };
    mn = { __name: "nuxt-root", __ssrInlineRender: true, setup(e5) {
      const IslandRenderer = /* @__PURE__ */ __name(() => null, "IslandRenderer"), t4 = useNuxtApp();
      t4.deferHydration(), t4.ssrContext.url;
      const n = false;
      Wt.provide(Zt, Wt.hasInjectionContext() ? Wt.inject(Zt, useNuxtApp()._route) : useNuxtApp()._route), t4.hooks.callHookWith((e6) => e6.map((e7) => e7()), "vue:setup");
      const s4 = useError(), r7 = s4.value && !t4.ssrContext.error;
      Wt.onErrorCaptured((e6, n2, s5) => {
        t4.hooks.callHook("vue:error", e6, n2, s5).catch((e7) => console.error("[nuxt] Error in `vue:error` hook", e7));
        {
          const n3 = t4.runWithContext(() => showError(e6));
          return Wt.onServerPrefetch(() => n3), false;
        }
      });
      const o4 = t4.ssrContext.islandContext;
      return (e6, t5, i3, a7) => {
        ssrRenderSuspense(t5, { default: /* @__PURE__ */ __name(() => {
          Wt.unref(r7) ? t5("<div></div>") : Wt.unref(s4) ? t5(ssrRenderComponent(Wt.unref(un), { error: Wt.unref(s4) }, null, i3)) : Wt.unref(o4) ? t5(ssrRenderComponent(Wt.unref(IslandRenderer), { context: Wt.unref(o4) }, null, i3)) : Wt.unref(n) ? renderVNode(t5, Wt.createVNode(Wt.resolveDynamicComponent(Wt.unref(n)), null, null), i3) : t5(ssrRenderComponent(Wt.unref(dn), null, null, i3));
        }, "default") });
      };
    } };
    En = mn.setup;
    mn.setup = (e5, t4) => {
      const n = Wt.useSSRContext();
      return (n.modules || (n.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-root.vue"), En ? En(e5, t4) : void 0;
    }, gn = /* @__PURE__ */ __name(async function(t4) {
      var n;
      const s4 = Wt.createApp(mn), r7 = (function(t5) {
        var n2;
        let s5 = 0;
        const r8 = { _id: t5.id || zt || "nuxt-app", _scope: Wt.effectScope(), provide: void 0, globalName: "nuxt", versions: { get nuxt() {
          return "3.16.2";
        }, get vue() {
          return r8.vueApp.version;
        } }, payload: Wt.shallowReactive({ ...(null == (n2 = t5.ssrContext) ? void 0 : n2.payload) || {}, data: Wt.shallowReactive({}), state: Wt.reactive({}), once: /* @__PURE__ */ new Set(), _errors: Wt.shallowReactive({}) }), static: { data: {} }, runWithContext: /* @__PURE__ */ __name((e5) => r8._scope.active && !Wt.getCurrentScope() ? r8._scope.run(() => callWithNuxt(r8, e5)) : callWithNuxt(r8, e5), "runWithContext"), isHydrating: false, deferHydration() {
          if (!r8.isHydrating) return () => {
          };
          s5++;
          let e5 = false;
          return () => {
            if (!e5) return e5 = true, s5--, 0 === s5 ? (r8.isHydrating = false, r8.callHook("app:suspense:resolve")) : void 0;
          };
        }, _asyncDataPromises: {}, _asyncData: Wt.shallowReactive({}), _payloadRevivers: {}, ...t5 };
        r8.payload.serverRendered = true, r8.ssrContext && (r8.payload.path = r8.ssrContext.url, r8.ssrContext.nuxt = r8, r8.ssrContext.payload = r8.payload, r8.ssrContext.config = { public: r8.ssrContext.runtimeConfig.public, app: r8.ssrContext.runtimeConfig.app }), r8.hooks = createHooks(), r8.hook = r8.hooks.hook;
        {
          const contextCaller = /* @__PURE__ */ __name(async function(e5, t6) {
            for (const n3 of e5) await r8.runWithContext(() => n3(...t6));
          }, "contextCaller");
          r8.hooks.callHook = (e5, ...t6) => r8.hooks.callHookWith(contextCaller, e5, ...t6);
        }
        r8.callHook = r8.hooks.callHook, r8.provide = (e5, t6) => {
          const n3 = "$" + e5;
          defineGetter(r8, n3, t6), defineGetter(r8.vueApp.config.globalProperties, n3, t6);
        }, defineGetter(r8.vueApp, "$nuxt", r8), defineGetter(r8.vueApp.config.globalProperties, "$nuxt", r8);
        const o4 = t5.ssrContext.runtimeConfig;
        return r8.provide("config", o4), r8;
      })({ vueApp: s4, ssrContext: t4 });
      try {
        await (async function(e5, t5) {
          var n2, s5, r8, o4;
          const i3 = [], a7 = [], c3 = [], l3 = [];
          let p4 = 0;
          async function executePlugin(n3) {
            var s6;
            const r9 = (null == (s6 = n3.dependsOn) ? void 0 : s6.filter((e6) => t5.some((t6) => t6._name === e6) && !i3.includes(e6))) ?? [];
            if (r9.length > 0) a7.push([new Set(r9), n3]);
            else {
              const t6 = (async function(e6, t7) {
                if ("function" == typeof t7) {
                  const { provide: n4 } = await e6.runWithContext(() => t7(e6)) || {};
                  if (n4 && "object" == typeof n4) for (const t8 in n4) e6.provide(t8, n4[t8]);
                }
              })(e5, n3).then(async () => {
                n3._name && (i3.push(n3._name), await Promise.all(a7.map(async ([e6, t7]) => {
                  e6.has(n3._name) && (e6.delete(n3._name), 0 === e6.size && (p4++, await executePlugin(t7)));
                })));
              });
              n3.parallel ? c3.push(t6.catch((e6) => l3.push(e6))) : await t6;
            }
          }
          __name(executePlugin, "executePlugin");
          for (const r9 of t5) (null == (n2 = e5.ssrContext) ? void 0 : n2.islandContext) && false === (null == (s5 = r9.env) ? void 0 : s5.islands) || registerPluginHooks(e5, r9);
          for (const n3 of t5) (null == (r8 = e5.ssrContext) ? void 0 : r8.islandContext) && false === (null == (o4 = n3.env) ? void 0 : o4.islands) || await executePlugin(n3);
          if (await Promise.all(c3), p4) for (let e6 = 0; e6 < p4; e6++) await Promise.all(c3);
          if (l3.length) throw l3[0];
        })(r7, an), await r7.hooks.callHook("app:created", s4);
      } catch (e5) {
        await r7.hooks.callHook("app:error", e5), (n = r7.payload).error || (n.error = createError2(e5));
      }
      if (null == t4 ? void 0 : t4._renderResponse) throw new Error("skipping render");
      return s4;
    }, "gn");
    _n = Object.freeze(Object.defineProperty({ __proto__: null, default: /* @__PURE__ */ __name((e5) => gn(e5), "default") }, Symbol.toStringTag, { value: "Module" }));
  }
});

// .output/server/chunks/virtual/_virtual_spa-template.mjs
var virtual_spa_template_exports = {};
__export(virtual_spa_template_exports, {
  template: () => o
});
var o;
var init_virtual_spa_template = __esm({
  ".output/server/chunks/virtual/_virtual_spa-template.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    o = "";
  }
});

// .output/server/chunks/routes/renderer.mjs
var renderer_exports = {};
__export(renderer_exports, {
  A: () => ssrRenderSuspense,
  B: () => renderVNode,
  C: () => useHead,
  D: () => pr,
  E: () => H,
  F: () => zr,
  N: () => NOOP,
  a: () => NO,
  b: () => isSymbol,
  c: () => B,
  d: () => K,
  e: () => D,
  f: () => z,
  g: () => isObject,
  h: () => I,
  i: () => isString,
  j: () => isOn,
  k: () => F,
  l: () => ae,
  m: () => oe,
  n: () => se,
  o: () => ie,
  p: () => parseStringStyle,
  q: () => makeMap,
  r: () => generateCodeFrame,
  s: () => ur,
  t: () => G,
  u: () => be,
  v: () => ssrRenderAttrs,
  w: () => ssrRenderAttr,
  x: () => ssrInterpolate,
  y: () => includeBooleanAttr,
  z: () => ssrRenderComponent
});
function getModuleDependencies(e5, t4) {
  if (t4._dependencies[e5]) return t4._dependencies[e5];
  const n = t4._dependencies[e5] = { scripts: {}, styles: {}, preload: {}, prefetch: {} };
  if (!t4.manifest) return n;
  const r7 = t4.manifest[e5];
  if (!r7) return n;
  r7.file && (n.preload[e5] = r7, (r7.isEntry || r7.sideEffects) && (n.scripts[e5] = r7));
  for (const e6 of r7.css || []) n.styles[e6] = n.preload[e6] = n.prefetch[e6] = t4.manifest[e6];
  for (const e6 of r7.assets || []) n.preload[e6] = n.prefetch[e6] = t4.manifest[e6];
  for (const e6 of r7.imports || []) {
    const r8 = getModuleDependencies(e6, t4);
    for (const e7 in r8.styles) n.styles[e7] = r8.styles[e7];
    for (const e7 in r8.preload) n.preload[e7] = r8.preload[e7];
    for (const e7 in r8.prefetch) n.prefetch[e7] = r8.prefetch[e7];
  }
  const o4 = {};
  for (const e6 in n.preload) {
    const t5 = n.preload[e6];
    t5.preload && (o4[e6] = t5);
  }
  return n.preload = o4, n;
}
function getRequestDependencies(e5, t4) {
  if (e5._requestDependencies) return e5._requestDependencies;
  const n = (function(e6, t5) {
    let n2 = "";
    const r7 = [...e6].sort();
    for (let e7 = 0; e7 < r7.length; e7++) e7 > 0 && (n2 += ","), n2 += r7[e7];
    if (t5._dependencySets[n2]) return t5._dependencySets[n2];
    const o4 = { scripts: {}, styles: {}, preload: {}, prefetch: {} };
    for (const n3 of e6) {
      const e7 = getModuleDependencies(n3, t5);
      for (const t6 in e7.scripts) o4.scripts[t6] = e7.scripts[t6];
      for (const t6 in e7.styles) o4.styles[t6] = e7.styles[t6];
      for (const t6 in e7.preload) o4.preload[t6] = e7.preload[t6];
      for (const t6 in e7.prefetch) o4.prefetch[t6] = e7.prefetch[t6];
      for (const e8 of t5.manifest?.[n3]?.dynamicImports || []) {
        const n4 = getModuleDependencies(e8, t5);
        for (const e9 in n4.scripts) o4.prefetch[e9] = n4.scripts[e9];
        for (const e9 in n4.styles) o4.prefetch[e9] = n4.styles[e9];
        for (const e9 in n4.preload) o4.prefetch[e9] = n4.preload[e9];
      }
    }
    const s4 = {};
    for (const e7 in o4.prefetch) {
      const t6 = o4.prefetch[e7];
      t6.prefetch && (s4[e7] = t6);
    }
    o4.prefetch = s4;
    for (const e7 in o4.preload) delete o4.prefetch[e7];
    for (const e7 in o4.styles) delete o4.preload[e7], delete o4.prefetch[e7];
    return t5._dependencySets[n2] = o4, o4;
  })(new Set(Array.from([...t4._entrypoints, ...e5.modules || e5._registeredComponents || []])), t4);
  return e5._requestDependencies = n, n;
}
function renderStyles(e5, t4) {
  const { styles: n } = getRequestDependencies(e5, t4);
  let r7 = "";
  for (const e6 in n) {
    const o4 = n[e6];
    r7 += `<link rel="stylesheet" href="${t4.buildAssetsURL(o4.file)}" crossorigin>`;
  }
  return r7;
}
function renderResourceHints(e5, t4) {
  const { preload: n, prefetch: r7 } = getRequestDependencies(e5, t4);
  let o4 = "";
  for (const e6 in n) {
    const r8 = n[e6], s4 = t4.buildAssetsURL(r8.file), i3 = r8.module ? "modulepreload" : "preload", a7 = "style" === r8.resourceType || "font" === r8.resourceType || "script" === r8.resourceType || r8.module ? " crossorigin" : "";
    r8.resourceType && r8.mimeType ? o4 += `<link rel="${i3}" as="${r8.resourceType}" type="${r8.mimeType}"${a7} href="${s4}">` : r8.resourceType ? o4 += `<link rel="${i3}" as="${r8.resourceType}"${a7} href="${s4}">` : o4 += `<link rel="${i3}"${a7} href="${s4}">`;
  }
  for (const e6 in r7) {
    const n2 = r7[e6], s4 = t4.buildAssetsURL(n2.file), i3 = "style" === n2.resourceType || "font" === n2.resourceType || "script" === n2.resourceType || n2.module ? " crossorigin" : "";
    n2.resourceType && n2.mimeType ? o4 += `<link rel="prefetch" as="${n2.resourceType}" type="${n2.mimeType}"${i3} href="${s4}">` : n2.resourceType ? o4 += `<link rel="prefetch" as="${n2.resourceType}"${i3} href="${s4}">` : o4 += `<link rel="prefetch"${i3} href="${s4}">`;
  }
  return o4;
}
function renderResourceHeaders(e5, t4) {
  const { preload: n, prefetch: r7 } = getRequestDependencies(e5, t4), o4 = [];
  for (const e6 in n) {
    const r8 = n[e6];
    let s4 = `<${t4.buildAssetsURL(r8.file)}>; rel="${r8.module ? "modulepreload" : "preload"}"`;
    r8.resourceType && (s4 += `; as="${r8.resourceType}"`), r8.mimeType && (s4 += `; type="${r8.mimeType}"`), ("style" === r8.resourceType || "font" === r8.resourceType || "script" === r8.resourceType || r8.module) && (s4 += "; crossorigin"), o4.push(s4);
  }
  for (const e6 in r7) {
    const n2 = r7[e6];
    let s4 = `<${t4.buildAssetsURL(n2.file)}>; rel="prefetch"`;
    n2.resourceType && (s4 += `; as="${n2.resourceType}"`), n2.mimeType && (s4 += `; type="${n2.mimeType}"`), ("style" === n2.resourceType || "font" === n2.resourceType || "script" === n2.resourceType || n2.module) && (s4 += "; crossorigin"), o4.push(s4);
  }
  return { link: o4.join(", ") };
}
function getPreloadLinks(e5, t4) {
  const { preload: n } = getRequestDependencies(e5, t4), r7 = [];
  for (const e6 in n) {
    const o4 = n[e6];
    r7.push({ rel: o4.module ? "modulepreload" : "preload", as: o4.resourceType, type: o4.mimeType ?? null, crossorigin: "style" === o4.resourceType || "font" === o4.resourceType || "script" === o4.resourceType || o4.module ? "" : null, href: t4.buildAssetsURL(o4.file) });
  }
  return r7;
}
function getPrefetchLinks(e5, t4) {
  const { prefetch: n } = getRequestDependencies(e5, t4), r7 = [];
  for (const e6 in n) {
    const o4 = n[e6];
    r7.push({ rel: "prefetch", as: o4.resourceType, type: o4.mimeType ?? null, crossorigin: "style" === o4.resourceType || "font" === o4.resourceType || "script" === o4.resourceType || o4.module ? "" : null, href: t4.buildAssetsURL(o4.file) });
  }
  return r7;
}
function renderScripts(e5, t4) {
  const { scripts: n } = getRequestDependencies(e5, t4);
  let r7 = "";
  for (const e6 in n) {
    const o4 = n[e6];
    o4.module ? r7 += `<script type="module" src="${t4.buildAssetsURL(o4.file)}" crossorigin><\/script>` : r7 += `<script src="${t4.buildAssetsURL(o4.file)}" defer crossorigin><\/script>`;
  }
  return r7;
}
function createRenderer$1(t4, n) {
  const r7 = (function({ manifest: t5, precomputed: n2, buildAssetsURL: r8 }) {
    if (!t5 && !n2) throw new Error("Either manifest or precomputed data must be provided");
    const o4 = { buildAssetsURL: r8 || withLeadingSlash, manifest: t5, precomputed: n2, updateManifest, _dependencies: {}, _dependencySets: {}, _entrypoints: [] };
    function updateManifest(e5) {
      const t6 = Object.entries(e5);
      o4.manifest = e5, o4._dependencies = {}, o4._dependencySets = {}, o4._entrypoints = t6.filter((e6) => e6[1].isEntry).map(([e6]) => e6);
    }
    __name(updateManifest, "updateManifest");
    return n2 ? (o4._dependencies = n2.dependencies, o4._entrypoints = n2.entrypoints) : t5 && updateManifest(t5), o4;
  })(n);
  return { rendererContext: r7, async renderToString(e5) {
    e5._registeredComponents = e5._registeredComponents || /* @__PURE__ */ new Set();
    const o4 = await Promise.resolve(t4).then((e6) => "default" in e6 ? e6.default : e6), s4 = await o4(e5), wrap = /* @__PURE__ */ __name((t5) => () => t5(e5, r7), "wrap");
    return { html: await n.renderToString(s4, e5), renderResourceHeaders: wrap(renderResourceHeaders), renderResourceHints: wrap(renderResourceHints), renderStyles: wrap(renderStyles), renderScripts: wrap(renderScripts) };
  } };
}
function flatHooks(e5, t4 = {}, n) {
  for (const r7 in e5) {
    const o4 = e5[r7], s4 = n ? `${n}:${r7}` : r7;
    "object" == typeof o4 && null !== o4 ? flatHooks(o4, t4, s4) : "function" == typeof o4 && (t4[s4] = o4);
  }
  return t4;
}
function callHooks(e5, t4, n, r7) {
  for (let o4 = n; o4 < e5.length; o4 += 1) try {
    const n2 = r7 ? r7.run(() => e5[o4](...t4)) : e5[o4](...t4);
    if (n2 instanceof Promise) return n2.then(() => callHooks(e5, t4, o4 + 1, r7));
  } catch (e6) {
    return Promise.reject(e6);
  }
}
function serialTaskCaller(e5, t4, n) {
  if (e5.length > 0) return callHooks(e5, t4, 0, p(n));
}
function parallelTaskCaller(e5, t4, n) {
  if (e5.length > 0) {
    const r7 = p(n);
    return Promise.all(e5.map((e6) => r7.run(() => e6(...t4))));
  }
}
function callEachWith(e5, t4) {
  for (const n of [...e5]) n(t4);
}
function dedupeKey(e5) {
  const { props: t4, tag: n } = e5;
  if (v.has(n)) return n;
  if ("link" === n && "canonical" === t4.rel) return "canonical";
  if ("link" === n && "alternate" === t4.rel) {
    const e6 = t4.hreflang || t4.type;
    if (e6) return `alternate:${e6}`;
  }
  if (t4.charset) return "charset";
  if ("meta" === e5.tag) {
    for (const r7 of C) if (void 0 !== t4[r7]) {
      const o4 = t4[r7], s4 = o4 && "string" == typeof o4 && o4.includes(":"), i3 = o4 && S.has(o4);
      return `${n}:${o4}${!(s4 || i3) && e5.key ? `:key:${e5.key}` : ""}`;
    }
  }
  if (e5.key) return `${n}:key:${e5.key}`;
  if (t4.id) return `${n}:id:${t4.id}`;
  if ("link" === n && "alternate" === t4.rel) return `alternate:${t4.href || ""}`;
  if (m.has(n)) {
    const t5 = e5.textContent || e5.innerHTML;
    if (t5) return `${n}:content:${t5}`;
  }
}
function hashTag(e5) {
  const t4 = e5._h || e5._d;
  if (t4) return t4;
  const n = e5.textContent || e5.innerHTML;
  return n || `${e5.tag}:${Object.entries(e5.props).map(([e6, t5]) => `${e6}:${String(t5)}`).join(",")}`;
}
function walkResolver(e5, t4, n) {
  "function" === typeof e5 && (n && ("titleTemplate" === n || "o" === n[0] && "n" === n[1]) || (e5 = e5()));
  const r7 = t4 ? t4(n, e5) : e5;
  if (Array.isArray(r7)) return r7.map((e6) => walkResolver(e6, t4));
  if (r7?.constructor === Object) {
    const e6 = {};
    for (const n2 of Object.keys(r7)) e6[n2] = walkResolver(r7[n2], t4, n2);
    return e6;
  }
  return r7;
}
function normalizeProps$1(e5, t4) {
  return e5.props = e5.props || {}, t4 ? "templateParams" === e5.tag ? (e5.props = t4, e5) : (Object.entries(t4).forEach(([n, r7]) => {
    if (null === r7) return void (e5.props[n] = null);
    if ("class" === n || "style" === n) return void (e5.props[n] = (function(e6, t5) {
      const n2 = "style" === e6 ? /* @__PURE__ */ new Map() : /* @__PURE__ */ new Set();
      function processValue(t6) {
        if (null == t6 || void 0 === t6) return;
        const r8 = String(t6).trim();
        if (r8) if ("style" === e6) {
          const [e7, ...t7] = r8.split(":").map((e8) => e8 ? e8.trim() : "");
          e7 && t7.length && n2.set(e7, t7.join(":"));
        } else r8.split(" ").filter(Boolean).forEach((e7) => n2.add(e7));
      }
      __name(processValue, "processValue");
      return "string" == typeof t5 ? "style" === e6 ? t5.split(";").forEach(processValue) : processValue(t5) : Array.isArray(t5) ? t5.forEach((e7) => processValue(e7)) : t5 && "object" == typeof t5 && Object.entries(t5).forEach(([t6, r8]) => {
        r8 && "false" !== r8 && ("style" === e6 ? n2.set(String(t6).trim(), String(r8)) : processValue(t6));
      }), n2;
    })(n, r7));
    if (_.has(n)) {
      if (["textContent", "innerHTML"].includes(n) && "object" == typeof r7) {
        let o5 = t4.type;
        if (t4.type || (o5 = "application/json"), !o5?.endsWith("json") && "speculationrules" !== o5) return;
        t4.type = o5, e5.props.type = o5, e5[n] = JSON.stringify(r7);
      } else e5[n] = r7;
      return;
    }
    const o4 = String(r7), s4 = n.startsWith("data-"), i3 = "meta" === e5.tag && "content" === n;
    "true" === o4 || "" === o4 ? e5.props[n] = !s4 && !i3 || o4 : !r7 && s4 && "false" === o4 ? e5.props[n] = "false" : void 0 !== r7 && (e5.props[n] = r7);
  }), e5) : e5;
}
function normalizeTag(e5, t4) {
  const n = normalizeProps$1({ tag: e5, props: {} }, "object" == typeof t4 && "function" != typeof t4 ? t4 : { ["script" === e5 || "noscript" === e5 || "style" === e5 ? "innerHTML" : "textContent"]: t4 });
  return n.key && g2.has(n.tag) && (n.props["data-hid"] = n._h = n.key), "script" === n.tag && "object" == typeof n.innerHTML && (n.innerHTML = JSON.stringify(n.innerHTML), n.props.type = n.props.type || "application/json"), Array.isArray(n.props.content) ? n.props.content.map((e6) => ({ ...n, props: { ...n.props, content: e6 } })) : n;
}
function normalizeEntryToTags(e5, t4) {
  if (!e5) return [];
  "function" == typeof e5 && (e5 = e5());
  const resolvers = /* @__PURE__ */ __name((e6, n2) => {
    for (let r7 = 0; r7 < t4.length; r7++) n2 = t4[r7](e6, n2);
    return n2;
  }, "resolvers");
  e5 = resolvers(void 0, e5);
  const n = [];
  return e5 = walkResolver(e5, resolvers), Object.entries(e5 || {}).forEach(([e6, t5]) => {
    if (void 0 !== t5) for (const r7 of Array.isArray(t5) ? t5 : [t5]) n.push(normalizeTag(e6, r7));
  }), n.flat();
}
function tagWeight(e5, t4) {
  if ("number" == typeof t4.tagPriority) return t4.tagPriority;
  let n = 100;
  const r7 = w[t4.tagPriority] || 0, o4 = e5.resolvedOptions.disableCapoSorting ? { link: {}, script: {}, style: {} } : R;
  if (t4.tag in T) n = T[t4.tag];
  else if ("meta" === t4.tag) {
    const e6 = "content-security-policy" === t4.props["http-equiv"] ? "content-security-policy" : t4.props.charset ? "charset" : "viewport" === t4.props.name ? "viewport" : null;
    e6 && (n = R.meta[e6]);
  } else if ("link" === t4.tag && t4.props.rel) n = o4.link[t4.props.rel];
  else if ("script" === t4.tag) {
    const e6 = String(t4.props.type);
    isTruthy(t4.props.async) ? n = o4.script.async : t4.props.src && !isTruthy(t4.props.defer) && !isTruthy(t4.props.async) && "module" !== e6 && !e6.endsWith("json") || t4.innerHTML && !e6.endsWith("json") ? n = o4.script.sync : (isTruthy(t4.props.defer) && t4.props.src && !isTruthy(t4.props.async) || "module" === e6) && (n = o4.script.defer);
  } else "style" === t4.tag && (n = t4.innerHTML && A.test(t4.innerHTML) ? o4.style.imported : o4.style.sync);
  return (n || 100) + r7;
}
function registerPlugin(e5, t4) {
  const n = "function" == typeof t4 ? t4(e5) : t4, r7 = n.key || String(e5.plugins.size + 1);
  e5.plugins.get(r7) || (e5.plugins.set(r7, n), e5.hooks.addHooks(n.hooks || {}));
}
function createUnhead(e5 = {}) {
  const t4 = new d();
  t4.addHooks(e5.hooks || {});
  const n = !e5.document, r7 = /* @__PURE__ */ new Map(), o4 = /* @__PURE__ */ new Map(), s4 = /* @__PURE__ */ new Set(), i3 = { _entryCount: 1, plugins: o4, dirty: false, resolvedOptions: e5, hooks: t4, ssr: n, entries: r7, headEntries: /* @__PURE__ */ __name(() => [...r7.values()], "headEntries"), use: /* @__PURE__ */ __name((e6) => registerPlugin(i3, e6), "use"), push(e6, o5) {
    const a7 = { ...o5 || {} };
    delete a7.head;
    const l3 = a7._index ?? i3._entryCount++, c3 = { _i: l3, input: e6, options: a7 }, u2 = { _poll(e7 = false) {
      i3.dirty = true, !e7 && s4.add(l3), t4.callHook("entries:updated", i3);
    }, dispose() {
      r7.delete(l3) && i3.invalidate();
    }, patch(e7) {
      (!a7.mode || "server" === a7.mode && n || "client" === a7.mode && !n) && (c3.input = e7, r7.set(l3, c3), u2._poll());
    } };
    return u2.patch(e6), u2;
  }, async resolveTags() {
    const n2 = { tagMap: /* @__PURE__ */ new Map(), tags: [], entries: [...i3.entries.values()] };
    for (await t4.callHook("entries:resolve", n2); s4.size; ) {
      const n3 = s4.values().next().value;
      s4.delete(n3);
      const o6 = r7.get(n3);
      if (o6) {
        const n4 = { tags: normalizeEntryToTags(o6.input, e5.propResolvers || []).map((e6) => Object.assign(e6, o6.options)), entry: o6 };
        await t4.callHook("entries:normalize", n4), o6._tags = n4.tags.map((e6, t5) => (e6._w = tagWeight(i3, e6), e6._p = (o6._i << 10) + t5, e6._d = dedupeKey(e6), e6._d || (e6._h = hashTag(e6)), e6));
      }
    }
    let o5 = false;
    n2.entries.flatMap((e6) => (e6._tags || []).map((e7) => ({ ...e7, props: { ...e7.props } }))).sort(sortTags).reduce((e6, t5) => {
      const n3 = t5._d || t5._h;
      if (!e6.has(n3)) return e6.set(n3, t5);
      const r8 = e6.get(n3);
      if ("merge" === (t5?.tagDuplicateStrategy || (b2.has(t5.tag) ? "merge" : null) || (t5.key && t5.key === r8.key ? "merge" : null))) {
        const o6 = { ...r8.props };
        Object.entries(t5.props).forEach(([e7, t6]) => o6[e7] = "style" === e7 ? new Map([...r8.props.style || /* @__PURE__ */ new Map(), ...t6]) : "class" === e7 ? /* @__PURE__ */ new Set([...r8.props.class || /* @__PURE__ */ new Set(), ...t6]) : t6), e6.set(n3, { ...t5, props: o6 });
      } else t5._p >> 10 == r8._p >> 10 && "meta" === t5.tag && (function(e7) {
        const t6 = e7.split(":");
        return !!t6.length && k.has(t6[1]);
      })(n3) ? (e6.set(n3, Object.assign([...Array.isArray(r8) ? r8 : [r8], t5], t5)), o5 = true) : (t5._w === r8._w ? t5._p > r8._p : t5?._w < r8?._w) && e6.set(n3, t5);
      return e6;
    }, n2.tagMap);
    const a7 = n2.tagMap.get("title"), l3 = n2.tagMap.get("titleTemplate");
    if (i3._title = a7?.textContent, l3) {
      const e6 = l3?.textContent;
      if (i3._titleTemplate = e6, e6) {
        let t5 = "function" == typeof e6 ? e6(a7?.textContent) : e6;
        "string" != typeof t5 || i3.plugins.has("template-params") || (t5 = t5.replace("%s", a7?.textContent || "")), a7 ? null === t5 ? n2.tagMap.delete("title") : n2.tagMap.set("title", { ...a7, textContent: t5 }) : (l3.tag = "title", l3.textContent = t5);
      }
    }
    n2.tags = Array.from(n2.tagMap.values()), o5 && (n2.tags = n2.tags.flat().sort(sortTags)), await t4.callHook("tags:beforeResolve", n2), await t4.callHook("tags:resolve", n2), await t4.callHook("tags:afterResolve", n2);
    const c3 = [];
    for (const e6 of n2.tags) {
      const { innerHTML: t5, tag: n3, props: r8 } = e6;
      if (y2.has(n3) && ((0 !== Object.keys(r8).length || e6.innerHTML || e6.textContent) && ("meta" !== n3 || r8.content || r8["http-equiv"] || r8.charset))) {
        if ("script" === n3 && t5) {
          if (String(r8.type).endsWith("json")) {
            const n4 = "string" == typeof t5 ? t5 : JSON.stringify(t5);
            e6.innerHTML = n4.replace(/</g, "\\u003C");
          } else "string" == typeof t5 && (e6.innerHTML = t5.replace(new RegExp(`</${n3}`, "g"), `<\\/${n3}`));
          e6._d = dedupeKey(e6);
        }
        c3.push(e6);
      }
    }
    return c3;
  }, invalidate() {
    for (const e6 of r7.values()) s4.add(e6._i);
    i3.dirty = true, t4.callHook("entries:updated", i3);
  } };
  return (e5?.plugins || []).forEach((e6) => registerPlugin(i3, e6)), i3.hooks.callHook("init", i3), e5.init?.forEach((e6) => e6 && i3.push(e6)), i3;
}
function encodeAttribute(e5) {
  return String(e5).replace(/"/g, "&quot;");
}
function propsToString(e5) {
  let t4 = "";
  for (const n in e5) {
    if (!Object.hasOwn(e5, n)) continue;
    let r7 = e5[n];
    "class" !== n && "style" !== n || "string" == typeof r7 || (r7 = "class" === n ? Array.from(r7).join(" ") : Array.from(r7).map(([e6, t5]) => `${e6}:${t5}`).join(";")), false !== r7 && null !== r7 && (t4 += true === r7 ? ` ${n}` : ` ${n}="${encodeAttribute(r7)}"`);
  }
  return t4;
}
function tagToString(e5) {
  const t4 = propsToString(e5.props), n = `<${e5.tag}${t4}>`;
  if (!m.has(e5.tag)) return f.has(e5.tag) ? n : `${n}</${e5.tag}>`;
  let r7 = String(e5.textContent || e5.innerHTML || "");
  return r7 = "title" === e5.tag ? r7.replace(/[&<>"'/]/g, (e6) => {
    switch (e6) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#x27;";
      case "/":
        return "&#x2F;";
      default:
        return e6;
    }
  }) : r7.replace(new RegExp(`</${e5.tag}`, "gi"), `<\\/${e5.tag}`), f.has(e5.tag) ? n : `${n}${r7}</${e5.tag}>`;
}
async function renderSSRHead(e5, t4) {
  const n = { shouldRender: true };
  if (await e5.hooks.callHook("ssr:beforeRender", n), !n.shouldRender) return { headTags: "", bodyTags: "", bodyTagsOpen: "", htmlAttrs: "", bodyAttrs: "" };
  const r7 = { tags: t4?.resolvedTags || await e5.resolveTags() };
  await e5.hooks.callHook("ssr:render", r7);
  const o4 = (function(e6) {
    const t5 = { htmlAttrs: {}, bodyAttrs: {}, tags: { head: "", bodyClose: "", bodyOpen: "" } };
    for (const n2 of e6) {
      if ("htmlAttrs" === n2.tag || "bodyAttrs" === n2.tag) {
        Object.assign(t5[n2.tag], n2.props);
        continue;
      }
      const e7 = tagToString(n2), r8 = n2.tagPosition || "head";
      t5.tags[r8] += t5.tags[r8] ? `
${e7}` : e7;
    }
    return { headTags: t5.tags.head, bodyTags: t5.tags.bodyClose, bodyTagsOpen: t5.tags.bodyOpen, htmlAttrs: propsToString(t5.htmlAttrs), bodyAttrs: propsToString(t5.bodyAttrs) };
  })(r7.tags), s4 = { tags: r7.tags, html: o4 };
  return await e5.hooks.callHook("ssr:rendered", s4), s4.html;
}
function defineHeadPlugin(e5) {
  return e5;
}
function processTemplateParams(e5, t4, n, r7 = false) {
  if ("string" != typeof e5 || !e5.includes("%")) return e5;
  let o4 = e5;
  try {
    o4 = decodeURI(e5);
  } catch {
  }
  const s4 = o4.match(/%\w+(?:\.\w+)?/g);
  if (!s4) return e5;
  const i3 = e5.includes(E);
  return e5 = e5.replace(/%\w+(?:\.\w+)?/g, (e6) => {
    if (e6 === E || !s4.includes(e6)) return e6;
    const n2 = (function(e7, t5, n3 = false) {
      let r8;
      if ("s" === t5 || "pageTitle" === t5) r8 = e7.pageTitle;
      else if (t5.includes(".")) {
        const n4 = t5.indexOf(".");
        r8 = e7[t5.substring(0, n4)]?.[t5.substring(n4 + 1)];
      } else r8 = e7[t5];
      if (void 0 !== r8) return n3 ? (r8 || "").replace(/\\/g, "\\\\").replace(/</g, "\\u003C").replace(/"/g, '\\"') : r8 || "";
    })(t4, e6.slice(1), r7);
    return void 0 !== n2 ? n2 : e6;
  }).trim(), i3 && (e5 = e5.split(E).map((e6) => e6.trim()).filter((e6) => "" !== e6).join(n ? ` ${n} ` : " ")), e5;
}
async function walkPromises(e5) {
  if ("function" === typeof e5) return e5;
  if (e5 instanceof Promise) return await e5;
  if (Array.isArray(e5)) return await Promise.all(e5.map((e6) => walkPromises(e6)));
  if (e5?.constructor === Object) {
    const t4 = {};
    for (const n of Object.keys(e5)) t4[n] = await walkPromises(e5[n]);
    return t4;
  }
  return e5;
}
function makeMap(e5) {
  const t4 = /* @__PURE__ */ Object.create(null);
  for (const n of e5.split(",")) t4[n] = 1;
  return (e6) => e6 in t4;
}
function generateCodeFrame(e5, t4 = 0, n = e5.length) {
  if ((t4 = Math.max(0, Math.min(t4, e5.length))) > (n = Math.max(0, Math.min(n, e5.length)))) return "";
  let r7 = e5.split(/(\r?\n)/);
  const o4 = r7.filter((e6, t5) => t5 % 2 == 1);
  r7 = r7.filter((e6, t5) => t5 % 2 == 0);
  let s4 = 0;
  const i3 = [];
  for (let e6 = 0; e6 < r7.length; e6++) if (s4 += r7[e6].length + (o4[e6] && o4[e6].length || 0), s4 >= t4) {
    for (let a7 = e6 - 2; a7 <= e6 + 2 || n > s4; a7++) {
      if (a7 < 0 || a7 >= r7.length) continue;
      const l3 = a7 + 1;
      i3.push(`${l3}${" ".repeat(Math.max(3 - String(l3).length, 0))}|  ${r7[a7]}`);
      const c3 = r7[a7].length, u2 = o4[a7] && o4[a7].length || 0;
      if (a7 === e6) {
        const e7 = t4 - (s4 - (c3 + u2)), r8 = Math.max(1, n > s4 ? c3 - e7 : n - t4);
        i3.push("   |  " + " ".repeat(e7) + "^".repeat(r8));
      } else if (a7 > e6) {
        if (n > s4) {
          const e7 = Math.max(Math.min(n - s4, c3), 1);
          i3.push("   |  " + "^".repeat(e7));
        }
        s4 += c3 + u2;
      }
    }
    break;
  }
  return i3.join("\n");
}
function normalizeStyle(e5) {
  if (I(e5)) {
    const t4 = {};
    for (let n = 0; n < e5.length; n++) {
      const r7 = e5[n], o4 = isString(r7) ? parseStringStyle(r7) : normalizeStyle(r7);
      if (o4) for (const e6 in o4) t4[e6] = o4[e6];
    }
    return t4;
  }
  if (isString(e5) || isObject(e5)) return e5;
}
function parseStringStyle(e5) {
  const t4 = {};
  return e5.replace(re2, "").split(te2).forEach((e6) => {
    if (e6) {
      const n = e6.split(ne2);
      n.length > 1 && (t4[n[0].trim()] = n[1].trim());
    }
  }), t4;
}
function stringifyStyle(e5) {
  if (!e5) return "";
  if (isString(e5)) return e5;
  let t4 = "";
  for (const n in e5) {
    const r7 = e5[n];
    if (isString(r7) || "number" == typeof r7) {
      t4 += `${n.startsWith("--") ? n : q2(n)}:${r7};`;
    }
  }
  return t4;
}
function normalizeClass(e5) {
  let t4 = "";
  if (isString(e5)) t4 = e5;
  else if (I(e5)) for (let n = 0; n < e5.length; n++) {
    const r7 = normalizeClass(e5[n]);
    r7 && (t4 += r7 + " ");
  }
  else if (isObject(e5)) for (const n in e5) e5[n] && (t4 += n + " ");
  return t4.trim();
}
function normalizeProps(e5) {
  if (!e5) return null;
  let { class: t4, style: n } = e5;
  return t4 && !isString(t4) && (e5.class = normalizeClass(t4)), n && (e5.style = normalizeStyle(n)), e5;
}
function includeBooleanAttr(e5) {
  return !!e5 || "" === e5;
}
function isSSRSafeAttrName(e5) {
  if (de2.hasOwnProperty(e5)) return de2[e5];
  const t4 = pe2.test(e5);
  return t4 && console.error(`unsafe attribute name: ${e5}`), de2[e5] = !t4;
}
function isRenderableAttrValue(e5) {
  if (null == e5) return false;
  const t4 = typeof e5;
  return "string" === t4 || "number" === t4 || "boolean" === t4;
}
function escapeHtml(e5) {
  const t4 = "" + e5, n = ye2.exec(t4);
  if (!n) return t4;
  let r7, o4, s4 = "", i3 = 0;
  for (o4 = n.index; o4 < t4.length; o4++) {
    switch (t4.charCodeAt(o4)) {
      case 34:
        r7 = "&quot;";
        break;
      case 38:
        r7 = "&amp;";
        break;
      case 39:
        r7 = "&#39;";
        break;
      case 60:
        r7 = "&lt;";
        break;
      case 62:
        r7 = "&gt;";
        break;
      default:
        continue;
    }
    i3 !== o4 && (s4 += t4.slice(i3, o4)), i3 = o4 + 1, s4 += r7;
  }
  return i3 !== o4 ? s4 + t4.slice(i3, o4) : s4;
}
function escapeHtmlComment(e5) {
  return e5.replace(ve2, "");
}
function looseEqual(e5, t4) {
  if (e5 === t4) return true;
  let n = isDate(e5), r7 = isDate(t4);
  if (n || r7) return !(!n || !r7) && e5.getTime() === t4.getTime();
  if (n = isSymbol(e5), r7 = isSymbol(t4), n || r7) return e5 === t4;
  if (n = I(e5), r7 = I(t4), n || r7) return !(!n || !r7) && (function(e6, t5) {
    if (e6.length !== t5.length) return false;
    let n2 = true;
    for (let r8 = 0; n2 && r8 < e6.length; r8++) n2 = looseEqual(e6[r8], t5[r8]);
    return n2;
  })(e5, t4);
  if (n = isObject(e5), r7 = isObject(t4), n || r7) {
    if (!n || !r7) return false;
    if (Object.keys(e5).length !== Object.keys(t4).length) return false;
    for (const n2 in e5) {
      const r8 = e5.hasOwnProperty(n2), o4 = t4.hasOwnProperty(n2);
      if (r8 && !o4 || !r8 && o4 || !looseEqual(e5[n2], t4[n2])) return false;
    }
  }
  return String(e5) === String(t4);
}
function looseIndexOf(e5, t4) {
  return e5.findIndex((e6) => looseEqual(e6, t4));
}
function normalizeCssVarValue(e5) {
  return null == e5 ? "initial" : "string" == typeof e5 ? "" === e5 ? " " : e5 : String(e5);
}
function getCurrentScope() {
  return ke2;
}
function batch(e5, t4 = false) {
  if (e5.flags |= 8, t4) return e5.next = we2, void (we2 = e5);
  e5.next = Te2, Te2 = e5;
}
function startBatch() {
  Re2++;
}
function endBatch() {
  if (--Re2 > 0) return;
  if (we2) {
    let e6 = we2;
    for (we2 = void 0; e6; ) {
      const t4 = e6.next;
      e6.next = void 0, e6.flags &= -9, e6 = t4;
    }
  }
  let e5;
  for (; Te2; ) {
    let t4 = Te2;
    for (Te2 = void 0; t4; ) {
      const n = t4.next;
      if (t4.next = void 0, t4.flags &= -9, 1 & t4.flags) try {
        t4.trigger();
      } catch (t5) {
        e5 || (e5 = t5);
      }
      t4 = n;
    }
  }
  if (e5) throw e5;
}
function prepareDeps(e5) {
  for (let t4 = e5.deps; t4; t4 = t4.nextDep) t4.version = -1, t4.prevActiveLink = t4.dep.activeLink, t4.dep.activeLink = t4;
}
function cleanupDeps(e5) {
  let t4, n = e5.depsTail, r7 = n;
  for (; r7; ) {
    const e6 = r7.prevDep;
    -1 === r7.version ? (r7 === n && (n = e6), removeSub(r7), removeDep(r7)) : t4 = r7, r7.dep.activeLink = r7.prevActiveLink, r7.prevActiveLink = void 0, r7 = e6;
  }
  e5.deps = t4, e5.depsTail = n;
}
function isDirty(e5) {
  for (let t4 = e5.deps; t4; t4 = t4.nextDep) if (t4.dep.version !== t4.version || t4.dep.computed && (refreshComputed(t4.dep.computed) || t4.dep.version !== t4.version)) return true;
  return !!e5._dirty;
}
function refreshComputed(e5) {
  if (4 & e5.flags && !(16 & e5.flags)) return;
  if (e5.flags &= -17, e5.globalVersion === xe2) return;
  if (e5.globalVersion = xe2, !e5.isSSR && 128 & e5.flags && (!e5.deps && !e5._dirty || !isDirty(e5))) return;
  e5.flags |= 2;
  const t4 = e5.dep, n = Ce2, r7 = Ae2;
  Ce2 = e5, Ae2 = true;
  try {
    prepareDeps(e5);
    const n2 = e5.fn(e5._value);
    (0 === t4.version || hasChanged(n2, e5._value)) && (e5.flags |= 128, e5._value = n2, t4.version++);
  } catch (e6) {
    throw t4.version++, e6;
  } finally {
    Ce2 = n, Ae2 = r7, cleanupDeps(e5), e5.flags &= -3;
  }
}
function removeSub(e5, t4 = false) {
  const { dep: n, prevSub: r7, nextSub: o4 } = e5;
  if (r7 && (r7.nextSub = o4, e5.prevSub = void 0), o4 && (o4.prevSub = r7, e5.nextSub = void 0), n.subs === e5 && (n.subs = r7, !r7 && n.computed)) {
    n.computed.flags &= -5;
    for (let e6 = n.computed.deps; e6; e6 = e6.nextDep) removeSub(e6, true);
  }
  t4 || --n.sc || !n.map || n.map.delete(n.key);
}
function removeDep(e5) {
  const { prevDep: t4, nextDep: n } = e5;
  t4 && (t4.nextDep = n, e5.prevDep = void 0), n && (n.prevDep = t4, e5.nextDep = void 0);
}
function pauseTracking() {
  Ee2.push(Ae2), Ae2 = false;
}
function resetTracking() {
  const e5 = Ee2.pop();
  Ae2 = void 0 === e5 || e5;
}
function cleanupEffect(e5) {
  const { cleanup: t4 } = e5;
  if (e5.cleanup = void 0, t4) {
    const e6 = Ce2;
    Ce2 = void 0;
    try {
      t4();
    } finally {
      Ce2 = e6;
    }
  }
}
function addSub(e5) {
  if (e5.dep.sc++, 4 & e5.sub.flags) {
    const t4 = e5.dep.computed;
    if (t4 && !e5.dep.subs) {
      t4.flags |= 20;
      for (let e6 = t4.deps; e6; e6 = e6.nextDep) addSub(e6);
    }
    const n = e5.dep.subs;
    n !== e5 && (e5.prevSub = n, n && (n.nextSub = e5)), e5.dep.subs = e5;
  }
}
function track(e5, t4, n) {
  if (Ae2 && Ce2) {
    let t5 = Pe2.get(e5);
    t5 || Pe2.set(e5, t5 = /* @__PURE__ */ new Map());
    let r7 = t5.get(n);
    r7 || (t5.set(n, r7 = new Dep()), r7.map = t5, r7.key = n), r7.track();
  }
}
function trigger(e5, t4, n, r7, o4, s4) {
  const i3 = Pe2.get(e5);
  if (!i3) return void xe2++;
  const run = /* @__PURE__ */ __name((e6) => {
    e6 && e6.trigger();
  }, "run");
  if (startBatch(), "clear" === t4) i3.forEach(run);
  else {
    const o5 = I(e5), s5 = o5 && isIntegerKey(n);
    if (o5 && "length" === n) {
      const e6 = Number(r7);
      i3.forEach((t5, n2) => {
        ("length" === n2 || n2 === $e2 || !isSymbol(n2) && n2 >= e6) && run(t5);
      });
    } else switch ((void 0 !== n || i3.has(void 0)) && run(i3.get(n)), s5 && run(i3.get($e2)), t4) {
      case "add":
        o5 ? s5 && run(i3.get("length")) : (run(i3.get(Oe2)), isMap(e5) && run(i3.get(Ne2)));
        break;
      case "delete":
        o5 || (run(i3.get(Oe2)), isMap(e5) && run(i3.get(Ne2)));
        break;
      case "set":
        isMap(e5) && run(i3.get(Oe2));
    }
  }
  endBatch();
}
function reactiveReadArray(e5) {
  const t4 = toRaw(e5);
  return t4 === e5 ? t4 : (track(t4, 0, $e2), isShallow(e5) ? t4 : t4.map(toReactive));
}
function shallowReadArray(e5) {
  return track(e5 = toRaw(e5), 0, $e2), e5;
}
function toWrapped(e5, t4) {
  return isReadonly(e5) ? isReactive(e5) ? toReadonly(toReactive(t4)) : toReadonly(t4) : toReactive(t4);
}
function iterator(e5, t4, n) {
  const r7 = shallowReadArray(e5), o4 = r7[t4]();
  return r7 === e5 || isShallow(e5) || (o4._next = o4.next, o4.next = () => {
    const e6 = o4._next();
    return e6.done || (e6.value = n(e6.value)), e6;
  }), o4;
}
function apply(e5, t4, n, r7, o4, s4) {
  const i3 = shallowReadArray(e5), a7 = i3 !== e5 && !isShallow(e5), l3 = i3[t4];
  if (l3 !== He2[t4]) {
    const t5 = l3.apply(e5, s4);
    return a7 ? toReactive(t5) : t5;
  }
  let c3 = n;
  i3 !== e5 && (a7 ? c3 = /* @__PURE__ */ __name(function(t5, r8) {
    return n.call(this, toWrapped(e5, t5), r8, e5);
  }, "c") : n.length > 2 && (c3 = /* @__PURE__ */ __name(function(t5, r8) {
    return n.call(this, t5, r8, e5);
  }, "c")));
  const u2 = l3.call(i3, c3, r7);
  return a7 && o4 ? o4(u2) : u2;
}
function reduce(e5, t4, n, r7) {
  const o4 = shallowReadArray(e5);
  let s4 = n;
  return o4 !== e5 && (isShallow(e5) ? n.length > 3 && (s4 = /* @__PURE__ */ __name(function(t5, r8, o5) {
    return n.call(this, t5, r8, o5, e5);
  }, "s")) : s4 = /* @__PURE__ */ __name(function(t5, r8, o5) {
    return n.call(this, t5, toWrapped(e5, r8), o5, e5);
  }, "s")), o4[t4](s4, ...r7);
}
function searchProxy(e5, t4, n) {
  const r7 = toRaw(e5);
  track(r7, 0, $e2);
  const o4 = r7[t4](...n);
  return -1 !== o4 && false !== o4 || !isProxy(n[0]) ? o4 : (n[0] = toRaw(n[0]), r7[t4](...n));
}
function noTracking(e5, t4, n = []) {
  pauseTracking(), startBatch();
  const r7 = toRaw(e5)[t4].apply(e5, n);
  return endBatch(), resetTracking(), r7;
}
function hasOwnProperty(e5) {
  isSymbol(e5) || (e5 = String(e5));
  const t4 = toRaw(this);
  return track(t4, 0, e5), t4.hasOwnProperty(e5);
}
function createReadonlyMethod(e5) {
  return function(...t4) {
    return "delete" !== e5 && ("clear" === e5 ? void 0 : this);
  };
}
function createInstrumentations(e5, t4) {
  const n = { get(n2) {
    const r7 = this.__v_raw, o4 = toRaw(r7), s4 = toRaw(n2);
    e5 || (hasChanged(n2, s4) && track(o4, 0, n2), track(o4, 0, s4));
    const { has: i3 } = getProto(o4), a7 = t4 ? toShallow : e5 ? toReadonly : toReactive;
    return i3.call(o4, n2) ? a7(r7.get(n2)) : i3.call(o4, s4) ? a7(r7.get(s4)) : void (r7 !== o4 && r7.get(n2));
  }, get size() {
    const t5 = this.__v_raw;
    return !e5 && track(toRaw(t5), 0, Oe2), t5.size;
  }, has(t5) {
    const n2 = this.__v_raw, r7 = toRaw(n2), o4 = toRaw(t5);
    return e5 || (hasChanged(t5, o4) && track(r7, 0, t5), track(r7, 0, o4)), t5 === o4 ? n2.has(t5) : n2.has(t5) || n2.has(o4);
  }, forEach(n2, r7) {
    const o4 = this, s4 = o4.__v_raw, i3 = toRaw(s4), a7 = t4 ? toShallow : e5 ? toReadonly : toReactive;
    return !e5 && track(i3, 0, Oe2), s4.forEach((e6, t5) => n2.call(r7, a7(e6), a7(t5), o4));
  } };
  D(n, e5 ? { add: createReadonlyMethod("add"), set: createReadonlyMethod("set"), delete: createReadonlyMethod("delete"), clear: createReadonlyMethod("clear") } : { add(e6) {
    t4 || isShallow(e6) || isReadonly(e6) || (e6 = toRaw(e6));
    const n2 = toRaw(this);
    return getProto(n2).has.call(n2, e6) || (n2.add(e6), trigger(n2, "add", e6, e6)), this;
  }, set(e6, n2) {
    t4 || isShallow(n2) || isReadonly(n2) || (n2 = toRaw(n2));
    const r7 = toRaw(this), { has: o4, get: s4 } = getProto(r7);
    let i3 = o4.call(r7, e6);
    i3 || (e6 = toRaw(e6), i3 = o4.call(r7, e6));
    const a7 = s4.call(r7, e6);
    return r7.set(e6, n2), i3 ? hasChanged(n2, a7) && trigger(r7, "set", e6, n2) : trigger(r7, "add", e6, n2), this;
  }, delete(e6) {
    const t5 = toRaw(this), { has: n2, get: r7 } = getProto(t5);
    let o4 = n2.call(t5, e6);
    o4 || (e6 = toRaw(e6), o4 = n2.call(t5, e6)), r7 && r7.call(t5, e6);
    const s4 = t5.delete(e6);
    return o4 && trigger(t5, "delete", e6, void 0), s4;
  }, clear() {
    const e6 = toRaw(this), t5 = 0 !== e6.size, n2 = e6.clear();
    return t5 && trigger(e6, "clear", void 0, void 0), n2;
  } });
  return ["keys", "values", "entries", Symbol.iterator].forEach((r7) => {
    n[r7] = /* @__PURE__ */ (function(e6, t5, n2) {
      return function(...r8) {
        const o4 = this.__v_raw, s4 = toRaw(o4), i3 = isMap(s4), a7 = "entries" === e6 || e6 === Symbol.iterator && i3, l3 = "keys" === e6 && i3, c3 = o4[e6](...r8), u2 = n2 ? toShallow : t5 ? toReadonly : toReactive;
        return !t5 && track(s4, 0, l3 ? Ne2 : Oe2), D(Object.create(c3), { next() {
          const { value: e7, done: t6 } = c3.next();
          return t6 ? { value: e7, done: t6 } : { value: a7 ? [u2(e7[0]), u2(e7[1])] : u2(e7), done: t6 };
        } });
      };
    })(r7, e5, t4);
  }), n;
}
function createInstrumentationGetter(e5, t4) {
  const n = createInstrumentations(e5, t4);
  return (t5, r7, o4) => "__v_isReactive" === r7 ? !e5 : "__v_isReadonly" === r7 ? e5 : "__v_raw" === r7 ? t5 : Reflect.get(hasOwn(n, r7) && r7 in t5 ? n : t5, r7, o4);
}
function reactive(e5) {
  return isReadonly(e5) ? e5 : createReactiveObject(e5, false, Le2, Be2, qe2);
}
function shallowReactive(e5) {
  return createReactiveObject(e5, false, je2, Ue2, Ke2);
}
function readonly(e5) {
  return createReactiveObject(e5, true, Ie2, ze2, Ge2);
}
function shallowReadonly(e5) {
  return createReactiveObject(e5, true, Fe2, We2, Ye2);
}
function createReactiveObject(e5, t4, n, r7, o4) {
  if (!isObject(e5)) return e5;
  if (e5.__v_raw && (!t4 || !e5.__v_isReactive)) return e5;
  const s4 = (i3 = e5).__v_skip || !Object.isExtensible(i3) ? 0 : (function(e6) {
    switch (e6) {
      case "Object":
      case "Array":
        return 1;
      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;
      default:
        return 0;
    }
  })(toRawType(i3));
  var i3;
  if (0 === s4) return e5;
  const a7 = o4.get(e5);
  if (a7) return a7;
  const l3 = new Proxy(e5, 2 === s4 ? r7 : n);
  return o4.set(e5, l3), l3;
}
function isReactive(e5) {
  return isReadonly(e5) ? isReactive(e5.__v_raw) : !(!e5 || !e5.__v_isReactive);
}
function isReadonly(e5) {
  return !(!e5 || !e5.__v_isReadonly);
}
function isShallow(e5) {
  return !(!e5 || !e5.__v_isShallow);
}
function isProxy(e5) {
  return !!e5 && !!e5.__v_raw;
}
function toRaw(e5) {
  const t4 = e5 && e5.__v_raw;
  return t4 ? toRaw(t4) : e5;
}
function markRaw(e5) {
  return !hasOwn(e5, "__v_skip") && Object.isExtensible(e5) && def(e5, "__v_skip", true), e5;
}
function isRef(e5) {
  return !!e5 && true === e5.__v_isRef;
}
function ref2(e5) {
  return createRef(e5, false);
}
function shallowRef(e5) {
  return createRef(e5, true);
}
function createRef(e5, t4) {
  return isRef(e5) ? e5 : new RefImpl(e5, t4);
}
function unref2(e5) {
  return isRef(e5) ? e5.value : e5;
}
function toValue(e5) {
  return isFunction(e5) ? e5() : unref2(e5);
}
function proxyRefs(e5) {
  return isReactive(e5) ? e5 : new Proxy(e5, Je2);
}
function customRef(e5) {
  return new CustomRefImpl(e5);
}
function propertyToRef(e5, t4, n) {
  return new ObjectRefImpl(e5, t4, n);
}
function onWatcherCleanup(e5, t4 = false, n = Qe2) {
  if (n) {
    let t5 = Xe2.get(n);
    t5 || Xe2.set(n, t5 = []), t5.push(e5);
  }
}
function traverse(e5, t4 = 1 / 0, n) {
  if (t4 <= 0 || !isObject(e5) || e5.__v_skip) return e5;
  if (((n = n || /* @__PURE__ */ new Map()).get(e5) || 0) >= t4) return e5;
  if (n.set(e5, t4), t4--, isRef(e5)) traverse(e5.value, t4, n);
  else if (I(e5)) for (let r7 = 0; r7 < e5.length; r7++) traverse(e5[r7], t4, n);
  else if (isSet(e5) || isMap(e5)) e5.forEach((e6) => {
    traverse(e6, t4, n);
  });
  else if (isPlainObject(e5)) {
    for (const r7 in e5) traverse(e5[r7], t4, n);
    for (const r7 of Object.getOwnPropertySymbols(e5)) Object.prototype.propertyIsEnumerable.call(e5, r7) && traverse(e5[r7], t4, n);
  }
  return e5;
}
function callWithErrorHandling(e5, t4, n, r7) {
  try {
    return r7 ? e5(...r7) : e5();
  } catch (e6) {
    handleError(e6, t4, n);
  }
}
function callWithAsyncErrorHandling(e5, t4, n, r7) {
  if (isFunction(e5)) {
    const o4 = callWithErrorHandling(e5, t4, n, r7);
    return o4 && isPromise(o4) && o4.catch((e6) => {
      handleError(e6, t4, n);
    }), o4;
  }
  if (I(e5)) {
    const o4 = [];
    for (let s4 = 0; s4 < e5.length; s4++) o4.push(callWithAsyncErrorHandling(e5[s4], t4, n, r7));
    return o4;
  }
}
function handleError(e5, t4, n, r7 = true) {
  t4 && t4.vnode;
  const { errorHandler: o4, throwUnhandledErrorInProduction: s4 } = t4 && t4.appContext.config || H;
  if (t4) {
    let r8 = t4.parent;
    const s5 = t4.proxy, i3 = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; r8; ) {
      const t5 = r8.ec;
      if (t5) {
        for (let n2 = 0; n2 < t5.length; n2++) if (false === t5[n2](e5, s5, i3)) return;
      }
      r8 = r8.parent;
    }
    if (o4) return pauseTracking(), callWithErrorHandling(o4, null, 10, [e5, s5, i3]), void resetTracking();
  }
  !(function(e6, t5, n2, r8 = true, o5 = false) {
    if (o5) throw e6;
    console.error(e6);
  })(e5, 0, 0, r7, s4);
}
function nextTick2(e5) {
  const t4 = lt2 || at2;
  return e5 ? t4.then(this ? e5.bind(this) : e5) : t4;
}
function queueJob(e5) {
  if (!(1 & e5.flags)) {
    const t4 = getId(e5), n = nt2[nt2.length - 1];
    !n || !(2 & e5.flags) && t4 >= getId(n) ? nt2.push(e5) : nt2.splice((function(e6) {
      let t5 = rt2 + 1, n2 = nt2.length;
      for (; t5 < n2; ) {
        const r7 = t5 + n2 >>> 1, o4 = nt2[r7], s4 = getId(o4);
        s4 < e6 || s4 === e6 && 2 & o4.flags ? t5 = r7 + 1 : n2 = r7;
      }
      return t5;
    })(t4), 0, e5), e5.flags |= 1, queueFlush();
  }
}
function queueFlush() {
  lt2 || (lt2 = at2.then(flushJobs));
}
function queuePostFlushCb(e5) {
  I(e5) ? ot2.push(...e5) : st2 && -1 === e5.id ? st2.splice(it2 + 1, 0, e5) : 1 & e5.flags || (ot2.push(e5), e5.flags |= 1), queueFlush();
}
function flushPreFlushCbs(e5, t4, n = rt2 + 1) {
  for (; n < nt2.length; n++) {
    const t5 = nt2[n];
    if (t5 && 2 & t5.flags) {
      if (e5 && t5.id !== e5.uid) continue;
      nt2.splice(n, 1), n--, 4 & t5.flags && (t5.flags &= -2), t5(), 4 & t5.flags || (t5.flags &= -2);
    }
  }
}
function flushPostFlushCbs(e5) {
  if (ot2.length) {
    const e6 = [...new Set(ot2)].sort((e7, t4) => getId(e7) - getId(t4));
    if (ot2.length = 0, st2) return void st2.push(...e6);
    for (st2 = e6, it2 = 0; it2 < st2.length; it2++) {
      const e7 = st2[it2];
      4 & e7.flags && (e7.flags &= -2), 8 & e7.flags || e7(), e7.flags &= -2;
    }
    st2 = null, it2 = 0;
  }
}
function flushJobs(e5) {
  try {
    for (rt2 = 0; rt2 < nt2.length; rt2++) {
      const e6 = nt2[rt2];
      !e6 || 8 & e6.flags || (4 & e6.flags && (e6.flags &= -2), callWithErrorHandling(e6, e6.i, e6.i ? 15 : 14), 4 & e6.flags || (e6.flags &= -2));
    }
  } finally {
    for (; rt2 < nt2.length; rt2++) {
      const e6 = nt2[rt2];
      e6 && (e6.flags &= -2);
    }
    rt2 = -1, nt2.length = 0, flushPostFlushCbs(), lt2 = null, (nt2.length || ot2.length) && flushJobs();
  }
}
function setCurrentRenderingInstance$1(e5) {
  const t4 = pt2;
  return pt2 = e5, dt2 = e5 && e5.type.__scopeId || null, t4;
}
function withCtx(e5, t4 = pt2, n) {
  if (!t4) return e5;
  if (e5._n) return e5;
  const renderFnWithContext = /* @__PURE__ */ __name((...n2) => {
    renderFnWithContext._d && setBlockTracking(-1);
    const r7 = setCurrentRenderingInstance$1(t4);
    let o4;
    try {
      o4 = e5(...n2);
    } finally {
      setCurrentRenderingInstance$1(r7), renderFnWithContext._d && setBlockTracking(1);
    }
    return o4;
  }, "renderFnWithContext");
  return renderFnWithContext._n = true, renderFnWithContext._c = true, renderFnWithContext._d = true, renderFnWithContext;
}
function invokeDirectiveHook(e5, t4, n, r7) {
  const o4 = e5.dirs, s4 = t4 && t4.dirs;
  for (let i3 = 0; i3 < o4.length; i3++) {
    const a7 = o4[i3];
    s4 && (a7.oldValue = s4[i3].value);
    let l3 = a7.dir[r7];
    l3 && (pauseTracking(), callWithAsyncErrorHandling(l3, n, 8, [e5.el, a7, e5, t4]), resetTracking());
  }
}
function provide(e5, t4) {
  if (cn2) {
    let n = cn2.provides;
    const r7 = cn2.parent && cn2.parent.provides;
    r7 === n && (n = cn2.provides = Object.create(r7)), n[e5] = t4;
  }
}
function inject(e5, t4, n = false) {
  const r7 = getCurrentInstance();
  if (r7 || qt2) {
    let o4 = qt2 ? qt2._context.provides : r7 ? null == r7.parent || r7.ce ? r7.vnode.appContext && r7.vnode.appContext.provides : r7.parent.provides : void 0;
    if (o4 && e5 in o4) return o4[e5];
    if (arguments.length > 1) return n && isFunction(t4) ? t4.call(r7 && r7.proxy) : t4;
  }
}
function hasInjectionContext() {
  return !(!getCurrentInstance() && !qt2);
}
function watchEffect(e5, t4) {
  return doWatch(e5, null, t4);
}
function watchSyncEffect(e5, t4) {
  return doWatch(e5, null, { flush: "sync" });
}
function watch(e5, t4, n) {
  return doWatch(e5, t4, n);
}
function doWatch(e5, t4, n = H) {
  const { immediate: r7, deep: o4, flush: s4, once: i3 } = n, a7 = D({}, n), l3 = t4 && r7 || !t4 && "post" !== s4;
  let c3;
  if (hn2) {
    if ("sync" === s4) {
      const e6 = useSSRContext();
      c3 = e6.__watcherHandles || (e6.__watcherHandles = []);
    } else if (!l3) {
      const watchStopHandle = /* @__PURE__ */ __name(() => {
      }, "watchStopHandle");
      return watchStopHandle.stop = NOOP, watchStopHandle.resume = NOOP, watchStopHandle.pause = NOOP, watchStopHandle;
    }
  }
  const u2 = cn2;
  a7.call = (e6, t5, n2) => callWithAsyncErrorHandling(e6, u2, t5, n2);
  let p4 = false;
  "post" === s4 ? a7.scheduler = (e6) => {
    Jt2(e6, u2 && u2.suspense);
  } : "sync" !== s4 && (p4 = true, a7.scheduler = (e6, t5) => {
    t5 ? e6() : queueJob(e6);
  }), a7.augmentJob = (e6) => {
    t4 && (e6.flags |= 4), p4 && (e6.flags |= 2, u2 && (e6.id = u2.uid, e6.i = u2));
  };
  const d3 = (function(e6, t5, n2 = H) {
    const { immediate: r8, deep: o5, once: s5, scheduler: i4, augmentJob: a8, call: l4 } = n2, reactiveGetter = /* @__PURE__ */ __name((e7) => o5 ? e7 : isShallow(e7) || false === o5 || 0 === o5 ? traverse(e7, 1) : traverse(e7), "reactiveGetter");
    let c4, u3, p5, d4, f3 = false, g4 = false;
    if (isRef(e6) ? (u3 = /* @__PURE__ */ __name(() => e6.value, "u"), f3 = isShallow(e6)) : isReactive(e6) ? (u3 = /* @__PURE__ */ __name(() => reactiveGetter(e6), "u"), f3 = true) : I(e6) ? (g4 = true, f3 = e6.some((e7) => isReactive(e7) || isShallow(e7)), u3 = /* @__PURE__ */ __name(() => e6.map((e7) => isRef(e7) ? e7.value : isReactive(e7) ? reactiveGetter(e7) : isFunction(e7) ? l4 ? l4(e7, 2) : e7() : void 0), "u")) : u3 = isFunction(e6) ? t5 ? l4 ? () => l4(e6, 2) : e6 : () => {
      if (p5) {
        pauseTracking();
        try {
          p5();
        } finally {
          resetTracking();
        }
      }
      const t6 = Qe2;
      Qe2 = c4;
      try {
        return l4 ? l4(e6, 3, [d4]) : e6(d4);
      } finally {
        Qe2 = t6;
      }
    } : NOOP, t5 && o5) {
      const e7 = u3, t6 = true === o5 ? 1 / 0 : o5;
      u3 = /* @__PURE__ */ __name(() => traverse(e7(), t6), "u");
    }
    const m4 = getCurrentScope(), watchHandle = /* @__PURE__ */ __name(() => {
      c4.stop(), m4 && m4.active && remove(m4.effects, c4);
    }, "watchHandle");
    if (s5 && t5) {
      const e7 = t5;
      t5 = /* @__PURE__ */ __name((...t6) => {
        e7(...t6), watchHandle();
      }, "t");
    }
    let y4 = g4 ? new Array(e6.length).fill(Ze2) : Ze2;
    const job = /* @__PURE__ */ __name((e7) => {
      if (1 & c4.flags && (c4.dirty || e7)) if (t5) {
        const e8 = c4.run();
        if (o5 || f3 || (g4 ? e8.some((e9, t6) => hasChanged(e9, y4[t6])) : hasChanged(e8, y4))) {
          p5 && p5();
          const n3 = Qe2;
          Qe2 = c4;
          try {
            const n4 = [e8, y4 === Ze2 ? void 0 : g4 && y4[0] === Ze2 ? [] : y4, d4];
            y4 = e8, l4 ? l4(t5, 3, n4) : t5(...n4);
          } finally {
            Qe2 = n3;
          }
        }
      } else c4.run();
    }, "job");
    return a8 && a8(job), c4 = new ReactiveEffect(u3), c4.scheduler = i4 ? () => i4(job, false) : job, d4 = /* @__PURE__ */ __name((e7) => onWatcherCleanup(e7, false, c4), "d"), p5 = c4.onStop = () => {
      const e7 = Xe2.get(c4);
      if (e7) {
        if (l4) l4(e7, 4);
        else for (const t6 of e7) t6();
        Xe2.delete(c4);
      }
    }, t5 ? r8 ? job(true) : y4 = c4.run() : i4 ? i4(job.bind(null, true), true) : c4.run(), watchHandle.pause = c4.pause.bind(c4), watchHandle.resume = c4.resume.bind(c4), watchHandle.stop = watchHandle, watchHandle;
  })(e5, t4, a7);
  return hn2 && (c3 ? c3.push(d3) : l3 && d3()), d3;
}
function instanceWatch(e5, t4, n) {
  const r7 = this.proxy, o4 = isString(e5) ? e5.includes(".") ? createPathGetter(r7, e5) : () => r7[e5] : e5.bind(r7, r7);
  let s4;
  isFunction(t4) ? s4 = t4 : (s4 = t4.handler, n = t4);
  const i3 = setCurrentInstance(this), a7 = doWatch(o4, s4.bind(r7), n);
  return i3(), a7;
}
function createPathGetter(e5, t4) {
  const n = t4.split(".");
  return () => {
    let t5 = e5;
    for (let e6 = 0; e6 < n.length && t5; e6++) t5 = t5[n[e6]];
    return t5;
  };
}
function moveTeleport(e5, t4, n, { o: { insert: r7 }, m: o4 }, s4 = 2) {
  0 === s4 && r7(e5.targetAnchor, t4, n);
  const { el: i3, anchor: a7, shapeFlag: l3, children: c3, props: u2 } = e5, p4 = 2 === s4;
  if (p4 && r7(i3, t4, n), (!p4 || isTeleportDisabled(u2)) && 16 & l3) for (let e6 = 0; e6 < c3.length; e6++) o4(c3[e6], t4, n, 2);
  p4 && r7(a7, t4, n);
}
function updateCssVars(e5, t4) {
  const n = e5.ctx;
  if (n && n.ut) {
    let r7, o4;
    for (t4 ? (r7 = e5.el, o4 = e5.anchor) : (r7 = e5.targetStart, o4 = e5.targetAnchor); r7 && r7 !== o4; ) 1 === r7.nodeType && r7.setAttribute("data-v-owner", n.uid), r7 = r7.nextSibling;
    n.ut();
  }
}
function prepareAnchor(e5, t4, n, r7, o4 = null) {
  const s4 = t4.targetStart = n(""), i3 = t4.targetAnchor = n("");
  return s4[ht2] = i3, e5 && (r7(s4, e5, o4), r7(i3, e5, o4)), i3;
}
function useTransitionState() {
  const e5 = { isMounted: false, isLeaving: false, isUnmounting: false, leavingVNodes: /* @__PURE__ */ new Map() };
  return Pt2(() => {
    e5.isMounted = true;
  }), $t2(() => {
    e5.isUnmounting = true;
  }), e5;
}
function findNonCommentChild(e5) {
  let t4 = e5[0];
  if (e5.length > 1) {
    for (const n of e5) if (n.type !== tn2) {
      t4 = n;
      break;
    }
  }
  return t4;
}
function getLeavingNodesForType(e5, t4) {
  const { leavingVNodes: n } = e5;
  let r7 = n.get(t4.type);
  return r7 || (r7 = /* @__PURE__ */ Object.create(null), n.set(t4.type, r7)), r7;
}
function resolveTransitionHooks(e5, t4, n, r7, o4) {
  const { appear: s4, mode: i3, persisted: a7 = false, onBeforeEnter: l3, onEnter: c3, onAfterEnter: u2, onEnterCancelled: p4, onBeforeLeave: d3, onLeave: f3, onAfterLeave: g4, onLeaveCancelled: m4, onBeforeAppear: y4, onAppear: v3, onAfterAppear: _3, onAppearCancelled: b4 } = t4, k3 = String(e5.key), C3 = getLeavingNodesForType(n, e5), callHook2 = /* @__PURE__ */ __name((e6, t5) => {
    e6 && callWithAsyncErrorHandling(e6, r7, 9, t5);
  }, "callHook"), callAsyncHook = /* @__PURE__ */ __name((e6, t5) => {
    const n2 = t5[1];
    callHook2(e6, t5), I(e6) ? e6.every((e7) => e7.length <= 1) && n2() : e6.length <= 1 && n2();
  }, "callAsyncHook"), S3 = { mode: i3, persisted: a7, beforeEnter(t5) {
    let r8 = l3;
    if (!n.isMounted) {
      if (!s4) return;
      r8 = y4 || l3;
    }
    t5[yt2] && t5[yt2](true);
    const o5 = C3[k3];
    o5 && isSameVNodeType(e5, o5) && o5.el[yt2] && o5.el[yt2](), callHook2(r8, [t5]);
  }, enter(t5) {
    if (C3[k3] === e5) return;
    let r8 = c3, o5 = u2, i4 = p4;
    if (!n.isMounted) {
      if (!s4) return;
      r8 = v3 || c3, o5 = _3 || u2, i4 = b4 || p4;
    }
    let a8 = false;
    t5[vt2] = (e6) => {
      a8 || (a8 = true, callHook2(e6 ? i4 : o5, [t5]), S3.delayedLeave && S3.delayedLeave(), t5[vt2] = void 0);
    };
    const l4 = t5[vt2].bind(null, false);
    r8 ? callAsyncHook(r8, [t5, l4]) : l4();
  }, leave(t5, r8) {
    const o5 = String(e5.key);
    if (t5[vt2] && t5[vt2](true), n.isUnmounting) return r8();
    callHook2(d3, [t5]);
    let s5 = false;
    t5[yt2] = (n2) => {
      s5 || (s5 = true, r8(), callHook2(n2 ? m4 : g4, [t5]), t5[yt2] = void 0, C3[o5] === e5 && delete C3[o5]);
    };
    const i4 = t5[yt2].bind(null, false);
    C3[o5] = e5, f3 ? callAsyncHook(f3, [t5, i4]) : i4();
  }, clone(e6) {
    const s5 = resolveTransitionHooks(e6, t4, n, r7, o4);
    return o4 && o4(s5), s5;
  } };
  return S3;
}
function emptyPlaceholder(e5) {
  if (isKeepAlive(e5)) return (e5 = cloneVNode(e5)).children = null, e5;
}
function getInnerChild$1(e5) {
  if (!isKeepAlive(e5)) return isTeleport(e5.type) && e5.children ? findNonCommentChild(e5.children) : e5;
  if (e5.component) return e5.component.subTree;
  const { shapeFlag: t4, children: n } = e5;
  if (n) {
    if (16 & t4) return n[0];
    if (32 & t4 && isFunction(n.default)) return n.default();
  }
}
function setTransitionHooks(e5, t4) {
  6 & e5.shapeFlag && e5.component ? (e5.transition = t4, setTransitionHooks(e5.component.subTree, t4)) : 128 & e5.shapeFlag ? (e5.ssContent.transition = t4.clone(e5.ssContent), e5.ssFallback.transition = t4.clone(e5.ssFallback)) : e5.transition = t4;
}
function getTransitionRawChildren(e5, t4 = false, n) {
  let r7 = [], o4 = 0;
  for (let s4 = 0; s4 < e5.length; s4++) {
    let i3 = e5[s4];
    const a7 = null == n ? i3.key : String(n) + String(null != i3.key ? i3.key : s4);
    i3.type === Qt2 ? (128 & i3.patchFlag && o4++, r7 = r7.concat(getTransitionRawChildren(i3.children, t4, a7))) : (t4 || i3.type !== tn2) && r7.push(null != a7 ? cloneVNode(i3, { key: a7 }) : i3);
  }
  if (o4 > 1) for (let e6 = 0; e6 < r7.length; e6++) r7[e6].patchFlag = -2;
  return r7;
}
function defineComponent(e5, t4) {
  return isFunction(e5) ? (() => D({ name: e5.name }, t4, { setup: e5 }))() : e5;
}
function markAsyncBoundary(e5) {
  e5.ids = [e5.ids[0] + e5.ids[2]++ + "-", 0, 0];
}
function isTemplateRefKey(e5, t4) {
  let n;
  return !(!(n = Object.getOwnPropertyDescriptor(e5, t4)) || n.configurable);
}
function setRef(e5, t4, n, r7, o4 = false) {
  if (I(e5)) return void e5.forEach((e6, s5) => setRef(e6, t4 && (I(t4) ? t4[s5] : t4), n, r7, o4));
  if (isAsyncWrapper(r7) && !o4) return void (512 & r7.shapeFlag && r7.type.__asyncResolved && r7.component.subTree.component && setRef(e5, t4, n, r7.component.subTree));
  const s4 = 4 & r7.shapeFlag ? getComponentPublicInstance(r7.component) : r7.el, i3 = o4 ? null : s4, { i: a7, r: l3 } = e5, c3 = t4 && t4.r, u2 = a7.refs === H ? a7.refs = {} : a7.refs, p4 = a7.setupState, d3 = toRaw(p4), f3 = p4 === H ? NO : (e6) => !isTemplateRefKey(u2, e6) && hasOwn(d3, e6), canSetRef = /* @__PURE__ */ __name((e6, t5) => !t5 || !isTemplateRefKey(u2, t5), "canSetRef");
  if (null != c3 && c3 !== l3) {
    if (invalidatePendingSetRef(t4), isString(c3)) u2[c3] = null, f3(c3) && (p4[c3] = null);
    else if (isRef(c3)) {
      const e6 = t4;
      canSetRef(0, e6.k) && (c3.value = null), e6.k && (u2[e6.k] = null);
    }
  }
  if (isFunction(l3)) callWithErrorHandling(l3, a7, 12, [i3, u2]);
  else {
    const t5 = isString(l3), r8 = isRef(l3);
    if (t5 || r8) {
      const doSet = /* @__PURE__ */ __name(() => {
        if (e5.f) {
          const n2 = t5 ? f3(l3) ? p4[l3] : u2[l3] : canSetRef() || !e5.k ? l3.value : u2[e5.k];
          if (o4) I(n2) && remove(n2, s4);
          else if (I(n2)) n2.includes(s4) || n2.push(s4);
          else if (t5) u2[l3] = [s4], f3(l3) && (p4[l3] = u2[l3]);
          else {
            const t6 = [s4];
            canSetRef(0, e5.k) && (l3.value = t6), e5.k && (u2[e5.k] = t6);
          }
        } else t5 ? (u2[l3] = i3, f3(l3) && (p4[l3] = i3)) : r8 && (canSetRef(0, e5.k) && (l3.value = i3), e5.k && (u2[e5.k] = i3));
      }, "doSet");
      if (i3) {
        const job = /* @__PURE__ */ __name(() => {
          doSet(), Ct2.delete(e5);
        }, "job");
        job.id = -1, Ct2.set(e5, job), Jt2(job, n);
      } else invalidatePendingSetRef(e5), doSet();
    }
  }
}
function invalidatePendingSetRef(e5) {
  const t4 = Ct2.get(e5);
  t4 && (t4.flags |= 8, Ct2.delete(e5));
}
function createHydrationFunctions(e5) {
  const { mt: t4, p: n, o: { patchProp: r7, createText: o4, nextSibling: s4, parentNode: i3, remove: a7, insert: l3, createComment: c3 } } = e5, hydrateNode = /* @__PURE__ */ __name((n2, r8, a8, c4, u2, p4 = false) => {
    p4 = p4 || !!r8.dynamicChildren;
    const d3 = isComment(n2) && "[" === n2.data, onMismatch = /* @__PURE__ */ __name(() => handleMismatch(n2, r8, a8, c4, u2, d3), "onMismatch"), { type: f3, ref: g4, shapeFlag: m4, patchFlag: y4 } = r8;
    let v3 = n2.nodeType;
    r8.el = n2, -2 === y4 && (p4 = false, r8.dynamicChildren = null);
    let _3 = null;
    switch (f3) {
      case en2:
        3 !== v3 ? "" === r8.children ? (l3(r8.el = o4(""), i3(n2), n2), _3 = n2) : _3 = onMismatch() : (n2.data !== r8.children && (logMismatchError(), n2.data = r8.children), _3 = s4(n2));
        break;
      case tn2:
        isTemplateNode2(n2) ? (_3 = s4(n2), replaceNode(r8.el = n2.content.firstChild, n2, a8)) : _3 = 8 !== v3 || d3 ? onMismatch() : s4(n2);
        break;
      case nn2:
        if (d3 && (v3 = (n2 = s4(n2)).nodeType), 1 === v3 || 3 === v3) {
          _3 = n2;
          const e6 = !r8.children.length;
          for (let t5 = 0; t5 < r8.staticCount; t5++) e6 && (r8.children += 1 === _3.nodeType ? _3.outerHTML : _3.data), t5 === r8.staticCount - 1 && (r8.anchor = _3), _3 = s4(_3);
          return d3 ? s4(_3) : _3;
        }
        onMismatch();
        break;
      case Qt2:
        _3 = d3 ? hydrateFragment(n2, r8, a8, c4, u2, p4) : onMismatch();
        break;
      default:
        if (1 & m4) _3 = 1 === v3 && r8.type.toLowerCase() === n2.tagName.toLowerCase() || isTemplateNode2(n2) ? hydrateElement(n2, r8, a8, c4, u2, p4) : onMismatch();
        else if (6 & m4) {
          r8.slotScopeIds = u2;
          const e6 = i3(n2);
          if (_3 = d3 ? locateClosingAnchor(n2) : isComment(n2) && "teleport start" === n2.data ? locateClosingAnchor(n2, n2.data, "teleport end") : s4(n2), t4(r8, e6, null, a8, c4, getContainerType(e6), p4), isAsyncWrapper(r8) && !r8.type.__asyncResolved) {
            let t5;
            d3 ? (t5 = createVNode(Qt2), t5.anchor = _3 ? _3.previousSibling : e6.lastChild) : t5 = 3 === n2.nodeType ? createTextVNode("") : createVNode("div"), t5.el = n2, r8.component.subTree = t5;
          }
        } else 64 & m4 ? _3 = 8 !== v3 ? onMismatch() : r8.type.hydrate(n2, r8, a8, c4, u2, p4, e5, hydrateChildren) : 128 & m4 && (_3 = r8.type.hydrate(n2, r8, a8, c4, getContainerType(i3(n2)), u2, p4, e5, hydrateNode));
    }
    return null != g4 && setRef(g4, null, c4, r8), _3;
  }, "hydrateNode"), hydrateElement = /* @__PURE__ */ __name((e6, t5, n2, o5, s5, i4) => {
    i4 = i4 || !!t5.dynamicChildren;
    const { type: l4, props: c4, patchFlag: u2, shapeFlag: p4, dirs: d3, transition: f3 } = t5, g4 = "input" === l4 || "option" === l4;
    if (g4 || -1 !== u2) {
      d3 && invokeDirectiveHook(t5, null, n2, "created");
      let l5, m4 = false;
      if (isTemplateNode2(e6)) {
        m4 = needTransition(null, f3) && n2 && n2.vnode.props && n2.vnode.props.appear;
        const r8 = e6.content.firstChild;
        if (m4) {
          const e7 = r8.getAttribute("class");
          e7 && (r8.$cls = e7), f3.beforeEnter(r8);
        }
        replaceNode(r8, e6, n2), t5.el = e6 = r8;
      }
      if (16 & p4 && (!c4 || !c4.innerHTML && !c4.textContent)) {
        let r8 = hydrateChildren(e6.firstChild, t5, e6, n2, o5, s5, i4);
        for (; r8; ) {
          isMismatchAllowed(e6, 1) || logMismatchError();
          const t6 = r8;
          r8 = r8.nextSibling, a7(t6);
        }
      } else if (8 & p4) {
        let n3 = t5.children;
        "\n" !== n3[0] || "PRE" !== e6.tagName && "TEXTAREA" !== e6.tagName || (n3 = n3.slice(1));
        const { textContent: r8 } = e6;
        r8 !== n3 && r8 !== n3.replace(/\r\n|\r/g, "\n") && (isMismatchAllowed(e6, 0) || logMismatchError(), e6.textContent = t5.children);
      }
      if (c4) {
        if (g4 || !i4 || 48 & u2) {
          const t6 = e6.tagName.includes("-");
          for (const o6 in c4) (g4 && (o6.endsWith("value") || "indeterminate" === o6) || isOn(o6) && !F(o6) || "." === o6[0] || t6 && !F(o6)) && r7(e6, o6, null, c4[o6], void 0, n2);
        } else if (c4.onClick) r7(e6, "onClick", null, c4.onClick, void 0, n2);
        else if (4 & u2 && isReactive(c4.style)) for (const e7 in c4.style) c4.style[e7];
      }
      (l5 = c4 && c4.onVnodeBeforeMount) && invokeVNodeHook(l5, n2, t5), d3 && invokeDirectiveHook(t5, null, n2, "beforeMount"), ((l5 = c4 && c4.onVnodeMounted) || d3 || m4) && queueEffectWithSuspense(() => {
        l5 && invokeVNodeHook(l5, n2, t5), m4 && f3.enter(e6), d3 && invokeDirectiveHook(t5, null, n2, "mounted");
      }, o5);
    }
    return e6.nextSibling;
  }, "hydrateElement"), hydrateChildren = /* @__PURE__ */ __name((e6, t5, r8, i4, a8, c4, u2) => {
    u2 = u2 || !!t5.dynamicChildren;
    const p4 = t5.children, d3 = p4.length;
    for (let t6 = 0; t6 < d3; t6++) {
      const f3 = u2 ? p4[t6] : p4[t6] = normalizeVNode$1(p4[t6]), g4 = f3.type === en2;
      e6 ? (g4 && !u2 && t6 + 1 < d3 && normalizeVNode$1(p4[t6 + 1]).type === en2 && (l3(o4(e6.data.slice(f3.children.length)), r8, s4(e6)), e6.data = f3.children), e6 = hydrateNode(e6, f3, i4, a8, c4, u2)) : g4 && !f3.children ? l3(f3.el = o4(""), r8) : (isMismatchAllowed(r8, 1) || logMismatchError(), n(null, f3, r8, null, i4, a8, getContainerType(r8), c4));
    }
    return e6;
  }, "hydrateChildren"), hydrateFragment = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, a8) => {
    const { slotScopeIds: u2 } = t5;
    u2 && (o5 = o5 ? o5.concat(u2) : u2);
    const p4 = i3(e6), d3 = hydrateChildren(s4(e6), t5, p4, n2, r8, o5, a8);
    return d3 && isComment(d3) && "]" === d3.data ? s4(t5.anchor = d3) : (logMismatchError(), l3(t5.anchor = c3("]"), p4, d3), d3);
  }, "hydrateFragment"), handleMismatch = /* @__PURE__ */ __name((e6, t5, r8, o5, l4, c4) => {
    if (isMismatchAllowed(e6.parentElement, 1) || logMismatchError(), t5.el = null, c4) {
      const t6 = locateClosingAnchor(e6);
      for (; ; ) {
        const n2 = s4(e6);
        if (!n2 || n2 === t6) break;
        a7(n2);
      }
    }
    const u2 = s4(e6), p4 = i3(e6);
    return a7(e6), n(null, t5, p4, u2, r8, o5, getContainerType(p4), l4), r8 && (r8.vnode.el = t5.el, updateHOCHostEl(r8, t5.el)), u2;
  }, "handleMismatch"), locateClosingAnchor = /* @__PURE__ */ __name((e6, t5 = "[", n2 = "]") => {
    let r8 = 0;
    for (; e6; ) if ((e6 = s4(e6)) && isComment(e6) && (e6.data === t5 && r8++, e6.data === n2)) {
      if (0 === r8) return s4(e6);
      r8--;
    }
    return e6;
  }, "locateClosingAnchor"), replaceNode = /* @__PURE__ */ __name((e6, t5, n2) => {
    const r8 = t5.parentNode;
    r8 && r8.replaceChild(e6, t5);
    let o5 = n2;
    for (; o5; ) o5.vnode.el === t5 && (o5.vnode.el = o5.subTree.el = e6), o5 = o5.parent;
  }, "replaceNode"), isTemplateNode2 = /* @__PURE__ */ __name((e6) => 1 === e6.nodeType && "TEMPLATE" === e6.tagName, "isTemplateNode");
  return [(e6, t5) => {
    if (!t5.hasChildNodes()) return n(null, e6, t5), flushPostFlushCbs(), void (t5._vnode = e6);
    hydrateNode(t5.firstChild, e6, null, null, null), flushPostFlushCbs(), t5._vnode = e6;
  }, hydrateNode];
}
function isMismatchAllowed(e5, t4) {
  if (0 === t4 || 1 === t4) for (; e5 && !e5.hasAttribute(Tt2); ) e5 = e5.parentElement;
  const n = e5 && e5.getAttribute(Tt2);
  if (null == n) return false;
  if ("" === n) return true;
  {
    const e6 = n.split(",");
    return !(0 !== t4 || !e6.includes("children")) || e6.includes(wt2[t4]);
  }
}
function createInnerComp(e5, t4) {
  const { ref: n, props: r7, children: o4, ce: s4 } = t4.vnode, i3 = createVNode(e5, r7, o4);
  return i3.ref = n, i3.ce = s4, delete t4.vnode.ce, i3;
}
function matches(e5, t4) {
  return I(e5) ? e5.some((e6) => matches(e6, t4)) : isString(e5) ? e5.split(",").includes(t4) : !!isRegExp(e5) && (e5.lastIndex = 0, e5.test(t4));
}
function onActivated(e5, t4) {
  registerKeepAliveHook(e5, "a", t4);
}
function onDeactivated(e5, t4) {
  registerKeepAliveHook(e5, "da", t4);
}
function registerKeepAliveHook(e5, t4, n = cn2) {
  const r7 = e5.__wdc || (e5.__wdc = () => {
    let t5 = n;
    for (; t5; ) {
      if (t5.isDeactivated) return;
      t5 = t5.parent;
    }
    return e5();
  });
  if (injectHook(t4, r7, n), n) {
    let e6 = n.parent;
    for (; e6 && e6.parent; ) isKeepAlive(e6.parent.vnode) && injectToKeepAliveRoot(r7, t4, n, e6), e6 = e6.parent;
  }
}
function injectToKeepAliveRoot(e5, t4, n, r7) {
  const o4 = injectHook(t4, e5, r7, true);
  Mt2(() => {
    remove(r7[t4], o4);
  }, n);
}
function resetShapeFlag(e5) {
  e5.shapeFlag &= -257, e5.shapeFlag &= -513;
}
function getInnerChild(e5) {
  return 128 & e5.shapeFlag ? e5.ssContent : e5;
}
function injectHook(e5, t4, n = cn2, r7 = false) {
  if (n) {
    const o4 = n[e5] || (n[e5] = []), s4 = t4.__weh || (t4.__weh = (...r8) => {
      pauseTracking();
      const o5 = setCurrentInstance(n), s5 = callWithAsyncErrorHandling(t4, n, e5, r8);
      return o5(), resetTracking(), s5;
    });
    return r7 ? o4.unshift(s4) : o4.push(s4), s4;
  }
}
function onErrorCaptured(e5, t4 = cn2) {
  injectHook("ec", e5, t4);
}
function resolveAsset(e5, t4, n = true, r7 = false) {
  const o4 = pt2 || cn2;
  if (o4) {
    const n2 = o4.type;
    if (e5 === Lt2) {
      const e6 = getComponentName(n2, false);
      if (e6 && (e6 === t4 || e6 === z(t4) || e6 === K(z(t4)))) return n2;
    }
    const s4 = resolve(o4[e5] || n2[e5], t4) || resolve(o4.appContext[e5], t4);
    return !s4 && r7 ? n2 : s4;
  }
}
function resolve(e5, t4) {
  return e5 && (e5[t4] || e5[z(t4)] || e5[K(z(t4))]);
}
function ensureValidVNode$1(e5) {
  return e5.some((e6) => !isVNode$2(e6) || e6.type !== tn2 && !(e6.type === Qt2 && !ensureValidVNode$1(e6.children))) ? e5 : null;
}
function getContext2(e5) {
  const t4 = getCurrentInstance();
  return t4.setupContext || (t4.setupContext = createSetupContext(t4));
}
function normalizePropsOrEmits(e5) {
  return I(e5) ? e5.reduce((e6, t4) => (e6[t4] = null, e6), {}) : e5;
}
function applyOptions(e5) {
  const t4 = resolveMergedOptions(e5), n = e5.proxy, r7 = e5.ctx;
  Ut2 = false, t4.beforeCreate && callHook$1(t4.beforeCreate, e5, "bc");
  const { data: o4, computed: s4, methods: i3, watch: a7, provide: l3, inject: c3, created: u2, beforeMount: p4, mounted: d3, beforeUpdate: f3, updated: g4, activated: m4, deactivated: y4, beforeDestroy: v3, beforeUnmount: _3, destroyed: b4, unmounted: k3, render: C3, renderTracked: S3, renderTriggered: T3, errorCaptured: w3, serverPrefetch: R3, expose: A3, inheritAttrs: E3, components: x4, directives: P3, filters: O3 } = t4;
  if (c3 && (function(e6, t5) {
    I(e6) && (e6 = normalizeInject(e6));
    for (const n2 in e6) {
      const r8 = e6[n2];
      let o5;
      o5 = isObject(r8) ? "default" in r8 ? inject(r8.from || n2, r8.default, true) : inject(r8.from || n2) : inject(r8), isRef(o5) ? Object.defineProperty(t5, n2, { enumerable: true, configurable: true, get: /* @__PURE__ */ __name(() => o5.value, "get"), set: /* @__PURE__ */ __name((e7) => o5.value = e7, "set") }) : t5[n2] = o5;
    }
  })(c3, r7, null), i3) for (const e6 in i3) {
    const t5 = i3[e6];
    isFunction(t5) && (r7[e6] = t5.bind(n));
  }
  if (o4) {
    const t5 = o4.call(n, n);
    isObject(t5) && (e5.data = reactive(t5));
  }
  if (Ut2 = true, s4) for (const e6 in s4) {
    const t5 = s4[e6], o5 = isFunction(t5) ? t5.bind(n, n) : isFunction(t5.get) ? t5.get.bind(n, n) : NOOP, i4 = !isFunction(t5) && isFunction(t5.set) ? t5.set.bind(n) : NOOP, a8 = computed({ get: o5, set: i4 });
    Object.defineProperty(r7, e6, { enumerable: true, configurable: true, get: /* @__PURE__ */ __name(() => a8.value, "get"), set: /* @__PURE__ */ __name((e7) => a8.value = e7, "set") });
  }
  if (a7) for (const e6 in a7) createWatcher(a7[e6], r7, n, e6);
  if (l3) {
    const e6 = isFunction(l3) ? l3.call(n) : l3;
    Reflect.ownKeys(e6).forEach((t5) => {
      provide(t5, e6[t5]);
    });
  }
  function registerLifecycleHook(e6, t5) {
    I(t5) ? t5.forEach((t6) => e6(t6.bind(n))) : t5 && e6(t5.bind(n));
  }
  __name(registerLifecycleHook, "registerLifecycleHook");
  if (u2 && callHook$1(u2, e5, "c"), registerLifecycleHook(xt2, p4), registerLifecycleHook(Pt2, d3), registerLifecycleHook(Ot2, f3), registerLifecycleHook(Nt2, g4), registerLifecycleHook(onActivated, m4), registerLifecycleHook(onDeactivated, y4), registerLifecycleHook(onErrorCaptured, w3), registerLifecycleHook(Dt2, S3), registerLifecycleHook(Vt2, T3), registerLifecycleHook($t2, _3), registerLifecycleHook(Mt2, k3), registerLifecycleHook(Ht2, R3), I(A3)) if (A3.length) {
    const t5 = e5.exposed || (e5.exposed = {});
    A3.forEach((e6) => {
      Object.defineProperty(t5, e6, { get: /* @__PURE__ */ __name(() => n[e6], "get"), set: /* @__PURE__ */ __name((t6) => n[e6] = t6, "set"), enumerable: true });
    });
  } else e5.exposed || (e5.exposed = {});
  C3 && e5.render === NOOP && (e5.render = C3), null != E3 && (e5.inheritAttrs = E3), x4 && (e5.components = x4), P3 && (e5.directives = P3), R3 && markAsyncBoundary(e5);
}
function callHook$1(e5, t4, n) {
  callWithAsyncErrorHandling(I(e5) ? e5.map((e6) => e6.bind(t4.proxy)) : e5.bind(t4.proxy), t4, n);
}
function createWatcher(e5, t4, n, r7) {
  let o4 = r7.includes(".") ? createPathGetter(n, r7) : () => n[r7];
  if (isString(e5)) {
    const n2 = t4[e5];
    isFunction(n2) && watch(o4, n2);
  } else if (isFunction(e5)) watch(o4, e5.bind(n));
  else if (isObject(e5)) if (I(e5)) e5.forEach((e6) => createWatcher(e6, t4, n, r7));
  else {
    const r8 = isFunction(e5.handler) ? e5.handler.bind(n) : t4[e5.handler];
    isFunction(r8) && watch(o4, r8, e5);
  }
}
function resolveMergedOptions(e5) {
  const t4 = e5.type, { mixins: n, extends: r7 } = t4, { mixins: o4, optionsCache: s4, config: { optionMergeStrategies: i3 } } = e5.appContext, a7 = s4.get(t4);
  let l3;
  return a7 ? l3 = a7 : o4.length || n || r7 ? (l3 = {}, o4.length && o4.forEach((e6) => mergeOptions(l3, e6, i3, true)), mergeOptions(l3, t4, i3)) : l3 = t4, isObject(t4) && s4.set(t4, l3), l3;
}
function mergeOptions(e5, t4, n, r7 = false) {
  const { mixins: o4, extends: s4 } = t4;
  s4 && mergeOptions(e5, s4, n, true), o4 && o4.forEach((t5) => mergeOptions(e5, t5, n, true));
  for (const o5 in t4) if (r7 && "expose" === o5) ;
  else {
    const r8 = zt2[o5] || n && n[o5];
    e5[o5] = r8 ? r8(e5[o5], t4[o5]) : t4[o5];
  }
  return e5;
}
function mergeDataFn(e5, t4) {
  return t4 ? e5 ? function() {
    return D(isFunction(e5) ? e5.call(this, this) : e5, isFunction(t4) ? t4.call(this, this) : t4);
  } : t4 : e5;
}
function normalizeInject(e5) {
  if (I(e5)) {
    const t4 = {};
    for (let n = 0; n < e5.length; n++) t4[e5[n]] = e5[n];
    return t4;
  }
  return e5;
}
function mergeAsArray2(e5, t4) {
  return e5 ? [...new Set([].concat(e5, t4))] : t4;
}
function mergeObjectOptions(e5, t4) {
  return e5 ? D(/* @__PURE__ */ Object.create(null), e5, t4) : t4;
}
function mergeEmitsOrPropsOptions(e5, t4) {
  return e5 ? I(e5) && I(t4) ? [.../* @__PURE__ */ new Set([...e5, ...t4])] : D(/* @__PURE__ */ Object.create(null), normalizePropsOrEmits(e5), normalizePropsOrEmits(null != t4 ? t4 : {})) : t4;
}
function createAppContext() {
  return { app: null, config: { isNativeTag: NO, performance: false, globalProperties: {}, optionMergeStrategies: {}, errorHandler: void 0, warnHandler: void 0, compilerOptions: {} }, mixins: [], components: {}, directives: {}, provides: /* @__PURE__ */ Object.create(null), optionsCache: /* @__PURE__ */ new WeakMap(), propsCache: /* @__PURE__ */ new WeakMap(), emitsCache: /* @__PURE__ */ new WeakMap() };
}
function createAppAPI(e5, t4) {
  return function(n, r7 = null) {
    isFunction(n) || (n = D({}, n)), null == r7 || isObject(r7) || (r7 = null);
    const o4 = createAppContext(), s4 = /* @__PURE__ */ new WeakSet(), i3 = [];
    let a7 = false;
    const l3 = o4.app = { _uid: Wt2++, _component: n, _props: r7, _container: null, _context: o4, _instance: null, version: mn2, get config() {
      return o4.config;
    }, set config(e6) {
    }, use: /* @__PURE__ */ __name((e6, ...t5) => (s4.has(e6) || (e6 && isFunction(e6.install) ? (s4.add(e6), e6.install(l3, ...t5)) : isFunction(e6) && (s4.add(e6), e6(l3, ...t5))), l3), "use"), mixin: /* @__PURE__ */ __name((e6) => (o4.mixins.includes(e6) || o4.mixins.push(e6), l3), "mixin"), component: /* @__PURE__ */ __name((e6, t5) => t5 ? (o4.components[e6] = t5, l3) : o4.components[e6], "component"), directive: /* @__PURE__ */ __name((e6, t5) => t5 ? (o4.directives[e6] = t5, l3) : o4.directives[e6], "directive"), mount(s5, i4, c3) {
      if (!a7) {
        const u2 = l3._ceVNode || createVNode(n, r7);
        return u2.appContext = o4, true === c3 ? c3 = "svg" : false === c3 && (c3 = void 0), i4 && t4 ? t4(u2, s5) : e5(u2, s5, c3), a7 = true, l3._container = s5, s5.__vue_app__ = l3, getComponentPublicInstance(u2.component);
      }
    }, onUnmount(e6) {
      i3.push(e6);
    }, unmount() {
      a7 && (callWithAsyncErrorHandling(i3, l3._instance, 16), e5(null, l3._container), delete l3._container.__vue_app__);
    }, provide: /* @__PURE__ */ __name((e6, t5) => (o4.provides[e6] = t5, l3), "provide"), runWithContext(e6) {
      const t5 = qt2;
      qt2 = l3;
      try {
        return e6();
      } finally {
        qt2 = t5;
      }
    } };
    return l3;
  };
}
function emit2(e5, t4, ...n) {
  if (e5.isUnmounted) return;
  const r7 = e5.vnode.props || H;
  let o4 = n;
  const s4 = t4.startsWith("update:"), i3 = s4 && getModelModifiers(r7, t4.slice(7));
  let a7;
  i3 && (i3.trim && (o4 = n.map((e6) => isString(e6) ? e6.trim() : e6)), i3.number && (o4 = n.map(looseToNumber)));
  let l3 = r7[a7 = G(t4)] || r7[a7 = G(z(t4))];
  !l3 && s4 && (l3 = r7[a7 = G(q2(t4))]), l3 && callWithAsyncErrorHandling(l3, e5, 6, o4);
  const c3 = r7[a7 + "Once"];
  if (c3) {
    if (e5.emitted) {
      if (e5.emitted[a7]) return;
    } else e5.emitted = {};
    e5.emitted[a7] = true, callWithAsyncErrorHandling(c3, e5, 6, o4);
  }
}
function normalizeEmitsOptions(e5, t4, n = false) {
  const r7 = n ? Kt2 : t4.emitsCache, o4 = r7.get(e5);
  if (void 0 !== o4) return o4;
  const s4 = e5.emits;
  let i3 = {}, a7 = false;
  if (!isFunction(e5)) {
    const extendEmits = /* @__PURE__ */ __name((e6) => {
      const n2 = normalizeEmitsOptions(e6, t4, true);
      n2 && (a7 = true, D(i3, n2));
    }, "extendEmits");
    !n && t4.mixins.length && t4.mixins.forEach(extendEmits), e5.extends && extendEmits(e5.extends), e5.mixins && e5.mixins.forEach(extendEmits);
  }
  return s4 || a7 ? (I(s4) ? s4.forEach((e6) => i3[e6] = null) : D(i3, s4), isObject(e5) && r7.set(e5, i3), i3) : (isObject(e5) && r7.set(e5, null), null);
}
function isEmitListener(e5, t4) {
  return !(!e5 || !isOn(t4)) && (t4 = t4.slice(2).replace(/Once$/, ""), hasOwn(e5, t4[0].toLowerCase() + t4.slice(1)) || hasOwn(e5, q2(t4)) || hasOwn(e5, t4));
}
function renderComponentRoot$1(e5) {
  const { type: t4, vnode: n, proxy: r7, withProxy: o4, propsOptions: [s4], slots: i3, attrs: a7, emit: l3, render: c3, renderCache: u2, props: p4, data: d3, setupState: f3, ctx: g4, inheritAttrs: m4 } = e5, y4 = setCurrentRenderingInstance$1(e5);
  let v3, _3;
  try {
    if (4 & n.shapeFlag) {
      const e6 = o4 || r7, t5 = e6;
      v3 = normalizeVNode$1(c3.call(t5, e6, u2, p4, f3, d3, g4)), _3 = a7;
    } else {
      const e6 = t4;
      0, v3 = normalizeVNode$1(e6.length > 1 ? e6(p4, { attrs: a7, slots: i3, emit: l3 }) : e6(p4, null)), _3 = t4.props ? a7 : getFunctionalFallthrough(a7);
    }
  } catch (t5) {
    rn2.length = 0, handleError(t5, e5, 1), v3 = createVNode(tn2);
  }
  let b4 = v3;
  if (_3 && false !== m4) {
    const e6 = Object.keys(_3), { shapeFlag: t5 } = b4;
    e6.length && 7 & t5 && (s4 && e6.some(isModelListener) && (_3 = filterModelListeners(_3, s4)), b4 = cloneVNode(b4, _3, false, true));
  }
  return n.dirs && (b4 = cloneVNode(b4, null, false, true), b4.dirs = b4.dirs ? b4.dirs.concat(n.dirs) : n.dirs), n.transition && setTransitionHooks(b4, n.transition), v3 = b4, setCurrentRenderingInstance$1(y4), v3;
}
function hasPropsChanged(e5, t4, n) {
  const r7 = Object.keys(t4);
  if (r7.length !== Object.keys(e5).length) return true;
  for (let o4 = 0; o4 < r7.length; o4++) {
    const s4 = r7[o4];
    if (hasPropValueChanged(t4, e5, s4) && !isEmitListener(n, s4)) return true;
  }
  return false;
}
function hasPropValueChanged(e5, t4, n) {
  const r7 = e5[n], o4 = t4[n];
  return "style" === n && isObject(r7) && isObject(o4) ? !looseEqual(r7, o4) : r7 !== o4;
}
function updateHOCHostEl({ vnode: e5, parent: t4 }, n) {
  for (; t4; ) {
    const r7 = t4.subTree;
    if (r7.suspense && r7.suspense.activeBranch === e5 && (r7.el = e5.el), r7 !== e5) break;
    (e5 = t4.vnode).el = n, t4 = t4.parent;
  }
}
function setFullProps(e5, t4, n, r7) {
  const [o4, s4] = e5.propsOptions;
  let i3, a7 = false;
  if (t4) for (let l3 in t4) {
    if (F(l3)) continue;
    const c3 = t4[l3];
    let u2;
    o4 && hasOwn(o4, u2 = z(l3)) ? s4 && s4.includes(u2) ? (i3 || (i3 = {}))[u2] = c3 : n[u2] = c3 : isEmitListener(e5.emitsOptions, l3) || l3 in r7 && c3 === r7[l3] || (r7[l3] = c3, a7 = true);
  }
  if (s4) {
    const t5 = toRaw(n), r8 = i3 || H;
    for (let i4 = 0; i4 < s4.length; i4++) {
      const a8 = s4[i4];
      n[a8] = resolvePropValue(o4, t5, a8, r8[a8], e5, !hasOwn(r8, a8));
    }
  }
  return a7;
}
function resolvePropValue(e5, t4, n, r7, o4, s4) {
  const i3 = e5[n];
  if (null != i3) {
    const e6 = hasOwn(i3, "default");
    if (e6 && void 0 === r7) {
      const e7 = i3.default;
      if (i3.type !== Function && !i3.skipFactory && isFunction(e7)) {
        const { propsDefaults: s5 } = o4;
        if (n in s5) r7 = s5[n];
        else {
          const i4 = setCurrentInstance(o4);
          r7 = s5[n] = e7.call(null, t4), i4();
        }
      } else r7 = e7;
      o4.ce && o4.ce._setProp(n, r7);
    }
    i3[0] && (s4 && !e6 ? r7 = false : !i3[1] || "" !== r7 && r7 !== q2(n) || (r7 = true));
  }
  return r7;
}
function normalizePropsOptions(e5, t4, n = false) {
  const r7 = n ? Yt2 : t4.propsCache, o4 = r7.get(e5);
  if (o4) return o4;
  const s4 = e5.props, i3 = {}, a7 = [];
  let l3 = false;
  if (!isFunction(e5)) {
    const extendProps = /* @__PURE__ */ __name((e6) => {
      l3 = true;
      const [n2, r8] = normalizePropsOptions(e6, t4, true);
      D(i3, n2), r8 && a7.push(...r8);
    }, "extendProps");
    !n && t4.mixins.length && t4.mixins.forEach(extendProps), e5.extends && extendProps(e5.extends), e5.mixins && e5.mixins.forEach(extendProps);
  }
  if (!s4 && !l3) return isObject(e5) && r7.set(e5, V), V;
  if (I(s4)) for (let e6 = 0; e6 < s4.length; e6++) {
    const t5 = z(s4[e6]);
    validatePropName(t5) && (i3[t5] = H);
  }
  else if (s4) for (const e6 in s4) {
    const t5 = z(e6);
    if (validatePropName(t5)) {
      const n2 = s4[e6], r8 = i3[t5] = I(n2) || isFunction(n2) ? { type: n2 } : D({}, n2), o5 = r8.type;
      let l4 = false, c4 = true;
      if (I(o5)) for (let e7 = 0; e7 < o5.length; ++e7) {
        const t6 = o5[e7], n3 = isFunction(t6) && t6.name;
        if ("Boolean" === n3) {
          l4 = true;
          break;
        }
        "String" === n3 && (c4 = false);
      }
      else l4 = isFunction(o5) && "Boolean" === o5.name;
      r8[0] = l4, r8[1] = c4, (l4 || hasOwn(r8, "default")) && a7.push(t5);
    }
  }
  const c3 = [i3, a7];
  return isObject(e5) && r7.set(e5, c3), c3;
}
function validatePropName(e5) {
  return "$" !== e5[0] && !F(e5);
}
function createRenderer(e5) {
  return baseCreateRenderer(e5);
}
function createHydrationRenderer(e5) {
  return baseCreateRenderer(e5, createHydrationFunctions);
}
function baseCreateRenderer(e5, t4) {
  getGlobalThis().__VUE__ = true;
  const { insert: n, remove: r7, patchProp: o4, createElement: s4, createText: i3, createComment: a7, setText: l3, setElementText: c3, parentNode: u2, nextSibling: p4, setScopeId: d3 = NOOP, insertStaticContent: f3 } = e5, patch = /* @__PURE__ */ __name((e6, t5, n2, r8 = null, o5 = null, s5 = null, i4 = void 0, a8 = null, l4 = !!t5.dynamicChildren) => {
    if (e6 === t5) return;
    e6 && !isSameVNodeType(e6, t5) && (r8 = getNextHostNode(e6), unmount(e6, o5, s5, true), e6 = null), -2 === t5.patchFlag && (l4 = false, t5.dynamicChildren = null);
    const { type: c4, ref: u3, shapeFlag: p5 } = t5;
    switch (c4) {
      case en2:
        processText(e6, t5, n2, r8);
        break;
      case tn2:
        processCommentNode(e6, t5, n2, r8);
        break;
      case nn2:
        null == e6 && mountStaticNode(t5, n2, r8, i4);
        break;
      case Qt2:
        processFragment(e6, t5, n2, r8, o5, s5, i4, a8, l4);
        break;
      default:
        1 & p5 ? processElement(e6, t5, n2, r8, o5, s5, i4, a8, l4) : 6 & p5 ? processComponent(e6, t5, n2, r8, o5, s5, i4, a8, l4) : (64 & p5 || 128 & p5) && c4.process(e6, t5, n2, r8, o5, s5, i4, a8, l4, m4);
    }
    null != u3 && o5 ? setRef(u3, e6 && e6.ref, s5, t5 || e6, !t5) : null == u3 && e6 && null != e6.ref && setRef(e6.ref, null, s5, e6, true);
  }, "patch"), processText = /* @__PURE__ */ __name((e6, t5, r8, o5) => {
    if (null == e6) n(t5.el = i3(t5.children), r8, o5);
    else {
      const n2 = t5.el = e6.el;
      t5.children !== e6.children && l3(n2, t5.children);
    }
  }, "processText"), processCommentNode = /* @__PURE__ */ __name((e6, t5, r8, o5) => {
    null == e6 ? n(t5.el = a7(t5.children || ""), r8, o5) : t5.el = e6.el;
  }, "processCommentNode"), mountStaticNode = /* @__PURE__ */ __name((e6, t5, n2, r8) => {
    [e6.el, e6.anchor] = f3(e6.children, t5, n2, r8, e6.el, e6.anchor);
  }, "mountStaticNode"), processElement = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4, a8, l4) => {
    if ("svg" === t5.type ? i4 = "svg" : "math" === t5.type && (i4 = "mathml"), null == e6) mountElement(t5, n2, r8, o5, s5, i4, a8, l4);
    else {
      const n3 = e6.el && e6.el._isVueCE ? e6.el : null;
      try {
        n3 && n3._beginPatch(), patchElement(e6, t5, o5, s5, i4, a8, l4);
      } finally {
        n3 && n3._endPatch();
      }
    }
  }, "processElement"), mountElement = /* @__PURE__ */ __name((e6, t5, r8, i4, a8, l4, u3, p5) => {
    let d4, f4;
    const { props: g5, shapeFlag: m5, transition: y5, dirs: v4 } = e6;
    if (d4 = e6.el = s4(e6.type, l4, g5 && g5.is, g5), 8 & m5 ? c3(d4, e6.children) : 16 & m5 && mountChildren(e6.children, d4, null, i4, a8, resolveChildrenNamespace(e6, l4), u3, p5), v4 && invokeDirectiveHook(e6, null, i4, "created"), setScopeId(d4, e6, e6.scopeId, u3, i4), g5) {
      for (const e7 in g5) "value" === e7 || F(e7) || o4(d4, e7, null, g5[e7], l4, i4);
      "value" in g5 && o4(d4, "value", null, g5.value, l4), (f4 = g5.onVnodeBeforeMount) && invokeVNodeHook(f4, i4, e6);
    }
    v4 && invokeDirectiveHook(e6, null, i4, "beforeMount");
    const _3 = needTransition(a8, y5);
    _3 && y5.beforeEnter(d4), n(d4, t5, r8), ((f4 = g5 && g5.onVnodeMounted) || _3 || v4) && Jt2(() => {
      f4 && invokeVNodeHook(f4, i4, e6), _3 && y5.enter(d4), v4 && invokeDirectiveHook(e6, null, i4, "mounted");
    }, a8);
  }, "mountElement"), setScopeId = /* @__PURE__ */ __name((e6, t5, n2, r8, o5) => {
    if (n2 && d3(e6, n2), r8) for (let t6 = 0; t6 < r8.length; t6++) d3(e6, r8[t6]);
    if (o5) {
      let n3 = o5.subTree;
      if (t5 === n3 || isSuspense(n3.type) && (n3.ssContent === t5 || n3.ssFallback === t5)) {
        const t6 = o5.vnode;
        setScopeId(e6, t6, t6.scopeId, t6.slotScopeIds, o5.parent);
      }
    }
  }, "setScopeId"), mountChildren = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4, a8, l4 = 0) => {
    for (let c4 = l4; c4 < e6.length; c4++) {
      const l5 = e6[c4] = a8 ? cloneIfMounted(e6[c4]) : normalizeVNode$1(e6[c4]);
      patch(null, l5, t5, n2, r8, o5, s5, i4, a8);
    }
  }, "mountChildren"), patchElement = /* @__PURE__ */ __name((e6, t5, n2, r8, s5, i4, a8) => {
    const l4 = t5.el = e6.el;
    let { patchFlag: u3, dynamicChildren: p5, dirs: d4 } = t5;
    u3 |= 16 & e6.patchFlag;
    const f4 = e6.props || H, g5 = t5.props || H;
    let m5;
    if (n2 && toggleRecurse(n2, false), (m5 = g5.onVnodeBeforeUpdate) && invokeVNodeHook(m5, n2, t5, e6), d4 && invokeDirectiveHook(t5, e6, n2, "beforeUpdate"), n2 && toggleRecurse(n2, true), (f4.innerHTML && null == g5.innerHTML || f4.textContent && null == g5.textContent) && c3(l4, ""), p5 ? patchBlockChildren(e6.dynamicChildren, p5, l4, n2, r8, resolveChildrenNamespace(t5, s5), i4) : a8 || patchChildren(e6, t5, l4, null, n2, r8, resolveChildrenNamespace(t5, s5), i4, false), u3 > 0) {
      if (16 & u3) patchProps(l4, f4, g5, n2, s5);
      else if (2 & u3 && f4.class !== g5.class && o4(l4, "class", null, g5.class, s5), 4 & u3 && o4(l4, "style", f4.style, g5.style, s5), 8 & u3) {
        const e7 = t5.dynamicProps;
        for (let t6 = 0; t6 < e7.length; t6++) {
          const r9 = e7[t6], i5 = f4[r9], a9 = g5[r9];
          a9 === i5 && "value" !== r9 || o4(l4, r9, i5, a9, s5, n2);
        }
      }
      1 & u3 && e6.children !== t5.children && c3(l4, t5.children);
    } else a8 || null != p5 || patchProps(l4, f4, g5, n2, s5);
    ((m5 = g5.onVnodeUpdated) || d4) && Jt2(() => {
      m5 && invokeVNodeHook(m5, n2, t5, e6), d4 && invokeDirectiveHook(t5, e6, n2, "updated");
    }, r8);
  }, "patchElement"), patchBlockChildren = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4) => {
    for (let a8 = 0; a8 < t5.length; a8++) {
      const l4 = e6[a8], c4 = t5[a8], p5 = l4.el && (l4.type === Qt2 || !isSameVNodeType(l4, c4) || 198 & l4.shapeFlag) ? u2(l4.el) : n2;
      patch(l4, c4, p5, null, r8, o5, s5, i4, true);
    }
  }, "patchBlockChildren"), patchProps = /* @__PURE__ */ __name((e6, t5, n2, r8, s5) => {
    if (t5 !== n2) {
      if (t5 !== H) for (const i4 in t5) F(i4) || i4 in n2 || o4(e6, i4, t5[i4], null, s5, r8);
      for (const i4 in n2) {
        if (F(i4)) continue;
        const a8 = n2[i4], l4 = t5[i4];
        a8 !== l4 && "value" !== i4 && o4(e6, i4, l4, a8, s5, r8);
      }
      "value" in n2 && o4(e6, "value", t5.value, n2.value, s5);
    }
  }, "patchProps"), processFragment = /* @__PURE__ */ __name((e6, t5, r8, o5, s5, a8, l4, c4, u3) => {
    const p5 = t5.el = e6 ? e6.el : i3(""), d4 = t5.anchor = e6 ? e6.anchor : i3("");
    let { patchFlag: f4, dynamicChildren: g5, slotScopeIds: m5 } = t5;
    m5 && (c4 = c4 ? c4.concat(m5) : m5), null == e6 ? (n(p5, r8, o5), n(d4, r8, o5), mountChildren(t5.children || [], r8, d4, s5, a8, l4, c4, u3)) : f4 > 0 && 64 & f4 && g5 && e6.dynamicChildren && e6.dynamicChildren.length === g5.length ? (patchBlockChildren(e6.dynamicChildren, g5, r8, s5, a8, l4, c4), (null != t5.key || s5 && t5 === s5.subTree) && traverseStaticChildren(e6, t5, true)) : patchChildren(e6, t5, r8, d4, s5, a8, l4, c4, u3);
  }, "processFragment"), processComponent = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4, a8, l4) => {
    t5.slotScopeIds = a8, null == e6 ? 512 & t5.shapeFlag ? o5.ctx.activate(t5, n2, r8, i4, l4) : mountComponent(t5, n2, r8, o5, s5, i4, l4) : updateComponent(e6, t5, l4);
  }, "processComponent"), mountComponent = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4) => {
    const a8 = e6.component = createComponentInstance$1(e6, r8, o5);
    if (isKeepAlive(e6) && (a8.ctx.renderer = m4), setupComponent$1(a8, false, i4), a8.asyncDep) {
      if (o5 && o5.registerDep(a8, setupRenderEffect, i4), !e6.el) {
        const r9 = a8.subTree = createVNode(tn2);
        processCommentNode(null, r9, t5, n2), e6.placeholder = r9.el;
      }
    } else setupRenderEffect(a8, e6, t5, n2, o5, s5, i4);
  }, "mountComponent"), updateComponent = /* @__PURE__ */ __name((e6, t5, n2) => {
    const r8 = t5.component = e6.component;
    if ((function(e7, t6, n3) {
      const { props: r9, children: o5, component: s5 } = e7, { props: i4, children: a8, patchFlag: l4 } = t6, c4 = s5.emitsOptions;
      if (t6.dirs || t6.transition) return true;
      if (!(n3 && l4 >= 0)) return !(!o5 && !a8 || a8 && a8.$stable) || r9 !== i4 && (r9 ? !i4 || hasPropsChanged(r9, i4, c4) : !!i4);
      if (1024 & l4) return true;
      if (16 & l4) return r9 ? hasPropsChanged(r9, i4, c4) : !!i4;
      if (8 & l4) {
        const e8 = t6.dynamicProps;
        for (let t7 = 0; t7 < e8.length; t7++) {
          const n4 = e8[t7];
          if (hasPropValueChanged(i4, r9, n4) && !isEmitListener(c4, n4)) return true;
        }
      }
      return false;
    })(e6, t5, n2)) {
      if (r8.asyncDep && !r8.asyncResolved) return void updateComponentPreRender(r8, t5, n2);
      r8.next = t5, r8.update();
    } else t5.el = e6.el, r8.vnode = t5;
  }, "updateComponent"), setupRenderEffect = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4) => {
    e6.scope.on();
    const a8 = e6.effect = new ReactiveEffect(() => {
      if (e6.isMounted) {
        let { next: t6, bu: n3, u: r9, parent: a9, vnode: c5 } = e6;
        {
          const n4 = locateNonHydratedAsyncRoot(e6);
          if (n4) return t6 && (t6.el = c5.el, updateComponentPreRender(e6, t6, i4)), void n4.asyncDep.then(() => {
            Jt2(() => {
              e6.isUnmounted || l4();
            }, o5);
          });
        }
        let p5, d4 = t6;
        toggleRecurse(e6, false), t6 ? (t6.el = c5.el, updateComponentPreRender(e6, t6, i4)) : t6 = c5, n3 && invokeArrayFns(n3), (p5 = t6.props && t6.props.onVnodeBeforeUpdate) && invokeVNodeHook(p5, a9, t6, c5), toggleRecurse(e6, true);
        const f4 = renderComponentRoot$1(e6), g5 = e6.subTree;
        e6.subTree = f4, patch(g5, f4, u2(g5.el), getNextHostNode(g5), e6, o5, s5), t6.el = f4.el, null === d4 && updateHOCHostEl(e6, f4.el), r9 && Jt2(r9, o5), (p5 = t6.props && t6.props.onVnodeUpdated) && Jt2(() => invokeVNodeHook(p5, a9, t6, c5), o5);
      } else {
        let i5;
        const { el: a9, props: l5 } = t5, { bm: c5, m: u3, parent: p5, root: d4, type: f4 } = e6, g5 = isAsyncWrapper(t5);
        if (toggleRecurse(e6, false), c5 && invokeArrayFns(c5), !g5 && (i5 = l5 && l5.onVnodeBeforeMount) && invokeVNodeHook(i5, p5, t5), toggleRecurse(e6, true), a9 && v3) {
          const hydrateSubTree = /* @__PURE__ */ __name(() => {
            e6.subTree = renderComponentRoot$1(e6), v3(a9, e6.subTree, e6, o5, null);
          }, "hydrateSubTree");
          g5 && f4.__asyncHydrate ? f4.__asyncHydrate(a9, e6, hydrateSubTree) : hydrateSubTree();
        } else {
          d4.ce && d4.ce._hasShadowRoot() && d4.ce._injectChildStyle(f4);
          const i6 = e6.subTree = renderComponentRoot$1(e6);
          patch(null, i6, n2, r8, e6, o5, s5), t5.el = i6.el;
        }
        if (u3 && Jt2(u3, o5), !g5 && (i5 = l5 && l5.onVnodeMounted)) {
          const e7 = t5;
          Jt2(() => invokeVNodeHook(i5, p5, e7), o5);
        }
        (256 & t5.shapeFlag || p5 && isAsyncWrapper(p5.vnode) && 256 & p5.vnode.shapeFlag) && e6.a && Jt2(e6.a, o5), e6.isMounted = true, t5 = n2 = r8 = null;
      }
    });
    e6.scope.off();
    const l4 = e6.update = a8.run.bind(a8), c4 = e6.job = a8.runIfDirty.bind(a8);
    c4.i = e6, c4.id = e6.uid, a8.scheduler = () => queueJob(c4), toggleRecurse(e6, true), l4();
  }, "setupRenderEffect"), updateComponentPreRender = /* @__PURE__ */ __name((e6, t5, n2) => {
    t5.component = e6;
    const r8 = e6.vnode.props;
    e6.vnode = t5, e6.next = null, (function(e7, t6, n3, r9) {
      const { props: o5, attrs: s5, vnode: { patchFlag: i4 } } = e7, a8 = toRaw(o5), [l4] = e7.propsOptions;
      let c4 = false;
      if (!(r9 || i4 > 0) || 16 & i4) {
        let r10;
        setFullProps(e7, t6, o5, s5) && (c4 = true);
        for (const s6 in a8) t6 && (hasOwn(t6, s6) || (r10 = q2(s6)) !== s6 && hasOwn(t6, r10)) || (l4 ? !n3 || void 0 === n3[s6] && void 0 === n3[r10] || (o5[s6] = resolvePropValue(l4, a8, s6, void 0, e7, true)) : delete o5[s6]);
        if (s5 !== a8) for (const e8 in s5) t6 && hasOwn(t6, e8) || (delete s5[e8], c4 = true);
      } else if (8 & i4) {
        const n4 = e7.vnode.dynamicProps;
        for (let r10 = 0; r10 < n4.length; r10++) {
          let i5 = n4[r10];
          if (isEmitListener(e7.emitsOptions, i5)) continue;
          const u3 = t6[i5];
          if (l4) if (hasOwn(s5, i5)) u3 !== s5[i5] && (s5[i5] = u3, c4 = true);
          else {
            const t7 = z(i5);
            o5[t7] = resolvePropValue(l4, a8, t7, u3, e7, false);
          }
          else u3 !== s5[i5] && (s5[i5] = u3, c4 = true);
        }
      }
      c4 && trigger(e7.attrs, "set", "");
    })(e6, t5.props, r8, n2), ((e7, t6, n3) => {
      const { vnode: r9, slots: o5 } = e7;
      let s5 = true, i4 = H;
      if (32 & r9.shapeFlag) {
        const e8 = t6._;
        e8 ? n3 && 1 === e8 ? s5 = false : assignSlots(o5, t6, n3) : (s5 = !t6.$stable, normalizeObjectSlots(t6, o5)), i4 = t6;
      } else t6 && (normalizeVNodeSlots(e7, t6), i4 = { default: 1 });
      if (s5) for (const e8 in o5) isInternalKey(e8) || null != i4[e8] || delete o5[e8];
    })(e6, t5.children, n2), pauseTracking(), flushPreFlushCbs(e6), resetTracking();
  }, "updateComponentPreRender"), patchChildren = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4, a8, l4 = false) => {
    const u3 = e6 && e6.children, p5 = e6 ? e6.shapeFlag : 0, d4 = t5.children, { patchFlag: f4, shapeFlag: g5 } = t5;
    if (f4 > 0) {
      if (128 & f4) return void patchKeyedChildren(u3, d4, n2, r8, o5, s5, i4, a8, l4);
      if (256 & f4) return void patchUnkeyedChildren(u3, d4, n2, r8, o5, s5, i4, a8, l4);
    }
    8 & g5 ? (16 & p5 && unmountChildren(u3, o5, s5), d4 !== u3 && c3(n2, d4)) : 16 & p5 ? 16 & g5 ? patchKeyedChildren(u3, d4, n2, r8, o5, s5, i4, a8, l4) : unmountChildren(u3, o5, s5, true) : (8 & p5 && c3(n2, ""), 16 & g5 && mountChildren(d4, n2, r8, o5, s5, i4, a8, l4));
  }, "patchChildren"), patchUnkeyedChildren = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4, a8, l4) => {
    t5 = t5 || V;
    const c4 = (e6 = e6 || V).length, u3 = t5.length, p5 = Math.min(c4, u3);
    let d4;
    for (d4 = 0; d4 < p5; d4++) {
      const r9 = t5[d4] = l4 ? cloneIfMounted(t5[d4]) : normalizeVNode$1(t5[d4]);
      patch(e6[d4], r9, n2, null, o5, s5, i4, a8, l4);
    }
    c4 > u3 ? unmountChildren(e6, o5, s5, true, false, p5) : mountChildren(t5, n2, r8, o5, s5, i4, a8, l4, p5);
  }, "patchUnkeyedChildren"), patchKeyedChildren = /* @__PURE__ */ __name((e6, t5, n2, r8, o5, s5, i4, a8, l4) => {
    let c4 = 0;
    const u3 = t5.length;
    let p5 = e6.length - 1, d4 = u3 - 1;
    for (; c4 <= p5 && c4 <= d4; ) {
      const r9 = e6[c4], u4 = t5[c4] = l4 ? cloneIfMounted(t5[c4]) : normalizeVNode$1(t5[c4]);
      if (!isSameVNodeType(r9, u4)) break;
      patch(r9, u4, n2, null, o5, s5, i4, a8, l4), c4++;
    }
    for (; c4 <= p5 && c4 <= d4; ) {
      const r9 = e6[p5], c5 = t5[d4] = l4 ? cloneIfMounted(t5[d4]) : normalizeVNode$1(t5[d4]);
      if (!isSameVNodeType(r9, c5)) break;
      patch(r9, c5, n2, null, o5, s5, i4, a8, l4), p5--, d4--;
    }
    if (c4 > p5) {
      if (c4 <= d4) {
        const e7 = d4 + 1, p6 = e7 < u3 ? t5[e7].el : r8;
        for (; c4 <= d4; ) patch(null, t5[c4] = l4 ? cloneIfMounted(t5[c4]) : normalizeVNode$1(t5[c4]), n2, p6, o5, s5, i4, a8, l4), c4++;
      }
    } else if (c4 > d4) for (; c4 <= p5; ) unmount(e6[c4], o5, s5, true), c4++;
    else {
      const f4 = c4, g5 = c4, m5 = /* @__PURE__ */ new Map();
      for (c4 = g5; c4 <= d4; c4++) {
        const e7 = t5[c4] = l4 ? cloneIfMounted(t5[c4]) : normalizeVNode$1(t5[c4]);
        null != e7.key && m5.set(e7.key, c4);
      }
      let y5, v4 = 0;
      const _3 = d4 - g5 + 1;
      let b4 = false, k3 = 0;
      const C3 = new Array(_3);
      for (c4 = 0; c4 < _3; c4++) C3[c4] = 0;
      for (c4 = f4; c4 <= p5; c4++) {
        const r9 = e6[c4];
        if (v4 >= _3) {
          unmount(r9, o5, s5, true);
          continue;
        }
        let u4;
        if (null != r9.key) u4 = m5.get(r9.key);
        else for (y5 = g5; y5 <= d4; y5++) if (0 === C3[y5 - g5] && isSameVNodeType(r9, t5[y5])) {
          u4 = y5;
          break;
        }
        void 0 === u4 ? unmount(r9, o5, s5, true) : (C3[u4 - g5] = c4 + 1, u4 >= k3 ? k3 = u4 : b4 = true, patch(r9, t5[u4], n2, null, o5, s5, i4, a8, l4), v4++);
      }
      const S3 = b4 ? (function(e7) {
        const t6 = e7.slice(), n3 = [0];
        let r9, o6, s6, i5, a9;
        const l5 = e7.length;
        for (r9 = 0; r9 < l5; r9++) {
          const l6 = e7[r9];
          if (0 !== l6) {
            if (o6 = n3[n3.length - 1], e7[o6] < l6) {
              t6[r9] = o6, n3.push(r9);
              continue;
            }
            for (s6 = 0, i5 = n3.length - 1; s6 < i5; ) a9 = s6 + i5 >> 1, e7[n3[a9]] < l6 ? s6 = a9 + 1 : i5 = a9;
            l6 < e7[n3[s6]] && (s6 > 0 && (t6[r9] = n3[s6 - 1]), n3[s6] = r9);
          }
        }
        s6 = n3.length, i5 = n3[s6 - 1];
        for (; s6-- > 0; ) n3[s6] = i5, i5 = t6[i5];
        return n3;
      })(C3) : V;
      for (y5 = S3.length - 1, c4 = _3 - 1; c4 >= 0; c4--) {
        const e7 = g5 + c4, p6 = t5[e7], d5 = t5[e7 + 1], f5 = e7 + 1 < u3 ? d5.el || resolveAsyncComponentPlaceholder(d5) : r8;
        0 === C3[c4] ? patch(null, p6, n2, f5, o5, s5, i4, a8, l4) : b4 && (y5 < 0 || c4 !== S3[y5] ? move(p6, n2, f5, 2) : y5--);
      }
    }
  }, "patchKeyedChildren"), move = /* @__PURE__ */ __name((e6, t5, o5, s5, i4 = null) => {
    const { el: a8, type: l4, transition: c4, children: u3, shapeFlag: d4 } = e6;
    if (6 & d4) return void move(e6.component.subTree, t5, o5, s5);
    if (128 & d4) return void e6.suspense.move(t5, o5, s5);
    if (64 & d4) return void l4.move(e6, t5, o5, m4);
    if (l4 === Qt2) {
      n(a8, t5, o5);
      for (let e7 = 0; e7 < u3.length; e7++) move(u3[e7], t5, o5, s5);
      return void n(e6.anchor, t5, o5);
    }
    if (l4 === nn2) return void (({ el: e7, anchor: t6 }, r8, o6) => {
      let s6;
      for (; e7 && e7 !== t6; ) s6 = p4(e7), n(e7, r8, o6), e7 = s6;
      n(t6, r8, o6);
    })(e6, t5, o5);
    if (2 !== s5 && 1 & d4 && c4) if (0 === s5) c4.beforeEnter(a8), n(a8, t5, o5), Jt2(() => c4.enter(a8), i4);
    else {
      const { leave: s6, delayLeave: i5, afterLeave: l5 } = c4, remove22 = /* @__PURE__ */ __name(() => {
        e6.ctx.isUnmounted ? r7(a8) : n(a8, t5, o5);
      }, "remove2"), performLeave = /* @__PURE__ */ __name(() => {
        a8._isLeaving && a8[yt2](true), s6(a8, () => {
          remove22(), l5 && l5();
        });
      }, "performLeave");
      i5 ? i5(a8, remove22, performLeave) : performLeave();
    }
    else n(a8, t5, o5);
  }, "move"), unmount = /* @__PURE__ */ __name((e6, t5, n2, r8 = false, o5 = false) => {
    const { type: s5, props: i4, ref: a8, children: l4, dynamicChildren: c4, shapeFlag: u3, patchFlag: p5, dirs: d4, cacheIndex: f4 } = e6;
    if (-2 === p5 && (o5 = false), null != a8 && (pauseTracking(), setRef(a8, null, n2, e6, true), resetTracking()), null != f4 && (t5.renderCache[f4] = void 0), 256 & u3) return void t5.ctx.deactivate(e6);
    const g5 = 1 & u3 && d4, y5 = !isAsyncWrapper(e6);
    let v4;
    if (y5 && (v4 = i4 && i4.onVnodeBeforeUnmount) && invokeVNodeHook(v4, t5, e6), 6 & u3) unmountComponent(e6.component, n2, r8);
    else {
      if (128 & u3) return void e6.suspense.unmount(n2, r8);
      g5 && invokeDirectiveHook(e6, null, t5, "beforeUnmount"), 64 & u3 ? e6.type.remove(e6, t5, n2, m4, r8) : c4 && !c4.hasOnce && (s5 !== Qt2 || p5 > 0 && 64 & p5) ? unmountChildren(c4, t5, n2, false, true) : (s5 === Qt2 && 384 & p5 || !o5 && 16 & u3) && unmountChildren(l4, t5, n2), r8 && remove2(e6);
    }
    (y5 && (v4 = i4 && i4.onVnodeUnmounted) || g5) && Jt2(() => {
      v4 && invokeVNodeHook(v4, t5, e6), g5 && invokeDirectiveHook(e6, null, t5, "unmounted");
    }, n2);
  }, "unmount"), remove2 = /* @__PURE__ */ __name((e6) => {
    const { type: t5, el: n2, anchor: o5, transition: s5 } = e6;
    if (t5 === Qt2) return void removeFragment(n2, o5);
    if (t5 === nn2) return void (({ el: e7, anchor: t6 }) => {
      let n3;
      for (; e7 && e7 !== t6; ) n3 = p4(e7), r7(e7), e7 = n3;
      r7(t6);
    })(e6);
    const performRemove = /* @__PURE__ */ __name(() => {
      r7(n2), s5 && !s5.persisted && s5.afterLeave && s5.afterLeave();
    }, "performRemove");
    if (1 & e6.shapeFlag && s5 && !s5.persisted) {
      const { leave: t6, delayLeave: r8 } = s5, performLeave = /* @__PURE__ */ __name(() => t6(n2, performRemove), "performLeave");
      r8 ? r8(e6.el, performRemove, performLeave) : performLeave();
    } else performRemove();
  }, "remove"), removeFragment = /* @__PURE__ */ __name((e6, t5) => {
    let n2;
    for (; e6 !== t5; ) n2 = p4(e6), r7(e6), e6 = n2;
    r7(t5);
  }, "removeFragment"), unmountComponent = /* @__PURE__ */ __name((e6, t5, n2) => {
    const { bum: r8, scope: o5, job: s5, subTree: i4, um: a8, m: l4, a: c4 } = e6;
    invalidateMount(l4), invalidateMount(c4), r8 && invokeArrayFns(r8), o5.stop(), s5 && (s5.flags |= 8, unmount(i4, e6, t5, n2)), a8 && Jt2(a8, t5), Jt2(() => {
      e6.isUnmounted = true;
    }, t5);
  }, "unmountComponent"), unmountChildren = /* @__PURE__ */ __name((e6, t5, n2, r8 = false, o5 = false, s5 = 0) => {
    for (let i4 = s5; i4 < e6.length; i4++) unmount(e6[i4], t5, n2, r8, o5);
  }, "unmountChildren"), getNextHostNode = /* @__PURE__ */ __name((e6) => {
    if (6 & e6.shapeFlag) return getNextHostNode(e6.component.subTree);
    if (128 & e6.shapeFlag) return e6.suspense.next();
    const t5 = p4(e6.anchor || e6.el), n2 = t5 && t5[ht2];
    return n2 ? p4(n2) : t5;
  }, "getNextHostNode");
  let g4 = false;
  const render2 = /* @__PURE__ */ __name((e6, t5, n2) => {
    let r8;
    null == e6 ? t5._vnode && (unmount(t5._vnode, null, null, true), r8 = t5._vnode.component) : patch(t5._vnode || null, e6, t5, null, null, null, n2), t5._vnode = e6, g4 || (g4 = true, flushPreFlushCbs(r8), flushPostFlushCbs(), g4 = false);
  }, "render"), m4 = { p: patch, um: unmount, m: move, r: remove2, mt: mountComponent, mc: mountChildren, pc: patchChildren, pbc: patchBlockChildren, n: getNextHostNode, o: e5 };
  let y4, v3;
  return t4 && ([y4, v3] = t4(m4)), { render: render2, hydrate: y4, createApp: createAppAPI(render2, y4) };
}
function resolveChildrenNamespace({ type: e5, props: t4 }, n) {
  return "svg" === n && "foreignObject" === e5 || "mathml" === n && "annotation-xml" === e5 && t4 && t4.encoding && t4.encoding.includes("html") ? void 0 : n;
}
function toggleRecurse({ effect: e5, job: t4 }, n) {
  n ? (e5.flags |= 32, t4.flags |= 4) : (e5.flags &= -33, t4.flags &= -5);
}
function needTransition(e5, t4) {
  return (!e5 || e5 && !e5.pendingBranch) && t4 && !t4.persisted;
}
function traverseStaticChildren(e5, t4, n = false) {
  const r7 = e5.children, o4 = t4.children;
  if (I(r7) && I(o4)) for (let e6 = 0; e6 < r7.length; e6++) {
    const t5 = r7[e6];
    let s4 = o4[e6];
    1 & s4.shapeFlag && !s4.dynamicChildren && ((s4.patchFlag <= 0 || 32 === s4.patchFlag) && (s4 = o4[e6] = cloneIfMounted(o4[e6]), s4.el = t5.el), n || -2 === s4.patchFlag || traverseStaticChildren(t5, s4)), s4.type === en2 && (-1 === s4.patchFlag && (s4 = o4[e6] = cloneIfMounted(s4)), s4.el = t5.el), s4.type !== tn2 || s4.el || (s4.el = t5.el);
  }
}
function locateNonHydratedAsyncRoot(e5) {
  const t4 = e5.subTree.component;
  if (t4) return t4.asyncDep && !t4.asyncResolved ? t4 : locateNonHydratedAsyncRoot(t4);
}
function invalidateMount(e5) {
  if (e5) for (let t4 = 0; t4 < e5.length; t4++) e5[t4].flags |= 8;
}
function resolveAsyncComponentPlaceholder(e5) {
  if (e5.placeholder) return e5.placeholder;
  const t4 = e5.component;
  return t4 ? resolveAsyncComponentPlaceholder(t4.subTree) : null;
}
function triggerEvent(e5, t4) {
  const n = e5.props && e5.props[t4];
  isFunction(n) && n();
}
function createSuspenseBoundary(e5, t4, n, r7, o4, s4, i3, a7, l3, c3, u2 = false) {
  const { p: p4, m: d3, um: f3, n: g4, o: { parentNode: m4, remove: y4 } } = c3;
  let v3;
  const _3 = (function(e6) {
    const t5 = e6.props && e6.props.suspensible;
    return null != t5 && false !== t5;
  })(e5);
  _3 && t4 && t4.pendingBranch && (v3 = t4.pendingId, t4.deps++);
  const b4 = e5.props ? toNumber(e5.props.timeout) : void 0, k3 = s4, C3 = { vnode: e5, parent: t4, parentComponent: n, namespace: i3, container: r7, hiddenContainer: o4, deps: 0, pendingId: Zt2++, timeout: "number" == typeof b4 ? b4 : -1, activeBranch: null, pendingBranch: null, isInFallback: !u2, isHydrating: u2, isUnmounted: false, effects: [], resolve(e6 = false, n2 = false) {
    const { vnode: r8, activeBranch: o5, pendingBranch: i4, pendingId: a8, effects: l4, parentComponent: c4, container: u3, isInFallback: p5 } = C3;
    let y5 = false;
    C3.isHydrating ? C3.isHydrating = false : e6 || (y5 = o5 && i4.transition && "out-in" === i4.transition.mode, y5 && (o5.transition.afterLeave = () => {
      a8 === C3.pendingId && (d3(i4, u3, s4 === k3 ? g4(o5) : s4, 0), queuePostFlushCb(l4), p5 && r8.ssFallback && (r8.ssFallback.el = null));
    }), o5 && (m4(o5.el) === u3 && (s4 = g4(o5)), f3(o5, c4, C3, true), !y5 && p5 && r8.ssFallback && Jt2(() => r8.ssFallback.el = null, C3)), y5 || d3(i4, u3, s4, 0)), setActiveBranch(C3, i4), C3.pendingBranch = null, C3.isInFallback = false;
    let b5 = C3.parent, S3 = false;
    for (; b5; ) {
      if (b5.pendingBranch) {
        b5.effects.push(...l4), S3 = true;
        break;
      }
      b5 = b5.parent;
    }
    S3 || y5 || queuePostFlushCb(l4), C3.effects = [], _3 && t4 && t4.pendingBranch && v3 === t4.pendingId && (t4.deps--, 0 !== t4.deps || n2 || t4.resolve()), triggerEvent(r8, "onResolve");
  }, fallback(e6) {
    if (!C3.pendingBranch) return;
    const { vnode: t5, activeBranch: n2, parentComponent: r8, container: o5, namespace: s5 } = C3;
    triggerEvent(t5, "onFallback");
    const i4 = g4(n2), mountFallback = /* @__PURE__ */ __name(() => {
      C3.isInFallback && (p4(null, e6, o5, i4, r8, null, s5, a7, l3), setActiveBranch(C3, e6));
    }, "mountFallback"), c4 = e6.transition && "out-in" === e6.transition.mode;
    c4 && (n2.transition.afterLeave = mountFallback), C3.isInFallback = true, f3(n2, r8, null, true), c4 || mountFallback();
  }, move(e6, t5, n2) {
    C3.activeBranch && d3(C3.activeBranch, e6, t5, n2), C3.container = e6;
  }, next: /* @__PURE__ */ __name(() => C3.activeBranch && g4(C3.activeBranch), "next"), registerDep(e6, t5, n2) {
    const r8 = !!C3.pendingBranch;
    r8 && C3.deps++;
    const o5 = e6.vnode.el;
    e6.asyncDep.catch((t6) => {
      handleError(t6, e6, 0);
    }).then((s5) => {
      if (e6.isUnmounted || C3.isUnmounted || C3.pendingId !== e6.suspenseId) return;
      e6.asyncResolved = true;
      const { vnode: a8 } = e6;
      handleSetupResult(e6, s5, false), o5 && (a8.el = o5);
      const l4 = !o5 && e6.subTree.el;
      t5(e6, a8, m4(o5 || e6.subTree.el), o5 ? null : g4(e6.subTree), C3, i3, n2), l4 && (a8.placeholder = null, y4(l4)), updateHOCHostEl(e6, a8.el), r8 && 0 === --C3.deps && C3.resolve();
    });
  }, unmount(e6, t5) {
    C3.isUnmounted = true, C3.activeBranch && f3(C3.activeBranch, n, e6, t5), C3.pendingBranch && f3(C3.pendingBranch, n, e6, t5);
  } };
  return C3;
}
function normalizeSuspenseSlot(e5) {
  let t4;
  if (isFunction(e5)) {
    const n = sn2 && e5._c;
    n && (e5._d = false, openBlock()), e5 = e5(), n && (e5._d = true, t4 = on3, closeBlock());
  }
  if (I(e5)) {
    const t5 = (function(e6) {
      let t6;
      for (let n = 0; n < e6.length; n++) {
        const r7 = e6[n];
        if (!isVNode$2(r7)) return;
        if (r7.type !== tn2 || "v-if" === r7.children) {
          if (t6) return;
          t6 = r7;
        }
      }
      return t6;
    })(e5);
    e5 = t5;
  }
  return e5 = normalizeVNode$1(e5), t4 && !e5.dynamicChildren && (e5.dynamicChildren = t4.filter((t5) => t5 !== e5)), e5;
}
function queueEffectWithSuspense(e5, t4) {
  t4 && t4.pendingBranch ? I(e5) ? t4.effects.push(...e5) : t4.effects.push(e5) : queuePostFlushCb(e5);
}
function setActiveBranch(e5, t4) {
  e5.activeBranch = t4;
  const { vnode: n, parentComponent: r7 } = e5;
  let o4 = t4.el;
  for (; !o4 && t4.component; ) o4 = (t4 = t4.component.subTree).el;
  n.el = o4, r7 && r7.subTree === n && (r7.vnode.el = o4, updateHOCHostEl(r7, o4));
}
function openBlock(e5 = false) {
  rn2.push(on3 = e5 ? null : []);
}
function closeBlock() {
  rn2.pop(), on3 = rn2[rn2.length - 1] || null;
}
function setBlockTracking(e5, t4 = false) {
  sn2 += e5, e5 < 0 && on3 && t4 && (on3.hasOnce = true);
}
function setupBlock(e5) {
  return e5.dynamicChildren = sn2 > 0 ? on3 || V : null, closeBlock(), sn2 > 0 && on3 && on3.push(e5), e5;
}
function createBlock(e5, t4, n, r7, o4) {
  return setupBlock(createVNode(e5, t4, n, r7, o4, true));
}
function isVNode$2(e5) {
  return !!e5 && true === e5.__v_isVNode;
}
function isSameVNodeType(e5, t4) {
  return e5.type === t4.type && e5.key === t4.key;
}
function createBaseVNode(e5, t4 = null, n = null, r7 = 0, o4 = null, s4 = e5 === Qt2 ? 0 : 1, i3 = false, a7 = false) {
  const l3 = { __v_isVNode: true, __v_skip: true, type: e5, props: t4, key: t4 && normalizeKey(t4), ref: t4 && normalizeRef(t4), scopeId: dt2, slotScopeIds: null, children: n, component: null, suspense: null, ssContent: null, ssFallback: null, dirs: null, transition: null, el: null, anchor: null, target: null, targetStart: null, targetAnchor: null, staticCount: 0, shapeFlag: s4, patchFlag: r7, dynamicProps: o4, dynamicChildren: null, appContext: null, ctx: pt2 };
  return a7 ? (normalizeChildren(l3, n), 128 & s4 && e5.normalize(l3)) : n && (l3.shapeFlag |= isString(n) ? 8 : 16), sn2 > 0 && !i3 && on3 && (l3.patchFlag > 0 || 6 & s4) && 32 !== l3.patchFlag && on3.push(l3), l3;
}
function guardReactiveProps(e5) {
  return e5 ? isProxy(e5) || isInternalObject(e5) ? D({}, e5) : e5 : null;
}
function cloneVNode(e5, t4, n = false, r7 = false) {
  const { props: o4, ref: s4, patchFlag: i3, children: a7, transition: l3 } = e5, c3 = t4 ? mergeProps(o4 || {}, t4) : o4, u2 = { __v_isVNode: true, __v_skip: true, type: e5.type, props: c3, key: c3 && normalizeKey(c3), ref: t4 && t4.ref ? n && s4 ? I(s4) ? s4.concat(normalizeRef(t4)) : [s4, normalizeRef(t4)] : normalizeRef(t4) : s4, scopeId: e5.scopeId, slotScopeIds: e5.slotScopeIds, children: a7, target: e5.target, targetStart: e5.targetStart, targetAnchor: e5.targetAnchor, staticCount: e5.staticCount, shapeFlag: e5.shapeFlag, patchFlag: t4 && e5.type !== Qt2 ? -1 === i3 ? 16 : 16 | i3 : i3, dynamicProps: e5.dynamicProps, dynamicChildren: e5.dynamicChildren, appContext: e5.appContext, dirs: e5.dirs, transition: l3, component: e5.component, suspense: e5.suspense, ssContent: e5.ssContent && cloneVNode(e5.ssContent), ssFallback: e5.ssFallback && cloneVNode(e5.ssFallback), placeholder: e5.placeholder, el: e5.el, anchor: e5.anchor, ctx: e5.ctx, ce: e5.ce };
  return l3 && r7 && setTransitionHooks(u2, l3.clone(u2)), u2;
}
function createTextVNode(e5 = " ", t4 = 0) {
  return createVNode(en2, null, e5, t4);
}
function normalizeVNode$1(e5) {
  return null == e5 || "boolean" == typeof e5 ? createVNode(tn2) : I(e5) ? createVNode(Qt2, null, e5.slice()) : isVNode$2(e5) ? cloneIfMounted(e5) : createVNode(en2, null, String(e5));
}
function cloneIfMounted(e5) {
  return null === e5.el && -1 !== e5.patchFlag || e5.memo ? e5 : cloneVNode(e5);
}
function normalizeChildren(e5, t4) {
  let n = 0;
  const { shapeFlag: r7 } = e5;
  if (null == t4) t4 = null;
  else if (I(t4)) n = 16;
  else if ("object" == typeof t4) {
    if (65 & r7) {
      const n2 = t4.default;
      return void (n2 && (n2._c && (n2._d = false), normalizeChildren(e5, n2()), n2._c && (n2._d = true)));
    }
    {
      n = 32;
      const r8 = t4._;
      r8 || isInternalObject(t4) ? 3 === r8 && pt2 && (1 === pt2.slots._ ? t4._ = 1 : (t4._ = 2, e5.patchFlag |= 1024)) : t4._ctx = pt2;
    }
  } else isFunction(t4) ? (t4 = { default: t4, _ctx: pt2 }, n = 32) : (t4 = String(t4), 64 & r7 ? (n = 16, t4 = [createTextVNode(t4)]) : n = 8);
  e5.children = t4, e5.shapeFlag |= n;
}
function mergeProps(...e5) {
  const t4 = {};
  for (let n = 0; n < e5.length; n++) {
    const r7 = e5[n];
    for (const e6 in r7) if ("class" === e6) t4.class !== r7.class && (t4.class = normalizeClass([t4.class, r7.class]));
    else if ("style" === e6) t4.style = normalizeStyle([t4.style, r7.style]);
    else if (isOn(e6)) {
      const n2 = t4[e6], o4 = r7[e6];
      !o4 || n2 === o4 || I(n2) && n2.includes(o4) || (t4[e6] = n2 ? [].concat(n2, o4) : o4);
    } else "" !== e6 && (t4[e6] = r7[e6]);
  }
  return t4;
}
function invokeVNodeHook(e5, t4, n, r7 = null) {
  callWithAsyncErrorHandling(e5, t4, 7, [n, r7]);
}
function createComponentInstance$1(e5, t4, n) {
  const r7 = e5.type, o4 = (t4 ? t4.appContext : e5.appContext) || an2, s4 = { uid: ln2++, vnode: e5, type: r7, parent: t4, appContext: o4, root: null, next: null, subTree: null, effect: null, update: null, job: null, scope: new EffectScope(true), render: null, proxy: null, exposed: null, exposeProxy: null, withProxy: null, provides: t4 ? t4.provides : Object.create(o4.provides), ids: t4 ? t4.ids : ["", 0, 0], accessCache: null, renderCache: [], components: null, directives: null, propsOptions: normalizePropsOptions(r7, o4), emitsOptions: normalizeEmitsOptions(r7, o4), emit: null, emitted: null, propsDefaults: H, inheritAttrs: r7.inheritAttrs, ctx: H, data: H, props: H, attrs: H, slots: H, refs: H, setupState: H, setupContext: null, suspense: n, suspenseId: n ? n.pendingId : 0, asyncDep: null, asyncResolved: false, isMounted: false, isUnmounted: false, isDeactivated: false, bc: null, c: null, bm: null, m: null, bu: null, u: null, um: null, bum: null, da: null, a: null, rtg: null, rtc: null, ec: null, sp: null };
  return s4.ctx = { _: s4 }, s4.root = t4 ? t4.root : s4, s4.emit = emit2.bind(null, s4), e5.ce && e5.ce(s4), s4;
}
function isStatefulComponent(e5) {
  return 4 & e5.vnode.shapeFlag;
}
function setupComponent$1(e5, t4 = false, n = false) {
  t4 && pn2(t4);
  const { props: r7, children: o4 } = e5.vnode, s4 = isStatefulComponent(e5);
  !(function(e6, t5, n2, r8 = false) {
    const o5 = {}, s5 = createInternalObject();
    e6.propsDefaults = /* @__PURE__ */ Object.create(null), setFullProps(e6, t5, o5, s5);
    for (const t6 in e6.propsOptions[0]) t6 in o5 || (o5[t6] = void 0);
    n2 ? e6.props = r8 ? o5 : shallowReactive(o5) : e6.type.props ? e6.props = o5 : e6.props = s5, e6.attrs = s5;
  })(e5, r7, s4, t4), ((e6, t5, n2) => {
    const r8 = e6.slots = createInternalObject();
    if (32 & e6.vnode.shapeFlag) {
      const e7 = t5._;
      e7 ? (assignSlots(r8, t5, n2), n2 && def(r8, "_", e7, true)) : normalizeObjectSlots(t5, r8);
    } else t5 && normalizeVNodeSlots(e6, t5);
  })(e5, o4, n || t4);
  const i3 = s4 ? (function(e6, t5) {
    const n2 = e6.type;
    e6.accessCache = /* @__PURE__ */ Object.create(null), e6.proxy = new Proxy(e6.ctx, Ft2);
    const { setup: r8 } = n2;
    if (r8) {
      pauseTracking();
      const n3 = e6.setupContext = r8.length > 1 ? createSetupContext(e6) : null, o5 = setCurrentInstance(e6), s5 = callWithErrorHandling(r8, e6, 0, [e6.props, n3]), i4 = isPromise(s5);
      if (resetTracking(), o5(), !i4 && !e6.sp || isAsyncWrapper(e6) || markAsyncBoundary(e6), i4) {
        if (s5.then(unsetCurrentInstance, unsetCurrentInstance), t5) return s5.then((n4) => {
          handleSetupResult(e6, n4, t5);
        }).catch((t6) => {
          handleError(t6, e6, 0);
        });
        e6.asyncDep = s5;
      } else handleSetupResult(e6, s5, t5);
    } else finishComponentSetup(e6, t5);
  })(e5, t4) : void 0;
  return t4 && pn2(false), i3;
}
function handleSetupResult(e5, t4, n) {
  isFunction(t4) ? e5.type.__ssrInlineRender ? e5.ssrRender = t4 : e5.render = t4 : isObject(t4) && (e5.setupState = proxyRefs(t4)), finishComponentSetup(e5, n);
}
function finishComponentSetup(e5, t4, n) {
  const r7 = e5.type;
  if (!e5.render) {
    if (!t4 && dn2 && !r7.render) {
      const t5 = r7.template || resolveMergedOptions(e5).template;
      if (t5) {
        const { isCustomElement: n2, compilerOptions: o4 } = e5.appContext.config, { delimiters: s4, compilerOptions: i3 } = r7, a7 = D(D({ isCustomElement: n2, delimiters: s4 }, o4), i3);
        r7.render = dn2(t5, a7);
      }
    }
    e5.render = r7.render || NOOP, fn && fn(e5);
  }
  {
    const t5 = setCurrentInstance(e5);
    pauseTracking();
    try {
      applyOptions(e5);
    } finally {
      resetTracking(), t5();
    }
  }
}
function createSetupContext(e5) {
  const expose = /* @__PURE__ */ __name((t4) => {
    e5.exposed = t4 || {};
  }, "expose");
  return { attrs: new Proxy(e5.attrs, gn2), slots: e5.slots, emit: e5.emit, expose };
}
function getComponentPublicInstance(e5) {
  return e5.exposed ? e5.exposeProxy || (e5.exposeProxy = new Proxy(proxyRefs(markRaw(e5.exposed)), { get: /* @__PURE__ */ __name((t4, n) => n in t4 ? t4[n] : n in jt2 ? jt2[n](e5) : void 0, "get"), has: /* @__PURE__ */ __name((e6, t4) => t4 in e6 || t4 in jt2, "has") })) : e5.proxy;
}
function getComponentName(e5, t4 = true) {
  return isFunction(e5) ? e5.displayName || e5.name : e5.name || t4 && e5.__name;
}
function h(e5, t4, n) {
  try {
    setBlockTracking(-1);
    const r7 = arguments.length;
    return 2 === r7 ? isObject(t4) && !I(t4) ? isVNode$2(t4) ? createVNode(e5, null, [t4]) : createVNode(e5, t4) : createVNode(e5, null, t4) : (r7 > 3 ? n = Array.prototype.slice.call(arguments, 2) : 3 === r7 && isVNode$2(n) && (n = [n]), createVNode(e5, t4, n));
  } finally {
    setBlockTracking(1);
  }
}
function isMemoSame(e5, t4) {
  const n = e5.memo;
  if (n.length != t4.length) return false;
  for (let e6 = 0; e6 < n.length; e6++) if (hasChanged(n[e6], t4[e6])) return false;
  return sn2 > 0 && on3 && on3.push(e5), true;
}
function resolveTransitionProps(e5) {
  const t4 = {};
  for (const n2 in e5) n2 in An || (t4[n2] = e5[n2]);
  if (false === e5.css) return t4;
  const { name: n = "v", type: r7, duration: o4, enterFromClass: s4 = `${n}-enter-from`, enterActiveClass: i3 = `${n}-enter-active`, enterToClass: a7 = `${n}-enter-to`, appearFromClass: l3 = s4, appearActiveClass: c3 = i3, appearToClass: u2 = a7, leaveFromClass: p4 = `${n}-leave-from`, leaveActiveClass: d3 = `${n}-leave-active`, leaveToClass: f3 = `${n}-leave-to` } = e5, g4 = (function(e6) {
    if (null == e6) return null;
    if (isObject(e6)) return [NumberOf(e6.enter), NumberOf(e6.leave)];
    {
      const t5 = NumberOf(e6);
      return [t5, t5];
    }
  })(o4), m4 = g4 && g4[0], y4 = g4 && g4[1], { onBeforeEnter: v3, onEnter: _3, onEnterCancelled: b4, onLeave: k3, onLeaveCancelled: C3, onBeforeAppear: S3 = v3, onAppear: T3 = _3, onAppearCancelled: w3 = b4 } = t4, finishEnter = /* @__PURE__ */ __name((e6, t5, n2, r8) => {
    e6._enterCancelled = r8, removeTransitionClass(e6, t5 ? u2 : a7), removeTransitionClass(e6, t5 ? c3 : i3), n2 && n2();
  }, "finishEnter"), finishLeave = /* @__PURE__ */ __name((e6, t5) => {
    e6._isLeaving = false, removeTransitionClass(e6, p4), removeTransitionClass(e6, f3), removeTransitionClass(e6, d3), t5 && t5();
  }, "finishLeave"), makeEnterHook = /* @__PURE__ */ __name((e6) => (t5, n2) => {
    const o5 = e6 ? T3 : _3, resolve2 = /* @__PURE__ */ __name(() => finishEnter(t5, e6, n2), "resolve");
    callHook(o5, [t5, resolve2]), nextFrame(() => {
      removeTransitionClass(t5, e6 ? l3 : s4), addTransitionClass(t5, e6 ? u2 : a7), hasExplicitCallback(o5) || whenTransitionEnds(t5, r7, m4, resolve2);
    });
  }, "makeEnterHook");
  return D(t4, { onBeforeEnter(e6) {
    callHook(v3, [e6]), addTransitionClass(e6, s4), addTransitionClass(e6, i3);
  }, onBeforeAppear(e6) {
    callHook(S3, [e6]), addTransitionClass(e6, l3), addTransitionClass(e6, c3);
  }, onEnter: makeEnterHook(false), onAppear: makeEnterHook(true), onLeave(e6, t5) {
    e6._isLeaving = true;
    const resolve2 = /* @__PURE__ */ __name(() => finishLeave(e6, t5), "resolve");
    addTransitionClass(e6, p4), e6._enterCancelled ? (addTransitionClass(e6, d3), forceReflow(e6)) : (forceReflow(e6), addTransitionClass(e6, d3)), nextFrame(() => {
      e6._isLeaving && (removeTransitionClass(e6, p4), addTransitionClass(e6, f3), hasExplicitCallback(k3) || whenTransitionEnds(e6, r7, y4, resolve2));
    }), callHook(k3, [e6, resolve2]);
  }, onEnterCancelled(e6) {
    finishEnter(e6, false, void 0, true), callHook(b4, [e6]);
  }, onAppearCancelled(e6) {
    finishEnter(e6, true, void 0, true), callHook(w3, [e6]);
  }, onLeaveCancelled(e6) {
    finishLeave(e6), callHook(C3, [e6]);
  } });
}
function NumberOf(e5) {
  return toNumber(e5);
}
function addTransitionClass(e5, t4) {
  t4.split(/\s+/).forEach((t5) => t5 && e5.classList.add(t5)), (e5[Rn] || (e5[Rn] = /* @__PURE__ */ new Set())).add(t4);
}
function removeTransitionClass(e5, t4) {
  t4.split(/\s+/).forEach((t5) => t5 && e5.classList.remove(t5));
  const n = e5[Rn];
  n && (n.delete(t4), n.size || (e5[Rn] = void 0));
}
function nextFrame(e5) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e5);
  });
}
function whenTransitionEnds(e5, t4, n, r7) {
  const o4 = e5._endId = ++Pn, resolveIfNotStale = /* @__PURE__ */ __name(() => {
    o4 === e5._endId && r7();
  }, "resolveIfNotStale");
  if (null != n) return setTimeout(resolveIfNotStale, n);
  const { type: s4, timeout: i3, propCount: a7 } = getTransitionInfo(e5, t4);
  if (!s4) return r7();
  const l3 = s4 + "end";
  let c3 = 0;
  const end = /* @__PURE__ */ __name(() => {
    e5.removeEventListener(l3, onEnd), resolveIfNotStale();
  }, "end"), onEnd = /* @__PURE__ */ __name((t5) => {
    t5.target === e5 && ++c3 >= a7 && end();
  }, "onEnd");
  setTimeout(() => {
    c3 < a7 && end();
  }, i3 + 1), e5.addEventListener(l3, onEnd);
}
function getTransitionInfo(e5, t4) {
  const n = window.getComputedStyle(e5), getStyleProperties = /* @__PURE__ */ __name((e6) => (n[e6] || "").split(", "), "getStyleProperties"), r7 = getStyleProperties(`${Tn}Delay`), o4 = getStyleProperties(`${Tn}Duration`), s4 = getTimeout(r7, o4), i3 = getStyleProperties(`${wn}Delay`), a7 = getStyleProperties(`${wn}Duration`), l3 = getTimeout(i3, a7);
  let c3 = null, u2 = 0, p4 = 0;
  t4 === Tn ? s4 > 0 && (c3 = Tn, u2 = s4, p4 = o4.length) : t4 === wn ? l3 > 0 && (c3 = wn, u2 = l3, p4 = a7.length) : (u2 = Math.max(s4, l3), c3 = u2 > 0 ? s4 > l3 ? Tn : wn : null, p4 = c3 ? c3 === Tn ? o4.length : a7.length : 0);
  return { type: c3, timeout: u2, propCount: p4, hasTransform: c3 === Tn && /\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${Tn}Property`).toString()) };
}
function getTimeout(e5, t4) {
  for (; e5.length < t4.length; ) e5 = e5.concat(e5);
  return Math.max(...t4.map((t5, n) => toMs(t5) + toMs(e5[n])));
}
function toMs(e5) {
  return "auto" === e5 ? 0 : 1e3 * Number(e5.slice(0, -1).replace(",", "."));
}
function forceReflow(e5) {
  return (e5 ? e5.ownerDocument : document).body.offsetHeight;
}
function setDisplay(e5, t4) {
  e5.style.display = t4 ? e5[On] : "none", e5[Nn] = !t4;
}
function setVarsOnVNode(e5, t4) {
  if (128 & e5.shapeFlag) {
    const n = e5.suspense;
    e5 = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      setVarsOnVNode(n.activeBranch, t4);
    });
  }
  for (; e5.component; ) e5 = e5.component.subTree;
  if (1 & e5.shapeFlag && e5.el) setVarsOnNode(e5.el, t4);
  else if (e5.type === Qt2) e5.children.forEach((e6) => setVarsOnVNode(e6, t4));
  else if (e5.type === nn2) {
    let { el: n, anchor: r7 } = e5;
    for (; n && (setVarsOnNode(n, t4), n !== r7); ) n = n.nextSibling;
  }
}
function setVarsOnNode(e5, t4) {
  if (1 === e5.nodeType) {
    const n = e5.style;
    let r7 = "";
    for (const e6 in t4) {
      const o4 = normalizeCssVarValue(t4[e6]);
      n.setProperty(`--${e6}`, o4), r7 += `--${e6}: ${o4};`;
    }
    n[Mn] = r7;
  }
}
function setStyle(e5, t4, n) {
  if (I(n)) n.forEach((n2) => setStyle(e5, t4, n2));
  else if (null == n && (n = ""), t4.startsWith("--")) e5.setProperty(t4, n);
  else {
    const r7 = (function(e6, t5) {
      const n2 = Ln[t5];
      if (n2) return n2;
      let r8 = z(t5);
      if ("filter" !== r8 && r8 in e6) return Ln[t5] = r8;
      r8 = K(r8);
      for (let n3 = 0; n3 < Dn.length; n3++) {
        const o4 = Dn[n3] + r8;
        if (o4 in e6) return Ln[t5] = o4;
      }
      return t5;
    })(e5, t4);
    Vn.test(n) ? e5.setProperty(q2(r7), n.replace(Vn, ""), "important") : e5[r7] = n;
  }
}
function patchAttr(e5, t4, n, r7, o4, s4 = ce2(t4)) {
  r7 && t4.startsWith("xlink:") ? null == n ? e5.removeAttributeNS(In, t4.slice(6, t4.length)) : e5.setAttributeNS(In, t4, n) : null == n || s4 && !includeBooleanAttr(n) ? e5.removeAttribute(t4) : e5.setAttribute(t4, s4 ? "" : isSymbol(n) ? String(n) : n);
}
function patchDOMProp(e5, t4, n, r7, o4) {
  if ("innerHTML" === t4 || "textContent" === t4) return void (null != n && (e5[t4] = n));
  const s4 = e5.tagName;
  if ("value" === t4 && "PROGRESS" !== s4 && !s4.includes("-")) {
    const r8 = "OPTION" === s4 ? e5.getAttribute("value") || "" : e5.value, o5 = null == n ? "checkbox" === e5.type ? "on" : "" : String(n);
    return r8 === o5 && "_value" in e5 || (e5.value = o5), null == n && e5.removeAttribute(t4), void (e5._value = n);
  }
  let i3 = false;
  if ("" === n || null == n) {
    const r8 = typeof e5[t4];
    "boolean" === r8 ? n = includeBooleanAttr(n) : null == n && "string" === r8 ? (n = "", i3 = true) : "number" === r8 && (n = 0, i3 = true);
  }
  try {
    e5[t4] = n;
  } catch (e6) {
  }
  i3 && e5.removeAttribute(o4 || t4);
}
function addEventListener(e5, t4, n, r7) {
  e5.addEventListener(t4, n, r7);
}
function patchEvent(e5, t4, n, r7, o4 = null) {
  const s4 = e5[jn] || (e5[jn] = {}), i3 = s4[t4];
  if (r7 && i3) i3.value = r7;
  else {
    const [n2, a7] = (function(e6) {
      let t5;
      if (Fn.test(e6)) {
        let n4;
        for (t5 = {}; n4 = e6.match(Fn); ) e6 = e6.slice(0, e6.length - n4[0].length), t5[n4[0].toLowerCase()] = true;
      }
      const n3 = ":" === e6[2] ? e6.slice(3) : q2(e6.slice(2));
      return [n3, t5];
    })(t4);
    if (r7) {
      const i4 = s4[t4] = (function(e6, t5) {
        const invoker = /* @__PURE__ */ __name((e7) => {
          if (e7._vts) {
            if (e7._vts <= invoker.attached) return;
          } else e7._vts = Date.now();
          callWithAsyncErrorHandling((function(e8, t6) {
            if (I(t6)) {
              const n3 = e8.stopImmediatePropagation;
              return e8.stopImmediatePropagation = () => {
                n3.call(e8), e8._stopped = true;
              }, t6.map((e9) => (t7) => !t7._stopped && e9 && e9(t7));
            }
            return t6;
          })(e7, invoker.value), t5, 5, [e7]);
        }, "invoker");
        return invoker.value = e6, invoker.attached = getNow(), invoker;
      })(r7, o4);
      addEventListener(e5, n2, i4, a7);
    } else i3 && (!(function(e6, t5, n3, r8) {
      e6.removeEventListener(t5, n3, r8);
    })(e5, n2, i3, a7), s4[t4] = void 0);
  }
}
function defineCustomElement(e5, t4, n) {
  let r7 = defineComponent(e5, t4);
  isPlainObject(r7) && (r7 = D({}, r7, t4));
  class VueCustomElement extends VueElement {
    static {
      __name(this, "VueCustomElement");
    }
    constructor(e6) {
      super(r7, e6, n);
    }
  }
  return VueCustomElement.def = r7, VueCustomElement;
}
function useHost(e5) {
  const t4 = getCurrentInstance(), n = t4 && t4.ce;
  return n || null;
}
function callPendingCbs(e5) {
  const t4 = e5.el;
  t4[Gn] && t4[Gn](), t4[Yn] && t4[Yn]();
}
function recordPosition(e5) {
  Kn.set(e5, getPosition(e5.el));
}
function applyTranslation(e5) {
  const t4 = qn.get(e5), n = Kn.get(e5), r7 = t4.left - n.left, o4 = t4.top - n.top;
  if (r7 || o4) {
    const t5 = e5.el, n2 = t5.style, s4 = t5.getBoundingClientRect();
    let i3 = 1, a7 = 1;
    return t5.offsetWidth && (i3 = s4.width / t5.offsetWidth), t5.offsetHeight && (a7 = s4.height / t5.offsetHeight), Number.isFinite(i3) && 0 !== i3 || (i3 = 1), Number.isFinite(a7) && 0 !== a7 || (a7 = 1), Math.abs(i3 - 1) < 0.01 && (i3 = 1), Math.abs(a7 - 1) < 0.01 && (a7 = 1), n2.transform = n2.webkitTransform = `translate(${r7 / i3}px,${o4 / a7}px)`, n2.transitionDuration = "0s", e5;
  }
}
function getPosition(e5) {
  const t4 = e5.getBoundingClientRect();
  return { left: t4.left, top: t4.top };
}
function onCompositionStart(e5) {
  e5.target.composing = true;
}
function onCompositionEnd(e5) {
  const t4 = e5.target;
  t4.composing && (t4.composing = false, t4.dispatchEvent(new Event("input")));
}
function castValue(e5, t4, n) {
  return t4 && (e5 = e5.trim()), n && (e5 = looseToNumber(e5)), e5;
}
function setChecked(e5, { value: t4, oldValue: n }, r7) {
  let o4;
  if (e5._modelValue = t4, I(t4)) o4 = looseIndexOf(t4, r7.props.value) > -1;
  else if (isSet(t4)) o4 = t4.has(r7.props.value);
  else {
    if (t4 === n) return;
    o4 = looseEqual(t4, getCheckboxValue(e5, true));
  }
  e5.checked !== o4 && (e5.checked = o4);
}
function setSelected(e5, t4) {
  const n = e5.multiple, r7 = I(t4);
  if (!n || r7 || isSet(t4)) {
    for (let o4 = 0, s4 = e5.options.length; o4 < s4; o4++) {
      const s5 = e5.options[o4], i3 = getValue(s5);
      if (n) if (r7) {
        const e6 = typeof i3;
        s5.selected = "string" === e6 || "number" === e6 ? t4.some((e7) => String(e7) === String(i3)) : looseIndexOf(t4, i3) > -1;
      } else s5.selected = t4.has(i3);
      else if (looseEqual(getValue(s5), t4)) return void (e5.selectedIndex !== o4 && (e5.selectedIndex = o4));
    }
    n || -1 === e5.selectedIndex || (e5.selectedIndex = -1);
  }
}
function getValue(e5) {
  return "_value" in e5 ? e5._value : e5.value;
}
function getCheckboxValue(e5, t4) {
  const n = t4 ? "_trueValue" : "_falseValue";
  return n in e5 ? e5[n] : t4;
}
function resolveDynamicModel(e5, t4) {
  switch (e5) {
    case "SELECT":
      return tr;
    case "TEXTAREA":
      return Xn;
    default:
      switch (t4) {
        case "checkbox":
          return Qn;
        case "radio":
          return er;
        default:
          return Xn;
      }
  }
}
function callModelHook(e5, t4, n, r7, o4) {
  const s4 = resolveDynamicModel(e5.tagName, n.props && n.props.type)[o4];
  s4 && s4(e5, t4, n, r7);
}
function ensureRenderer() {
  return ar || (ar = createRenderer(ir));
}
function ensureHydrationRenderer() {
  return ar = lr ? ar : createHydrationRenderer(ir), lr = true, ar;
}
function resolveRootNamespace(e5) {
  return e5 instanceof SVGElement ? "svg" : "function" == typeof MathMLElement && e5 instanceof MathMLElement ? "mathml" : void 0;
}
function normalizeContainer(e5) {
  if (isString(e5)) {
    return document.querySelector(e5);
  }
  return e5;
}
function injectHead() {
  if (hasInjectionContext()) {
    const e5 = inject(pr);
    if (e5) return e5;
  }
  throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
function useHead(e5, t4 = {}) {
  const n = t4.head || injectHead();
  return n.ssr ? n.push(e5 || {}, t4) : (function(e6, t5, n2 = {}) {
    const r7 = ref2(false);
    let o4;
    watchEffect(() => {
      const s4 = r7.value ? {} : walkResolver(t5, VueResolver);
      o4 ? o4.patch(s4) : o4 = e6.push(s4, n2);
    });
    getCurrentInstance() && ($t2(() => {
      o4.dispose();
    }), onDeactivated(() => {
      r7.value = true;
    }), onActivated(() => {
      r7.value = false;
    }));
    return o4;
  })(n, e5, t4);
}
function createHead(e5 = {}) {
  const t4 = (function(e6 = {}) {
    const t5 = createUnhead({ ...e6, document: false, propResolvers: [...e6.propResolvers || [], (e7, t6) => e7 && e7.startsWith("on") && "function" == typeof t6 ? `this.dataset.${e7}fired = true` : t6], init: [e6.disableDefaults ? void 0 : { htmlAttrs: { lang: "en" }, meta: [{ charset: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }] }, ...e6.init || []] });
    return t5._ssrPayload = {}, t5.use({ key: "server", hooks: { "tags:resolve": /* @__PURE__ */ __name(function(e7) {
      const n = e7.tagMap.get("title"), r7 = e7.tagMap.get("titleTemplate");
      let o4 = { title: "server" === n?.mode ? t5._title : void 0, titleTemplate: "server" === r7?.mode ? t5._titleTemplate : void 0 };
      Object.keys(t5._ssrPayload || {}).length > 0 && (o4 = { ...t5._ssrPayload, ...o4 }), Object.values(o4).some(Boolean) && e7.tags.push({ tag: "script", innerHTML: JSON.stringify(o4), props: { id: "unhead:payload", type: "application/json" } });
    }, "tags:resolve") } }), t5;
  })({ ...e5, propResolvers: [VueResolver] });
  return t4.install = (function(e6) {
    return { install(t5) {
      t5.config.globalProperties.$unhead = e6, t5.config.globalProperties.$head = e6, t5.provide(pr, e6);
    } }.install;
  })(t4), t4;
}
function ssrRenderAttrs(e5, t4) {
  let n = "";
  for (let r7 in e5) {
    if (dr(r7) || isOn(r7) || "textarea" === t4 && "value" === r7 || r7.startsWith(".")) continue;
    const o4 = e5[r7];
    r7.startsWith("^") && (r7 = r7.slice(1)), "class" === r7 ? n += ` class="${ssrRenderClass(o4)}"` : "style" === r7 ? n += ` style="${ssrRenderStyle(o4)}"` : "className" === r7 ? null != o4 && (n += ` class="${escapeHtml(String(o4))}"`) : n += ssrRenderDynamicAttr(r7, o4, t4);
  }
  return n;
}
function ssrRenderDynamicAttr(e5, t4, n) {
  if (!isRenderableAttrValue(t4)) return "";
  const r7 = n && (n.indexOf("-") > 0 || se(n)) ? e5 : fe2[e5] || e5.toLowerCase();
  return ue2(r7) ? includeBooleanAttr(t4) ? ` ${r7}` : "" : isSSRSafeAttrName(r7) ? "" === t4 ? ` ${r7}` : ` ${r7}="${escapeHtml(t4)}"` : (console.warn(`[@vue/server-renderer] Skipped rendering unsafe attribute name: ${r7}`), "");
}
function ssrRenderAttr(e5, t4) {
  return isRenderableAttrValue(t4) ? ` ${e5}="${escapeHtml(t4)}"` : "";
}
function ssrRenderClass(e5) {
  return escapeHtml(normalizeClass(e5));
}
function ssrRenderStyle(e5) {
  if (!e5) return "";
  if (isString(e5)) return escapeHtml(e5);
  const t4 = normalizeStyle((function(e6) {
    if (!I(e6) && isObject(e6)) {
      const t5 = {};
      for (const n in e6) n.startsWith(":--") ? t5[n.slice(1)] = normalizeCssVarValue(e6[n]) : t5[n] = e6[n];
      return t5;
    }
    return e6;
  })(e5));
  return escapeHtml(stringifyStyle(t4));
}
function ssrRenderComponent(e5, t4 = null, n = null, r7 = null, o4) {
  return renderComponentVNode(createVNode(e5, t4, n), r7, o4);
}
function ssrInterpolate(e5) {
  return escapeHtml(toDisplayString(e5));
}
async function ssrRenderSuspense(e5, { default: t4 }) {
  t4 ? t4() : e5("<!---->");
}
function createBuffer() {
  let e5 = false;
  const t4 = [];
  return { getBuffer: /* @__PURE__ */ __name(() => t4, "getBuffer"), push(n) {
    const r7 = isString(n);
    e5 && r7 ? t4[t4.length - 1] += n : (t4.push(n), e5 = r7, (isPromise(n) || I(n) && n.hasAsync) && (t4.hasAsync = true));
  } };
}
function renderComponentVNode(e5, t4 = null, n) {
  const r7 = e5.component = hr(e5, t4, null), o4 = mr(r7, true), s4 = isPromise(o4);
  let i3 = r7.sp;
  if (s4 || i3) {
    return Promise.resolve(o4).then(() => {
      if (s4 && (i3 = r7.sp), i3) return Promise.all(i3.map((e6) => e6.call(r7.proxy)));
    }).catch(NOOP).then(() => renderComponentSubTree(r7, n));
  }
  return renderComponentSubTree(r7, n);
}
function renderComponentSubTree(e5, t4) {
  const n = e5.type, { getBuffer: r7, push: o4 } = createBuffer();
  if (isFunction(n)) {
    let r8 = yr(e5);
    if (!n.props) for (const t5 in e5.attrs) t5.startsWith("data-v-") && ((r8.props || (r8.props = {}))[t5] = "");
    renderVNode(o4, e5.subTree = r8, e5, t4);
  } else {
    e5.render && e5.render !== NOOP || e5.ssrRender || n.ssrRender || !isString(n.template) || (n.ssrRender = (function() {
      throw new Error("On-the-fly template compilation is not supported in the ESM build of @vue/server-renderer. All templates must be pre-compiled into render functions.");
    })(n.template));
    const r8 = e5.ssrRender || n.ssrRender;
    if (r8) {
      let n2 = false !== e5.inheritAttrs ? e5.attrs : void 0, s4 = false, i3 = e5;
      for (; ; ) {
        const e6 = i3.vnode.scopeId;
        e6 && (s4 || (n2 = { ...n2 }, s4 = true), n2[e6] = "");
        const t5 = i3.parent;
        if (!t5 || !t5.subTree || t5.subTree !== i3.vnode) break;
        i3 = t5;
      }
      if (t4) {
        s4 || (n2 = { ...n2 });
        const e6 = t4.trim().split(" ");
        for (let t5 = 0; t5 < e6.length; t5++) n2[e6[t5]] = "";
      }
      const a7 = gr(e5);
      try {
        r8(e5.proxy, o4, e5, n2, e5.props, e5.setupState, e5.data, e5.ctx);
      } finally {
        gr(a7);
      }
    } else e5.render && e5.render !== NOOP ? renderVNode(o4, e5.subTree = yr(e5), e5, t4) : (n.name || n.__file, o4("<!---->"));
  }
  return r7();
}
function renderVNode(e5, t4, n, r7) {
  const { type: o4, shapeFlag: s4, children: i3, dirs: a7, props: l3 } = t4;
  switch (a7 && (t4.props = (function(e6, t5, n2) {
    const r8 = [];
    for (let t6 = 0; t6 < n2.length; t6++) {
      const o5 = n2[t6], { dir: { getSSRProps: s5 } } = o5;
      if (s5) {
        const t7 = s5(o5, e6);
        t7 && r8.push(t7);
      }
    }
    return mergeProps(t5 || {}, ...r8);
  })(t4, l3, a7)), o4) {
    case en2:
      e5(escapeHtml(i3));
      break;
    case tn2:
      e5(i3 ? `<!--${escapeHtmlComment(i3)}-->` : "<!---->");
      break;
    case nn2:
      e5(i3);
      break;
    case Qt2:
      t4.slotScopeIds && (r7 = (r7 ? r7 + " " : "") + t4.slotScopeIds.join(" ")), e5("<!--[-->"), renderVNodeChildren(e5, i3, n, r7), e5("<!--]-->");
      break;
    default:
      1 & s4 ? (function(e6, t5, n2, r8) {
        const o5 = t5.type;
        let { props: s5, children: i4, shapeFlag: a8, scopeId: l4 } = t5, c3 = `<${o5}`;
        s5 && (c3 += ssrRenderAttrs(s5, o5));
        l4 && (c3 += ` ${l4}`);
        let u2 = n2, p4 = t5;
        for (; u2 && p4 === u2.subTree; ) p4 = u2.vnode, p4.scopeId && (c3 += ` ${p4.scopeId}`), u2 = u2.parent;
        r8 && (c3 += ` ${r8}`);
        if (e6(c3 + ">"), !ae(o5)) {
          let t6 = false;
          s5 && (s5.innerHTML ? (t6 = true, e6(s5.innerHTML)) : s5.textContent ? (t6 = true, e6(escapeHtml(s5.textContent))) : "textarea" === o5 && s5.value && (t6 = true, e6(escapeHtml(s5.value)))), t6 || (8 & a8 ? e6(escapeHtml(i4)) : 16 & a8 && renderVNodeChildren(e6, i4, n2, r8)), e6(`</${o5}>`);
        }
      })(e5, t4, n, r7) : 6 & s4 ? e5(renderComponentVNode(t4, n, r7)) : 64 & s4 ? (function(e6, t5, n2, r8) {
        const o5 = t5.props && t5.props.to, s5 = t5.props && t5.props.disabled;
        if (!o5) return [];
        if (!isString(o5)) return [];
        !(function(e7, t6, n3, r9, o6) {
          e7("<!--teleport start-->");
          const s6 = o6.appContext.provides[ft2], i4 = s6.__teleportBuffers || (s6.__teleportBuffers = {}), a8 = i4[n3] || (i4[n3] = []), l4 = a8.length;
          let c3;
          if (r9) t6(e7), c3 = "<!--teleport start anchor--><!--teleport anchor-->";
          else {
            const { getBuffer: e8, push: n4 } = createBuffer();
            n4("<!--teleport start anchor-->"), t6(n4), n4("<!--teleport anchor-->"), c3 = e8();
          }
          a8.splice(l4, 0, c3), e7("<!--teleport end-->");
        })(e6, (e7) => {
          renderVNodeChildren(e7, t5.children, n2, r8);
        }, o5, s5 || "" === s5, n2);
      })(e5, t4, n, r7) : 128 & s4 && renderVNode(e5, t4.ssContent, n, r7);
  }
}
function renderVNodeChildren(e5, t4, n, r7) {
  for (let o4 = 0; o4 < t4.length; o4++) renderVNode(e5, vr(t4[o4]), n, r7);
}
function nestedUnrollBuffer(e5, t4, n) {
  if (!e5.hasAsync) return t4 + unrollBufferSync$1(e5);
  let r7 = t4;
  for (let t5 = n; t5 < e5.length; t5 += 1) {
    const n2 = e5[t5];
    if (isString(n2)) {
      r7 += n2;
      continue;
    }
    if (isPromise(n2)) return n2.then((n3) => (e5[t5] = n3, nestedUnrollBuffer(e5, r7, t5)));
    const o4 = nestedUnrollBuffer(n2, r7, 0);
    if (isPromise(o4)) return o4.then((n3) => (e5[t5] = n3, nestedUnrollBuffer(e5, "", t5)));
    r7 = o4;
  }
  return r7;
}
function unrollBuffer$1(e5) {
  return nestedUnrollBuffer(e5, "", 0);
}
function unrollBufferSync$1(e5) {
  let t4 = "";
  for (let n = 0; n < e5.length; n++) {
    let r7 = e5[n];
    isString(r7) ? t4 += r7 : t4 += unrollBufferSync$1(r7);
  }
  return t4;
}
async function renderToString(e5, t4 = {}) {
  if (kr(e5)) return renderToString(createApp({ render: /* @__PURE__ */ __name(() => e5, "render") }), t4);
  const n = createVNode(e5._component, e5._props);
  n.appContext = e5._context, e5.provide(ft2, t4);
  const r7 = await renderComponentVNode(n), o4 = await unrollBuffer$1(r7);
  if (await (async function(e6) {
    if (e6.__teleportBuffers) {
      e6.teleports = e6.teleports || {};
      for (const t5 in e6.__teleportBuffers) e6.teleports[t5] = await unrollBuffer$1(await Promise.all([e6.__teleportBuffers[t5]]));
    }
  })(t4), t4.__watcherHandles) for (const e6 of t4.__watcherHandles) e6();
  return o4;
}
function buildAssetsURL(...e5) {
  return joinRelativeURL(publicAssetsURL(), useRuntimeConfig2().app.buildAssetsDir, ...e5);
}
function publicAssetsURL(...e5) {
  const t4 = useRuntimeConfig2().app, o4 = t4.cdnURL || t4.baseURL;
  return e5.length ? joinRelativeURL(o4, ...e5) : o4;
}
function lazyCachedFunction(e5) {
  let t4 = null;
  return () => (null === t4 && (t4 = e5().catch((e6) => {
    throw t4 = null, e6;
  })), t4);
}
function is_primitive(e5) {
  return Object(e5) !== e5;
}
function is_plain_object(e5) {
  const t4 = Object.getPrototypeOf(e5);
  return t4 === Object.prototype || null === t4 || null === Object.getPrototypeOf(t4) || Object.getOwnPropertyNames(t4).sort().join("\0") === Or;
}
function get_type(e5) {
  return Object.prototype.toString.call(e5).slice(8, -1);
}
function get_escaped_char(e5) {
  switch (e5) {
    case '"':
      return '\\"';
    case "<":
      return "\\u003C";
    case "\\":
      return "\\\\";
    case "\n":
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    case "\b":
      return "\\b";
    case "\f":
      return "\\f";
    case "\u2028":
      return "\\u2028";
    case "\u2029":
      return "\\u2029";
    default:
      return e5 < " " ? `\\u${e5.charCodeAt(0).toString(16).padStart(4, "0")}` : "";
  }
}
function stringify_string(e5) {
  let t4 = "", n = 0;
  const r7 = e5.length;
  for (let o4 = 0; o4 < r7; o4 += 1) {
    const r8 = get_escaped_char(e5[o4]);
    r8 && (t4 += e5.slice(n, o4) + r8, n = o4 + 1);
  }
  return `"${0 === n ? e5 : t4 + e5.slice(n)}"`;
}
function enumerable_symbols(e5) {
  return Object.getOwnPropertySymbols(e5).filter((t4) => Object.getOwnPropertyDescriptor(e5, t4).enumerable);
}
function stringify_key(e5) {
  return Nr.test(e5) ? "." + e5 : "[" + JSON.stringify(e5) + "]";
}
function is_valid_array_index(e5) {
  if (0 === e5.length) return false;
  if (e5.length > 1 && 48 === e5.charCodeAt(0)) return false;
  for (let t5 = 0; t5 < e5.length; t5++) {
    const n = e5.charCodeAt(t5);
    if (n < 48 || n > 57) return false;
  }
  const t4 = +e5;
  return !(t4 >= 2 ** 32 - 1) && !(t4 < 0);
}
function valid_array_indices(e5) {
  const t4 = Object.keys(e5);
  for (var n = t4.length - 1; n >= 0 && !is_valid_array_index(t4[n]); n--) ;
  return t4.length = n + 1, t4;
}
function uneval(e5, t4) {
  const n = /* @__PURE__ */ new Map(), r7 = [], o4 = /* @__PURE__ */ new Map();
  !(/* @__PURE__ */ __name(function walk2(t5) {
    if (!is_primitive(t5)) {
      if (n.has(t5)) return void n.set(t5, n.get(t5) + 1);
      if (n.set(t5, 1), "function" == typeof t5) throw new DevalueError("Cannot stringify a function", r7, t5, e5);
      switch (get_type(t5)) {
        case "Number":
        case "BigInt":
        case "String":
        case "Boolean":
        case "Date":
        case "RegExp":
        case "URL":
        case "URLSearchParams":
        case "ArrayBuffer":
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          return;
        case "Array":
          t5.forEach((e6, t6) => {
            r7.push(`[${t6}]`), walk2(e6), r7.pop();
          });
          break;
        case "Set":
          Array.from(t5).forEach(walk2);
          break;
        case "Map":
          for (const [e6, n2] of t5) r7.push(`.get(${is_primitive(e6) ? stringify_primitive$1(e6) : "..."})`), walk2(n2), r7.pop();
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
          return void walk2(t5.buffer);
        default:
          if (!is_plain_object(t5)) throw new DevalueError("Cannot stringify arbitrary non-POJOs", r7, t5, e5);
          if (enumerable_symbols(t5).length > 0) throw new DevalueError("Cannot stringify POJOs with symbolic keys", r7, t5, e5);
          for (const n2 of Object.keys(t5)) {
            if ("__proto__" === n2) throw new DevalueError("Cannot stringify objects with __proto__ keys", r7, t5, e5);
            r7.push(stringify_key(n2)), walk2(t5[n2]), r7.pop();
          }
      }
    }
  }, "walk"))(e5);
  const s4 = /* @__PURE__ */ new Map();
  function stringify3(e6) {
    if (s4.has(e6)) return s4.get(e6);
    if (is_primitive(e6)) return stringify_primitive$1(e6);
    if (o4.has(e6)) return o4.get(e6);
    const t5 = get_type(e6);
    switch (t5) {
      case "Number":
      case "String":
      case "Boolean":
        return `Object(${stringify3(e6.valueOf())})`;
      case "RegExp":
        return `new RegExp(${stringify_string(e6.source)}, "${e6.flags}")`;
      case "Date":
        return `new Date(${e6.getTime()})`;
      case "URL":
        return `new URL(${stringify_string(e6.toString())})`;
      case "URLSearchParams":
        return `new URLSearchParams(${stringify_string(e6.toString())})`;
      case "Array": {
        let t6 = false, n2 = "[";
        for (let r9 = 0; r9 < e6.length; r9 += 1) if (r9 > 0 && (n2 += ","), Object.hasOwn(e6, r9)) n2 += stringify3(e6[r9]);
        else if (!t6) {
          const n3 = valid_array_indices(e6), o6 = n3.length, s5 = String(e6.length).length;
          if (e6.length + 2 > 25 + s5 + o6 * (s5 + 2)) {
            const t7 = n3.map((t8) => `${t8}:${stringify3(e6[t8])}`).join(",");
            return `Object.assign(Array(${e6.length}),{${t7}})`;
          }
          t6 = true, r9 -= 1;
        }
        return n2 + (0 === e6.length || e6.length - 1 in e6 ? "" : ",") + "]";
      }
      case "Set":
      case "Map":
        return `new ${t5}([${Array.from(e6).map(stringify3).join(",")}])`;
      case "Int8Array":
      case "Uint8Array":
      case "Uint8ClampedArray":
      case "Int16Array":
      case "Uint16Array":
      case "Int32Array":
      case "Uint32Array":
      case "Float32Array":
      case "Float64Array":
      case "BigInt64Array":
      case "BigUint64Array": {
        let r9 = `new ${t5}`;
        if (1 === n.get(e6.buffer)) {
          r9 += `([${new e6.constructor(e6.buffer)}])`;
        } else r9 += `([${stringify3(e6.buffer)}])`;
        const o6 = e6.byteOffset, s5 = o6 + e6.byteLength;
        if (o6 > 0 || s5 !== e6.buffer.byteLength) {
          const e7 = +/(\d+)/.exec(t5)[1] / 8;
          r9 += `.subarray(${o6 / e7},${s5 / e7})`;
        }
        return r9;
      }
      case "ArrayBuffer":
        return `new Uint8Array([${new Uint8Array(e6).toString()}]).buffer`;
      case "Temporal.Duration":
      case "Temporal.Instant":
      case "Temporal.PlainDate":
      case "Temporal.PlainTime":
      case "Temporal.PlainDateTime":
      case "Temporal.PlainMonthDay":
      case "Temporal.PlainYearMonth":
      case "Temporal.ZonedDateTime":
        return `${t5}.from(${stringify_string(e6.toString())})`;
      default:
        const r8 = Object.keys(e6), o5 = r8.map((t6) => `${(function(e7) {
          return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(e7) ? e7 : escape_unsafe_chars(JSON.stringify(e7));
        })(t6)}:${stringify3(e6[t6])}`).join(",");
        return null === Object.getPrototypeOf(e6) ? r8.length > 0 ? `{${o5},__proto__:null}` : "{__proto__:null}" : `{${o5}}`;
    }
  }
  __name(stringify3, "stringify");
  Array.from(n).filter((e6) => e6[1] > 1).sort((e6, t5) => t5[1] - e6[1]).forEach((e6, t5) => {
    s4.set(e6[0], (function(e7) {
      let t6 = "";
      do {
        t6 = $r[e7 % 54] + t6, e7 = ~~(e7 / 54) - 1;
      } while (e7 >= 0);
      return Hr.test(t6) ? `${t6}0` : t6;
    })(t5));
  });
  const i3 = stringify3(e5);
  if (s4.size) {
    const e6 = [], t5 = [], n2 = [];
    return s4.forEach((r8, s5) => {
      if (e6.push(r8), o4.has(s5)) return void n2.push(o4.get(s5));
      if (is_primitive(s5)) return void n2.push(stringify_primitive$1(s5));
      switch (get_type(s5)) {
        case "Number":
        case "String":
        case "Boolean":
          n2.push(`Object(${stringify3(s5.valueOf())})`);
          break;
        case "RegExp":
          n2.push(s5.toString());
          break;
        case "Date":
          n2.push(`new Date(${s5.getTime()})`);
          break;
        case "Array":
          n2.push(`Array(${s5.length})`), s5.forEach((e7, n3) => {
            t5.push(`${r8}[${n3}]=${stringify3(e7)}`);
          });
          break;
        case "Set":
          n2.push("new Set"), t5.push(`${r8}.${Array.from(s5).map((e7) => `add(${stringify3(e7)})`).join(".")}`);
          break;
        case "Map":
          n2.push("new Map"), t5.push(`${r8}.${Array.from(s5).map(([e7, t6]) => `set(${stringify3(e7)}, ${stringify3(t6)})`).join(".")}`);
          break;
        case "ArrayBuffer":
          n2.push(`new Uint8Array([${new Uint8Array(s5).join(",")}]).buffer`);
          break;
        default:
          n2.push(null === Object.getPrototypeOf(s5) ? "Object.create(null)" : "{}"), Object.keys(s5).forEach((e7) => {
            t5.push(`${r8}${(function(e8) {
              return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(e8) ? `.${e8}` : `[${escape_unsafe_chars(JSON.stringify(e8))}]`;
            })(e7)}=${stringify3(s5[e7])}`);
          });
      }
    }), t5.push(`return ${i3}`), `(function(${e6.join(",")}){${t5.join(";")}}(${n2.join(",")}))`;
  }
  return i3;
}
function escape_unsafe_char(e5) {
  return Pr[e5] || e5;
}
function escape_unsafe_chars(e5) {
  return e5.replace(Mr, escape_unsafe_char);
}
function stringify_primitive$1(e5) {
  if ("string" == typeof e5) return stringify_string(e5);
  if (void 0 === e5) return "void 0";
  if (0 === e5 && 1 / e5 < 0) return "-0";
  const t4 = String(e5);
  return "number" == typeof e5 ? t4.replace(/^(-)?0\./, "$1.") : "bigint" == typeof e5 ? e5 + "n" : t4;
}
function encode64(e5) {
  const t4 = new DataView(e5);
  let n = "";
  for (let r7 = 0; r7 < e5.byteLength; r7++) n += String.fromCharCode(t4.getUint8(r7));
  return (function(e6) {
    let t5 = "";
    for (let n2 = 0; n2 < e6.length; n2 += 3) {
      const r7 = [void 0, void 0, void 0, void 0];
      r7[0] = e6.charCodeAt(n2) >> 2, r7[1] = (3 & e6.charCodeAt(n2)) << 4, e6.length > n2 + 1 && (r7[1] |= e6.charCodeAt(n2 + 1) >> 4, r7[2] = (15 & e6.charCodeAt(n2 + 1)) << 2), e6.length > n2 + 2 && (r7[2] |= e6.charCodeAt(n2 + 2) >> 6, r7[3] = 63 & e6.charCodeAt(n2 + 2));
      for (let e7 = 0; e7 < r7.length; e7++) void 0 === r7[e7] ? t5 += "=" : t5 += Vr[r7[e7]];
    }
    return t5;
  })(n);
}
function stringify(e5, t4) {
  const n = [], r7 = /* @__PURE__ */ new Map(), o4 = [];
  if (t4) for (const e6 of Object.getOwnPropertyNames(t4)) o4.push({ key: e6, fn: t4[e6] });
  const s4 = [];
  let i3 = 0;
  const a7 = (/* @__PURE__ */ __name(function flatten(t5) {
    if (void 0 === t5) return -1;
    if (Number.isNaN(t5)) return -3;
    if (t5 === 1 / 0) return -4;
    if (t5 === -1 / 0) return -5;
    if (0 === t5 && 1 / t5 < 0) return -6;
    if (r7.has(t5)) return r7.get(t5);
    const a8 = i3++;
    r7.set(t5, a8);
    for (const { key: e6, fn: r8 } of o4) {
      const o5 = r8(t5);
      if (o5) return n[a8] = `["${e6}",${flatten(o5)}]`, a8;
    }
    if ("function" == typeof t5) throw new DevalueError("Cannot stringify a function", s4, t5, e5);
    let l3 = "";
    if (is_primitive(t5)) l3 = stringify_primitive(t5);
    else {
      const n2 = get_type(t5);
      switch (n2) {
        case "Number":
        case "String":
        case "Boolean":
          l3 = `["Object",${stringify_primitive(t5)}]`;
          break;
        case "BigInt":
          l3 = `["BigInt",${t5}]`;
          break;
        case "Date":
          l3 = `["Date","${!isNaN(t5.getDate()) ? t5.toISOString() : ""}"]`;
          break;
        case "URL":
          l3 = `["URL",${stringify_string(t5.toString())}]`;
          break;
        case "URLSearchParams":
          l3 = `["URLSearchParams",${stringify_string(t5.toString())}]`;
          break;
        case "RegExp":
          const { source: r8, flags: o5 } = t5;
          l3 = o5 ? `["RegExp",${stringify_string(r8)},"${o5}"]` : `["RegExp",${stringify_string(r8)}]`;
          break;
        case "Array": {
          let e6 = false;
          l3 = "[";
          for (let n3 = 0; n3 < t5.length; n3 += 1) if (n3 > 0 && (l3 += ","), Object.hasOwn(t5, n3)) s4.push(`[${n3}]`), l3 += flatten(t5[n3]), s4.pop();
          else if (e6) l3 += -2;
          else {
            const n4 = valid_array_indices(t5), r9 = n4.length, o6 = String(t5.length).length;
            if (3 * (t5.length - r9) > 4 + o6 + r9 * (o6 + 1)) {
              l3 = "[-7," + t5.length;
              for (let e7 = 0; e7 < n4.length; e7++) {
                const r10 = n4[e7];
                s4.push(`[${r10}]`), l3 += "," + r10 + "," + flatten(t5[r10]), s4.pop();
              }
              break;
            }
            e6 = true, l3 += -2;
          }
          l3 += "]";
          break;
        }
        case "Set":
          l3 = '["Set"';
          for (const e6 of t5) l3 += `,${flatten(e6)}`;
          l3 += "]";
          break;
        case "Map":
          l3 = '["Map"';
          for (const [e6, n3] of t5) s4.push(`.get(${is_primitive(e6) ? stringify_primitive(e6) : "..."})`), l3 += `,${flatten(e6)},${flatten(n3)}`, s4.pop();
          l3 += "]";
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array": {
          const e6 = t5;
          l3 = '["' + n2 + '",' + flatten(e6.buffer);
          const r9 = t5.byteOffset, o6 = r9 + t5.byteLength;
          if (r9 > 0 || o6 !== e6.buffer.byteLength) {
            const e7 = +/(\d+)/.exec(n2)[1] / 8;
            l3 += `,${r9 / e7},${o6 / e7}`;
          }
          l3 += "]";
          break;
        }
        case "ArrayBuffer":
          l3 = `["ArrayBuffer","${encode64(t5)}"]`;
          break;
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          l3 = `["${n2}",${stringify_string(t5.toString())}]`;
          break;
        default:
          if (!is_plain_object(t5)) throw new DevalueError("Cannot stringify arbitrary non-POJOs", s4, t5, e5);
          if (enumerable_symbols(t5).length > 0) throw new DevalueError("Cannot stringify POJOs with symbolic keys", s4, t5, e5);
          if (null === Object.getPrototypeOf(t5)) {
            l3 = '["null"';
            for (const n3 of Object.keys(t5)) {
              if ("__proto__" === n3) throw new DevalueError("Cannot stringify objects with __proto__ keys", s4, t5, e5);
              s4.push(stringify_key(n3)), l3 += `,${stringify_string(n3)},${flatten(t5[n3])}`, s4.pop();
            }
            l3 += "]";
          } else {
            l3 = "{";
            let n3 = false;
            for (const r9 of Object.keys(t5)) {
              if ("__proto__" === r9) throw new DevalueError("Cannot stringify objects with __proto__ keys", s4, t5, e5);
              n3 && (l3 += ","), n3 = true, s4.push(stringify_key(r9)), l3 += `${stringify_string(r9)}:${flatten(t5[r9])}`, s4.pop();
            }
            l3 += "}";
          }
      }
    }
    return n[a8] = l3, a8;
  }, "flatten"))(e5);
  return a7 < 0 ? `${a7}` : `[${n.join(",")}]`;
}
function stringify_primitive(e5) {
  const t4 = typeof e5;
  return "string" === t4 ? stringify_string(e5) : e5 instanceof String ? stringify_string(e5.toString()) : void 0 === e5 ? (-1).toString() : 0 === e5 && 1 / e5 < 0 ? (-6).toString() : "bigint" === t4 ? `["BigInt","${e5}"]` : String(e5);
}
function renderPayloadJsonScript(e5) {
  const t4 = { type: "application/json", innerHTML: e5.data ? stringify(e5.data, e5.ssrContext._payloadReducers) : "", "data-nuxt-data": "nuxt-app", "data-ssr": !e5.ssrContext.noSSR, id: "__NUXT_DATA__" };
  e5.src && (t4["data-src"] = e5.src);
  return [t4, { innerHTML: `window.__NUXT__={};window.__NUXT__.config=${uneval(e5.ssrContext.config)}` }];
}
function splitPayload(e5) {
  const { data: t4, prerenderedAt: n, ...r7 } = e5.payload;
  return { initial: { ...r7, prerenderedAt: n }, payload: { data: t4, prerenderedAt: n } };
}
function normalizeChunks(e5) {
  return e5.filter(Boolean).map((e6) => e6.trim());
}
function joinTags(e5) {
  return e5.join("");
}
function joinAttrs(e5) {
  return 0 === e5.length ? "" : " " + e5.join(" ");
}
var p, d, f, g2, m, y2, v, _, b2, k, C, S, sortTags, T, w, R, A, isTruthy, E, formatKey, x2, P, O, N, $, M, H, V, NOOP, NO, isOn, isModelListener, D, remove, L, hasOwn, I, isMap, isSet, isDate, isRegExp, isFunction, isString, isSymbol, isObject, isPromise, j, toTypeString, toRawType, isPlainObject, isIntegerKey, F, B, cacheStringFunction, U, z, W, q2, K, G, hasChanged, invokeArrayFns, def, looseToNumber, toNumber, Y2, getGlobalThis, J2, Z2, X, Q2, ee2, te2, ne2, re2, oe, se, ie, ae, le2, ce2, ue2, pe2, de2, fe2, he2, ge2, me2, ye2, ve2, _e2, isRef$1, toDisplayString, replacer, stringifySymbol, be, ke2, Ce2, EffectScope, Se2, ReactiveEffect, Te2, we2, Re2, Ae2, Ee2, xe2, Link, Dep, Pe2, Oe2, Ne2, $e2, Me2, He2, Ve2, De2, BaseReactiveHandler, MutableReactiveHandler, ReadonlyReactiveHandler, Le2, Ie2, je2, Fe2, toShallow, getProto, Be2, Ue2, ze2, We2, qe2, Ke2, Ge2, Ye2, toReactive, toReadonly, RefImpl, Je2, CustomRefImpl, ObjectRefImpl, GetterRefImpl, ComputedRefImpl, Ze2, Xe2, Qe2, et2, tt2, nt2, rt2, ot2, st2, it2, at2, lt2, getId, ct2, ut2, pt2, dt2, ft2, useSSRContext, ht2, isTeleport, isTeleportDisabled, isTeleportDeferred, isTargetSVG, isTargetMathML, resolveTarget, gt2, mt2, yt2, vt2, _t2, bt2, recursiveGetSubtree, kt2, Ct2, St2, logMismatchError, getContainerType, isComment, Tt2, wt2, Rt2, At2, isAsyncWrapper, isKeepAlive, Et2, createHook, xt2, Pt2, Ot2, Nt2, $t2, Mt2, Ht2, Vt2, Dt2, Lt2, It2, getPublicInstance, jt2, hasSetupBinding, Ft2, Bt3, Ut2, zt2, Wt2, qt2, getModelModifiers, Kt2, getFunctionalFallthrough, filterModelListeners, Gt2, createInternalObject, isInternalObject, Yt2, isInternalKey, normalizeSlotValue, normalizeSlot, normalizeObjectSlots, normalizeVNodeSlots, assignSlots, Jt2, isSuspense, Zt2, Xt2, Qt2, en2, tn2, nn2, rn2, on3, sn2, normalizeKey, normalizeRef, createVNode, an2, ln2, cn2, getCurrentInstance, un2, pn2, setCurrentInstance, unsetCurrentInstance, dn2, fn, hn2, gn2, computed, mn2, yn, vn, _n2, setDevtoolsHook, bn, kn, Cn, Sn, Tn, wn, Rn, An, En2, xn, callHook, hasExplicitCallback, Pn, On, Nn, $n, Mn, Hn, Vn, Dn, Ln, In, jn, Fn, Bn, Un, getNow, isNativeOn, patchProp, zn, Wn, VueElement, qn, Kn, Gn, Yn, Jn, getModelAssigner, Zn, Xn, Qn, er, tr, nr, rr, or, sr, ir, ar, lr, render, createApp, createSSRApp, cr, initDirectivesForSSR, ur, VueResolver, pr, dr, fr, hr, gr, mr, yr, vr, _r, br, kr, Cr, Sr, Tr, wr, Rr, getClientManifest, Ar, Er, xr, Pr, DevalueError, Or, Nr, $r, Mr, Hr, Vr, Dr, Lr, Ir, jr, Fr, Br, Ur, zr;
var init_renderer = __esm({
  ".output/server/chunks/routes/renderer.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    __name(getModuleDependencies, "getModuleDependencies");
    __name(getRequestDependencies, "getRequestDependencies");
    __name(renderStyles, "renderStyles");
    __name(renderResourceHints, "renderResourceHints");
    __name(renderResourceHeaders, "renderResourceHeaders");
    __name(getPreloadLinks, "getPreloadLinks");
    __name(getPrefetchLinks, "getPrefetchLinks");
    __name(renderScripts, "renderScripts");
    __name(createRenderer$1, "createRenderer$1");
    __name(flatHooks, "flatHooks");
    p = (() => {
      if (console.createTask) return console.createTask;
      const e5 = { run: /* @__PURE__ */ __name((e6) => e6(), "run") };
      return () => e5;
    })();
    __name(callHooks, "callHooks");
    __name(serialTaskCaller, "serialTaskCaller");
    __name(parallelTaskCaller, "parallelTaskCaller");
    __name(callEachWith, "callEachWith");
    d = class {
      static {
        __name(this, "d");
      }
      _hooks;
      _before;
      _after;
      _deprecatedHooks;
      _deprecatedMessages;
      constructor() {
        this._hooks = {}, this._before = void 0, this._after = void 0, this._deprecatedMessages = void 0, this._deprecatedHooks = {}, this.hook = this.hook.bind(this), this.callHook = this.callHook.bind(this), this.callHookWith = this.callHookWith.bind(this);
      }
      hook(e5, t4, n = {}) {
        if (!e5 || "function" != typeof t4) return () => {
        };
        const r7 = e5;
        let o4;
        for (; this._deprecatedHooks[e5]; ) o4 = this._deprecatedHooks[e5], e5 = o4.to;
        if (o4 && !n.allowDeprecated) {
          let e6 = o4.message;
          e6 || (e6 = `${r7} hook has been deprecated` + (o4.to ? `, please use ${o4.to}` : "")), this._deprecatedMessages || (this._deprecatedMessages = /* @__PURE__ */ new Set()), this._deprecatedMessages.has(e6) || (console.warn(e6), this._deprecatedMessages.add(e6));
        }
        if (!t4.name) try {
          Object.defineProperty(t4, "name", { get: /* @__PURE__ */ __name(() => "_" + e5.replace(/\W+/g, "_") + "_hook_cb", "get"), configurable: true });
        } catch {
        }
        return this._hooks[e5] = this._hooks[e5] || [], this._hooks[e5].push(t4), () => {
          t4 && (this.removeHook(e5, t4), t4 = void 0);
        };
      }
      hookOnce(e5, t4) {
        let n, _function = /* @__PURE__ */ __name((...e6) => ("function" == typeof n && n(), n = void 0, _function = void 0, t4(...e6)), "_function");
        return n = this.hook(e5, _function), n;
      }
      removeHook(e5, t4) {
        const n = this._hooks[e5];
        if (n) {
          const r7 = n.indexOf(t4);
          -1 !== r7 && n.splice(r7, 1), 0 === n.length && (this._hooks[e5] = void 0);
        }
      }
      deprecateHook(e5, t4) {
        this._deprecatedHooks[e5] = "string" == typeof t4 ? { to: t4 } : t4;
        const n = this._hooks[e5] || [];
        this._hooks[e5] = void 0;
        for (const t5 of n) this.hook(e5, t5);
      }
      deprecateHooks(e5) {
        for (const t4 in e5) this.deprecateHook(t4, e5[t4]);
      }
      addHooks(e5) {
        const t4 = flatHooks(e5), n = Object.keys(t4).map((e6) => this.hook(e6, t4[e6]));
        return () => {
          for (const e6 of n) e6();
          n.length = 0;
        };
      }
      removeHooks(e5) {
        const t4 = flatHooks(e5);
        for (const e6 in t4) this.removeHook(e6, t4[e6]);
      }
      removeAllHooks() {
        this._hooks = {};
      }
      callHook(e5, ...t4) {
        return this.callHookWith(serialTaskCaller, e5, t4);
      }
      callHookParallel(e5, ...t4) {
        return this.callHookWith(parallelTaskCaller, e5, t4);
      }
      callHookWith(e5, t4, n) {
        const r7 = this._before || this._after ? { name: t4, args: n, context: {} } : void 0;
        this._before && callEachWith(this._before, r7);
        const o4 = e5(this._hooks[t4] ? [...this._hooks[t4]] : [], n, t4);
        return o4 instanceof Promise ? o4.finally(() => {
          this._after && r7 && callEachWith(this._after, r7);
        }) : (this._after && r7 && callEachWith(this._after, r7), o4);
      }
      beforeEach(e5) {
        return this._before = this._before || [], this._before.push(e5), () => {
          if (void 0 !== this._before) {
            const t4 = this._before.indexOf(e5);
            -1 !== t4 && this._before.splice(t4, 1);
          }
        };
      }
      afterEach(e5) {
        return this._after = this._after || [], this._after.push(e5), () => {
          if (void 0 !== this._after) {
            const t4 = this._after.indexOf(e5);
            -1 !== t4 && this._after.splice(t4, 1);
          }
        };
      }
    };
    f = /* @__PURE__ */ new Set(["meta", "link", "base"]);
    g2 = /* @__PURE__ */ new Set(["link", "style", "script", "noscript"]);
    m = /* @__PURE__ */ new Set(["title", "titleTemplate", "script", "style", "noscript"]);
    y2 = /* @__PURE__ */ new Set(["title", "base", "htmlAttrs", "bodyAttrs", "meta", "link", "style", "script", "noscript"]);
    v = /* @__PURE__ */ new Set(["base", "title", "titleTemplate", "bodyAttrs", "htmlAttrs", "templateParams"]);
    _ = /* @__PURE__ */ new Set(["key", "tagPosition", "tagPriority", "tagDuplicateStrategy", "innerHTML", "textContent", "processTemplateParams"]);
    b2 = /* @__PURE__ */ new Set(["templateParams", "htmlAttrs", "bodyAttrs"]);
    k = /* @__PURE__ */ new Set(["theme-color", "google-site-verification", "og", "article", "book", "profile", "twitter", "author"]);
    C = ["name", "property", "http-equiv"];
    S = /* @__PURE__ */ new Set(["viewport", "description", "keywords", "robots"]);
    __name(dedupeKey, "dedupeKey");
    __name(hashTag, "hashTag");
    __name(walkResolver, "walkResolver");
    __name(normalizeProps$1, "normalizeProps$1");
    __name(normalizeTag, "normalizeTag");
    __name(normalizeEntryToTags, "normalizeEntryToTags");
    sortTags = /* @__PURE__ */ __name((e5, t4) => e5._w === t4._w ? e5._p - t4._p : e5._w - t4._w, "sortTags");
    T = { base: -10, title: 10 };
    w = { critical: -8, high: -1, low: 2 };
    R = { meta: { "content-security-policy": -30, charset: -20, viewport: -15 }, link: { preconnect: 20, stylesheet: 60, preload: 70, modulepreload: 70, prefetch: 90, "dns-prefetch": 90, prerender: 90 }, script: { async: 30, defer: 80, sync: 50 }, style: { imported: 40, sync: 60 } };
    A = /@import/;
    isTruthy = /* @__PURE__ */ __name((e5) => "" === e5 || true === e5, "isTruthy");
    __name(tagWeight, "tagWeight");
    __name(registerPlugin, "registerPlugin");
    __name(createUnhead, "createUnhead");
    __name(encodeAttribute, "encodeAttribute");
    __name(propsToString, "propsToString");
    __name(tagToString, "tagToString");
    __name(renderSSRHead, "renderSSRHead");
    __name(defineHeadPlugin, "defineHeadPlugin");
    E = "%separator";
    __name(processTemplateParams, "processTemplateParams");
    formatKey = /* @__PURE__ */ __name((e5) => e5.includes(":key") ? e5 : e5.split(":").join(":key:"), "formatKey");
    x2 = { key: "aliasSorting", hooks: { "tags:resolve": /* @__PURE__ */ __name((e5) => {
      let t4 = false;
      for (const n of e5.tags) {
        const r7 = n.tagPriority;
        if (!r7) continue;
        const o4 = String(r7);
        if (o4.startsWith("before:")) {
          const r8 = formatKey(o4.slice(7)), s4 = e5.tagMap.get(r8);
          s4 && ("number" == typeof s4.tagPriority && (n.tagPriority = s4.tagPriority), n._p = s4._p - 1, t4 = true);
        } else if (o4.startsWith("after:")) {
          const r8 = formatKey(o4.slice(6)), s4 = e5.tagMap.get(r8);
          s4 && ("number" == typeof s4.tagPriority && (n.tagPriority = s4.tagPriority), n._p = s4._p + 1, t4 = true);
        }
      }
      t4 && (e5.tags = e5.tags.sort(sortTags));
    }, "tags:resolve") } };
    P = defineHeadPlugin({ key: "deprecations", hooks: { "entries:normalize": /* @__PURE__ */ __name(({ tags: e5 }) => {
      for (const t4 of e5) t4.props.children && (t4.innerHTML = t4.props.children, delete t4.props.children), t4.props.hid && (t4.key = t4.props.hid, delete t4.props.hid), t4.props.vmid && (t4.key = t4.props.vmid, delete t4.props.vmid), t4.props.body && (t4.tagPosition = "bodyClose", delete t4.props.body);
    }, "entries:normalize") } });
    __name(walkPromises, "walkPromises");
    O = defineHeadPlugin({ key: "promises", hooks: { "entries:resolve": /* @__PURE__ */ __name(async (e5) => {
      const t4 = [];
      for (const n in e5.entries) e5.entries[n]._promisesProcessed || t4.push(walkPromises(e5.entries[n].input).then((t5) => {
        e5.entries[n].input = t5, e5.entries[n]._promisesProcessed = true;
      }));
      await Promise.all(t4);
    }, "entries:resolve") } });
    N = { meta: "content", link: "href", htmlAttrs: "lang" };
    $ = ["innerHTML", "textContent"];
    M = defineHeadPlugin((e5) => ({ key: "template-params", hooks: { "entries:normalize": /* @__PURE__ */ __name((t4) => {
      const n = t4.tags.filter((e6) => "templateParams" === e6.tag && "server" === e6.mode)?.[0]?.props || {};
      Object.keys(n).length && (e5._ssrPayload = { templateParams: { ...e5._ssrPayload?.templateParams || {}, ...n } });
    }, "entries:normalize"), "tags:resolve": /* @__PURE__ */ __name(({ tagMap: t4, tags: n }) => {
      const r7 = t4.get("templateParams")?.props || {}, o4 = r7.separator || "|";
      delete r7.separator, r7.pageTitle = processTemplateParams(r7.pageTitle || e5._title || "", r7, o4);
      for (const e6 of n) {
        if (false === e6.processTemplateParams) continue;
        const t5 = N[e6.tag];
        if (t5 && "string" == typeof e6.props[t5]) e6.props[t5] = processTemplateParams(e6.props[t5], r7, o4);
        else if (e6.processTemplateParams || "titleTemplate" === e6.tag || "title" === e6.tag) for (const t6 of $) "string" == typeof e6[t6] && (e6[t6] = processTemplateParams(e6[t6], r7, o4, "script" === e6.tag && e6.props.type.endsWith("json")));
      }
      e5._templateParams = r7, e5._separator = o4;
    }, "tags:resolve"), "tags:afterResolve": /* @__PURE__ */ __name(({ tagMap: t4 }) => {
      const n = t4.get("title");
      n?.textContent && false !== n.processTemplateParams && (n.textContent = processTemplateParams(n.textContent, e5._templateParams, e5._separator));
    }, "tags:afterResolve") } }));
    __name(makeMap, "makeMap");
    H = {};
    V = [];
    NOOP = /* @__PURE__ */ __name(() => {
    }, "NOOP");
    NO = /* @__PURE__ */ __name(() => false, "NO");
    isOn = /* @__PURE__ */ __name((e5) => 111 === e5.charCodeAt(0) && 110 === e5.charCodeAt(1) && (e5.charCodeAt(2) > 122 || e5.charCodeAt(2) < 97), "isOn");
    isModelListener = /* @__PURE__ */ __name((e5) => e5.startsWith("onUpdate:"), "isModelListener");
    D = Object.assign;
    remove = /* @__PURE__ */ __name((e5, t4) => {
      const n = e5.indexOf(t4);
      n > -1 && e5.splice(n, 1);
    }, "remove");
    L = Object.prototype.hasOwnProperty;
    hasOwn = /* @__PURE__ */ __name((e5, t4) => L.call(e5, t4), "hasOwn");
    I = Array.isArray;
    isMap = /* @__PURE__ */ __name((e5) => "[object Map]" === toTypeString(e5), "isMap");
    isSet = /* @__PURE__ */ __name((e5) => "[object Set]" === toTypeString(e5), "isSet");
    isDate = /* @__PURE__ */ __name((e5) => "[object Date]" === toTypeString(e5), "isDate");
    isRegExp = /* @__PURE__ */ __name((e5) => "[object RegExp]" === toTypeString(e5), "isRegExp");
    isFunction = /* @__PURE__ */ __name((e5) => "function" == typeof e5, "isFunction");
    isString = /* @__PURE__ */ __name((e5) => "string" == typeof e5, "isString");
    isSymbol = /* @__PURE__ */ __name((e5) => "symbol" == typeof e5, "isSymbol");
    isObject = /* @__PURE__ */ __name((e5) => null !== e5 && "object" == typeof e5, "isObject");
    isPromise = /* @__PURE__ */ __name((e5) => (isObject(e5) || isFunction(e5)) && isFunction(e5.then) && isFunction(e5.catch), "isPromise");
    j = Object.prototype.toString;
    toTypeString = /* @__PURE__ */ __name((e5) => j.call(e5), "toTypeString");
    toRawType = /* @__PURE__ */ __name((e5) => toTypeString(e5).slice(8, -1), "toRawType");
    isPlainObject = /* @__PURE__ */ __name((e5) => "[object Object]" === toTypeString(e5), "isPlainObject");
    isIntegerKey = /* @__PURE__ */ __name((e5) => isString(e5) && "NaN" !== e5 && "-" !== e5[0] && "" + parseInt(e5, 10) === e5, "isIntegerKey");
    F = makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
    B = makeMap("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo");
    cacheStringFunction = /* @__PURE__ */ __name((e5) => {
      const t4 = /* @__PURE__ */ Object.create(null);
      return (n) => t4[n] || (t4[n] = e5(n));
    }, "cacheStringFunction");
    U = /-\w/g;
    z = cacheStringFunction((e5) => e5.replace(U, (e6) => e6.slice(1).toUpperCase()));
    W = /\B([A-Z])/g;
    q2 = cacheStringFunction((e5) => e5.replace(W, "-$1").toLowerCase());
    K = cacheStringFunction((e5) => e5.charAt(0).toUpperCase() + e5.slice(1));
    G = cacheStringFunction((e5) => e5 ? `on${K(e5)}` : "");
    hasChanged = /* @__PURE__ */ __name((e5, t4) => !Object.is(e5, t4), "hasChanged");
    invokeArrayFns = /* @__PURE__ */ __name((e5, ...t4) => {
      for (let n = 0; n < e5.length; n++) e5[n](...t4);
    }, "invokeArrayFns");
    def = /* @__PURE__ */ __name((e5, t4, n, r7 = false) => {
      Object.defineProperty(e5, t4, { configurable: true, enumerable: false, writable: r7, value: n });
    }, "def");
    looseToNumber = /* @__PURE__ */ __name((e5) => {
      const t4 = parseFloat(e5);
      return isNaN(t4) ? e5 : t4;
    }, "looseToNumber");
    toNumber = /* @__PURE__ */ __name((e5) => {
      const t4 = isString(e5) ? Number(e5) : NaN;
      return isNaN(t4) ? e5 : t4;
    }, "toNumber");
    getGlobalThis = /* @__PURE__ */ __name(() => Y2 || (Y2 = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : void 0 !== ur2 ? ur2 : {}), "getGlobalThis");
    J2 = /^[_$a-zA-Z\xA0-\uFFFF][_$a-zA-Z0-9\xA0-\uFFFF]*$/;
    Z2 = { 1: "TEXT", 2: "CLASS", 4: "STYLE", 8: "PROPS", 16: "FULL_PROPS", 32: "NEED_HYDRATION", 64: "STABLE_FRAGMENT", 128: "KEYED_FRAGMENT", 256: "UNKEYED_FRAGMENT", 512: "NEED_PATCH", 1024: "DYNAMIC_SLOTS", 2048: "DEV_ROOT_FRAGMENT", [-1]: "CACHED", [-2]: "BAIL" };
    X = { 1: "STABLE", 2: "DYNAMIC", 3: "FORWARDED" };
    Q2 = makeMap("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
    ee2 = Q2;
    __name(generateCodeFrame, "generateCodeFrame");
    __name(normalizeStyle, "normalizeStyle");
    te2 = /;(?![^(]*\))/g;
    ne2 = /:([^]+)/;
    re2 = /\/\*[^]*?\*\//g;
    __name(parseStringStyle, "parseStringStyle");
    __name(stringifyStyle, "stringifyStyle");
    __name(normalizeClass, "normalizeClass");
    __name(normalizeProps, "normalizeProps");
    oe = makeMap("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot");
    se = makeMap("svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view");
    ie = makeMap("annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics");
    ae = makeMap("area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr");
    le2 = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly";
    ce2 = makeMap(le2);
    ue2 = makeMap(le2 + ",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");
    __name(includeBooleanAttr, "includeBooleanAttr");
    pe2 = /[>/="'\u0009\u000a\u000c\u0020]/;
    de2 = {};
    __name(isSSRSafeAttrName, "isSSRSafeAttrName");
    fe2 = { acceptCharset: "accept-charset", className: "class", htmlFor: "for", httpEquiv: "http-equiv" };
    he2 = makeMap("accept,accept-charset,accesskey,action,align,allow,alt,async,autocapitalize,autocomplete,autofocus,autoplay,background,bgcolor,border,buffered,capture,challenge,charset,checked,cite,class,code,codebase,color,cols,colspan,content,contenteditable,contextmenu,controls,coords,crossorigin,csp,data,datetime,decoding,default,defer,dir,dirname,disabled,download,draggable,dropzone,enctype,enterkeyhint,for,form,formaction,formenctype,formmethod,formnovalidate,formtarget,headers,height,hidden,high,href,hreflang,http-equiv,icon,id,importance,inert,integrity,ismap,itemprop,keytype,kind,label,lang,language,loading,list,loop,low,manifest,max,maxlength,minlength,media,min,multiple,muted,name,novalidate,open,optimum,pattern,ping,placeholder,poster,preload,radiogroup,readonly,referrerpolicy,rel,required,reversed,rows,rowspan,sandbox,scope,scoped,selected,shape,size,sizes,slot,span,spellcheck,src,srcdoc,srclang,srcset,start,step,style,summary,tabindex,target,title,translate,type,usemap,value,width,wrap");
    ge2 = makeMap("xmlns,accent-height,accumulate,additive,alignment-baseline,alphabetic,amplitude,arabic-form,ascent,attributeName,attributeType,azimuth,baseFrequency,baseline-shift,baseProfile,bbox,begin,bias,by,calcMode,cap-height,class,clip,clipPathUnits,clip-path,clip-rule,color,color-interpolation,color-interpolation-filters,color-profile,color-rendering,contentScriptType,contentStyleType,crossorigin,cursor,cx,cy,d,decelerate,descent,diffuseConstant,direction,display,divisor,dominant-baseline,dur,dx,dy,edgeMode,elevation,enable-background,end,exponent,fill,fill-opacity,fill-rule,filter,filterRes,filterUnits,flood-color,flood-opacity,font-family,font-size,font-size-adjust,font-stretch,font-style,font-variant,font-weight,format,from,fr,fx,fy,g1,g2,glyph-name,glyph-orientation-horizontal,glyph-orientation-vertical,glyphRef,gradientTransform,gradientUnits,hanging,height,href,hreflang,horiz-adv-x,horiz-origin-x,id,ideographic,image-rendering,in,in2,intercept,k,k1,k2,k3,k4,kernelMatrix,kernelUnitLength,kerning,keyPoints,keySplines,keyTimes,lang,lengthAdjust,letter-spacing,lighting-color,limitingConeAngle,local,marker-end,marker-mid,marker-start,markerHeight,markerUnits,markerWidth,mask,maskContentUnits,maskUnits,mathematical,max,media,method,min,mode,name,numOctaves,offset,opacity,operator,order,orient,orientation,origin,overflow,overline-position,overline-thickness,panose-1,paint-order,path,pathLength,patternContentUnits,patternTransform,patternUnits,ping,pointer-events,points,pointsAtX,pointsAtY,pointsAtZ,preserveAlpha,preserveAspectRatio,primitiveUnits,r,radius,referrerPolicy,refX,refY,rel,rendering-intent,repeatCount,repeatDur,requiredExtensions,requiredFeatures,restart,result,rotate,rx,ry,scale,seed,shape-rendering,slope,spacing,specularConstant,specularExponent,speed,spreadMethod,startOffset,stdDeviation,stemh,stemv,stitchTiles,stop-color,stop-opacity,strikethrough-position,strikethrough-thickness,string,stroke,stroke-dasharray,stroke-dashoffset,stroke-linecap,stroke-linejoin,stroke-miterlimit,stroke-opacity,stroke-width,style,surfaceScale,systemLanguage,tabindex,tableValues,target,targetX,targetY,text-anchor,text-decoration,text-rendering,textLength,to,transform,transform-origin,type,u1,u2,underline-position,underline-thickness,unicode,unicode-bidi,unicode-range,units-per-em,v-alphabetic,v-hanging,v-ideographic,v-mathematical,values,vector-effect,version,vert-adv-y,vert-origin-x,vert-origin-y,viewBox,viewTarget,visibility,width,widths,word-spacing,writing-mode,x,x-height,x1,x2,xChannelSelector,xlink:actuate,xlink:arcrole,xlink:href,xlink:role,xlink:show,xlink:title,xlink:type,xmlns:xlink,xml:base,xml:lang,xml:space,y,y1,y2,yChannelSelector,z,zoomAndPan");
    me2 = makeMap("accent,accentunder,actiontype,align,alignmentscope,altimg,altimg-height,altimg-valign,altimg-width,alttext,bevelled,close,columnsalign,columnlines,columnspan,denomalign,depth,dir,display,displaystyle,encoding,equalcolumns,equalrows,fence,fontstyle,fontweight,form,frame,framespacing,groupalign,height,href,id,indentalign,indentalignfirst,indentalignlast,indentshift,indentshiftfirst,indentshiftlast,indextype,justify,largetop,largeop,lquote,lspace,mathbackground,mathcolor,mathsize,mathvariant,maxsize,minlabelspacing,mode,other,overflow,position,rowalign,rowlines,rowspan,rquote,rspace,scriptlevel,scriptminsize,scriptsizemultiplier,selection,separator,separators,shift,side,src,stackalign,stretchy,subscriptshift,superscriptshift,symmetric,voffset,width,widths,xlink:href,xlink:show,xlink:type,xmlns");
    __name(isRenderableAttrValue, "isRenderableAttrValue");
    ye2 = /["'&<>]/;
    __name(escapeHtml, "escapeHtml");
    ve2 = /^-?>|<!--|-->|--!>|<!-$/g;
    __name(escapeHtmlComment, "escapeHtmlComment");
    _e2 = /[ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g;
    __name(looseEqual, "looseEqual");
    __name(looseIndexOf, "looseIndexOf");
    isRef$1 = /* @__PURE__ */ __name((e5) => !(!e5 || true !== e5.__v_isRef), "isRef$1");
    toDisplayString = /* @__PURE__ */ __name((e5) => isString(e5) ? e5 : null == e5 ? "" : I(e5) || isObject(e5) && (e5.toString === j || !isFunction(e5.toString)) ? isRef$1(e5) ? toDisplayString(e5.value) : JSON.stringify(e5, replacer, 2) : String(e5), "toDisplayString");
    replacer = /* @__PURE__ */ __name((e5, t4) => isRef$1(t4) ? replacer(e5, t4.value) : isMap(t4) ? { [`Map(${t4.size})`]: [...t4.entries()].reduce((e6, [t5, n], r7) => (e6[stringifySymbol(t5, r7) + " =>"] = n, e6), {}) } : isSet(t4) ? { [`Set(${t4.size})`]: [...t4.values()].map((e6) => stringifySymbol(e6)) } : isSymbol(t4) ? stringifySymbol(t4) : !isObject(t4) || I(t4) || isPlainObject(t4) ? t4 : String(t4), "replacer");
    stringifySymbol = /* @__PURE__ */ __name((e5, t4 = "") => {
      var n;
      return isSymbol(e5) ? `Symbol(${null != (n = e5.description) ? n : t4})` : e5;
    }, "stringifySymbol");
    __name(normalizeCssVarValue, "normalizeCssVarValue");
    be = Object.freeze(Object.defineProperty({ __proto__: null, EMPTY_ARR: V, EMPTY_OBJ: H, NO, NOOP, PatchFlagNames: Z2, PatchFlags: { TEXT: 1, 1: "TEXT", CLASS: 2, 2: "CLASS", STYLE: 4, 4: "STYLE", PROPS: 8, 8: "PROPS", FULL_PROPS: 16, 16: "FULL_PROPS", NEED_HYDRATION: 32, 32: "NEED_HYDRATION", STABLE_FRAGMENT: 64, 64: "STABLE_FRAGMENT", KEYED_FRAGMENT: 128, 128: "KEYED_FRAGMENT", UNKEYED_FRAGMENT: 256, 256: "UNKEYED_FRAGMENT", NEED_PATCH: 512, 512: "NEED_PATCH", DYNAMIC_SLOTS: 1024, 1024: "DYNAMIC_SLOTS", DEV_ROOT_FRAGMENT: 2048, 2048: "DEV_ROOT_FRAGMENT", CACHED: -1, "-1": "CACHED", BAIL: -2, "-2": "BAIL" }, ShapeFlags: { ELEMENT: 1, 1: "ELEMENT", FUNCTIONAL_COMPONENT: 2, 2: "FUNCTIONAL_COMPONENT", STATEFUL_COMPONENT: 4, 4: "STATEFUL_COMPONENT", TEXT_CHILDREN: 8, 8: "TEXT_CHILDREN", ARRAY_CHILDREN: 16, 16: "ARRAY_CHILDREN", SLOTS_CHILDREN: 32, 32: "SLOTS_CHILDREN", TELEPORT: 64, 64: "TELEPORT", SUSPENSE: 128, 128: "SUSPENSE", COMPONENT_SHOULD_KEEP_ALIVE: 256, 256: "COMPONENT_SHOULD_KEEP_ALIVE", COMPONENT_KEPT_ALIVE: 512, 512: "COMPONENT_KEPT_ALIVE", COMPONENT: 6, 6: "COMPONENT" }, SlotFlags: { STABLE: 1, 1: "STABLE", DYNAMIC: 2, 2: "DYNAMIC", FORWARDED: 3, 3: "FORWARDED" }, camelize: z, capitalize: K, cssVarNameEscapeSymbolsRE: _e2, def, escapeHtml, escapeHtmlComment, extend: D, genCacheKey: /* @__PURE__ */ __name(function(e5, t4) {
      return e5 + JSON.stringify(t4, (e6, t5) => "function" == typeof t5 ? t5.toString() : t5);
    }, "genCacheKey"), genPropsAccessExp: /* @__PURE__ */ __name(function(e5) {
      return J2.test(e5) ? `__props.${e5}` : `__props[${JSON.stringify(e5)}]`;
    }, "genPropsAccessExp"), generateCodeFrame, getEscapedCssVarName: /* @__PURE__ */ __name(function(e5, t4) {
      return e5.replace(_e2, (e6) => t4 ? '"' === e6 ? '\\\\\\"' : `\\\\${e6}` : `\\${e6}`);
    }, "getEscapedCssVarName"), getGlobalThis, hasChanged, hasOwn, hyphenate: q2, includeBooleanAttr, invokeArrayFns, isArray: I, isBooleanAttr: ue2, isBuiltInDirective: B, isDate, isFunction, isGloballyAllowed: Q2, isGloballyWhitelisted: ee2, isHTMLTag: oe, isIntegerKey, isKnownHtmlAttr: he2, isKnownMathMLAttr: me2, isKnownSvgAttr: ge2, isMap, isMathMLTag: ie, isModelListener, isObject, isOn, isPlainObject, isPromise, isRegExp, isRenderableAttrValue, isReservedProp: F, isSSRSafeAttrName, isSVGTag: se, isSet, isSpecialBooleanAttr: ce2, isString, isSymbol, isVoidTag: ae, looseEqual, looseIndexOf, looseToNumber, makeMap, normalizeClass, normalizeCssVarValue, normalizeProps, normalizeStyle, objectToString: j, parseStringStyle, propsToAttrMap: fe2, remove, slotFlagsText: X, stringifyStyle, toDisplayString, toHandlerKey: G, toNumber, toRawType, toTypeString }, Symbol.toStringTag, { value: "Module" }));
    EffectScope = class {
      static {
        __name(this, "EffectScope");
      }
      constructor(e5 = false) {
        this.detached = e5, this._active = true, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = false, this.__v_skip = true, this.parent = ke2, !e5 && ke2 && (this.index = (ke2.scopes || (ke2.scopes = [])).push(this) - 1);
      }
      get active() {
        return this._active;
      }
      pause() {
        if (this._active) {
          let e5, t4;
          if (this._isPaused = true, this.scopes) for (e5 = 0, t4 = this.scopes.length; e5 < t4; e5++) this.scopes[e5].pause();
          for (e5 = 0, t4 = this.effects.length; e5 < t4; e5++) this.effects[e5].pause();
        }
      }
      resume() {
        if (this._active && this._isPaused) {
          let e5, t4;
          if (this._isPaused = false, this.scopes) for (e5 = 0, t4 = this.scopes.length; e5 < t4; e5++) this.scopes[e5].resume();
          for (e5 = 0, t4 = this.effects.length; e5 < t4; e5++) this.effects[e5].resume();
        }
      }
      run(e5) {
        if (this._active) {
          const t4 = ke2;
          try {
            return ke2 = this, e5();
          } finally {
            ke2 = t4;
          }
        }
      }
      on() {
        1 === ++this._on && (this.prevScope = ke2, ke2 = this);
      }
      off() {
        this._on > 0 && 0 === --this._on && (ke2 = this.prevScope, this.prevScope = void 0);
      }
      stop(e5) {
        if (this._active) {
          let t4, n;
          for (this._active = false, t4 = 0, n = this.effects.length; t4 < n; t4++) this.effects[t4].stop();
          for (this.effects.length = 0, t4 = 0, n = this.cleanups.length; t4 < n; t4++) this.cleanups[t4]();
          if (this.cleanups.length = 0, this.scopes) {
            for (t4 = 0, n = this.scopes.length; t4 < n; t4++) this.scopes[t4].stop(true);
            this.scopes.length = 0;
          }
          if (!this.detached && this.parent && !e5) {
            const e6 = this.parent.scopes.pop();
            e6 && e6 !== this && (this.parent.scopes[this.index] = e6, e6.index = this.index);
          }
          this.parent = void 0;
        }
      }
    };
    __name(getCurrentScope, "getCurrentScope");
    Se2 = /* @__PURE__ */ new WeakSet();
    ReactiveEffect = class {
      static {
        __name(this, "ReactiveEffect");
      }
      constructor(e5) {
        this.fn = e5, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ke2 && ke2.active && ke2.effects.push(this);
      }
      pause() {
        this.flags |= 64;
      }
      resume() {
        64 & this.flags && (this.flags &= -65, Se2.has(this) && (Se2.delete(this), this.trigger()));
      }
      notify() {
        2 & this.flags && !(32 & this.flags) || 8 & this.flags || batch(this);
      }
      run() {
        if (!(1 & this.flags)) return this.fn();
        this.flags |= 2, cleanupEffect(this), prepareDeps(this);
        const e5 = Ce2, t4 = Ae2;
        Ce2 = this, Ae2 = true;
        try {
          return this.fn();
        } finally {
          cleanupDeps(this), Ce2 = e5, Ae2 = t4, this.flags &= -3;
        }
      }
      stop() {
        if (1 & this.flags) {
          for (let e5 = this.deps; e5; e5 = e5.nextDep) removeSub(e5);
          this.deps = this.depsTail = void 0, cleanupEffect(this), this.onStop && this.onStop(), this.flags &= -2;
        }
      }
      trigger() {
        64 & this.flags ? Se2.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
      }
      runIfDirty() {
        isDirty(this) && this.run();
      }
      get dirty() {
        return isDirty(this);
      }
    };
    Re2 = 0;
    __name(batch, "batch");
    __name(startBatch, "startBatch");
    __name(endBatch, "endBatch");
    __name(prepareDeps, "prepareDeps");
    __name(cleanupDeps, "cleanupDeps");
    __name(isDirty, "isDirty");
    __name(refreshComputed, "refreshComputed");
    __name(removeSub, "removeSub");
    __name(removeDep, "removeDep");
    Ae2 = true;
    Ee2 = [];
    __name(pauseTracking, "pauseTracking");
    __name(resetTracking, "resetTracking");
    __name(cleanupEffect, "cleanupEffect");
    xe2 = 0;
    Link = class {
      static {
        __name(this, "Link");
      }
      constructor(e5, t4) {
        this.sub = e5, this.dep = t4, this.version = t4.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
      }
    };
    Dep = class {
      static {
        __name(this, "Dep");
      }
      constructor(e5) {
        this.computed = e5, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = true;
      }
      track(e5) {
        if (!Ce2 || !Ae2 || Ce2 === this.computed) return;
        let t4 = this.activeLink;
        if (void 0 === t4 || t4.sub !== Ce2) t4 = this.activeLink = new Link(Ce2, this), Ce2.deps ? (t4.prevDep = Ce2.depsTail, Ce2.depsTail.nextDep = t4, Ce2.depsTail = t4) : Ce2.deps = Ce2.depsTail = t4, addSub(t4);
        else if (-1 === t4.version && (t4.version = this.version, t4.nextDep)) {
          const e6 = t4.nextDep;
          e6.prevDep = t4.prevDep, t4.prevDep && (t4.prevDep.nextDep = e6), t4.prevDep = Ce2.depsTail, t4.nextDep = void 0, Ce2.depsTail.nextDep = t4, Ce2.depsTail = t4, Ce2.deps === t4 && (Ce2.deps = e6);
        }
        return t4;
      }
      trigger(e5) {
        this.version++, xe2++, this.notify(e5);
      }
      notify(e5) {
        startBatch();
        try {
          0;
          for (let e6 = this.subs; e6; e6 = e6.prevSub) e6.sub.notify() && e6.sub.dep.notify();
        } finally {
          endBatch();
        }
      }
    };
    __name(addSub, "addSub");
    Pe2 = /* @__PURE__ */ new WeakMap();
    Oe2 = /* @__PURE__ */ Symbol("");
    Ne2 = /* @__PURE__ */ Symbol("");
    $e2 = /* @__PURE__ */ Symbol("");
    __name(track, "track");
    __name(trigger, "trigger");
    __name(reactiveReadArray, "reactiveReadArray");
    __name(shallowReadArray, "shallowReadArray");
    __name(toWrapped, "toWrapped");
    Me2 = { __proto__: null, [Symbol.iterator]() {
      return iterator(this, Symbol.iterator, (e5) => toWrapped(this, e5));
    }, concat(...e5) {
      return reactiveReadArray(this).concat(...e5.map((e6) => I(e6) ? reactiveReadArray(e6) : e6));
    }, entries() {
      return iterator(this, "entries", (e5) => (e5[1] = toWrapped(this, e5[1]), e5));
    }, every(e5, t4) {
      return apply(this, "every", e5, t4, void 0, arguments);
    }, filter(e5, t4) {
      return apply(this, "filter", e5, t4, (e6) => e6.map((e7) => toWrapped(this, e7)), arguments);
    }, find(e5, t4) {
      return apply(this, "find", e5, t4, (e6) => toWrapped(this, e6), arguments);
    }, findIndex(e5, t4) {
      return apply(this, "findIndex", e5, t4, void 0, arguments);
    }, findLast(e5, t4) {
      return apply(this, "findLast", e5, t4, (e6) => toWrapped(this, e6), arguments);
    }, findLastIndex(e5, t4) {
      return apply(this, "findLastIndex", e5, t4, void 0, arguments);
    }, forEach(e5, t4) {
      return apply(this, "forEach", e5, t4, void 0, arguments);
    }, includes(...e5) {
      return searchProxy(this, "includes", e5);
    }, indexOf(...e5) {
      return searchProxy(this, "indexOf", e5);
    }, join(e5) {
      return reactiveReadArray(this).join(e5);
    }, lastIndexOf(...e5) {
      return searchProxy(this, "lastIndexOf", e5);
    }, map(e5, t4) {
      return apply(this, "map", e5, t4, void 0, arguments);
    }, pop() {
      return noTracking(this, "pop");
    }, push(...e5) {
      return noTracking(this, "push", e5);
    }, reduce(e5, ...t4) {
      return reduce(this, "reduce", e5, t4);
    }, reduceRight(e5, ...t4) {
      return reduce(this, "reduceRight", e5, t4);
    }, shift() {
      return noTracking(this, "shift");
    }, some(e5, t4) {
      return apply(this, "some", e5, t4, void 0, arguments);
    }, splice(...e5) {
      return noTracking(this, "splice", e5);
    }, toReversed() {
      return reactiveReadArray(this).toReversed();
    }, toSorted(e5) {
      return reactiveReadArray(this).toSorted(e5);
    }, toSpliced(...e5) {
      return reactiveReadArray(this).toSpliced(...e5);
    }, unshift(...e5) {
      return noTracking(this, "unshift", e5);
    }, values() {
      return iterator(this, "values", (e5) => toWrapped(this, e5));
    } };
    __name(iterator, "iterator");
    He2 = Array.prototype;
    __name(apply, "apply");
    __name(reduce, "reduce");
    __name(searchProxy, "searchProxy");
    __name(noTracking, "noTracking");
    Ve2 = makeMap("__proto__,__v_isRef,__isVue");
    De2 = new Set(Object.getOwnPropertyNames(Symbol).filter((e5) => "arguments" !== e5 && "caller" !== e5).map((e5) => Symbol[e5]).filter(isSymbol));
    __name(hasOwnProperty, "hasOwnProperty");
    BaseReactiveHandler = class {
      static {
        __name(this, "BaseReactiveHandler");
      }
      constructor(e5 = false, t4 = false) {
        this._isReadonly = e5, this._isShallow = t4;
      }
      get(e5, t4, n) {
        if ("__v_skip" === t4) return e5.__v_skip;
        const r7 = this._isReadonly, o4 = this._isShallow;
        if ("__v_isReactive" === t4) return !r7;
        if ("__v_isReadonly" === t4) return r7;
        if ("__v_isShallow" === t4) return o4;
        if ("__v_raw" === t4) return n === (r7 ? o4 ? Ye2 : Ge2 : o4 ? Ke2 : qe2).get(e5) || Object.getPrototypeOf(e5) === Object.getPrototypeOf(n) ? e5 : void 0;
        const s4 = I(e5);
        if (!r7) {
          let e6;
          if (s4 && (e6 = Me2[t4])) return e6;
          if ("hasOwnProperty" === t4) return hasOwnProperty;
        }
        const i3 = Reflect.get(e5, t4, isRef(e5) ? e5 : n);
        if (isSymbol(t4) ? De2.has(t4) : Ve2(t4)) return i3;
        if (r7 || track(e5, 0, t4), o4) return i3;
        if (isRef(i3)) {
          const e6 = s4 && isIntegerKey(t4) ? i3 : i3.value;
          return r7 && isObject(e6) ? readonly(e6) : e6;
        }
        return isObject(i3) ? r7 ? readonly(i3) : reactive(i3) : i3;
      }
    };
    MutableReactiveHandler = class extends BaseReactiveHandler {
      static {
        __name(this, "MutableReactiveHandler");
      }
      constructor(e5 = false) {
        super(false, e5);
      }
      set(e5, t4, n, r7) {
        let o4 = e5[t4];
        const s4 = I(e5) && isIntegerKey(t4);
        if (!this._isShallow) {
          const e6 = isReadonly(o4);
          if (isShallow(n) || isReadonly(n) || (o4 = toRaw(o4), n = toRaw(n)), !s4 && isRef(o4) && !isRef(n)) return e6 || (o4.value = n), true;
        }
        const i3 = s4 ? Number(t4) < e5.length : hasOwn(e5, t4), a7 = Reflect.set(e5, t4, n, isRef(e5) ? e5 : r7);
        return e5 === toRaw(r7) && (i3 ? hasChanged(n, o4) && trigger(e5, "set", t4, n) : trigger(e5, "add", t4, n)), a7;
      }
      deleteProperty(e5, t4) {
        const n = hasOwn(e5, t4);
        e5[t4];
        const r7 = Reflect.deleteProperty(e5, t4);
        return r7 && n && trigger(e5, "delete", t4, void 0), r7;
      }
      has(e5, t4) {
        const n = Reflect.has(e5, t4);
        return isSymbol(t4) && De2.has(t4) || track(e5, 0, t4), n;
      }
      ownKeys(e5) {
        return track(e5, 0, I(e5) ? "length" : Oe2), Reflect.ownKeys(e5);
      }
    };
    ReadonlyReactiveHandler = class extends BaseReactiveHandler {
      static {
        __name(this, "ReadonlyReactiveHandler");
      }
      constructor(e5 = false) {
        super(true, e5);
      }
      set(e5, t4) {
        return true;
      }
      deleteProperty(e5, t4) {
        return true;
      }
    };
    Le2 = new MutableReactiveHandler();
    Ie2 = new ReadonlyReactiveHandler();
    je2 = new MutableReactiveHandler(true);
    Fe2 = new ReadonlyReactiveHandler(true);
    toShallow = /* @__PURE__ */ __name((e5) => e5, "toShallow");
    getProto = /* @__PURE__ */ __name((e5) => Reflect.getPrototypeOf(e5), "getProto");
    __name(createReadonlyMethod, "createReadonlyMethod");
    __name(createInstrumentations, "createInstrumentations");
    __name(createInstrumentationGetter, "createInstrumentationGetter");
    Be2 = { get: createInstrumentationGetter(false, false) };
    Ue2 = { get: createInstrumentationGetter(false, true) };
    ze2 = { get: createInstrumentationGetter(true, false) };
    We2 = { get: createInstrumentationGetter(true, true) };
    qe2 = /* @__PURE__ */ new WeakMap();
    Ke2 = /* @__PURE__ */ new WeakMap();
    Ge2 = /* @__PURE__ */ new WeakMap();
    Ye2 = /* @__PURE__ */ new WeakMap();
    __name(reactive, "reactive");
    __name(shallowReactive, "shallowReactive");
    __name(readonly, "readonly");
    __name(shallowReadonly, "shallowReadonly");
    __name(createReactiveObject, "createReactiveObject");
    __name(isReactive, "isReactive");
    __name(isReadonly, "isReadonly");
    __name(isShallow, "isShallow");
    __name(isProxy, "isProxy");
    __name(toRaw, "toRaw");
    __name(markRaw, "markRaw");
    toReactive = /* @__PURE__ */ __name((e5) => isObject(e5) ? reactive(e5) : e5, "toReactive");
    toReadonly = /* @__PURE__ */ __name((e5) => isObject(e5) ? readonly(e5) : e5, "toReadonly");
    __name(isRef, "isRef");
    __name(ref2, "ref");
    __name(shallowRef, "shallowRef");
    __name(createRef, "createRef");
    RefImpl = class {
      static {
        __name(this, "RefImpl");
      }
      constructor(e5, t4) {
        this.dep = new Dep(), this.__v_isRef = true, this.__v_isShallow = false, this._rawValue = t4 ? e5 : toRaw(e5), this._value = t4 ? e5 : toReactive(e5), this.__v_isShallow = t4;
      }
      get value() {
        return this.dep.track(), this._value;
      }
      set value(e5) {
        const t4 = this._rawValue, n = this.__v_isShallow || isShallow(e5) || isReadonly(e5);
        e5 = n ? e5 : toRaw(e5), hasChanged(e5, t4) && (this._rawValue = e5, this._value = n ? e5 : toReactive(e5), this.dep.trigger());
      }
    };
    __name(unref2, "unref");
    __name(toValue, "toValue");
    Je2 = { get: /* @__PURE__ */ __name((e5, t4, n) => "__v_raw" === t4 ? e5 : unref2(Reflect.get(e5, t4, n)), "get"), set: /* @__PURE__ */ __name((e5, t4, n, r7) => {
      const o4 = e5[t4];
      return isRef(o4) && !isRef(n) ? (o4.value = n, true) : Reflect.set(e5, t4, n, r7);
    }, "set") };
    __name(proxyRefs, "proxyRefs");
    CustomRefImpl = class {
      static {
        __name(this, "CustomRefImpl");
      }
      constructor(e5) {
        this.__v_isRef = true, this._value = void 0;
        const t4 = this.dep = new Dep(), { get: n, set: r7 } = e5(t4.track.bind(t4), t4.trigger.bind(t4));
        this._get = n, this._set = r7;
      }
      get value() {
        return this._value = this._get();
      }
      set value(e5) {
        this._set(e5);
      }
    };
    __name(customRef, "customRef");
    ObjectRefImpl = class {
      static {
        __name(this, "ObjectRefImpl");
      }
      constructor(e5, t4, n) {
        this._object = e5, this._key = t4, this._defaultValue = n, this.__v_isRef = true, this._value = void 0, this._raw = toRaw(e5);
        let r7 = true, o4 = e5;
        if (!I(e5) || !isIntegerKey(String(t4))) do {
          r7 = !isProxy(o4) || isShallow(o4);
        } while (r7 && (o4 = o4.__v_raw));
        this._shallow = r7;
      }
      get value() {
        let e5 = this._object[this._key];
        return this._shallow && (e5 = unref2(e5)), this._value = void 0 === e5 ? this._defaultValue : e5;
      }
      set value(e5) {
        if (this._shallow && isRef(this._raw[this._key])) {
          const t4 = this._object[this._key];
          if (isRef(t4)) return void (t4.value = e5);
        }
        this._object[this._key] = e5;
      }
      get dep() {
        return (function(e5, t4) {
          const n = Pe2.get(e5);
          return n && n.get(t4);
        })(this._raw, this._key);
      }
    };
    GetterRefImpl = class {
      static {
        __name(this, "GetterRefImpl");
      }
      constructor(e5) {
        this._getter = e5, this.__v_isRef = true, this.__v_isReadonly = true, this._value = void 0;
      }
      get value() {
        return this._value = this._getter();
      }
    };
    __name(propertyToRef, "propertyToRef");
    ComputedRefImpl = class {
      static {
        __name(this, "ComputedRefImpl");
      }
      constructor(e5, t4, n) {
        this.fn = e5, this.setter = t4, this._value = void 0, this.dep = new Dep(this), this.__v_isRef = true, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = xe2 - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t4, this.isSSR = n;
      }
      notify() {
        if (this.flags |= 16, !(8 & this.flags) && Ce2 !== this) return batch(this, true), true;
      }
      get value() {
        const e5 = this.dep.track();
        return refreshComputed(this), e5 && (e5.version = this.dep.version), this._value;
      }
      set value(e5) {
        this.setter && this.setter(e5);
      }
    };
    Ze2 = {};
    Xe2 = /* @__PURE__ */ new WeakMap();
    __name(onWatcherCleanup, "onWatcherCleanup");
    __name(traverse, "traverse");
    et2 = [];
    tt2 = { sp: "serverPrefetch hook", bc: "beforeCreate hook", c: "created hook", bm: "beforeMount hook", m: "mounted hook", bu: "beforeUpdate hook", u: "updated", bum: "beforeUnmount hook", um: "unmounted hook", a: "activated hook", da: "deactivated hook", ec: "errorCaptured hook", rtc: "renderTracked hook", rtg: "renderTriggered hook", 0: "setup function", 1: "render function", 2: "watcher getter", 3: "watcher callback", 4: "watcher cleanup function", 5: "native event handler", 6: "component event handler", 7: "vnode hook", 8: "directive hook", 9: "transition hook", 10: "app errorHandler", 11: "app warnHandler", 12: "ref function", 13: "async component loader", 14: "scheduler flush", 15: "component update", 16: "app unmount cleanup function" };
    __name(callWithErrorHandling, "callWithErrorHandling");
    __name(callWithAsyncErrorHandling, "callWithAsyncErrorHandling");
    __name(handleError, "handleError");
    nt2 = [];
    rt2 = -1;
    ot2 = [];
    st2 = null;
    it2 = 0;
    at2 = Promise.resolve();
    lt2 = null;
    __name(nextTick2, "nextTick");
    __name(queueJob, "queueJob");
    __name(queueFlush, "queueFlush");
    __name(queuePostFlushCb, "queuePostFlushCb");
    __name(flushPreFlushCbs, "flushPreFlushCbs");
    __name(flushPostFlushCbs, "flushPostFlushCbs");
    getId = /* @__PURE__ */ __name((e5) => null == e5.id ? 2 & e5.flags ? -1 : 1 / 0 : e5.id, "getId");
    __name(flushJobs, "flushJobs");
    ut2 = [];
    pt2 = null;
    dt2 = null;
    __name(setCurrentRenderingInstance$1, "setCurrentRenderingInstance$1");
    __name(withCtx, "withCtx");
    __name(invokeDirectiveHook, "invokeDirectiveHook");
    __name(provide, "provide");
    __name(inject, "inject");
    __name(hasInjectionContext, "hasInjectionContext");
    ft2 = /* @__PURE__ */ Symbol.for("v-scx");
    useSSRContext = /* @__PURE__ */ __name(() => inject(ft2), "useSSRContext");
    __name(watchEffect, "watchEffect");
    __name(watchSyncEffect, "watchSyncEffect");
    __name(watch, "watch");
    __name(doWatch, "doWatch");
    __name(instanceWatch, "instanceWatch");
    __name(createPathGetter, "createPathGetter");
    ht2 = /* @__PURE__ */ Symbol("_vte");
    isTeleport = /* @__PURE__ */ __name((e5) => e5.__isTeleport, "isTeleport");
    isTeleportDisabled = /* @__PURE__ */ __name((e5) => e5 && (e5.disabled || "" === e5.disabled), "isTeleportDisabled");
    isTeleportDeferred = /* @__PURE__ */ __name((e5) => e5 && (e5.defer || "" === e5.defer), "isTeleportDeferred");
    isTargetSVG = /* @__PURE__ */ __name((e5) => "undefined" != typeof SVGElement && e5 instanceof SVGElement, "isTargetSVG");
    isTargetMathML = /* @__PURE__ */ __name((e5) => "function" == typeof MathMLElement && e5 instanceof MathMLElement, "isTargetMathML");
    resolveTarget = /* @__PURE__ */ __name((e5, t4) => {
      const n = e5 && e5.to;
      if (isString(n)) {
        if (t4) {
          return t4(n);
        }
        return null;
      }
      return n;
    }, "resolveTarget");
    gt2 = { name: "Teleport", __isTeleport: true, process(e5, t4, n, r7, o4, s4, i3, a7, l3, c3) {
      const { mc: u2, pc: p4, pbc: d3, o: { insert: f3, querySelector: g4, createText: m4, createComment: y4 } } = c3, v3 = isTeleportDisabled(t4.props);
      let { shapeFlag: _3, children: b4, dynamicChildren: k3 } = t4;
      if (null == e5) {
        const e6 = t4.el = m4(""), c4 = t4.anchor = m4("");
        f3(e6, n, r7), f3(c4, n, r7);
        const mount = /* @__PURE__ */ __name((e7, t5) => {
          16 & _3 && u2(b4, e7, t5, o4, s4, i3, a7, l3);
        }, "mount"), mountToTarget = /* @__PURE__ */ __name(() => {
          const e7 = t4.target = resolveTarget(t4.props, g4), n2 = prepareAnchor(e7, t4, m4, f3);
          e7 && ("svg" !== i3 && isTargetSVG(e7) ? i3 = "svg" : "mathml" !== i3 && isTargetMathML(e7) && (i3 = "mathml"), o4 && o4.isCE && (o4.ce._teleportTargets || (o4.ce._teleportTargets = /* @__PURE__ */ new Set())).add(e7), v3 || (mount(e7, n2), updateCssVars(t4, false)));
        }, "mountToTarget");
        v3 && (mount(n, c4), updateCssVars(t4, true)), isTeleportDeferred(t4.props) ? (t4.el.__isMounted = false, Jt2(() => {
          mountToTarget(), delete t4.el.__isMounted;
        }, s4)) : mountToTarget();
      } else {
        if (isTeleportDeferred(t4.props) && false === e5.el.__isMounted) return void Jt2(() => {
          gt2.process(e5, t4, n, r7, o4, s4, i3, a7, l3, c3);
        }, s4);
        t4.el = e5.el, t4.targetStart = e5.targetStart;
        const u3 = t4.anchor = e5.anchor, f4 = t4.target = e5.target, m5 = t4.targetAnchor = e5.targetAnchor, y5 = isTeleportDisabled(e5.props), _4 = y5 ? n : f4, b5 = y5 ? u3 : m5;
        if ("svg" === i3 || isTargetSVG(f4) ? i3 = "svg" : ("mathml" === i3 || isTargetMathML(f4)) && (i3 = "mathml"), k3 ? (d3(e5.dynamicChildren, k3, _4, o4, s4, i3, a7), traverseStaticChildren(e5, t4, true)) : l3 || p4(e5, t4, _4, b5, o4, s4, i3, a7, false), v3) y5 ? t4.props && e5.props && t4.props.to !== e5.props.to && (t4.props.to = e5.props.to) : moveTeleport(t4, n, u3, c3, 1);
        else if ((t4.props && t4.props.to) !== (e5.props && e5.props.to)) {
          const e6 = t4.target = resolveTarget(t4.props, g4);
          e6 && moveTeleport(t4, e6, null, c3, 0);
        } else y5 && moveTeleport(t4, f4, m5, c3, 1);
        updateCssVars(t4, v3);
      }
    }, remove(e5, t4, n, { um: r7, o: { remove: o4 } }, s4) {
      const { shapeFlag: i3, children: a7, anchor: l3, targetStart: c3, targetAnchor: u2, target: p4, props: d3 } = e5;
      if (p4 && (o4(c3), o4(u2)), s4 && o4(l3), 16 & i3) {
        const e6 = s4 || !isTeleportDisabled(d3);
        for (let o5 = 0; o5 < a7.length; o5++) {
          const s5 = a7[o5];
          r7(s5, t4, n, e6, !!s5.dynamicChildren);
        }
      }
    }, move: moveTeleport, hydrate: /* @__PURE__ */ __name(function(e5, t4, n, r7, o4, s4, { o: { nextSibling: i3, parentNode: a7, querySelector: l3, insert: c3, createText: u2 } }, p4) {
      function hydrateAnchor(e6, n2) {
        let r8 = n2;
        for (; r8; ) {
          if (r8 && 8 === r8.nodeType) {
            if ("teleport start anchor" === r8.data) t4.targetStart = r8;
            else if ("teleport anchor" === r8.data) {
              t4.targetAnchor = r8, e6._lpa = t4.targetAnchor && i3(t4.targetAnchor);
              break;
            }
          }
          r8 = i3(r8);
        }
      }
      __name(hydrateAnchor, "hydrateAnchor");
      function hydrateDisabledTeleport(e6, t5) {
        t5.anchor = p4(i3(e6), t5, a7(e6), n, r7, o4, s4);
      }
      __name(hydrateDisabledTeleport, "hydrateDisabledTeleport");
      const d3 = t4.target = resolveTarget(t4.props, l3), f3 = isTeleportDisabled(t4.props);
      if (d3) {
        const l4 = d3._lpa || d3.firstChild;
        16 & t4.shapeFlag && (f3 ? (hydrateDisabledTeleport(e5, t4), hydrateAnchor(d3, l4), t4.targetAnchor || prepareAnchor(d3, t4, u2, c3, a7(e5) === d3 ? e5 : null)) : (t4.anchor = i3(e5), hydrateAnchor(d3, l4), t4.targetAnchor || prepareAnchor(d3, t4, u2, c3), p4(l4 && i3(l4), t4, d3, n, r7, o4, s4))), updateCssVars(t4, f3);
      } else f3 && 16 & t4.shapeFlag && (hydrateDisabledTeleport(e5, t4), t4.targetStart = e5, t4.targetAnchor = i3(e5));
      return t4.anchor && i3(t4.anchor);
    }, "hydrate") };
    __name(moveTeleport, "moveTeleport");
    mt2 = gt2;
    __name(updateCssVars, "updateCssVars");
    __name(prepareAnchor, "prepareAnchor");
    yt2 = /* @__PURE__ */ Symbol("_leaveCb");
    vt2 = /* @__PURE__ */ Symbol("_enterCb");
    __name(useTransitionState, "useTransitionState");
    _t2 = [Function, Array];
    bt2 = { mode: String, appear: Boolean, persisted: Boolean, onBeforeEnter: _t2, onEnter: _t2, onAfterEnter: _t2, onEnterCancelled: _t2, onBeforeLeave: _t2, onLeave: _t2, onAfterLeave: _t2, onLeaveCancelled: _t2, onBeforeAppear: _t2, onAppear: _t2, onAfterAppear: _t2, onAppearCancelled: _t2 };
    recursiveGetSubtree = /* @__PURE__ */ __name((e5) => {
      const t4 = e5.subTree;
      return t4.component ? recursiveGetSubtree(t4.component) : t4;
    }, "recursiveGetSubtree");
    __name(findNonCommentChild, "findNonCommentChild");
    kt2 = { name: "BaseTransition", props: bt2, setup(e5, { slots: t4 }) {
      const n = getCurrentInstance(), r7 = useTransitionState();
      return () => {
        const o4 = t4.default && getTransitionRawChildren(t4.default(), true);
        if (!o4 || !o4.length) return;
        const s4 = findNonCommentChild(o4), i3 = toRaw(e5), { mode: a7 } = i3;
        if (r7.isLeaving) return emptyPlaceholder(s4);
        const l3 = getInnerChild$1(s4);
        if (!l3) return emptyPlaceholder(s4);
        let c3 = resolveTransitionHooks(l3, i3, r7, n, (e6) => c3 = e6);
        l3.type !== tn2 && setTransitionHooks(l3, c3);
        let u2 = n.subTree && getInnerChild$1(n.subTree);
        if (u2 && u2.type !== tn2 && !isSameVNodeType(u2, l3) && recursiveGetSubtree(n).type !== tn2) {
          let e6 = resolveTransitionHooks(u2, i3, r7, n);
          if (setTransitionHooks(u2, e6), "out-in" === a7 && l3.type !== tn2) return r7.isLeaving = true, e6.afterLeave = () => {
            r7.isLeaving = false, 8 & n.job.flags || n.update(), delete e6.afterLeave, u2 = void 0;
          }, emptyPlaceholder(s4);
          "in-out" === a7 && l3.type !== tn2 ? e6.delayLeave = (e7, t5, n2) => {
            getLeavingNodesForType(r7, u2)[String(u2.key)] = u2, e7[yt2] = () => {
              t5(), e7[yt2] = void 0, delete c3.delayedLeave, u2 = void 0;
            }, c3.delayedLeave = () => {
              n2(), delete c3.delayedLeave, u2 = void 0;
            };
          } : u2 = void 0;
        } else u2 && (u2 = void 0);
        return s4;
      };
    } };
    __name(getLeavingNodesForType, "getLeavingNodesForType");
    __name(resolveTransitionHooks, "resolveTransitionHooks");
    __name(emptyPlaceholder, "emptyPlaceholder");
    __name(getInnerChild$1, "getInnerChild$1");
    __name(setTransitionHooks, "setTransitionHooks");
    __name(getTransitionRawChildren, "getTransitionRawChildren");
    __name(defineComponent, "defineComponent");
    __name(markAsyncBoundary, "markAsyncBoundary");
    __name(isTemplateRefKey, "isTemplateRefKey");
    Ct2 = /* @__PURE__ */ new WeakMap();
    __name(setRef, "setRef");
    __name(invalidatePendingSetRef, "invalidatePendingSetRef");
    St2 = false;
    logMismatchError = /* @__PURE__ */ __name(() => {
      St2 || (console.error("Hydration completed but contains mismatches."), St2 = true);
    }, "logMismatchError");
    getContainerType = /* @__PURE__ */ __name((e5) => {
      if (1 === e5.nodeType) return ((e6) => e6.namespaceURI.includes("svg") && "foreignObject" !== e6.tagName)(e5) ? "svg" : ((e6) => e6.namespaceURI.includes("MathML"))(e5) ? "mathml" : void 0;
    }, "getContainerType");
    isComment = /* @__PURE__ */ __name((e5) => 8 === e5.nodeType, "isComment");
    __name(createHydrationFunctions, "createHydrationFunctions");
    Tt2 = "data-allow-mismatch";
    wt2 = { 0: "text", 1: "children", 2: "class", 3: "style", 4: "attribute" };
    __name(isMismatchAllowed, "isMismatchAllowed");
    Rt2 = getGlobalThis().requestIdleCallback || ((e5) => setTimeout(e5, 1));
    At2 = getGlobalThis().cancelIdleCallback || ((e5) => clearTimeout(e5));
    isAsyncWrapper = /* @__PURE__ */ __name((e5) => !!e5.type.__asyncLoader, "isAsyncWrapper");
    __name(createInnerComp, "createInnerComp");
    isKeepAlive = /* @__PURE__ */ __name((e5) => e5.type.__isKeepAlive, "isKeepAlive");
    Et2 = { name: "KeepAlive", __isKeepAlive: true, props: { include: [String, RegExp, Array], exclude: [String, RegExp, Array], max: [String, Number] }, setup(e5, { slots: t4 }) {
      const n = getCurrentInstance(), r7 = n.ctx;
      if (!r7.renderer) return () => {
        const e6 = t4.default && t4.default();
        return e6 && 1 === e6.length ? e6[0] : e6;
      };
      const o4 = /* @__PURE__ */ new Map(), s4 = /* @__PURE__ */ new Set();
      let i3 = null;
      const a7 = n.suspense, { renderer: { p: l3, m: c3, um: u2, o: { createElement: p4 } } } = r7, d3 = p4("div");
      function unmount(e6) {
        resetShapeFlag(e6), u2(e6, n, a7, true);
      }
      __name(unmount, "unmount");
      function pruneCache(e6) {
        o4.forEach((t5, n2) => {
          const r8 = getComponentName(isAsyncWrapper(t5) ? t5.type.__asyncResolved || {} : t5.type);
          r8 && !e6(r8) && pruneCacheEntry(n2);
        });
      }
      __name(pruneCache, "pruneCache");
      function pruneCacheEntry(e6) {
        const t5 = o4.get(e6);
        !t5 || i3 && isSameVNodeType(t5, i3) ? i3 && resetShapeFlag(i3) : unmount(t5), o4.delete(e6), s4.delete(e6);
      }
      __name(pruneCacheEntry, "pruneCacheEntry");
      r7.activate = (e6, t5, n2, r8, o5) => {
        const s5 = e6.component;
        c3(e6, t5, n2, 0, a7), l3(s5.vnode, e6, t5, n2, s5, a7, r8, e6.slotScopeIds, o5), Jt2(() => {
          s5.isDeactivated = false, s5.a && invokeArrayFns(s5.a);
          const t6 = e6.props && e6.props.onVnodeMounted;
          t6 && invokeVNodeHook(t6, s5.parent, e6);
        }, a7);
      }, r7.deactivate = (e6) => {
        const t5 = e6.component;
        invalidateMount(t5.m), invalidateMount(t5.a), c3(e6, d3, null, 1, a7), Jt2(() => {
          t5.da && invokeArrayFns(t5.da);
          const n2 = e6.props && e6.props.onVnodeUnmounted;
          n2 && invokeVNodeHook(n2, t5.parent, e6), t5.isDeactivated = true;
        }, a7);
      }, watch(() => [e5.include, e5.exclude], ([e6, t5]) => {
        e6 && pruneCache((t6) => matches(e6, t6)), t5 && pruneCache((e7) => !matches(t5, e7));
      }, { flush: "post", deep: true });
      let f3 = null;
      const cacheSubtree = /* @__PURE__ */ __name(() => {
        null != f3 && (isSuspense(n.subTree.type) ? Jt2(() => {
          o4.set(f3, getInnerChild(n.subTree));
        }, n.subTree.suspense) : o4.set(f3, getInnerChild(n.subTree)));
      }, "cacheSubtree");
      return Pt2(cacheSubtree), Nt2(cacheSubtree), $t2(() => {
        o4.forEach((e6) => {
          const { subTree: t5, suspense: r8 } = n, o5 = getInnerChild(t5);
          if (e6.type === o5.type && e6.key === o5.key) {
            resetShapeFlag(o5);
            const e7 = o5.component.da;
            return void (e7 && Jt2(e7, r8));
          }
          unmount(e6);
        });
      }), () => {
        if (f3 = null, !t4.default) return i3 = null;
        const n2 = t4.default(), r8 = n2[0];
        if (n2.length > 1) return i3 = null, n2;
        if (!(isVNode$2(r8) && (4 & r8.shapeFlag || 128 & r8.shapeFlag))) return i3 = null, r8;
        let a8 = getInnerChild(r8);
        if (a8.type === tn2) return i3 = null, a8;
        const l4 = a8.type, c4 = getComponentName(isAsyncWrapper(a8) ? a8.type.__asyncResolved || {} : l4), { include: u3, exclude: p5, max: d4 } = e5;
        if (u3 && (!c4 || !matches(u3, c4)) || p5 && c4 && matches(p5, c4)) return a8.shapeFlag &= -257, i3 = a8, r8;
        const g4 = null == a8.key ? l4 : a8.key, m4 = o4.get(g4);
        return a8.el && (a8 = cloneVNode(a8), 128 & r8.shapeFlag && (r8.ssContent = a8)), f3 = g4, m4 ? (a8.el = m4.el, a8.component = m4.component, a8.transition && setTransitionHooks(a8, a8.transition), a8.shapeFlag |= 512, s4.delete(g4), s4.add(g4)) : (s4.add(g4), d4 && s4.size > parseInt(d4, 10) && pruneCacheEntry(s4.values().next().value)), a8.shapeFlag |= 256, i3 = a8, isSuspense(r8.type) ? r8 : a8;
      };
    } };
    __name(matches, "matches");
    __name(onActivated, "onActivated");
    __name(onDeactivated, "onDeactivated");
    __name(registerKeepAliveHook, "registerKeepAliveHook");
    __name(injectToKeepAliveRoot, "injectToKeepAliveRoot");
    __name(resetShapeFlag, "resetShapeFlag");
    __name(getInnerChild, "getInnerChild");
    __name(injectHook, "injectHook");
    createHook = /* @__PURE__ */ __name((e5) => (t4, n = cn2) => {
      hn2 && "sp" !== e5 || injectHook(e5, (...e6) => t4(...e6), n);
    }, "createHook");
    xt2 = createHook("bm");
    Pt2 = createHook("m");
    Ot2 = createHook("bu");
    Nt2 = createHook("u");
    $t2 = createHook("bum");
    Mt2 = createHook("um");
    Ht2 = createHook("sp");
    Vt2 = createHook("rtg");
    Dt2 = createHook("rtc");
    __name(onErrorCaptured, "onErrorCaptured");
    Lt2 = "components";
    It2 = /* @__PURE__ */ Symbol.for("v-ndc");
    __name(resolveAsset, "resolveAsset");
    __name(resolve, "resolve");
    __name(ensureValidVNode$1, "ensureValidVNode$1");
    getPublicInstance = /* @__PURE__ */ __name((e5) => e5 ? isStatefulComponent(e5) ? getComponentPublicInstance(e5) : getPublicInstance(e5.parent) : null, "getPublicInstance");
    jt2 = D(/* @__PURE__ */ Object.create(null), { $: /* @__PURE__ */ __name((e5) => e5, "$"), $el: /* @__PURE__ */ __name((e5) => e5.vnode.el, "$el"), $data: /* @__PURE__ */ __name((e5) => e5.data, "$data"), $props: /* @__PURE__ */ __name((e5) => e5.props, "$props"), $attrs: /* @__PURE__ */ __name((e5) => e5.attrs, "$attrs"), $slots: /* @__PURE__ */ __name((e5) => e5.slots, "$slots"), $refs: /* @__PURE__ */ __name((e5) => e5.refs, "$refs"), $parent: /* @__PURE__ */ __name((e5) => getPublicInstance(e5.parent), "$parent"), $root: /* @__PURE__ */ __name((e5) => getPublicInstance(e5.root), "$root"), $host: /* @__PURE__ */ __name((e5) => e5.ce, "$host"), $emit: /* @__PURE__ */ __name((e5) => e5.emit, "$emit"), $options: /* @__PURE__ */ __name((e5) => resolveMergedOptions(e5), "$options"), $forceUpdate: /* @__PURE__ */ __name((e5) => e5.f || (e5.f = () => {
      queueJob(e5.update);
    }), "$forceUpdate"), $nextTick: /* @__PURE__ */ __name((e5) => e5.n || (e5.n = nextTick2.bind(e5.proxy)), "$nextTick"), $watch: /* @__PURE__ */ __name((e5) => instanceWatch.bind(e5), "$watch") });
    hasSetupBinding = /* @__PURE__ */ __name((e5, t4) => e5 !== H && !e5.__isScriptSetup && hasOwn(e5, t4), "hasSetupBinding");
    Ft2 = { get({ _: e5 }, t4) {
      if ("__v_skip" === t4) return true;
      const { ctx: n, setupState: r7, data: o4, props: s4, accessCache: i3, type: a7, appContext: l3 } = e5;
      if ("$" !== t4[0]) {
        const e6 = i3[t4];
        if (void 0 !== e6) switch (e6) {
          case 1:
            return r7[t4];
          case 2:
            return o4[t4];
          case 4:
            return n[t4];
          case 3:
            return s4[t4];
        }
        else {
          if (hasSetupBinding(r7, t4)) return i3[t4] = 1, r7[t4];
          if (o4 !== H && hasOwn(o4, t4)) return i3[t4] = 2, o4[t4];
          if (hasOwn(s4, t4)) return i3[t4] = 3, s4[t4];
          if (n !== H && hasOwn(n, t4)) return i3[t4] = 4, n[t4];
          Ut2 && (i3[t4] = 0);
        }
      }
      const c3 = jt2[t4];
      let u2, p4;
      return c3 ? ("$attrs" === t4 && track(e5.attrs, 0, ""), c3(e5)) : (u2 = a7.__cssModules) && (u2 = u2[t4]) ? u2 : n !== H && hasOwn(n, t4) ? (i3[t4] = 4, n[t4]) : (p4 = l3.config.globalProperties, hasOwn(p4, t4) ? p4[t4] : void 0);
    }, set({ _: e5 }, t4, n) {
      const { data: r7, setupState: o4, ctx: s4 } = e5;
      return hasSetupBinding(o4, t4) ? (o4[t4] = n, true) : r7 !== H && hasOwn(r7, t4) ? (r7[t4] = n, true) : !hasOwn(e5.props, t4) && (("$" !== t4[0] || !(t4.slice(1) in e5)) && (s4[t4] = n, true));
    }, has({ _: { data: e5, setupState: t4, accessCache: n, ctx: r7, appContext: o4, props: s4, type: i3 } }, a7) {
      let l3;
      return !!(n[a7] || e5 !== H && "$" !== a7[0] && hasOwn(e5, a7) || hasSetupBinding(t4, a7) || hasOwn(s4, a7) || hasOwn(r7, a7) || hasOwn(jt2, a7) || hasOwn(o4.config.globalProperties, a7) || (l3 = i3.__cssModules) && l3[a7]);
    }, defineProperty(e5, t4, n) {
      return null != n.get ? e5._.accessCache[t4] = 0 : hasOwn(n, "value") && this.set(e5, t4, n.value, null), Reflect.defineProperty(e5, t4, n);
    } };
    Bt3 = D({}, Ft2, { get(e5, t4) {
      if (t4 !== Symbol.unscopables) return Ft2.get(e5, t4, e5);
    }, has: /* @__PURE__ */ __name((e5, t4) => "_" !== t4[0] && !Q2(t4), "has") });
    __name(getContext2, "getContext");
    __name(normalizePropsOrEmits, "normalizePropsOrEmits");
    Ut2 = true;
    __name(applyOptions, "applyOptions");
    __name(callHook$1, "callHook$1");
    __name(createWatcher, "createWatcher");
    __name(resolveMergedOptions, "resolveMergedOptions");
    __name(mergeOptions, "mergeOptions");
    zt2 = { data: mergeDataFn, props: mergeEmitsOrPropsOptions, emits: mergeEmitsOrPropsOptions, methods: mergeObjectOptions, computed: mergeObjectOptions, beforeCreate: mergeAsArray2, created: mergeAsArray2, beforeMount: mergeAsArray2, mounted: mergeAsArray2, beforeUpdate: mergeAsArray2, updated: mergeAsArray2, beforeDestroy: mergeAsArray2, beforeUnmount: mergeAsArray2, destroyed: mergeAsArray2, unmounted: mergeAsArray2, activated: mergeAsArray2, deactivated: mergeAsArray2, errorCaptured: mergeAsArray2, serverPrefetch: mergeAsArray2, components: mergeObjectOptions, directives: mergeObjectOptions, watch: /* @__PURE__ */ __name(function(e5, t4) {
      if (!e5) return t4;
      if (!t4) return e5;
      const n = D(/* @__PURE__ */ Object.create(null), e5);
      for (const r7 in t4) n[r7] = mergeAsArray2(e5[r7], t4[r7]);
      return n;
    }, "watch"), provide: mergeDataFn, inject: /* @__PURE__ */ __name(function(e5, t4) {
      return mergeObjectOptions(normalizeInject(e5), normalizeInject(t4));
    }, "inject") };
    __name(mergeDataFn, "mergeDataFn");
    __name(normalizeInject, "normalizeInject");
    __name(mergeAsArray2, "mergeAsArray");
    __name(mergeObjectOptions, "mergeObjectOptions");
    __name(mergeEmitsOrPropsOptions, "mergeEmitsOrPropsOptions");
    __name(createAppContext, "createAppContext");
    Wt2 = 0;
    __name(createAppAPI, "createAppAPI");
    qt2 = null;
    getModelModifiers = /* @__PURE__ */ __name((e5, t4) => "modelValue" === t4 || "model-value" === t4 ? e5.modelModifiers : e5[`${t4}Modifiers`] || e5[`${z(t4)}Modifiers`] || e5[`${q2(t4)}Modifiers`], "getModelModifiers");
    __name(emit2, "emit");
    Kt2 = /* @__PURE__ */ new WeakMap();
    __name(normalizeEmitsOptions, "normalizeEmitsOptions");
    __name(isEmitListener, "isEmitListener");
    __name(renderComponentRoot$1, "renderComponentRoot$1");
    getFunctionalFallthrough = /* @__PURE__ */ __name((e5) => {
      let t4;
      for (const n in e5) ("class" === n || "style" === n || isOn(n)) && ((t4 || (t4 = {}))[n] = e5[n]);
      return t4;
    }, "getFunctionalFallthrough");
    filterModelListeners = /* @__PURE__ */ __name((e5, t4) => {
      const n = {};
      for (const r7 in e5) isModelListener(r7) && r7.slice(9) in t4 || (n[r7] = e5[r7]);
      return n;
    }, "filterModelListeners");
    __name(hasPropsChanged, "hasPropsChanged");
    __name(hasPropValueChanged, "hasPropValueChanged");
    __name(updateHOCHostEl, "updateHOCHostEl");
    Gt2 = {};
    createInternalObject = /* @__PURE__ */ __name(() => Object.create(Gt2), "createInternalObject");
    isInternalObject = /* @__PURE__ */ __name((e5) => Object.getPrototypeOf(e5) === Gt2, "isInternalObject");
    __name(setFullProps, "setFullProps");
    __name(resolvePropValue, "resolvePropValue");
    Yt2 = /* @__PURE__ */ new WeakMap();
    __name(normalizePropsOptions, "normalizePropsOptions");
    __name(validatePropName, "validatePropName");
    isInternalKey = /* @__PURE__ */ __name((e5) => "_" === e5 || "_ctx" === e5 || "$stable" === e5, "isInternalKey");
    normalizeSlotValue = /* @__PURE__ */ __name((e5) => I(e5) ? e5.map(normalizeVNode$1) : [normalizeVNode$1(e5)], "normalizeSlotValue");
    normalizeSlot = /* @__PURE__ */ __name((e5, t4, n) => {
      if (t4._n) return t4;
      const r7 = withCtx((...e6) => normalizeSlotValue(t4(...e6)), n);
      return r7._c = false, r7;
    }, "normalizeSlot");
    normalizeObjectSlots = /* @__PURE__ */ __name((e5, t4, n) => {
      const r7 = e5._ctx;
      for (const n2 in e5) {
        if (isInternalKey(n2)) continue;
        const o4 = e5[n2];
        if (isFunction(o4)) t4[n2] = normalizeSlot(0, o4, r7);
        else if (null != o4) {
          const e6 = normalizeSlotValue(o4);
          t4[n2] = () => e6;
        }
      }
    }, "normalizeObjectSlots");
    normalizeVNodeSlots = /* @__PURE__ */ __name((e5, t4) => {
      const n = normalizeSlotValue(t4);
      e5.slots.default = () => n;
    }, "normalizeVNodeSlots");
    assignSlots = /* @__PURE__ */ __name((e5, t4, n) => {
      for (const r7 in t4) !n && isInternalKey(r7) || (e5[r7] = t4[r7]);
    }, "assignSlots");
    Jt2 = queueEffectWithSuspense;
    __name(createRenderer, "createRenderer");
    __name(createHydrationRenderer, "createHydrationRenderer");
    __name(baseCreateRenderer, "baseCreateRenderer");
    __name(resolveChildrenNamespace, "resolveChildrenNamespace");
    __name(toggleRecurse, "toggleRecurse");
    __name(needTransition, "needTransition");
    __name(traverseStaticChildren, "traverseStaticChildren");
    __name(locateNonHydratedAsyncRoot, "locateNonHydratedAsyncRoot");
    __name(invalidateMount, "invalidateMount");
    __name(resolveAsyncComponentPlaceholder, "resolveAsyncComponentPlaceholder");
    isSuspense = /* @__PURE__ */ __name((e5) => e5.__isSuspense, "isSuspense");
    Zt2 = 0;
    Xt2 = { name: "Suspense", __isSuspense: true, process(e5, t4, n, r7, o4, s4, i3, a7, l3, c3) {
      if (null == e5) !(function(e6, t5, n2, r8, o5, s5, i4, a8, l4) {
        const { p: c4, o: { createElement: u2 } } = l4, p4 = u2("div"), d3 = e6.suspense = createSuspenseBoundary(e6, o5, r8, t5, p4, n2, s5, i4, a8, l4);
        c4(null, d3.pendingBranch = e6.ssContent, p4, null, r8, d3, s5, i4), d3.deps > 0 ? (triggerEvent(e6, "onPending"), triggerEvent(e6, "onFallback"), c4(null, e6.ssFallback, t5, n2, r8, null, s5, i4), setActiveBranch(d3, e6.ssFallback)) : d3.resolve(false, true);
      })(t4, n, r7, o4, s4, i3, a7, l3, c3);
      else {
        if (s4 && s4.deps > 0 && !e5.suspense.isInFallback) return t4.suspense = e5.suspense, t4.suspense.vnode = t4, void (t4.el = e5.el);
        !(function(e6, t5, n2, r8, o5, s5, i4, a8, { p: l4, um: c4, o: { createElement: u2 } }) {
          const p4 = t5.suspense = e6.suspense;
          p4.vnode = t5, t5.el = e6.el;
          const d3 = t5.ssContent, f3 = t5.ssFallback, { activeBranch: g4, pendingBranch: m4, isInFallback: y4, isHydrating: v3 } = p4;
          if (m4) p4.pendingBranch = d3, isSameVNodeType(m4, d3) ? (l4(m4, d3, p4.hiddenContainer, null, o5, p4, s5, i4, a8), p4.deps <= 0 ? p4.resolve() : y4 && (v3 || (l4(g4, f3, n2, r8, o5, null, s5, i4, a8), setActiveBranch(p4, f3)))) : (p4.pendingId = Zt2++, v3 ? (p4.isHydrating = false, p4.activeBranch = m4) : c4(m4, o5, p4), p4.deps = 0, p4.effects.length = 0, p4.hiddenContainer = u2("div"), y4 ? (l4(null, d3, p4.hiddenContainer, null, o5, p4, s5, i4, a8), p4.deps <= 0 ? p4.resolve() : (l4(g4, f3, n2, r8, o5, null, s5, i4, a8), setActiveBranch(p4, f3))) : g4 && isSameVNodeType(g4, d3) ? (l4(g4, d3, n2, r8, o5, p4, s5, i4, a8), p4.resolve(true)) : (l4(null, d3, p4.hiddenContainer, null, o5, p4, s5, i4, a8), p4.deps <= 0 && p4.resolve()));
          else if (g4 && isSameVNodeType(g4, d3)) l4(g4, d3, n2, r8, o5, p4, s5, i4, a8), setActiveBranch(p4, d3);
          else if (triggerEvent(t5, "onPending"), p4.pendingBranch = d3, 512 & d3.shapeFlag ? p4.pendingId = d3.component.suspenseId : p4.pendingId = Zt2++, l4(null, d3, p4.hiddenContainer, null, o5, p4, s5, i4, a8), p4.deps <= 0) p4.resolve();
          else {
            const { timeout: e7, pendingId: t6 } = p4;
            e7 > 0 ? setTimeout(() => {
              p4.pendingId === t6 && p4.fallback(f3);
            }, e7) : 0 === e7 && p4.fallback(f3);
          }
        })(e5, t4, n, r7, o4, i3, a7, l3, c3);
      }
    }, hydrate: /* @__PURE__ */ __name(function(e5, t4, n, r7, o4, s4, i3, a7, l3) {
      const c3 = t4.suspense = createSuspenseBoundary(t4, r7, n, e5.parentNode, document.createElement("div"), null, o4, s4, i3, a7, true), u2 = l3(e5, c3.pendingBranch = t4.ssContent, n, c3, s4, i3);
      0 === c3.deps && c3.resolve(false, true);
      return u2;
    }, "hydrate"), normalize: /* @__PURE__ */ __name(function(e5) {
      const { shapeFlag: t4, children: n } = e5, r7 = 32 & t4;
      e5.ssContent = normalizeSuspenseSlot(r7 ? n.default : n), e5.ssFallback = r7 ? normalizeSuspenseSlot(n.fallback) : createVNode(tn2);
    }, "normalize") };
    __name(triggerEvent, "triggerEvent");
    __name(createSuspenseBoundary, "createSuspenseBoundary");
    __name(normalizeSuspenseSlot, "normalizeSuspenseSlot");
    __name(queueEffectWithSuspense, "queueEffectWithSuspense");
    __name(setActiveBranch, "setActiveBranch");
    Qt2 = /* @__PURE__ */ Symbol.for("v-fgt");
    en2 = /* @__PURE__ */ Symbol.for("v-txt");
    tn2 = /* @__PURE__ */ Symbol.for("v-cmt");
    nn2 = /* @__PURE__ */ Symbol.for("v-stc");
    rn2 = [];
    on3 = null;
    __name(openBlock, "openBlock");
    __name(closeBlock, "closeBlock");
    sn2 = 1;
    __name(setBlockTracking, "setBlockTracking");
    __name(setupBlock, "setupBlock");
    __name(createBlock, "createBlock");
    __name(isVNode$2, "isVNode$2");
    __name(isSameVNodeType, "isSameVNodeType");
    normalizeKey = /* @__PURE__ */ __name(({ key: e5 }) => null != e5 ? e5 : null, "normalizeKey");
    normalizeRef = /* @__PURE__ */ __name(({ ref: e5, ref_key: t4, ref_for: n }) => ("number" == typeof e5 && (e5 = "" + e5), null != e5 ? isString(e5) || isRef(e5) || isFunction(e5) ? { i: pt2, r: e5, k: t4, f: !!n } : e5 : null), "normalizeRef");
    __name(createBaseVNode, "createBaseVNode");
    createVNode = /* @__PURE__ */ __name(function(e5, t4 = null, n = null, r7 = 0, o4 = null, s4 = false) {
      e5 && e5 !== It2 || (e5 = tn2);
      if (isVNode$2(e5)) {
        const r8 = cloneVNode(e5, t4, true);
        return n && normalizeChildren(r8, n), sn2 > 0 && !s4 && on3 && (6 & r8.shapeFlag ? on3[on3.indexOf(e5)] = r8 : on3.push(r8)), r8.patchFlag = -2, r8;
      }
      i3 = e5, isFunction(i3) && "__vccOpts" in i3 && (e5 = e5.__vccOpts);
      var i3;
      if (t4) {
        t4 = guardReactiveProps(t4);
        let { class: e6, style: n2 } = t4;
        e6 && !isString(e6) && (t4.class = normalizeClass(e6)), isObject(n2) && (isProxy(n2) && !I(n2) && (n2 = D({}, n2)), t4.style = normalizeStyle(n2));
      }
      const a7 = isString(e5) ? 1 : isSuspense(e5) ? 128 : isTeleport(e5) ? 64 : isObject(e5) ? 4 : isFunction(e5) ? 2 : 0;
      return createBaseVNode(e5, t4, n, r7, o4, a7, s4, true);
    }, "createVNode");
    __name(guardReactiveProps, "guardReactiveProps");
    __name(cloneVNode, "cloneVNode");
    __name(createTextVNode, "createTextVNode");
    __name(normalizeVNode$1, "normalizeVNode$1");
    __name(cloneIfMounted, "cloneIfMounted");
    __name(normalizeChildren, "normalizeChildren");
    __name(mergeProps, "mergeProps");
    __name(invokeVNodeHook, "invokeVNodeHook");
    an2 = createAppContext();
    ln2 = 0;
    __name(createComponentInstance$1, "createComponentInstance$1");
    cn2 = null;
    getCurrentInstance = /* @__PURE__ */ __name(() => cn2 || pt2, "getCurrentInstance");
    {
      const e5 = getGlobalThis(), registerGlobalSetter = /* @__PURE__ */ __name((t4, n) => {
        let r7;
        return (r7 = e5[t4]) || (r7 = e5[t4] = []), r7.push(n), (e6) => {
          r7.length > 1 ? r7.forEach((t5) => t5(e6)) : r7[0](e6);
        };
      }, "registerGlobalSetter");
      un2 = registerGlobalSetter("__VUE_INSTANCE_SETTERS__", (e6) => cn2 = e6), pn2 = registerGlobalSetter("__VUE_SSR_SETTERS__", (e6) => hn2 = e6);
    }
    setCurrentInstance = /* @__PURE__ */ __name((e5) => {
      const t4 = cn2;
      return un2(e5), e5.scope.on(), () => {
        e5.scope.off(), un2(t4);
      };
    }, "setCurrentInstance");
    unsetCurrentInstance = /* @__PURE__ */ __name(() => {
      cn2 && cn2.scope.off(), un2(null);
    }, "unsetCurrentInstance");
    __name(isStatefulComponent, "isStatefulComponent");
    hn2 = false;
    __name(setupComponent$1, "setupComponent$1");
    __name(handleSetupResult, "handleSetupResult");
    __name(finishComponentSetup, "finishComponentSetup");
    gn2 = { get: /* @__PURE__ */ __name((e5, t4) => (track(e5, 0, ""), e5[t4]), "get") };
    __name(createSetupContext, "createSetupContext");
    __name(getComponentPublicInstance, "getComponentPublicInstance");
    __name(getComponentName, "getComponentName");
    computed = /* @__PURE__ */ __name((e5, t4) => {
      const n = (function(e6, t5, n2 = false) {
        let r7, o4;
        return isFunction(e6) ? r7 = e6 : (r7 = e6.get, o4 = e6.set), new ComputedRefImpl(r7, o4, n2);
      })(e5, 0, hn2);
      return n;
    }, "computed");
    __name(h, "h");
    __name(isMemoSame, "isMemoSame");
    mn2 = "3.5.29";
    yn = NOOP;
    vn = tt2;
    _n2 = ct2;
    setDevtoolsHook = /* @__PURE__ */ __name(function(e5, t4) {
      ct2 = e5, ct2 ? (ct2.enabled = true, ut2.forEach(({ event: e6, args: t5 }) => ct2.emit(e6, ...t5)), ut2 = []) : ut2 = [];
    }, "setDevtoolsHook");
    bn = { createComponentInstance: createComponentInstance$1, setupComponent: setupComponent$1, renderComponentRoot: renderComponentRoot$1, setCurrentRenderingInstance: setCurrentRenderingInstance$1, isVNode: isVNode$2, normalizeVNode: normalizeVNode$1, getComponentPublicInstance, ensureValidVNode: ensureValidVNode$1, pushWarningContext: /* @__PURE__ */ __name(function(e5) {
      et2.push(e5);
    }, "pushWarningContext"), popWarningContext: /* @__PURE__ */ __name(function() {
      et2.pop();
    }, "popWarningContext") };
    kn = "undefined" != typeof document ? document : null;
    Cn = kn && kn.createElement("template");
    Sn = { insert: /* @__PURE__ */ __name((e5, t4, n) => {
      t4.insertBefore(e5, n || null);
    }, "insert"), remove: /* @__PURE__ */ __name((e5) => {
      const t4 = e5.parentNode;
      t4 && t4.removeChild(e5);
    }, "remove"), createElement: /* @__PURE__ */ __name((e5, t4, n, r7) => {
      const o4 = "svg" === t4 ? kn.createElementNS("http://www.w3.org/2000/svg", e5) : "mathml" === t4 ? kn.createElementNS("http://www.w3.org/1998/Math/MathML", e5) : n ? kn.createElement(e5, { is: n }) : kn.createElement(e5);
      return "select" === e5 && r7 && null != r7.multiple && o4.setAttribute("multiple", r7.multiple), o4;
    }, "createElement"), createText: /* @__PURE__ */ __name((e5) => kn.createTextNode(e5), "createText"), createComment: /* @__PURE__ */ __name((e5) => kn.createComment(e5), "createComment"), setText: /* @__PURE__ */ __name((e5, t4) => {
      e5.nodeValue = t4;
    }, "setText"), setElementText: /* @__PURE__ */ __name((e5, t4) => {
      e5.textContent = t4;
    }, "setElementText"), parentNode: /* @__PURE__ */ __name((e5) => e5.parentNode, "parentNode"), nextSibling: /* @__PURE__ */ __name((e5) => e5.nextSibling, "nextSibling"), querySelector: /* @__PURE__ */ __name((e5) => kn.querySelector(e5), "querySelector"), setScopeId(e5, t4) {
      e5.setAttribute(t4, "");
    }, insertStaticContent(e5, t4, n, r7, o4, s4) {
      const i3 = n ? n.previousSibling : t4.lastChild;
      if (o4 && (o4 === s4 || o4.nextSibling)) for (; t4.insertBefore(o4.cloneNode(true), n), o4 !== s4 && (o4 = o4.nextSibling); ) ;
      else {
        Cn.innerHTML = "svg" === r7 ? `<svg>${e5}</svg>` : "mathml" === r7 ? `<math>${e5}</math>` : e5;
        const o5 = Cn.content;
        if ("svg" === r7 || "mathml" === r7) {
          const e6 = o5.firstChild;
          for (; e6.firstChild; ) o5.appendChild(e6.firstChild);
          o5.removeChild(e6);
        }
        t4.insertBefore(o5, n);
      }
      return [i3 ? i3.nextSibling : t4.firstChild, n ? n.previousSibling : t4.lastChild];
    } };
    Tn = "transition";
    wn = "animation";
    Rn = /* @__PURE__ */ Symbol("_vtc");
    An = { name: String, type: String, css: { type: Boolean, default: true }, duration: [String, Number, Object], enterFromClass: String, enterActiveClass: String, enterToClass: String, appearFromClass: String, appearActiveClass: String, appearToClass: String, leaveFromClass: String, leaveActiveClass: String, leaveToClass: String };
    En2 = D({}, bt2, An);
    xn = ((e5) => (e5.displayName = "Transition", e5.props = En2, e5))((e5, { slots: t4 }) => h(kt2, resolveTransitionProps(e5), t4));
    callHook = /* @__PURE__ */ __name((e5, t4 = []) => {
      I(e5) ? e5.forEach((e6) => e6(...t4)) : e5 && e5(...t4);
    }, "callHook");
    hasExplicitCallback = /* @__PURE__ */ __name((e5) => !!e5 && (I(e5) ? e5.some((e6) => e6.length > 1) : e5.length > 1), "hasExplicitCallback");
    __name(resolveTransitionProps, "resolveTransitionProps");
    __name(NumberOf, "NumberOf");
    __name(addTransitionClass, "addTransitionClass");
    __name(removeTransitionClass, "removeTransitionClass");
    __name(nextFrame, "nextFrame");
    Pn = 0;
    __name(whenTransitionEnds, "whenTransitionEnds");
    __name(getTransitionInfo, "getTransitionInfo");
    __name(getTimeout, "getTimeout");
    __name(toMs, "toMs");
    __name(forceReflow, "forceReflow");
    On = /* @__PURE__ */ Symbol("_vod");
    Nn = /* @__PURE__ */ Symbol("_vsh");
    $n = { name: "show", beforeMount(e5, { value: t4 }, { transition: n }) {
      e5[On] = "none" === e5.style.display ? "" : e5.style.display, n && t4 ? n.beforeEnter(e5) : setDisplay(e5, t4);
    }, mounted(e5, { value: t4 }, { transition: n }) {
      n && t4 && n.enter(e5);
    }, updated(e5, { value: t4, oldValue: n }, { transition: r7 }) {
      !t4 != !n && (r7 ? t4 ? (r7.beforeEnter(e5), setDisplay(e5, true), r7.enter(e5)) : r7.leave(e5, () => {
        setDisplay(e5, false);
      }) : setDisplay(e5, t4));
    }, beforeUnmount(e5, { value: t4 }) {
      setDisplay(e5, t4);
    } };
    __name(setDisplay, "setDisplay");
    Mn = /* @__PURE__ */ Symbol("");
    __name(setVarsOnVNode, "setVarsOnVNode");
    __name(setVarsOnNode, "setVarsOnNode");
    Hn = /(?:^|;)\s*display\s*:/;
    Vn = /\s*!important$/;
    __name(setStyle, "setStyle");
    Dn = ["Webkit", "Moz", "ms"];
    Ln = {};
    In = "http://www.w3.org/1999/xlink";
    __name(patchAttr, "patchAttr");
    __name(patchDOMProp, "patchDOMProp");
    __name(addEventListener, "addEventListener");
    jn = /* @__PURE__ */ Symbol("_vei");
    __name(patchEvent, "patchEvent");
    Fn = /(?:Once|Passive|Capture)$/;
    Bn = 0;
    Un = Promise.resolve();
    getNow = /* @__PURE__ */ __name(() => Bn || (Un.then(() => Bn = 0), Bn = Date.now()), "getNow");
    isNativeOn = /* @__PURE__ */ __name((e5) => 111 === e5.charCodeAt(0) && 110 === e5.charCodeAt(1) && e5.charCodeAt(2) > 96 && e5.charCodeAt(2) < 123, "isNativeOn");
    patchProp = /* @__PURE__ */ __name((e5, t4, n, r7, o4, s4) => {
      const i3 = "svg" === o4;
      "class" === t4 ? (function(e6, t5, n2) {
        const r8 = e6[Rn];
        r8 && (t5 = (t5 ? [t5, ...r8] : [...r8]).join(" ")), null == t5 ? e6.removeAttribute("class") : n2 ? e6.setAttribute("class", t5) : e6.className = t5;
      })(e5, r7, i3) : "style" === t4 ? (function(e6, t5, n2) {
        const r8 = e6.style, o5 = isString(n2);
        let s5 = false;
        if (n2 && !o5) {
          if (t5) if (isString(t5)) for (const e7 of t5.split(";")) {
            const t6 = e7.slice(0, e7.indexOf(":")).trim();
            null == n2[t6] && setStyle(r8, t6, "");
          }
          else for (const e7 in t5) null == n2[e7] && setStyle(r8, e7, "");
          for (const e7 in n2) "display" === e7 && (s5 = true), setStyle(r8, e7, n2[e7]);
        } else if (o5) {
          if (t5 !== n2) {
            const e7 = r8[Mn];
            e7 && (n2 += ";" + e7), r8.cssText = n2, s5 = Hn.test(n2);
          }
        } else t5 && e6.removeAttribute("style");
        On in e6 && (e6[On] = s5 ? r8.display : "", e6[Nn] && (r8.display = "none"));
      })(e5, n, r7) : isOn(t4) ? isModelListener(t4) || patchEvent(e5, t4, 0, r7, s4) : ("." === t4[0] ? (t4 = t4.slice(1), 1) : "^" === t4[0] ? (t4 = t4.slice(1), 0) : (function(e6, t5, n2, r8) {
        if (r8) return "innerHTML" === t5 || "textContent" === t5 || !!(t5 in e6 && isNativeOn(t5) && isFunction(n2));
        if ("spellcheck" === t5 || "draggable" === t5 || "translate" === t5 || "autocorrect" === t5) return false;
        if ("sandbox" === t5 && "IFRAME" === e6.tagName) return false;
        if ("form" === t5) return false;
        if ("list" === t5 && "INPUT" === e6.tagName) return false;
        if ("type" === t5 && "TEXTAREA" === e6.tagName) return false;
        if ("width" === t5 || "height" === t5) {
          const t6 = e6.tagName;
          if ("IMG" === t6 || "VIDEO" === t6 || "CANVAS" === t6 || "SOURCE" === t6) return false;
        }
        if (isNativeOn(t5) && isString(n2)) return false;
        return t5 in e6;
      })(e5, t4, r7, i3)) ? (patchDOMProp(e5, t4, r7), e5.tagName.includes("-") || "value" !== t4 && "checked" !== t4 && "selected" !== t4 || patchAttr(e5, t4, r7, i3, 0, "value" !== t4)) : !e5._isVueCE || !/[A-Z]/.test(t4) && isString(r7) ? ("true-value" === t4 ? e5._trueValue = r7 : "false-value" === t4 && (e5._falseValue = r7), patchAttr(e5, t4, r7, i3)) : patchDOMProp(e5, z(t4), r7, 0, t4);
    }, "patchProp");
    zn = {};
    __name(defineCustomElement, "defineCustomElement");
    Wn = "undefined" != typeof HTMLElement ? HTMLElement : class {
    };
    VueElement = class _VueElement extends Wn {
      static {
        __name(this, "VueElement");
      }
      constructor(e5, t4 = {}, n = createApp) {
        super(), this._def = e5, this._props = t4, this._createApp = n, this._isVueCE = true, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = false, this._resolved = false, this._patching = false, this._dirty = false, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._ob = null, this.shadowRoot && n !== createApp ? this._root = this.shadowRoot : false !== e5.shadowRoot ? (this.attachShadow(D({}, e5.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot) : this._root = this;
      }
      connectedCallback() {
        if (!this.isConnected) return;
        this.shadowRoot || this._resolved || this._parseSlots(), this._connected = true;
        let e5 = this;
        for (; e5 = e5 && (e5.parentNode || e5.host); ) if (e5 instanceof _VueElement) {
          this._parent = e5;
          break;
        }
        this._instance || (this._resolved ? this._mount(this._def) : e5 && e5._pendingResolve ? this._pendingResolve = e5._pendingResolve.then(() => {
          this._pendingResolve = void 0, this._resolveDef();
        }) : this._resolveDef());
      }
      _setParent(e5 = this._parent) {
        e5 && (this._instance.parent = e5._instance, this._inheritParentContext(e5));
      }
      _inheritParentContext(e5 = this._parent) {
        e5 && this._app && Object.setPrototypeOf(this._app._context.provides, e5._instance.provides);
      }
      disconnectedCallback() {
        this._connected = false, nextTick2(() => {
          this._connected || (this._ob && (this._ob.disconnect(), this._ob = null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets && (this._teleportTargets.clear(), this._teleportTargets = void 0));
        });
      }
      _processMutations(e5) {
        for (const t4 of e5) this._setAttr(t4.attributeName);
      }
      _resolveDef() {
        if (this._pendingResolve) return;
        for (let e6 = 0; e6 < this.attributes.length; e6++) this._setAttr(this.attributes[e6].name);
        this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: true });
        const resolve2 = /* @__PURE__ */ __name((e6, t4 = false) => {
          this._resolved = true, this._pendingResolve = void 0;
          const { props: n, styles: r7 } = e6;
          let o4;
          if (n && !I(n)) for (const e7 in n) {
            const t5 = n[e7];
            (t5 === Number || t5 && t5.type === Number) && (e7 in this._props && (this._props[e7] = toNumber(this._props[e7])), (o4 || (o4 = /* @__PURE__ */ Object.create(null)))[z(e7)] = true);
          }
          this._numberProps = o4, this._resolveProps(e6), this.shadowRoot && this._applyStyles(r7), this._mount(e6);
        }, "resolve"), e5 = this._def.__asyncLoader;
        e5 ? this._pendingResolve = e5().then((e6) => {
          e6.configureApp = this._def.configureApp, resolve2(this._def = e6, true);
        }) : resolve2(this._def);
      }
      _mount(e5) {
        this._app = this._createApp(e5), this._inheritParentContext(), e5.configureApp && e5.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
        const t4 = this._instance && this._instance.exposed;
        if (t4) for (const e6 in t4) hasOwn(this, e6) || Object.defineProperty(this, e6, { get: /* @__PURE__ */ __name(() => unref2(t4[e6]), "get") });
      }
      _resolveProps(e5) {
        const { props: t4 } = e5, n = I(t4) ? t4 : Object.keys(t4 || {});
        for (const e6 of Object.keys(this)) "_" !== e6[0] && n.includes(e6) && this._setProp(e6, this[e6]);
        for (const e6 of n.map(z)) Object.defineProperty(this, e6, { get() {
          return this._getProp(e6);
        }, set(t5) {
          this._setProp(e6, t5, true, !this._patching);
        } });
      }
      _setAttr(e5) {
        if (e5.startsWith("data-v-")) return;
        const t4 = this.hasAttribute(e5);
        let n = t4 ? this.getAttribute(e5) : zn;
        const r7 = z(e5);
        t4 && this._numberProps && this._numberProps[r7] && (n = toNumber(n)), this._setProp(r7, n, false, true);
      }
      _getProp(e5) {
        return this._props[e5];
      }
      _setProp(e5, t4, n = true, r7 = false) {
        if (t4 !== this._props[e5] && (this._dirty = true, t4 === zn ? delete this._props[e5] : (this._props[e5] = t4, "key" === e5 && this._app && (this._app._ceVNode.key = t4)), r7 && this._instance && this._update(), n)) {
          const n2 = this._ob;
          n2 && (this._processMutations(n2.takeRecords()), n2.disconnect()), true === t4 ? this.setAttribute(q2(e5), "") : "string" == typeof t4 || "number" == typeof t4 ? this.setAttribute(q2(e5), t4 + "") : t4 || this.removeAttribute(q2(e5)), n2 && n2.observe(this, { attributes: true });
        }
      }
      _update() {
        const e5 = this._createVNode();
        this._app && (e5.appContext = this._app._context), render(e5, this._root);
      }
      _createVNode() {
        const e5 = {};
        this.shadowRoot || (e5.onVnodeMounted = e5.onVnodeUpdated = this._renderSlots.bind(this));
        const t4 = createVNode(this._def, D(e5, this._props));
        return this._instance || (t4.ce = (e6) => {
          this._instance = e6, e6.ce = this, e6.isCE = true;
          const dispatch = /* @__PURE__ */ __name((e7, t5) => {
            this.dispatchEvent(new CustomEvent(e7, isPlainObject(t5[0]) ? D({ detail: t5 }, t5[0]) : { detail: t5 }));
          }, "dispatch");
          e6.emit = (e7, ...t5) => {
            dispatch(e7, t5), q2(e7) !== e7 && dispatch(q2(e7), t5);
          }, this._setParent();
        }), t4;
      }
      _applyStyles(e5, t4) {
        if (!e5) return;
        if (t4) {
          if (t4 === this._def || this._styleChildren.has(t4)) return;
          this._styleChildren.add(t4);
        }
        const n = this._nonce;
        for (let t5 = e5.length - 1; t5 >= 0; t5--) {
          const r7 = document.createElement("style");
          n && r7.setAttribute("nonce", n), r7.textContent = e5[t5], this.shadowRoot.prepend(r7);
        }
      }
      _parseSlots() {
        const e5 = this._slots = {};
        let t4;
        for (; t4 = this.firstChild; ) {
          const n = 1 === t4.nodeType && t4.getAttribute("slot") || "default";
          (e5[n] || (e5[n] = [])).push(t4), this.removeChild(t4);
        }
      }
      _renderSlots() {
        const e5 = this._getSlots(), t4 = this._instance.type.__scopeId;
        for (let n = 0; n < e5.length; n++) {
          const r7 = e5[n], o4 = r7.getAttribute("name") || "default", s4 = this._slots[o4], i3 = r7.parentNode;
          if (s4) for (const e6 of s4) {
            if (t4 && 1 === e6.nodeType) {
              const n2 = t4 + "-s", r8 = document.createTreeWalker(e6, 1);
              let o5;
              for (e6.setAttribute(n2, ""); o5 = r8.nextNode(); ) o5.setAttribute(n2, "");
            }
            i3.insertBefore(e6, r7);
          }
          else for (; r7.firstChild; ) i3.insertBefore(r7.firstChild, r7);
          i3.removeChild(r7);
        }
      }
      _getSlots() {
        const e5 = [this];
        this._teleportTargets && e5.push(...this._teleportTargets);
        const t4 = /* @__PURE__ */ new Set();
        for (const n of e5) {
          const e6 = n.querySelectorAll("slot");
          for (let n2 = 0; n2 < e6.length; n2++) t4.add(e6[n2]);
        }
        return Array.from(t4);
      }
      _injectChildStyle(e5) {
        this._applyStyles(e5.styles, e5);
      }
      _beginPatch() {
        this._patching = true, this._dirty = false;
      }
      _endPatch() {
        this._patching = false, this._dirty && this._instance && this._update();
      }
      _hasShadowRoot() {
        return false !== this._def.shadowRoot;
      }
      _removeChildStyle(e5) {
      }
    };
    __name(useHost, "useHost");
    qn = /* @__PURE__ */ new WeakMap();
    Kn = /* @__PURE__ */ new WeakMap();
    Gn = /* @__PURE__ */ Symbol("_moveCb");
    Yn = /* @__PURE__ */ Symbol("_enterCb");
    Jn = ((e5) => (delete e5.props.mode, e5))({ name: "TransitionGroup", props: D({}, En2, { tag: String, moveClass: String }), setup(e5, { slots: t4 }) {
      const n = getCurrentInstance(), r7 = useTransitionState();
      let o4, s4;
      return Nt2(() => {
        if (!o4.length) return;
        const t5 = e5.moveClass || `${e5.name || "v"}-move`;
        if (!(function(e6, t6, n2) {
          const r9 = e6.cloneNode(), o5 = e6[Rn];
          o5 && o5.forEach((e7) => {
            e7.split(/\s+/).forEach((e8) => e8 && r9.classList.remove(e8));
          });
          n2.split(/\s+/).forEach((e7) => e7 && r9.classList.add(e7)), r9.style.display = "none";
          const s5 = 1 === t6.nodeType ? t6 : t6.parentNode;
          s5.appendChild(r9);
          const { hasTransform: i3 } = getTransitionInfo(r9);
          return s5.removeChild(r9), i3;
        })(o4[0].el, n.vnode.el, t5)) return void (o4 = []);
        o4.forEach(callPendingCbs), o4.forEach(recordPosition);
        const r8 = o4.filter(applyTranslation);
        forceReflow(n.vnode.el), r8.forEach((e6) => {
          const n2 = e6.el, r9 = n2.style;
          addTransitionClass(n2, t5), r9.transform = r9.webkitTransform = r9.transitionDuration = "";
          const o5 = n2[Gn] = (e7) => {
            e7 && e7.target !== n2 || e7 && !e7.propertyName.endsWith("transform") || (n2.removeEventListener("transitionend", o5), n2[Gn] = null, removeTransitionClass(n2, t5));
          };
          n2.addEventListener("transitionend", o5);
        }), o4 = [];
      }), () => {
        const i3 = toRaw(e5), a7 = resolveTransitionProps(i3);
        let l3 = i3.tag || Qt2;
        if (o4 = [], s4) for (let e6 = 0; e6 < s4.length; e6++) {
          const t5 = s4[e6];
          t5.el && t5.el instanceof Element && (o4.push(t5), setTransitionHooks(t5, resolveTransitionHooks(t5, a7, r7, n)), qn.set(t5, getPosition(t5.el)));
        }
        s4 = t4.default ? getTransitionRawChildren(t4.default()) : [];
        for (let e6 = 0; e6 < s4.length; e6++) {
          const t5 = s4[e6];
          null != t5.key && setTransitionHooks(t5, resolveTransitionHooks(t5, a7, r7, n));
        }
        return createVNode(l3, null, s4);
      };
    } });
    __name(callPendingCbs, "callPendingCbs");
    __name(recordPosition, "recordPosition");
    __name(applyTranslation, "applyTranslation");
    __name(getPosition, "getPosition");
    getModelAssigner = /* @__PURE__ */ __name((e5) => {
      const t4 = e5.props["onUpdate:modelValue"] || false;
      return I(t4) ? (e6) => invokeArrayFns(t4, e6) : t4;
    }, "getModelAssigner");
    __name(onCompositionStart, "onCompositionStart");
    __name(onCompositionEnd, "onCompositionEnd");
    Zn = /* @__PURE__ */ Symbol("_assign");
    __name(castValue, "castValue");
    Xn = { created(e5, { modifiers: { lazy: t4, trim: n, number: r7 } }, o4) {
      e5[Zn] = getModelAssigner(o4);
      const s4 = r7 || o4.props && "number" === o4.props.type;
      addEventListener(e5, t4 ? "change" : "input", (t5) => {
        t5.target.composing || e5[Zn](castValue(e5.value, n, s4));
      }), (n || s4) && addEventListener(e5, "change", () => {
        e5.value = castValue(e5.value, n, s4);
      }), t4 || (addEventListener(e5, "compositionstart", onCompositionStart), addEventListener(e5, "compositionend", onCompositionEnd), addEventListener(e5, "change", onCompositionEnd));
    }, mounted(e5, { value: t4 }) {
      e5.value = null == t4 ? "" : t4;
    }, beforeUpdate(e5, { value: t4, oldValue: n, modifiers: { lazy: r7, trim: o4, number: s4 } }, i3) {
      if (e5[Zn] = getModelAssigner(i3), e5.composing) return;
      const a7 = null == t4 ? "" : t4;
      if ((!s4 && "number" !== e5.type || /^0\d/.test(e5.value) ? e5.value : looseToNumber(e5.value)) !== a7) {
        if (document.activeElement === e5 && "range" !== e5.type) {
          if (r7 && t4 === n) return;
          if (o4 && e5.value.trim() === a7) return;
        }
        e5.value = a7;
      }
    } };
    Qn = { deep: true, created(e5, t4, n) {
      e5[Zn] = getModelAssigner(n), addEventListener(e5, "change", () => {
        const t5 = e5._modelValue, n2 = getValue(e5), r7 = e5.checked, o4 = e5[Zn];
        if (I(t5)) {
          const e6 = looseIndexOf(t5, n2), s4 = -1 !== e6;
          if (r7 && !s4) o4(t5.concat(n2));
          else if (!r7 && s4) {
            const n3 = [...t5];
            n3.splice(e6, 1), o4(n3);
          }
        } else if (isSet(t5)) {
          const e6 = new Set(t5);
          r7 ? e6.add(n2) : e6.delete(n2), o4(e6);
        } else o4(getCheckboxValue(e5, r7));
      });
    }, mounted: setChecked, beforeUpdate(e5, t4, n) {
      e5[Zn] = getModelAssigner(n), setChecked(e5, t4, n);
    } };
    __name(setChecked, "setChecked");
    er = { created(e5, { value: t4 }, n) {
      e5.checked = looseEqual(t4, n.props.value), e5[Zn] = getModelAssigner(n), addEventListener(e5, "change", () => {
        e5[Zn](getValue(e5));
      });
    }, beforeUpdate(e5, { value: t4, oldValue: n }, r7) {
      e5[Zn] = getModelAssigner(r7), t4 !== n && (e5.checked = looseEqual(t4, r7.props.value));
    } };
    tr = { deep: true, created(e5, { value: t4, modifiers: { number: n } }, r7) {
      const o4 = isSet(t4);
      addEventListener(e5, "change", () => {
        const t5 = Array.prototype.filter.call(e5.options, (e6) => e6.selected).map((e6) => n ? looseToNumber(getValue(e6)) : getValue(e6));
        e5[Zn](e5.multiple ? o4 ? new Set(t5) : t5 : t5[0]), e5._assigning = true, nextTick2(() => {
          e5._assigning = false;
        });
      }), e5[Zn] = getModelAssigner(r7);
    }, mounted(e5, { value: t4 }) {
      setSelected(e5, t4);
    }, beforeUpdate(e5, t4, n) {
      e5[Zn] = getModelAssigner(n);
    }, updated(e5, { value: t4 }) {
      e5._assigning || setSelected(e5, t4);
    } };
    __name(setSelected, "setSelected");
    __name(getValue, "getValue");
    __name(getCheckboxValue, "getCheckboxValue");
    nr = { created(e5, t4, n) {
      callModelHook(e5, t4, n, null, "created");
    }, mounted(e5, t4, n) {
      callModelHook(e5, t4, n, null, "mounted");
    }, beforeUpdate(e5, t4, n, r7) {
      callModelHook(e5, t4, n, r7, "beforeUpdate");
    }, updated(e5, t4, n, r7) {
      callModelHook(e5, t4, n, r7, "updated");
    } };
    __name(resolveDynamicModel, "resolveDynamicModel");
    __name(callModelHook, "callModelHook");
    rr = ["ctrl", "shift", "alt", "meta"];
    or = { stop: /* @__PURE__ */ __name((e5) => e5.stopPropagation(), "stop"), prevent: /* @__PURE__ */ __name((e5) => e5.preventDefault(), "prevent"), self: /* @__PURE__ */ __name((e5) => e5.target !== e5.currentTarget, "self"), ctrl: /* @__PURE__ */ __name((e5) => !e5.ctrlKey, "ctrl"), shift: /* @__PURE__ */ __name((e5) => !e5.shiftKey, "shift"), alt: /* @__PURE__ */ __name((e5) => !e5.altKey, "alt"), meta: /* @__PURE__ */ __name((e5) => !e5.metaKey, "meta"), left: /* @__PURE__ */ __name((e5) => "button" in e5 && 0 !== e5.button, "left"), middle: /* @__PURE__ */ __name((e5) => "button" in e5 && 1 !== e5.button, "middle"), right: /* @__PURE__ */ __name((e5) => "button" in e5 && 2 !== e5.button, "right"), exact: /* @__PURE__ */ __name((e5, t4) => rr.some((n) => e5[`${n}Key`] && !t4.includes(n)), "exact") };
    sr = { esc: "escape", space: " ", up: "arrow-up", left: "arrow-left", right: "arrow-right", down: "arrow-down", delete: "backspace" };
    ir = D({ patchProp }, Sn);
    lr = false;
    __name(ensureRenderer, "ensureRenderer");
    __name(ensureHydrationRenderer, "ensureHydrationRenderer");
    render = /* @__PURE__ */ __name((...e5) => {
      ensureRenderer().render(...e5);
    }, "render");
    createApp = /* @__PURE__ */ __name((...e5) => {
      const t4 = ensureRenderer().createApp(...e5), { mount: n } = t4;
      return t4.mount = (e6) => {
        const r7 = normalizeContainer(e6);
        if (!r7) return;
        const o4 = t4._component;
        isFunction(o4) || o4.render || o4.template || (o4.template = r7.innerHTML), 1 === r7.nodeType && (r7.textContent = "");
        const s4 = n(r7, false, resolveRootNamespace(r7));
        return r7 instanceof Element && (r7.removeAttribute("v-cloak"), r7.setAttribute("data-v-app", "")), s4;
      }, t4;
    }, "createApp");
    createSSRApp = /* @__PURE__ */ __name((...e5) => {
      const t4 = ensureHydrationRenderer().createApp(...e5), { mount: n } = t4;
      return t4.mount = (e6) => {
        const t5 = normalizeContainer(e6);
        if (t5) return n(t5, true, resolveRootNamespace(t5));
      }, t4;
    }, "createSSRApp");
    __name(resolveRootNamespace, "resolveRootNamespace");
    __name(normalizeContainer, "normalizeContainer");
    cr = false;
    initDirectivesForSSR = /* @__PURE__ */ __name(() => {
      cr || (cr = true, Xn.getSSRProps = ({ value: e5 }) => ({ value: e5 }), er.getSSRProps = ({ value: e5 }, t4) => {
        if (t4.props && looseEqual(t4.props.value, e5)) return { checked: true };
      }, Qn.getSSRProps = ({ value: e5 }, t4) => {
        if (I(e5)) {
          if (t4.props && looseIndexOf(e5, t4.props.value) > -1) return { checked: true };
        } else if (isSet(e5)) {
          if (t4.props && e5.has(t4.props.value)) return { checked: true };
        } else if (e5) return { checked: true };
      }, nr.getSSRProps = (e5, t4) => {
        if ("string" != typeof t4.type) return;
        const n = resolveDynamicModel(t4.type.toUpperCase(), t4.props && t4.props.type);
        return n.getSSRProps ? n.getSSRProps(e5, t4) : void 0;
      }, $n.getSSRProps = ({ value: e5 }) => {
        if (!e5) return { style: { display: "none" } };
      });
    }, "initDirectivesForSSR");
    ur = Object.freeze(Object.defineProperty({ __proto__: null, BaseTransition: kt2, BaseTransitionPropsValidators: bt2, Comment: tn2, DeprecationTypes: null, EffectScope, ErrorCodes: { SETUP_FUNCTION: 0, 0: "SETUP_FUNCTION", RENDER_FUNCTION: 1, 1: "RENDER_FUNCTION", NATIVE_EVENT_HANDLER: 5, 5: "NATIVE_EVENT_HANDLER", COMPONENT_EVENT_HANDLER: 6, 6: "COMPONENT_EVENT_HANDLER", VNODE_HOOK: 7, 7: "VNODE_HOOK", DIRECTIVE_HOOK: 8, 8: "DIRECTIVE_HOOK", TRANSITION_HOOK: 9, 9: "TRANSITION_HOOK", APP_ERROR_HANDLER: 10, 10: "APP_ERROR_HANDLER", APP_WARN_HANDLER: 11, 11: "APP_WARN_HANDLER", FUNCTION_REF: 12, 12: "FUNCTION_REF", ASYNC_COMPONENT_LOADER: 13, 13: "ASYNC_COMPONENT_LOADER", SCHEDULER: 14, 14: "SCHEDULER", COMPONENT_UPDATE: 15, 15: "COMPONENT_UPDATE", APP_UNMOUNT_CLEANUP: 16, 16: "APP_UNMOUNT_CLEANUP" }, ErrorTypeStrings: vn, Fragment: Qt2, KeepAlive: Et2, ReactiveEffect, Static: nn2, Suspense: Xt2, Teleport: mt2, Text: en2, TrackOpTypes: { GET: "get", HAS: "has", ITERATE: "iterate" }, Transition: xn, TransitionGroup: Jn, TriggerOpTypes: { SET: "set", ADD: "add", DELETE: "delete", CLEAR: "clear" }, VueElement, assertNumber: /* @__PURE__ */ __name(function(e5, t4) {
    }, "assertNumber"), callWithAsyncErrorHandling, callWithErrorHandling, camelize: z, capitalize: K, cloneVNode, compatUtils: null, computed, createApp, createBlock, createCommentVNode: /* @__PURE__ */ __name(function(e5 = "", t4 = false) {
      return t4 ? (openBlock(), createBlock(tn2, null, e5)) : createVNode(tn2, null, e5);
    }, "createCommentVNode"), createElementBlock: /* @__PURE__ */ __name(function(e5, t4, n, r7, o4, s4) {
      return setupBlock(createBaseVNode(e5, t4, n, r7, o4, s4, true));
    }, "createElementBlock"), createElementVNode: createBaseVNode, createHydrationRenderer, createPropsRestProxy: /* @__PURE__ */ __name(function(e5, t4) {
      const n = {};
      for (const r7 in e5) t4.includes(r7) || Object.defineProperty(n, r7, { enumerable: true, get: /* @__PURE__ */ __name(() => e5[r7], "get") });
      return n;
    }, "createPropsRestProxy"), createRenderer, createSSRApp, createSlots: /* @__PURE__ */ __name(function(e5, t4) {
      for (let n = 0; n < t4.length; n++) {
        const r7 = t4[n];
        if (I(r7)) for (let t5 = 0; t5 < r7.length; t5++) e5[r7[t5].name] = r7[t5].fn;
        else r7 && (e5[r7.name] = r7.key ? (...e6) => {
          const t5 = r7.fn(...e6);
          return t5 && (t5.key = r7.key), t5;
        } : r7.fn);
      }
      return e5;
    }, "createSlots"), createStaticVNode: /* @__PURE__ */ __name(function(e5, t4) {
      const n = createVNode(nn2, null, e5);
      return n.staticCount = t4, n;
    }, "createStaticVNode"), createTextVNode, createVNode, customRef, defineAsyncComponent: /* @__PURE__ */ __name(function(e5) {
      isFunction(e5) && (e5 = { loader: e5 });
      const { loader: t4, loadingComponent: n, errorComponent: r7, delay: o4 = 200, hydrate: s4, timeout: i3, suspensible: a7 = true, onError: l3 } = e5;
      let c3, u2 = null, p4 = 0;
      const load = /* @__PURE__ */ __name(() => {
        let e6;
        return u2 || (e6 = u2 = t4().catch((e7) => {
          if (e7 = e7 instanceof Error ? e7 : new Error(String(e7)), l3) return new Promise((t5, n2) => {
            l3(e7, () => t5((p4++, u2 = null, load())), () => n2(e7), p4 + 1);
          });
          throw e7;
        }).then((t5) => e6 !== u2 && u2 ? u2 : (t5 && (t5.__esModule || "Module" === t5[Symbol.toStringTag]) && (t5 = t5.default), c3 = t5, t5)));
      }, "load");
      return defineComponent({ name: "AsyncComponentWrapper", __asyncLoader: load, __asyncHydrate(e6, t5, n2) {
        let r8 = false;
        (t5.bu || (t5.bu = [])).push(() => r8 = true);
        const performHydrate = /* @__PURE__ */ __name(() => {
          r8 || n2();
        }, "performHydrate"), o5 = s4 ? () => {
          const n3 = s4(performHydrate, (t6) => (function(e7, t7) {
            if (isComment(e7) && "[" === e7.data) {
              let n4 = 1, r9 = e7.nextSibling;
              for (; r9; ) {
                if (1 === r9.nodeType) {
                  if (false === t7(r9)) break;
                } else if (isComment(r9)) if ("]" === r9.data) {
                  if (0 === --n4) break;
                } else "[" === r9.data && n4++;
                r9 = r9.nextSibling;
              }
            } else t7(e7);
          })(e6, t6));
          n3 && (t5.bum || (t5.bum = [])).push(n3);
        } : performHydrate;
        c3 ? o5() : load().then(() => !t5.isUnmounted && o5());
      }, get __asyncResolved() {
        return c3;
      }, setup() {
        const e6 = cn2;
        if (markAsyncBoundary(e6), c3) return () => createInnerComp(c3, e6);
        const onError = /* @__PURE__ */ __name((t6) => {
          u2 = null, handleError(t6, e6, 13, !r7);
        }, "onError");
        if (a7 && e6.suspense || hn2) return load().then((t6) => () => createInnerComp(t6, e6)).catch((e7) => (onError(e7), () => r7 ? createVNode(r7, { error: e7 }) : null));
        const t5 = ref2(false), s5 = ref2(), l4 = ref2(!!o4);
        return o4 && setTimeout(() => {
          l4.value = false;
        }, o4), null != i3 && setTimeout(() => {
          if (!t5.value && !s5.value) {
            const e7 = new Error(`Async component timed out after ${i3}ms.`);
            onError(e7), s5.value = e7;
          }
        }, i3), load().then(() => {
          t5.value = true, e6.parent && isKeepAlive(e6.parent.vnode) && e6.parent.update();
        }).catch((e7) => {
          onError(e7), s5.value = e7;
        }), () => t5.value && c3 ? createInnerComp(c3, e6) : s5.value && r7 ? createVNode(r7, { error: s5.value }) : n && !l4.value ? createInnerComp(n, e6) : void 0;
      } });
    }, "defineAsyncComponent"), defineComponent, defineCustomElement, defineEmits: /* @__PURE__ */ __name(function() {
      return null;
    }, "defineEmits"), defineExpose: /* @__PURE__ */ __name(function(e5) {
    }, "defineExpose"), defineModel: /* @__PURE__ */ __name(function() {
    }, "defineModel"), defineOptions: /* @__PURE__ */ __name(function(e5) {
    }, "defineOptions"), defineProps: /* @__PURE__ */ __name(function() {
      return null;
    }, "defineProps"), defineSSRCustomElement: /* @__PURE__ */ __name((e5, t4) => defineCustomElement(e5, t4, createSSRApp), "defineSSRCustomElement"), defineSlots: /* @__PURE__ */ __name(function() {
      return null;
    }, "defineSlots"), devtools: _n2, effect: /* @__PURE__ */ __name(function(e5, t4) {
      e5.effect instanceof ReactiveEffect && (e5 = e5.effect.fn);
      const n = new ReactiveEffect(e5);
      t4 && D(n, t4);
      try {
        n.run();
      } catch (e6) {
        throw n.stop(), e6;
      }
      const r7 = n.run.bind(n);
      return r7.effect = n, r7;
    }, "effect"), effectScope: /* @__PURE__ */ __name(function(e5) {
      return new EffectScope(e5);
    }, "effectScope"), getCurrentInstance, getCurrentScope, getCurrentWatcher: /* @__PURE__ */ __name(function() {
      return Qe2;
    }, "getCurrentWatcher"), getTransitionRawChildren, guardReactiveProps, h, handleError, hasInjectionContext, hydrate: /* @__PURE__ */ __name((...e5) => {
      ensureHydrationRenderer().hydrate(...e5);
    }, "hydrate"), hydrateOnIdle: /* @__PURE__ */ __name((e5 = 1e4) => (t4) => {
      const n = Rt2(t4, { timeout: e5 });
      return () => At2(n);
    }, "hydrateOnIdle"), hydrateOnInteraction: /* @__PURE__ */ __name((e5 = []) => (t4, n) => {
      isString(e5) && (e5 = [e5]);
      let r7 = false;
      const doHydrate = /* @__PURE__ */ __name((e6) => {
        r7 || (r7 = true, teardown(), t4(), e6.target.dispatchEvent(new e6.constructor(e6.type, e6)));
      }, "doHydrate"), teardown = /* @__PURE__ */ __name(() => {
        n((t5) => {
          for (const n2 of e5) t5.removeEventListener(n2, doHydrate);
        });
      }, "teardown");
      return n((t5) => {
        for (const n2 of e5) t5.addEventListener(n2, doHydrate, { once: true });
      }), teardown;
    }, "hydrateOnInteraction"), hydrateOnMediaQuery: /* @__PURE__ */ __name((e5) => (t4) => {
      if (e5) {
        const n = matchMedia(e5);
        if (!n.matches) return n.addEventListener("change", t4, { once: true }), () => n.removeEventListener("change", t4);
        t4();
      }
    }, "hydrateOnMediaQuery"), hydrateOnVisible: /* @__PURE__ */ __name((e5) => (t4, n) => {
      const r7 = new IntersectionObserver((e6) => {
        for (const n2 of e6) if (n2.isIntersecting) {
          r7.disconnect(), t4();
          break;
        }
      }, e5);
      return n((e6) => {
        if (e6 instanceof Element) return (function(e7) {
          const { top: t5, left: n2, bottom: r8, right: o4 } = e7.getBoundingClientRect(), { innerHeight: s4, innerWidth: i3 } = window;
          return (t5 > 0 && t5 < s4 || r8 > 0 && r8 < s4) && (n2 > 0 && n2 < i3 || o4 > 0 && o4 < i3);
        })(e6) ? (t4(), r7.disconnect(), false) : void r7.observe(e6);
      }), () => r7.disconnect();
    }, "hydrateOnVisible"), initCustomFormatter: /* @__PURE__ */ __name(function() {
    }, "initCustomFormatter"), initDirectivesForSSR, inject, isMemoSame, isProxy, isReactive, isReadonly, isRef, isRuntimeOnly: /* @__PURE__ */ __name(() => !dn2, "isRuntimeOnly"), isShallow, isVNode: isVNode$2, markRaw, mergeDefaults: /* @__PURE__ */ __name(function(e5, t4) {
      const n = normalizePropsOrEmits(e5);
      for (const e6 in t4) {
        if (e6.startsWith("__skip")) continue;
        let r7 = n[e6];
        r7 ? I(r7) || isFunction(r7) ? r7 = n[e6] = { type: r7, default: t4[e6] } : r7.default = t4[e6] : null === r7 && (r7 = n[e6] = { default: t4[e6] }), r7 && t4[`__skip_${e6}`] && (r7.skipFactory = true);
      }
      return n;
    }, "mergeDefaults"), mergeModels: /* @__PURE__ */ __name(function(e5, t4) {
      return e5 && t4 ? I(e5) && I(t4) ? e5.concat(t4) : D({}, normalizePropsOrEmits(e5), normalizePropsOrEmits(t4)) : e5 || t4;
    }, "mergeModels"), mergeProps, nextTick: nextTick2, nodeOps: Sn, normalizeClass, normalizeProps, normalizeStyle, onActivated, onBeforeMount: xt2, onBeforeUnmount: $t2, onBeforeUpdate: Ot2, onDeactivated, onErrorCaptured, onMounted: Pt2, onRenderTracked: Dt2, onRenderTriggered: Vt2, onScopeDispose: /* @__PURE__ */ __name(function(e5, t4 = false) {
      ke2 && ke2.cleanups.push(e5);
    }, "onScopeDispose"), onServerPrefetch: Ht2, onUnmounted: Mt2, onUpdated: Nt2, onWatcherCleanup, openBlock, patchProp, popScopeId: /* @__PURE__ */ __name(function() {
      dt2 = null;
    }, "popScopeId"), provide, proxyRefs, pushScopeId: /* @__PURE__ */ __name(function(e5) {
      dt2 = e5;
    }, "pushScopeId"), queuePostFlushCb, reactive, readonly, ref: ref2, registerRuntimeCompiler: /* @__PURE__ */ __name(function(e5) {
      dn2 = e5, fn = /* @__PURE__ */ __name((e6) => {
        e6.render._rc && (e6.withProxy = new Proxy(e6.ctx, Bt3));
      }, "fn");
    }, "registerRuntimeCompiler"), render, renderList: /* @__PURE__ */ __name(function(e5, t4, n, r7) {
      let o4;
      const s4 = n && n[r7], i3 = I(e5);
      if (i3 || isString(e5)) {
        let n2 = false, r8 = false;
        i3 && isReactive(e5) && (n2 = !isShallow(e5), r8 = isReadonly(e5), e5 = shallowReadArray(e5)), o4 = new Array(e5.length);
        for (let i4 = 0, a7 = e5.length; i4 < a7; i4++) o4[i4] = t4(n2 ? r8 ? toReadonly(toReactive(e5[i4])) : toReactive(e5[i4]) : e5[i4], i4, void 0, s4 && s4[i4]);
      } else if ("number" == typeof e5) {
        o4 = new Array(e5);
        for (let n2 = 0; n2 < e5; n2++) o4[n2] = t4(n2 + 1, n2, void 0, s4 && s4[n2]);
      } else if (isObject(e5)) if (e5[Symbol.iterator]) o4 = Array.from(e5, (e6, n2) => t4(e6, n2, void 0, s4 && s4[n2]));
      else {
        const n2 = Object.keys(e5);
        o4 = new Array(n2.length);
        for (let r8 = 0, i4 = n2.length; r8 < i4; r8++) {
          const i5 = n2[r8];
          o4[r8] = t4(e5[i5], i5, r8, s4 && s4[r8]);
        }
      }
      else o4 = [];
      return n && (n[r7] = o4), o4;
    }, "renderList"), renderSlot: /* @__PURE__ */ __name(function(e5, t4, n = {}, r7, o4) {
      if (pt2.ce || pt2.parent && isAsyncWrapper(pt2.parent) && pt2.parent.ce) {
        const e6 = Object.keys(n).length > 0;
        return "default" !== t4 && (n.name = t4), openBlock(), createBlock(Qt2, null, [createVNode("slot", n, r7 && r7())], e6 ? -2 : 64);
      }
      let s4 = e5[t4];
      s4 && s4._c && (s4._d = false), openBlock();
      const i3 = s4 && ensureValidVNode$1(s4(n)), a7 = n.key || i3 && i3.key, l3 = createBlock(Qt2, { key: (a7 && !isSymbol(a7) ? a7 : `_${t4}`) + (!i3 && r7 ? "_fb" : "") }, i3 || (r7 ? r7() : []), i3 && 1 === e5._ ? 64 : -2);
      return !o4 && l3.scopeId && (l3.slotScopeIds = [l3.scopeId + "-s"]), s4 && s4._c && (s4._d = true), l3;
    }, "renderSlot"), resolveComponent: /* @__PURE__ */ __name(function(e5, t4) {
      return resolveAsset(Lt2, e5, true, t4) || e5;
    }, "resolveComponent"), resolveDirective: /* @__PURE__ */ __name(function(e5) {
      return resolveAsset("directives", e5);
    }, "resolveDirective"), resolveDynamicComponent: /* @__PURE__ */ __name(function(e5) {
      return isString(e5) ? resolveAsset(Lt2, e5, false) || e5 : e5 || It2;
    }, "resolveDynamicComponent"), resolveFilter: null, resolveTransitionHooks, setBlockTracking, setDevtoolsHook, setTransitionHooks, shallowReactive, shallowReadonly, shallowRef, ssrContextKey: ft2, ssrUtils: bn, stop: /* @__PURE__ */ __name(function(e5) {
      e5.effect.stop();
    }, "stop"), toDisplayString, toHandlerKey: G, toHandlers: /* @__PURE__ */ __name(function(e5, t4) {
      const n = {};
      for (const r7 in e5) n[t4 && /[A-Z]/.test(r7) ? `on:${r7}` : G(r7)] = e5[r7];
      return n;
    }, "toHandlers"), toRaw, toRef: /* @__PURE__ */ __name(function(e5, t4, n) {
      return isRef(e5) ? e5 : isFunction(e5) ? new GetterRefImpl(e5) : isObject(e5) && arguments.length > 1 ? propertyToRef(e5, t4, n) : ref2(e5);
    }, "toRef"), toRefs: /* @__PURE__ */ __name(function(e5) {
      const t4 = I(e5) ? new Array(e5.length) : {};
      for (const n in e5) t4[n] = propertyToRef(e5, n);
      return t4;
    }, "toRefs"), toValue, transformVNodeArgs: /* @__PURE__ */ __name(function(e5) {
    }, "transformVNodeArgs"), triggerRef: /* @__PURE__ */ __name(function(e5) {
      e5.dep && e5.dep.trigger();
    }, "triggerRef"), unref: unref2, useAttrs: /* @__PURE__ */ __name(function() {
      return getContext2().attrs;
    }, "useAttrs"), useCssModule: /* @__PURE__ */ __name(function(e5 = "$style") {
      {
        const t4 = getCurrentInstance();
        if (!t4) return H;
        const n = t4.type.__cssModules;
        if (!n) return H;
        const r7 = n[e5];
        return r7 || H;
      }
    }, "useCssModule"), useCssVars: /* @__PURE__ */ __name(function(e5) {
      const t4 = getCurrentInstance();
      if (!t4) return;
      const n = t4.ut = (n2 = e5(t4.proxy)) => {
        Array.from(document.querySelectorAll(`[data-v-owner="${t4.uid}"]`)).forEach((e6) => setVarsOnNode(e6, n2));
      }, setVars = /* @__PURE__ */ __name(() => {
        const r7 = e5(t4.proxy);
        t4.ce ? setVarsOnNode(t4.ce, r7) : setVarsOnVNode(t4.subTree, r7), n(r7);
      }, "setVars");
      Ot2(() => {
        queuePostFlushCb(setVars);
      }), Pt2(() => {
        watch(setVars, NOOP, { flush: "post" });
        const e6 = new MutationObserver(setVars);
        e6.observe(t4.subTree.el.parentNode, { childList: true }), Mt2(() => e6.disconnect());
      });
    }, "useCssVars"), useHost, useId: /* @__PURE__ */ __name(function() {
      const e5 = getCurrentInstance();
      return e5 ? (e5.appContext.config.idPrefix || "v") + "-" + e5.ids[0] + e5.ids[1]++ : "";
    }, "useId"), useModel: /* @__PURE__ */ __name(function(e5, t4, n = H) {
      const r7 = getCurrentInstance(), o4 = z(t4), s4 = q2(t4), i3 = getModelModifiers(e5, o4), a7 = customRef((i4, a8) => {
        let l3, c3, u2 = H;
        return watchSyncEffect(() => {
          const t5 = e5[o4];
          hasChanged(l3, t5) && (l3 = t5, a8());
        }), { get: /* @__PURE__ */ __name(() => (i4(), n.get ? n.get(l3) : l3), "get"), set(e6) {
          const i5 = n.set ? n.set(e6) : e6;
          if (!(hasChanged(i5, l3) || u2 !== H && hasChanged(e6, u2))) return;
          const p4 = r7.vnode.props;
          p4 && (t4 in p4 || o4 in p4 || s4 in p4) && (`onUpdate:${t4}` in p4 || `onUpdate:${o4}` in p4 || `onUpdate:${s4}` in p4) || (l3 = e6, a8()), r7.emit(`update:${t4}`, i5), hasChanged(e6, i5) && hasChanged(e6, u2) && !hasChanged(i5, c3) && a8(), u2 = e6, c3 = i5;
        } };
      });
      return a7[Symbol.iterator] = () => {
        let e6 = 0;
        return { next: /* @__PURE__ */ __name(() => e6 < 2 ? { value: e6++ ? i3 || H : a7, done: false } : { done: true }, "next") };
      }, a7;
    }, "useModel"), useSSRContext, useShadowRoot: /* @__PURE__ */ __name(function() {
      const e5 = useHost();
      return e5 && e5.shadowRoot;
    }, "useShadowRoot"), useSlots: /* @__PURE__ */ __name(function() {
      return getContext2().slots;
    }, "useSlots"), useTemplateRef: /* @__PURE__ */ __name(function(e5) {
      const t4 = getCurrentInstance(), n = shallowRef(null);
      if (t4) {
        const r7 = t4.refs === H ? t4.refs = {} : t4.refs;
        Object.defineProperty(r7, e5, { enumerable: true, get: /* @__PURE__ */ __name(() => n.value, "get"), set: /* @__PURE__ */ __name((e6) => n.value = e6, "set") });
      }
      return n;
    }, "useTemplateRef"), useTransitionState, vModelCheckbox: Qn, vModelDynamic: nr, vModelRadio: er, vModelSelect: tr, vModelText: Xn, vShow: $n, version: mn2, warn: yn, watch, watchEffect, watchPostEffect: /* @__PURE__ */ __name(function(e5, t4) {
      return doWatch(e5, null, { flush: "post" });
    }, "watchPostEffect"), watchSyncEffect, withAsyncContext: /* @__PURE__ */ __name(function(e5) {
      const t4 = getCurrentInstance();
      let n = e5();
      unsetCurrentInstance();
      const cleanup = /* @__PURE__ */ __name(() => {
        getCurrentInstance() !== t4 && t4.scope.off(), unsetCurrentInstance();
      }, "cleanup");
      return isPromise(n) && (n = n.catch((e6) => {
        throw setCurrentInstance(t4), Promise.resolve().then(() => Promise.resolve().then(cleanup)), e6;
      })), [n, () => {
        setCurrentInstance(t4), Promise.resolve().then(cleanup);
      }];
    }, "withAsyncContext"), withCtx, withDefaults: /* @__PURE__ */ __name(function(e5, t4) {
      return null;
    }, "withDefaults"), withDirectives: /* @__PURE__ */ __name(function(e5, t4) {
      if (null === pt2) return e5;
      const n = getComponentPublicInstance(pt2), r7 = e5.dirs || (e5.dirs = []);
      for (let e6 = 0; e6 < t4.length; e6++) {
        let [o4, s4, i3, a7 = H] = t4[e6];
        o4 && (isFunction(o4) && (o4 = { mounted: o4, updated: o4 }), o4.deep && traverse(s4), r7.push({ dir: o4, instance: n, value: s4, oldValue: void 0, arg: i3, modifiers: a7 }));
      }
      return e5;
    }, "withDirectives"), withKeys: /* @__PURE__ */ __name((e5, t4) => {
      const n = e5._withKeys || (e5._withKeys = {}), r7 = t4.join(".");
      return n[r7] || (n[r7] = (n2) => {
        if (!("key" in n2)) return;
        const r8 = q2(n2.key);
        return t4.some((e6) => e6 === r8 || sr[e6] === r8) ? e5(n2) : void 0;
      });
    }, "withKeys"), withMemo: /* @__PURE__ */ __name(function(e5, t4, n, r7) {
      const o4 = n[r7];
      if (o4 && isMemoSame(o4, e5)) return o4;
      const s4 = t4();
      return s4.memo = e5.slice(), s4.cacheIndex = r7, n[r7] = s4;
    }, "withMemo"), withModifiers: /* @__PURE__ */ __name((e5, t4) => {
      if (!e5) return e5;
      const n = e5._withMods || (e5._withMods = {}), r7 = t4.join(".");
      return n[r7] || (n[r7] = (n2, ...r8) => {
        for (let e6 = 0; e6 < t4.length; e6++) {
          const r9 = or[t4[e6]];
          if (r9 && r9(n2, t4)) return;
        }
        return e5(n2, ...r8);
      });
    }, "withModifiers"), withScopeId: /* @__PURE__ */ __name((e5) => withCtx, "withScopeId") }, Symbol.toStringTag, { value: "Module" }));
    VueResolver = /* @__PURE__ */ __name((e5, t4) => isRef(t4) ? toValue(t4) : t4, "VueResolver");
    pr = "usehead";
    __name(injectHead, "injectHead");
    __name(useHead, "useHead");
    __name(createHead, "createHead");
    dr = makeMap(",key,ref,innerHTML,textContent,ref_key,ref_for");
    __name(ssrRenderAttrs, "ssrRenderAttrs");
    __name(ssrRenderDynamicAttr, "ssrRenderDynamicAttr");
    __name(ssrRenderAttr, "ssrRenderAttr");
    __name(ssrRenderClass, "ssrRenderClass");
    __name(ssrRenderStyle, "ssrRenderStyle");
    __name(ssrRenderComponent, "ssrRenderComponent");
    ({ ensureValidVNode: fr } = bn);
    __name(ssrInterpolate, "ssrInterpolate");
    {
      const e5 = getGlobalThis(), registerGlobalSetter = /* @__PURE__ */ __name((t4, n) => {
        let r7;
        return (r7 = e5[t4]) || (r7 = e5[t4] = []), r7.push(n), (e6) => {
          r7.length > 1 ? r7.forEach((t5) => t5(e6)) : r7[0](e6);
        };
      }, "registerGlobalSetter");
      registerGlobalSetter("__VUE_INSTANCE_SETTERS__", (e6) => e6), registerGlobalSetter("__VUE_SSR_SETTERS__", (e6) => e6);
    }
    __name(ssrRenderSuspense, "ssrRenderSuspense");
    ({ createComponentInstance: hr, setCurrentRenderingInstance: gr, setupComponent: mr, renderComponentRoot: yr, normalizeVNode: vr, pushWarningContext: _r, popWarningContext: br } = bn);
    __name(createBuffer, "createBuffer");
    __name(renderComponentVNode, "renderComponentVNode");
    __name(renderComponentSubTree, "renderComponentSubTree");
    __name(renderVNode, "renderVNode");
    __name(renderVNodeChildren, "renderVNodeChildren");
    ({ isVNode: kr } = bn);
    __name(nestedUnrollBuffer, "nestedUnrollBuffer");
    __name(unrollBuffer$1, "unrollBuffer$1");
    __name(unrollBufferSync$1, "unrollBufferSync$1");
    __name(renderToString, "renderToString");
    ({ isVNode: Cr } = bn);
    initDirectivesForSSR();
    Sr = { meta: [{ charset: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" }, { name: "description", content: "DACE: DAvid & graCE private chat and calling app." }, { name: "theme-color", content: "#a855f7" }, { property: "og:type", content: "website" }, { property: "og:url", content: "https://dace.lol" }, { property: "og:site_name", content: "DACE" }, { property: "og:title", content: "DACE" }, { property: "og:description", content: "DACE: DAvid & graCE private chat and calling app." }, { property: "og:image", content: "https://dace.lol/og-preview.jpg" }, { property: "og:image:secure_url", content: "https://dace.lol/og-preview.jpg" }, { property: "og:image:type", content: "image/jpeg" }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: "DACE" }, { name: "twitter:description", content: "DACE: DAvid & graCE private chat and calling app." }, { name: "twitter:image", content: "https://dace.lol/og-preview-twitter.jpg" }, { name: "twitter:image:alt", content: "DACE: DAvid & graCE private chat and calling app." }, { "http-equiv": "Content-Security-Policy", content: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.spacetimedb.com; connect-src 'self' https://maincloud.spacetimedb.com wss://maincloud.spacetimedb.com https://*.spacetimedb.com wss://*.spacetimedb.com https://*.stream-io-video.com wss://*.stream-io-video.com https://vitals.zeit.co https://*.giphy.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https://*.giphy.com https://*.googleusercontent.com https://*.spacetimedb.com; font-src 'self' https://fonts.gstatic.com; frame-src 'self'; object-src 'none'" }], link: [{ rel: "canonical", href: "https://dace.lol" }, { rel: "icon", type: "image/webp", href: "/favicon.webp" }, { rel: "apple-touch-icon", href: "/favicon-192.webp" }], style: [], script: [], noscript: [], title: "DACE" };
    Tr = { id: "teleports" };
    __name(buildAssetsURL, "buildAssetsURL");
    __name(publicAssetsURL, "publicAssetsURL");
    wr = `<div${propsToString({ id: "__nuxt" })}>`;
    Rr = "</div>";
    getClientManifest = /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_client_manifest(), client_manifest_exports)).then((e5) => e5.default || e5).then((e5) => "function" == typeof e5 ? e5() : e5), "getClientManifest");
    Ar = lazyCachedFunction(() => Promise.resolve().then(() => (init_styles(), styles_exports)).then((e5) => e5.default || e5));
    Er = lazyCachedFunction(async () => {
      const e5 = await getClientManifest();
      if (!e5) throw new Error("client.manifest is not available");
      const t4 = await Promise.resolve().then(() => (init_server(), server_exports)).then(function(e6) {
        return e6.s;
      }).then((e6) => e6.default || e6);
      if (!t4) throw new Error("Server bundle is not available");
      return createRenderer$1(t4, { manifest: e5, renderToString: /* @__PURE__ */ __name(async function(e6, t5) {
        const n = await renderToString(e6, t5);
        return wr + n + Rr;
      }, "renderToString"), buildAssetsURL });
    });
    xr = lazyCachedFunction(async () => {
      const e5 = await getClientManifest(), t4 = await Promise.resolve().then(() => (init_virtual_spa_template(), virtual_spa_template_exports)).then((e6) => e6.template).catch(() => "").then((e6) => wr + e6 + Rr), n = createRenderer$1(() => () => {
      }, { manifest: e5, renderToString: /* @__PURE__ */ __name(() => t4, "renderToString"), buildAssetsURL }), o4 = await n.renderToString({});
      return { rendererContext: n.rendererContext, renderToString: /* @__PURE__ */ __name((e6) => {
        const t5 = useRuntimeConfig2(e6.event);
        return e6.modules ||= /* @__PURE__ */ new Set(), e6.payload.serverRendered = false, e6.config = { public: t5.public, app: t5.app }, Promise.resolve(o4);
      }, "renderToString") };
    });
    __name(lazyCachedFunction, "lazyCachedFunction");
    Pr = { "<": "\\u003C", "\\": "\\\\", "\b": "\\b", "\f": "\\f", "\n": "\\n", "\r": "\\r", "	": "\\t", "\u2028": "\\u2028", "\u2029": "\\u2029" };
    DevalueError = class extends Error {
      static {
        __name(this, "DevalueError");
      }
      constructor(e5, t4, n, r7) {
        super(e5), this.name = "DevalueError", this.path = t4.join(""), this.value = n, this.root = r7;
      }
    };
    __name(is_primitive, "is_primitive");
    Or = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
    __name(is_plain_object, "is_plain_object");
    __name(get_type, "get_type");
    __name(get_escaped_char, "get_escaped_char");
    __name(stringify_string, "stringify_string");
    __name(enumerable_symbols, "enumerable_symbols");
    Nr = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
    __name(stringify_key, "stringify_key");
    __name(is_valid_array_index, "is_valid_array_index");
    __name(valid_array_indices, "valid_array_indices");
    $r = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
    Mr = /[<\b\f\n\r\t\0\u2028\u2029]/g;
    Hr = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
    __name(uneval, "uneval");
    __name(escape_unsafe_char, "escape_unsafe_char");
    __name(escape_unsafe_chars, "escape_unsafe_chars");
    __name(stringify_primitive$1, "stringify_primitive$1");
    __name(encode64, "encode64");
    Vr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    __name(stringify, "stringify");
    __name(stringify_primitive, "stringify_primitive");
    __name(renderPayloadJsonScript, "renderPayloadJsonScript");
    __name(splitPayload, "splitPayload");
    Dr = { disableDefaults: true, disableCapoSorting: false, plugins: [P, O, M, x2] };
    Lr = {};
    globalThis.__buildAssetsURL = buildAssetsURL, globalThis.__publicAssetsURL = publicAssetsURL;
    Ir = !!Tr.id;
    jr = Ir ? `<div${propsToString(Tr)}>` : "";
    Fr = Ir ? "</div>" : "";
    Br = /^[^?]*\/_payload.json(?:\?.*)?$/;
    Ur = defineRenderHandler(async (e5) => {
      const t4 = useNitroApp(), n = e5.path.startsWith("/__nuxt_error") ? getQuery(e5) : null;
      if (n && n.statusCode && (n.statusCode = Number.parseInt(n.statusCode)), n && !("__unenv__" in e5.node.req)) throw createError({ statusCode: 404, statusMessage: "Page Not Found: /__nuxt_error" });
      const i3 = void 0;
      let p4 = n?.url || e5.path;
      const d3 = Br.test(p4);
      d3 && (p4 = p4.substring(0, p4.lastIndexOf("/")) || "/", e5._path = p4, e5.node.req.url = p4);
      const f3 = getRouteRules(e5), g4 = createHead(Dr), m4 = { mode: "server" };
      g4.push(Sr, m4);
      const y4 = { url: p4, event: e5, runtimeConfig: useRuntimeConfig2(e5), noSSR: e5.context.nuxt?.noSSR || false === f3.ssr && true || false, head: g4, error: !!n, nuxt: void 0, payload: n ? { error: n } : {}, _payloadReducers: /* @__PURE__ */ Object.create(null), modules: /* @__PURE__ */ new Set(), islandContext: i3 }, v3 = y4.noSSR ? await xr() : await Er();
      for (const e6 of await getClientManifest().then((e7) => Object.values(e7).filter((e8) => e8._globalCSS).map((e8) => e8.src))) y4.modules.add(e6);
      const _3 = await v3.renderToString(y4).catch(async (e6) => {
        if (y4._renderResponse && "skipping render" === e6.message) return {};
        const t5 = !n && y4.payload?.error || e6;
        throw await y4.nuxt?.hooks.callHook("app:error", t5), t5;
      });
      if (await y4.nuxt?.hooks.callHook("app:rendered", { ssrContext: y4, renderResult: _3 }), y4._renderResponse) return y4._renderResponse;
      if (y4.payload?.error && !n) throw y4.payload.error;
      if (d3) {
        const e6 = (function(e7) {
          return { body: stringify(splitPayload(e7).payload, e7._payloadReducers), statusCode: getResponseStatus(e7.event), statusMessage: getResponseStatusText(e7.event), headers: { "content-type": "application/json;charset=utf-8", "x-powered-by": "Nuxt" } };
        })(y4);
        return e6;
      }
      const b4 = await (async function(e6) {
        const t5 = await Ar(), n2 = /* @__PURE__ */ new Set();
        for (const r7 of e6) if (r7 in t5 && t5[r7]) for (const e7 of await t5[r7]()) n2.add(e7);
        return Array.from(n2).map((e7) => ({ innerHTML: e7 }));
      })(y4.modules ?? []), k3 = f3.noScripts, { styles: C3, scripts: S3 } = getRequestDependencies(y4, v3.rendererContext);
      y4._preloadManifest && g4.push({ link: [{ rel: "preload", as: "fetch", fetchpriority: "low", crossorigin: "anonymous", href: buildAssetsURL(`builds/meta/${y4.runtimeConfig.app.buildId}.json`) }] }, { ...m4, tagPriority: "low" }), b4.length && g4.push({ style: b4 });
      {
        const e6 = [];
        for (const t5 of Object.values(C3)) e6.push({ rel: "stylesheet", href: v3.rendererContext.buildAssetsURL(t5.file), crossorigin: "" });
        e6.length && g4.push({ link: e6 }, m4);
      }
      k3 || (g4.push({ link: getPreloadLinks(y4, v3.rendererContext) }, m4), g4.push({ link: getPrefetchLinks(y4, v3.rendererContext) }, m4), g4.push({ script: renderPayloadJsonScript({ ssrContext: y4, data: y4.payload }) }, { ...m4, tagPosition: "bodyClose", tagPriority: "high" })), f3.noScripts || g4.push({ script: Object.values(S3).map((e6) => ({ type: e6.module ? "module" : null, src: v3.rendererContext.buildAssetsURL(e6.file), defer: !e6.module || null, tagPosition: "head", crossorigin: "" })) }, m4);
      const { headTags: T3, bodyTags: w3, bodyTagsOpen: R3, htmlAttrs: A3, bodyAttrs: E3 } = await renderSSRHead(g4, Lr), x4 = { island: false, htmlAttrs: A3 ? [A3] : [], head: normalizeChunks([T3]), bodyAttrs: E3 ? [E3] : [], bodyPrepend: normalizeChunks([R3, y4.teleports?.body]), body: [_3.html, jr + (Ir ? joinTags([y4.teleports?.[`#${Tr.id}`]]) : "") + Fr], bodyAppend: [w3] };
      await t4.hooks.callHook("render:html", x4, { event: e5 });
      var P3;
      return { body: (P3 = x4, `<!DOCTYPE html><html${joinAttrs(P3.htmlAttrs)}><head>${joinTags(P3.head)}</head><body${joinAttrs(P3.bodyAttrs)}>${joinTags(P3.bodyPrepend)}${joinTags(P3.body)}${joinTags(P3.bodyAppend)}</body></html>`), statusCode: getResponseStatus(e5), statusMessage: getResponseStatusText(e5), headers: { "content-type": "text/html;charset=utf-8", "x-powered-by": "Nuxt" } };
    });
    __name(normalizeChunks, "normalizeChunks");
    __name(joinTags, "joinTags");
    __name(joinAttrs, "joinAttrs");
    zr = Object.freeze(Object.defineProperty({ __proto__: null, default: Ur }, Symbol.toStringTag, { value: "Module" }));
  }
});

// .output/server/chunks/_/host.mjs
function getRequestHost(n) {
  return String(Gt3(n, "x-forwarded-host") || Gt3(n, "host") || "").split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
}
function getControlPlaneHosts(t4) {
  const n = useRuntimeConfig2(t4);
  return String(n.controlPlaneHosts || "").split(",").map((t5) => t5.trim().toLowerCase()).filter(Boolean);
}
function isControlPlaneHost(t4, n) {
  return "localhost" === n || "127.0.0.1" === n || getControlPlaneHosts(t4).some((t5) => (function(t6, n2) {
    if (!t6 || !n2) return false;
    if (n2.startsWith("*.")) {
      const e5 = n2.slice(1);
      return t6.endsWith(e5) && t6.length > e5.length;
    }
    return t6 === n2;
  })(n, t5));
}
function getPrimaryControlPlaneHost(t4) {
  const n = getControlPlaneHosts(t4).find((t5) => !t5.startsWith("*."));
  return null != n ? n : "dace.lol";
}
function getTenantBaseDomain(t4) {
  const n = useRuntimeConfig2(t4);
  return String(n.tenantBaseDomain || "dace.lol").trim().toLowerCase();
}
function extractTenantSubdomain(t4, n) {
  const e5 = getTenantBaseDomain(t4);
  if (!n || n === e5 || !n.endsWith(`.${e5}`)) return null;
  const o4 = `.${e5}`, r7 = n.slice(0, -o4.length);
  return !r7 || r7.includes(".") ? null : r7;
}
function buildTenantUrl(t4, e5) {
  return `${getRequestURL(t4).protocol}//${e5}.${getTenantBaseDomain(t4)}`;
}
var init_host = __esm({
  ".output/server/chunks/_/host.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    __name(getRequestHost, "getRequestHost");
    __name(getControlPlaneHosts, "getControlPlaneHosts");
    __name(isControlPlaneHost, "isControlPlaneHost");
    __name(getPrimaryControlPlaneHost, "getPrimaryControlPlaneHost");
    __name(getTenantBaseDomain, "getTenantBaseDomain");
    __name(extractTenantSubdomain, "extractTenantSubdomain");
    __name(buildTenantUrl, "buildTenantUrl");
  }
});

// .output/server/chunks/_/control-plane.mjs
async function ensureControlPlaneSchema(a7) {
  const e5 = (function(a8) {
    var e6;
    const t4 = null == (e6 = a8.context.cloudflare) ? void 0 : e6.env;
    if (!(null == t4 ? void 0 : t4.CONTROL_PLANE_DB)) throw createError({ statusCode: 500, statusMessage: "CONTROL_PLANE_DB binding is missing. Add a D1 binding before using the control plane." });
    return t4.CONTROL_PLANE_DB;
  })(a7);
  return await e5.prepare("CREATE TABLE IF NOT EXISTS control_plane_tenants (\n        subdomain TEXT PRIMARY KEY,\n        database_name TEXT NOT NULL UNIQUE,\n        owner_subject TEXT NOT NULL UNIQUE,\n        owner_email TEXT NOT NULL,\n        status TEXT NOT NULL,\n        created_at TEXT NOT NULL,\n        provisioning_error TEXT,\n        first_name TEXT,\n        second_name TEXT\n      )").run(), await e5.prepare("CREATE INDEX IF NOT EXISTS idx_control_plane_tenants_owner_email\n       ON control_plane_tenants(owner_email)").run(), e5;
}
function mapTenantRow(n) {
  return n ? { subdomain: n.subdomain, databaseName: n.database_name, status: n.status, createdAt: n.created_at, provisioningError: n.provisioning_error, firstName: n.first_name, secondName: n.second_name } : null;
}
function normalizeName(a7, e5) {
  const t4 = a7.trim();
  if (!t4) throw createError({ statusCode: 400, statusMessage: `${e5} is required.` });
  return t4;
}
function normalizePin(a7, e5) {
  const t4 = a7.trim();
  if (!/^\d{4}$/.test(t4)) throw createError({ statusCode: 400, statusMessage: `${e5} must be exactly 4 digits.` });
  return t4;
}
function normalizeSubdomain(a7) {
  const e5 = a7.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e5)) throw createError({ statusCode: 400, statusMessage: "Subdomain can only contain lowercase letters, numbers, and single hyphens between words." });
  if (e5.length < 3 || e5.length > 40) throw createError({ statusCode: 400, statusMessage: "Subdomain must be between 3 and 40 characters." });
  return e5;
}
function buildDatabaseName(n) {
  return `dace-${n}`;
}
async function findTenantByOwnerSubject(n, a7) {
  const e5 = await ensureControlPlaneSchema(n);
  return mapTenantRow(await findTenantRowByOwnerSubject(e5, a7));
}
async function findTenantBySubdomain(n, a7) {
  const e5 = await ensureControlPlaneSchema(n);
  return mapTenantRow(await e5.prepare("SELECT subdomain, database_name, status, created_at, provisioning_error, first_name, second_name, owner_subject, owner_email\n       FROM control_plane_tenants\n       WHERE subdomain = ?1").bind(a7).first());
}
async function findTenantRowByOwnerSubject(n, a7) {
  return n.prepare("SELECT subdomain, database_name, status, created_at, provisioning_error, first_name, second_name, owner_subject, owner_email\n       FROM control_plane_tenants\n       WHERE owner_subject = ?1").bind(a7).first();
}
async function updateTenantStatus(n, a7, e5, t4) {
  const s4 = await ensureControlPlaneSchema(n);
  await s4.prepare("UPDATE control_plane_tenants\n       SET status = ?2, provisioning_error = ?3\n       WHERE subdomain = ?1").bind(a7, e5, null != t4 ? t4 : null).run();
}
async function provisionTenant(s4, o4) {
  const i3 = { ownerEmail: o4.ownerEmail.trim().toLowerCase(), ownerSubject: o4.ownerSubject.trim(), ownerIdToken: o4.ownerIdToken.trim(), subdomain: normalizeSubdomain(o4.subdomain), firstName: normalizeName(o4.firstName, "First chat name"), firstPin: normalizePin(o4.firstPin, "First PIN"), secondName: normalizeName(o4.secondName, "Second chat name"), secondPin: normalizePin(o4.secondPin, "Second PIN") };
  if (i3.firstPin === i3.secondPin) throw createError({ statusCode: 400, statusMessage: "Each participant needs a different PIN." });
  const r7 = await (async function(a7, e5) {
    const t4 = await ensureControlPlaneSchema(a7), s5 = await findTenantRowByOwnerSubject(t4, e5.ownerSubject);
    if (s5) {
      if ("failed" === s5.status) {
        if (s5.subdomain !== e5.subdomain) throw createError({ statusCode: 409, statusMessage: `Retry the failed setup with ${s5.subdomain}.dace.lol.` });
        return "retry_failed";
      }
      throw createError({ statusCode: 409, statusMessage: "This beta account already owns a DACE subdomain." });
    }
    if (await findTenantBySubdomain(a7, e5.subdomain)) throw createError({ statusCode: 409, statusMessage: "That subdomain is already taken." });
    return "fresh";
  })(s4, i3);
  await (async function(n, a7, e5) {
    const t4 = await ensureControlPlaneSchema(n);
    if ("retry_failed" === e5) return void await t4.prepare("UPDATE control_plane_tenants\n         SET status = 'pending',\n             provisioning_error = NULL,\n             first_name = ?2,\n             second_name = ?3\n         WHERE owner_subject = ?1").bind(a7.ownerSubject, a7.firstName, a7.secondName).run();
    const s5 = (/* @__PURE__ */ new Date()).toISOString(), o5 = buildDatabaseName(a7.subdomain);
    await t4.prepare("INSERT INTO control_plane_tenants (\n         subdomain,\n         database_name,\n         owner_subject,\n         owner_email,\n         status,\n         created_at,\n         provisioning_error,\n         first_name,\n         second_name\n       ) VALUES (?1, ?2, ?3, ?4, 'pending', ?5, NULL, ?6, ?7)").bind(a7.subdomain, o5, a7.ownerSubject, a7.ownerEmail, s5, a7.firstName, a7.secondName).run();
  })(s4, i3, r7);
  try {
    return await (async function(t4, s5, o5) {
      const i4 = useRuntimeConfig2(t4), r8 = String(i4.public.spacetimeHost || "https://maincloud.spacetimedb.com"), u2 = new URL("/__spacetimedb/bundle.js", getRequestURL(t4)), d3 = await fetch(u2);
      if (!d3.ok) throw createError({ statusCode: 500, statusMessage: `Unable to load the Spacetime module bundle from ${u2.pathname}.` });
      const c3 = await d3.text(), m4 = await fetch(`${r8}/v1/database/${s5}`, { method: "PUT", headers: { Authorization: `Bearer ${o5}`, "Content-Type": "application/javascript" }, body: c3 });
      if (!m4.ok) {
        const a7 = await m4.text();
        throw createError({ statusCode: 502, statusMessage: `SpacetimeDB publish failed: ${a7 || m4.statusText}` });
      }
    })(s4, buildDatabaseName(i3.subdomain), i3.ownerIdToken), await (async function(e5, t4) {
      const s5 = useRuntimeConfig2(e5), o5 = String(s5.public.spacetimeHost || "https://maincloud.spacetimedb.com"), i4 = buildDatabaseName(t4.subdomain), r8 = await fetch(`${o5}/v1/database/${i4}/call/bootstrap_chat`, { method: "POST", headers: { Authorization: `Bearer ${t4.ownerIdToken}`, "Content-Type": "application/json" }, body: JSON.stringify([{ firstName: t4.firstName, firstPin: t4.firstPin, secondName: t4.secondName, secondPin: t4.secondPin }]) });
      if (!r8.ok) {
        const a7 = await r8.text();
        throw createError({ statusCode: 502, statusMessage: `SpacetimeDB bootstrap failed: ${a7 || r8.statusText}` });
      }
    })(s4, i3), await updateTenantStatus(s4, i3.subdomain, "active"), { tenant: { subdomain: i3.subdomain, databaseName: buildDatabaseName(i3.subdomain), status: "active", createdAt: (/* @__PURE__ */ new Date()).toISOString(), provisioningError: null, firstName: i3.firstName, secondName: i3.secondName }, tenantUrl: buildTenantUrl(s4, i3.subdomain) };
  } catch (n) {
    const a7 = n instanceof Error ? n.message : "Provisioning failed.";
    throw await updateTenantStatus(s4, i3.subdomain, "failed", a7), n;
  }
}
var init_control_plane = __esm({
  ".output/server/chunks/_/control-plane.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_host();
    __name(ensureControlPlaneSchema, "ensureControlPlaneSchema");
    __name(mapTenantRow, "mapTenantRow");
    __name(normalizeName, "normalizeName");
    __name(normalizePin, "normalizePin");
    __name(normalizeSubdomain, "normalizeSubdomain");
    __name(buildDatabaseName, "buildDatabaseName");
    __name(findTenantByOwnerSubject, "findTenantByOwnerSubject");
    __name(findTenantBySubdomain, "findTenantBySubdomain");
    __name(findTenantRowByOwnerSubject, "findTenantRowByOwnerSubject");
    __name(updateTenantStatus, "updateTenantStatus");
    __name(provisionTenant, "provisionTenant");
  }
});

// .output/server/chunks/_/chat-session.mjs
function getAuthSecret(t4) {
  const e5 = String(useRuntimeConfig2(t4).chatAuthSecret || "").trim();
  if (!e5) {
    const e6 = String(useRuntimeConfig2(t4).controlPlaneSessionSecret || "").trim();
    if (!e6) throw createError({ statusCode: 500, statusMessage: "CHAT_AUTH_SECRET or CONTROL_PLANE_SESSION_SECRET is missing." });
    return new TextEncoder().encode(e6);
  }
  return new TextEncoder().encode(e5);
}
function isSecureRequest(t4) {
  const e5 = getRequestURL(t4);
  return "https:" === e5.protocol || "localhost" === e5.hostname;
}
async function createChatSession(t4, e5) {
  const a7 = Math.floor(Date.now() / 1e3), o4 = 31536e3, r7 = await new SignJWT({ token: e5.token, db: e5.databaseName }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuedAt(a7).setExpirationTime(a7 + o4).sign(getAuthSecret(t4));
  setCookie(t4, c, r7, { httpOnly: true, sameSite: "lax", secure: isSecureRequest(t4), path: "/", maxAge: o4 });
}
async function getChatSession(s4) {
  const n = getCookie(s4, c);
  if (!n) return null;
  try {
    const { payload: t4 } = await jwtVerify(n, getAuthSecret(s4));
    return "string" != typeof t4.token || "string" != typeof t4.db ? null : { token: t4.token, databaseName: t4.db };
  } catch {
    return null;
  }
}
var c;
var init_chat_session = __esm({
  ".output/server/chunks/_/chat-session.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    c = "dace_chat_auth";
    __name(getAuthSecret, "getAuthSecret");
    __name(isSecureRequest, "isSecureRequest");
    __name(createChatSession, "createChatSession");
    __name(getChatSession, "getChatSession");
  }
});

// .output/server/chunks/routes/api/app-context.get.mjs
var app_context_get_exports = {};
__export(app_context_get_exports, {
  default: () => m2
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var m2;
var init_app_context_get = __esm({
  ".output/server/chunks/routes/api/app-context.get.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_control_plane();
    init_host();
    init_chat_session();
    m2 = defineEventHandler(async (o4) => {
      const m4 = getRequestHost(o4);
      if (isControlPlaneHost(o4, m4)) return { mode: "control", controlPlaneHost: getPrimaryControlPlaneHost(o4) };
      const i3 = extractTenantSubdomain(o4, m4);
      if (!i3) return { mode: "unknown", host: m4 };
      const d3 = await findTenantBySubdomain(o4, i3);
      if (!d3) return { mode: "unknown", host: m4 };
      const c3 = await getChatSession(o4);
      return { mode: "tenant", tenant: d3, spacetimeToken: (null == c3 ? void 0 : c3.databaseName) === d3.databaseName ? c3.token : void 0 };
    });
  }
});

// .output/server/chunks/routes/api/auth/chat-session.post.mjs
var chat_session_post_exports = {};
__export(chat_session_post_exports, {
  default: () => o2
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var o2;
var init_chat_session_post = __esm({
  ".output/server/chunks/routes/api/auth/chat-session.post.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_chat_session();
    o2 = defineEventHandler(async (s4) => {
      const o4 = await readBody(s4), { token: r7, databaseName: n } = o4;
      if (!r7 || !n) throw createError({ statusCode: 400, statusMessage: "Missing token or database name" });
      return await createChatSession(s4, { token: r7, databaseName: n }), { success: true };
    });
  }
});

// .output/server/chunks/_/control-plane-session.mjs
function getSessionSecret(e5) {
  const t4 = String(useRuntimeConfig2(e5).controlPlaneSessionSecret || "").trim();
  if (!t4) throw createError({ statusCode: 500, statusMessage: "CONTROL_PLANE_SESSION_SECRET is missing." });
  return new TextEncoder().encode(t4);
}
function isSecureRequest2(e5) {
  return "https:" === getRequestURL(e5).protocol;
}
async function createControlPlaneSession(n, s4) {
  const o4 = Math.floor(Date.now() / 1e3), i3 = await new SignJWT({ email: s4.email, name: s4.name, picture: s4.picture, sub: s4.subject, idToken: s4.idToken, expiresAt: s4.expiresAt }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuedAt(o4).setExpirationTime(s4.expiresAt).sign(getSessionSecret(n));
  setCookie(n, l, i3, { httpOnly: true, sameSite: "lax", secure: isSecureRequest2(n), path: "/", maxAge: Math.max(s4.expiresAt - o4, 60) });
}
async function getControlPlaneSession(e5) {
  const t4 = getCookie(e5, l);
  if (!t4) return null;
  try {
    const { payload: n } = await jwtVerify(t4, getSessionSecret(e5));
    return "string" != typeof n.email || "string" != typeof n.name || "string" != typeof n.sub || "string" != typeof n.idToken || "number" != typeof n.expiresAt ? null : { email: n.email, name: n.name, picture: "string" == typeof n.picture ? n.picture : void 0, subject: n.sub, idToken: n.idToken, expiresAt: n.expiresAt };
  } catch {
    return null;
  }
}
async function requireControlPlaneSession(e5) {
  const t4 = await getControlPlaneSession(e5);
  if (!t4) {
    const t5 = "true" === Gt3(e5, "x-dace-debug-bypass"), n = getRequestURL(e5).hostname;
    if (t5 && ("localhost" === n || "127.0.0.1" === n || "dace.lol" === n)) return console.warn(`\u26A0\uFE0F DACE: Using debug bypass for control plane session on ${n}.`), { email: "dev@dace.lol", name: "Developer Account", picture: void 0, subject: `dev-subject-${Date.now()}`, idToken: "mock-id-token", expiresAt: Math.floor(Date.now() / 1e3) + 3600 };
    throw createError({ statusCode: 401, statusMessage: "Sign in with Google before continuing." });
  }
  return t4;
}
function clearControlPlaneSession(e5) {
  deleteCookie(e5, l, { path: "/" });
}
var l;
var init_control_plane_session = __esm({
  ".output/server/chunks/_/control-plane-session.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    l = "dace_control_session";
    __name(getSessionSecret, "getSessionSecret");
    __name(isSecureRequest2, "isSecureRequest");
    __name(createControlPlaneSession, "createControlPlaneSession");
    __name(getControlPlaneSession, "getControlPlaneSession");
    __name(requireControlPlaneSession, "requireControlPlaneSession");
    __name(clearControlPlaneSession, "clearControlPlaneSession");
  }
});

// .output/server/chunks/_/google-auth.mjs
function getGoogleConfig(t4) {
  const s4 = useRuntimeConfig2(t4), a7 = String(s4.googleClientId || "").trim(), n = String(s4.googleClientSecret || "").trim(), r7 = String(s4.googleRedirectUri || "").trim() || `${getRequestURL(t4).origin}/api/auth/google/callback`;
  if (!a7 || !n) throw createError({ statusCode: 500, statusMessage: "Google auth is not configured yet." });
  return { clientId: a7, clientSecret: n, redirectUri: r7 };
}
function buildGoogleAuthUrl(e5, t4) {
  const { clientId: o4, redirectUri: i3 } = getGoogleConfig(e5), s4 = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  return s4.searchParams.set("client_id", o4), s4.searchParams.set("redirect_uri", i3), s4.searchParams.set("response_type", "code"), s4.searchParams.set("scope", "openid email profile"), s4.searchParams.set("state", t4), s4.searchParams.set("prompt", "select_account"), s4.toString();
}
async function exchangeGoogleCode(o4, i3) {
  const { clientId: s4, clientSecret: n, redirectUri: r7 } = getGoogleConfig(o4), c3 = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code: i3, client_id: s4, client_secret: n, redirect_uri: r7, grant_type: "authorization_code" }) });
  if (!c3.ok) {
    const t4 = await c3.text();
    throw createError({ statusCode: 502, statusMessage: `Google token exchange failed: ${t4 || c3.statusText}` });
  }
  const g4 = await c3.json();
  if (!g4.id_token) throw createError({ statusCode: 502, statusMessage: "Google token response did not include an id_token." });
  const { payload: l3 } = await jwtVerify(g4.id_token, a2, { audience: s4 });
  if ("https://accounts.google.com" !== l3.iss && "accounts.google.com" !== l3.iss || true !== l3.email_verified || "string" != typeof l3.email || "string" != typeof l3.name || "string" != typeof l3.sub || "number" != typeof l3.exp) throw createError({ statusCode: 401, statusMessage: "Google sign-in returned an invalid identity payload." });
  return { email: l3.email, name: l3.name, picture: "string" == typeof l3.picture ? l3.picture : void 0, subject: l3.sub, expiresAt: l3.exp, idToken: g4.id_token };
}
var a2;
var init_google_auth = __esm({
  ".output/server/chunks/_/google-auth.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    a2 = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
    __name(getGoogleConfig, "getGoogleConfig");
    __name(buildGoogleAuthUrl, "buildGoogleAuthUrl");
    __name(exchangeGoogleCode, "exchangeGoogleCode");
  }
});

// .output/server/chunks/routes/api/auth/google/callback.get.mjs
var callback_get_exports = {};
__export(callback_get_exports, {
  default: () => p2
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var p2;
var init_callback_get = __esm({
  ".output/server/chunks/routes/api/auth/google/callback.get.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_control_plane_session();
    init_google_auth();
    init_host();
    p2 = defineEventHandler(async (t4) => {
      const p4 = getQuery(t4), c3 = "string" == typeof p4.code ? p4.code : "", d3 = "string" == typeof p4.state ? p4.state : "", l3 = getCookie(t4, "dace_google_state") || "";
      if (!c3 || !d3 || !l3 || d3 !== l3) throw createError({ statusCode: 400, statusMessage: "Google sign-in state validation failed." });
      const f3 = await exchangeGoogleCode(t4, c3);
      await createControlPlaneSession(t4, { email: f3.email, name: f3.name, picture: f3.picture, subject: f3.subject, idToken: f3.idToken, expiresAt: f3.expiresAt });
      const u2 = getRequestURL(t4), g4 = getPrimaryControlPlaneHost(t4);
      return sendRedirect(t4, `${u2.protocol}//${g4}/`, 302);
    });
  }
});

// .output/server/chunks/routes/api/auth/google/start.get.mjs
var start_get_exports = {};
__export(start_get_exports, {
  default: () => a3
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var a3;
var init_start_get = __esm({
  ".output/server/chunks/routes/api/auth/google/start.get.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_google_auth();
    a3 = defineEventHandler((o4) => {
      const a7 = crypto.randomUUID();
      return setCookie(o4, "dace_google_state", a7, { httpOnly: true, sameSite: "lax", secure: "https:" === getRequestURL(o4).protocol, path: "/", maxAge: 600 }), sendRedirect(o4, buildGoogleAuthUrl(o4, a7), 302);
    });
  }
});

// .output/server/chunks/routes/api/auth/logout.post.mjs
var logout_post_exports = {};
__export(logout_post_exports, {
  default: () => e4
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var e4;
var init_logout_post = __esm({
  ".output/server/chunks/routes/api/auth/logout.post.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_control_plane_session();
    e4 = defineEventHandler((o4) => (clearControlPlaneSession(o4), { ok: true }));
  }
});

// .output/server/chunks/routes/api/control-plane/dashboard.get.mjs
var dashboard_get_exports = {};
__export(dashboard_get_exports, {
  default: () => a4
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var a4;
var init_dashboard_get = __esm({
  ".output/server/chunks/routes/api/control-plane/dashboard.get.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_control_plane();
    init_control_plane_session();
    init_host();
    a4 = defineEventHandler(async (t4) => {
      const a7 = await getControlPlaneSession(t4);
      if (!a7) return { authenticated: false, loginPath: "/api/auth/google/start", tenant: null, tenantUrl: null, user: null };
      const r7 = await findTenantByOwnerSubject(t4, a7.subject);
      return { authenticated: true, loginPath: "/api/auth/google/start", tenant: r7, tenantUrl: r7 ? buildTenantUrl(t4, r7.subdomain) : null, user: { email: a7.email, name: a7.name, picture: a7.picture } };
    });
  }
});

// .output/server/chunks/routes/api/control-plane/provision.post.mjs
var provision_post_exports = {};
__export(provision_post_exports, {
  default: () => s2
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
var s2;
var init_provision_post = __esm({
  ".output/server/chunks/routes/api/control-plane/provision.post.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    init_control_plane();
    init_control_plane_session();
    init_host();
    s2 = defineEventHandler(async (o4) => {
      var s4, t4, i3, a7, m4;
      const l3 = await requireControlPlaneSession(o4), d3 = await readBody(o4);
      return { ok: true, ...await provisionTenant(o4, { ownerEmail: l3.email, ownerSubject: l3.subject, ownerIdToken: l3.idToken, subdomain: null != (s4 = d3.subdomain) ? s4 : "", firstName: null != (t4 = d3.firstName) ? t4 : "", firstPin: null != (i3 = d3.firstPin) ? i3 : "", secondName: null != (a7 = d3.secondName) ? a7 : "", secondPin: null != (m4 = d3.secondPin) ? m4 : "" }) };
    });
  }
});

// .output/server/chunks/routes/api/stream-video-token.get.mjs
var stream_video_token_get_exports = {};
__export(stream_video_token_get_exports, {
  default: () => a5
});
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
function readSingleQuery(e5) {
  if (Array.isArray(e5)) {
    const t4 = e5[0];
    return null == t4 ? void 0 : String(t4);
  }
  return null == e5 ? void 0 : String(e5);
}
var a5;
var init_stream_video_token_get = __esm({
  ".output/server/chunks/routes/api/stream-video-token.get.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_nitro();
    __name(readSingleQuery, "readSingleQuery");
    a5 = defineEventHandler(async (e5) => {
      var a7;
      const i3 = getQuery(e5), l3 = Number(readSingleQuery(i3.slot)), u2 = null != (a7 = readSingleQuery(i3.name)) ? a7 : "", d3 = useRuntimeConfig2(e5), m4 = d3.streamApiKey || g3.env.STREAM_API_KEY || g3.env.VITE_STREAM_API_KEY, c3 = d3.streamApiSecret || g3.env.STREAM_API_SECRET, S3 = d3.streamCallType || g3.env.STREAM_CALL_TYPE || "default", T3 = Number(d3.streamTokenTtlSeconds || g3.env.STREAM_TOKEN_TTL_SECONDS || 3600);
      if (1 !== l3 && 2 !== l3) throw createError({ statusCode: 400, statusMessage: "slot must be 1 or 2" });
      const E3 = 1 === (A3 = l3) ? "love-chat-slot-1" : 2 === A3 ? "love-chat-slot-2" : null;
      var A3;
      if (!E3) throw createError({ statusCode: 400, statusMessage: "Unable to resolve Stream user for slot" });
      if (!m4) throw createError({ statusCode: 500, statusMessage: "STREAM_API_KEY is missing on the server" });
      if (!c3) throw createError({ statusCode: 500, statusMessage: "STREAM_API_SECRET is missing on the server" });
      const v3 = (function(e6, t4) {
        const s4 = null == e6 ? void 0 : e6.trim();
        return s4 || `Love chat slot ${t4}`;
      })(u2, l3), _3 = Math.floor(Date.now() / 1e3), p4 = _3 + T3;
      return { apiKey: m4, callType: S3, expiresAt: p4, token: await new SignJWT({ name: v3, slot: l3, user_id: E3 }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuedAt(_3).setExpirationTime(p4).sign(new TextEncoder().encode(c3)), user: { custom: { slot: l3 }, id: E3, name: v3 } };
    });
  }
});

// .output/server/chunks/nitro/nitro.mjs
import { env as t3 } from "cloudflare:workers";
import { EventEmitter as r6 } from "node:events";
import { Buffer as s3 } from "node:buffer";
import { setImmediate as a6, clearImmediate as c2 } from "node:timers";
function createNotImplementedError2(e5) {
  return new Error(`[unenv] ${e5} is not implemented yet!`);
}
function notImplemented2(e5) {
  return Object.assign(() => {
    throw createNotImplementedError2(e5);
  }, { __unenv__: true });
}
function jsonParseTransform(e5, t4) {
  if (!("__proto__" === e5 || "constructor" === e5 && t4 && "object" == typeof t4 && "prototype" in t4)) return t4;
  !(function(e6) {
    console.warn(`[destr] Dropping "${e6}" key to prevent prototype pollution.`);
  })(e5);
}
function destr(e5, t4 = {}) {
  if ("string" != typeof e5) return e5;
  if ('"' === e5[0] && '"' === e5[e5.length - 1] && -1 === e5.indexOf("\\")) return e5.slice(1, -1);
  const r7 = e5.trim();
  if (r7.length <= 9) switch (r7.toLowerCase()) {
    case "true":
      return true;
    case "false":
      return false;
    case "undefined":
      return;
    case "null":
      return null;
    case "nan":
      return Number.NaN;
    case "infinity":
      return Number.POSITIVE_INFINITY;
    case "-infinity":
      return Number.NEGATIVE_INFINITY;
  }
  if (!Et3.test(e5)) {
    if (t4.strict) throw new SyntaxError("[destr] Invalid JSON");
    return e5;
  }
  try {
    if (St3.test(e5) || _t3.test(e5)) {
      if (t4.strict) throw new Error("[destr] Possible prototype pollution");
      return JSON.parse(e5, jsonParseTransform);
    }
    return JSON.parse(e5);
  } catch (r8) {
    if (t4.strict) throw r8;
    return e5;
  }
}
function encodeQueryValue(e5) {
  return (t4 = "string" == typeof e5 ? e5 : JSON.stringify(e5), encodeURI("" + t4).replace(jt3, "|")).replace(Tt3, "%2B").replace(Pt3, "+").replace(At3, "%23").replace(kt3, "%26").replace(Ht3, "`").replace(xt3, "^").replace(Rt3, "%2F");
  var t4;
}
function encodeQueryKey(e5) {
  return encodeQueryValue(e5).replace(Ct3, "%3D");
}
function decode$2(e5 = "") {
  try {
    return decodeURIComponent("" + e5);
  } catch {
    return "" + e5;
  }
}
function decodeQueryKey(e5) {
  return decode$2(e5.replace(Tt3, " "));
}
function decodeQueryValue(e5) {
  return decode$2(e5.replace(Tt3, " "));
}
function parseQuery(e5 = "") {
  const t4 = /* @__PURE__ */ Object.create(null);
  "?" === e5[0] && (e5 = e5.slice(1));
  for (const r7 of e5.split("&")) {
    const e6 = r7.match(/([^=]+)=?(.*)/) || [];
    if (e6.length < 2) continue;
    const s4 = decodeQueryKey(e6[1]);
    if ("__proto__" === s4 || "constructor" === s4) continue;
    const a7 = decodeQueryValue(e6[2] || "");
    void 0 === t4[s4] ? t4[s4] = a7 : Array.isArray(t4[s4]) ? t4[s4].push(a7) : t4[s4] = [t4[s4], a7];
  }
  return t4;
}
function stringifyQuery(e5) {
  return Object.keys(e5).filter((t4) => void 0 !== e5[t4]).map((t4) => {
    return r7 = t4, "number" != typeof (s4 = e5[t4]) && "boolean" != typeof s4 || (s4 = String(s4)), s4 ? Array.isArray(s4) ? s4.map((e6) => `${encodeQueryKey(r7)}=${encodeQueryValue(e6)}`).join("&") : `${encodeQueryKey(r7)}=${encodeQueryValue(s4)}` : encodeQueryKey(r7);
    var r7, s4;
  }).filter(Boolean).join("&");
}
function hasProtocol(e5, t4 = {}) {
  return "boolean" == typeof t4 && (t4 = { acceptRelative: t4 }), t4.strict ? It3.test(e5) : Ot3.test(e5) || !!t4.acceptRelative && Wt3.test(e5);
}
function isScriptProtocol(e5) {
  return !!e5 && Kt3.test(e5);
}
function hasTrailingSlash(e5 = "", t4) {
  return t4 ? Mt3.test(e5) : e5.endsWith("/");
}
function withoutTrailingSlash(e5 = "", t4) {
  if (!t4) return (hasTrailingSlash(e5) ? e5.slice(0, -1) : e5) || "/";
  if (!hasTrailingSlash(e5, true)) return e5 || "/";
  let r7 = e5, s4 = "";
  const a7 = e5.indexOf("#");
  -1 !== a7 && (r7 = e5.slice(0, a7), s4 = e5.slice(a7));
  const [c3, ...d3] = r7.split("?");
  return ((c3.endsWith("/") ? c3.slice(0, -1) : c3) || "/") + (d3.length > 0 ? `?${d3.join("?")}` : "") + s4;
}
function withTrailingSlash(e5 = "", t4) {
  if (!t4) return e5.endsWith("/") ? e5 : e5 + "/";
  if (hasTrailingSlash(e5, true)) return e5 || "/";
  let r7 = e5, s4 = "";
  const a7 = e5.indexOf("#");
  if (-1 !== a7 && (r7 = e5.slice(0, a7), s4 = e5.slice(a7), !r7)) return s4;
  const [c3, ...d3] = r7.split("?");
  return c3 + "/" + (d3.length > 0 ? `?${d3.join("?")}` : "") + s4;
}
function withLeadingSlash(e5 = "") {
  return (function(e6 = "") {
    return e6.startsWith("/");
  })(e5) ? e5 : "/" + e5;
}
function withoutBase(e5, t4) {
  if (isEmptyURL(t4)) return e5;
  const r7 = withoutTrailingSlash(t4);
  if (!e5.startsWith(r7)) return e5;
  const s4 = e5[r7.length];
  if (s4 && "/" !== s4 && "?" !== s4) return e5;
  const a7 = e5.slice(r7.length);
  return "/" === a7[0] ? a7 : "/" + a7;
}
function withQuery(e5, t4) {
  const r7 = parseURL(e5), s4 = { ...parseQuery(r7.search), ...t4 };
  return r7.search = stringifyQuery(s4), stringifyParsedURL(r7);
}
function getQuery$1(e5) {
  return parseQuery(parseURL(e5).search);
}
function isEmptyURL(e5) {
  return !e5 || "/" === e5;
}
function joinURL(e5, ...t4) {
  let r7 = e5 || "";
  for (const e6 of t4.filter((e7) => /* @__PURE__ */ (function(e8) {
    return e8 && "/" !== e8;
  })(e7))) if (r7) {
    const t5 = e6.replace(Nt3, "");
    r7 = withTrailingSlash(r7) + t5;
  } else r7 = e6;
  return r7;
}
function joinRelativeURL(...e5) {
  const t4 = /\/(?!\/)/, r7 = e5.filter(Boolean), s4 = [];
  let a7 = 0;
  for (const e6 of r7) if (e6 && "/" !== e6) {
    for (const [r8, c4] of e6.split(t4).entries()) if (c4 && "." !== c4) if (".." !== c4) 1 === r8 && s4[s4.length - 1]?.endsWith(":/") ? s4[s4.length - 1] += "/" + c4 : (s4.push(c4), a7++);
    else {
      if (1 === s4.length && hasProtocol(s4[0])) continue;
      s4.pop(), a7--;
    }
  }
  let c3 = s4.join("/");
  return a7 >= 0 ? r7[0]?.startsWith("/") && !c3.startsWith("/") ? c3 = "/" + c3 : r7[0]?.startsWith("./") && !c3.startsWith("./") && (c3 = "./" + c3) : c3 = "../".repeat(-1 * a7) + c3, r7[r7.length - 1]?.endsWith("/") && !c3.endsWith("/") && (c3 += "/"), c3;
}
function isEqual(e5, t4, r7 = {}) {
  return r7.trailingSlash || (e5 = withTrailingSlash(e5), t4 = withTrailingSlash(t4)), r7.leadingSlash || (e5 = withLeadingSlash(e5), t4 = withLeadingSlash(t4)), r7.encoding || (e5 = decode$2(e5), t4 = decode$2(t4)), e5 === t4;
}
function parseURL(e5 = "", t4) {
  const r7 = e5.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
  if (r7) {
    const [, e6, t5 = ""] = r7;
    return { protocol: e6.toLowerCase(), pathname: t5, href: e6 + t5, auth: "", host: "", search: "", hash: "" };
  }
  if (!hasProtocol(e5, { acceptRelative: true })) return parsePath(e5);
  const [, s4 = "", a7, c3 = ""] = e5.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, d3 = "", u2 = ""] = c3.match(/([^#/?]*)(.*)?/) || [];
  "file:" === s4 && (u2 = u2.replace(/\/(?=[A-Za-z]:)/, ""));
  const { pathname: h3, search: f3, hash: m4 } = parsePath(u2);
  return { protocol: s4.toLowerCase(), auth: a7 ? a7.slice(0, Math.max(0, a7.length - 1)) : "", host: d3, pathname: h3, search: f3, hash: m4, [Jt3]: !s4 };
}
function parsePath(e5 = "") {
  const [t4 = "", r7 = "", s4 = ""] = (e5.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return { pathname: t4, search: r7, hash: s4 };
}
function stringifyParsedURL(e5) {
  const t4 = e5.pathname || "", r7 = e5.search ? (e5.search.startsWith("?") ? "" : "?") + e5.search : "", s4 = e5.hash || "", a7 = e5.auth ? e5.auth + "@" : "", c3 = e5.host || "";
  return (e5.protocol || e5[Jt3] ? (e5.protocol || "") + "//" : "") + a7 + c3 + t4 + r7 + s4;
}
function decode$1(e5) {
  return e5.includes("%") ? decodeURIComponent(e5) : e5;
}
function tryDecode(e5, t4) {
  try {
    return t4(e5);
  } catch {
    return e5;
  }
}
function serialize$2(e5, t4, r7) {
  const s4 = r7 || {}, a7 = s4.encode || encodeURIComponent;
  if ("function" != typeof a7) throw new TypeError("option encode is invalid");
  if (!$t3.test(e5)) throw new TypeError("argument name is invalid");
  const c3 = a7(t4);
  if (c3 && !$t3.test(c3)) throw new TypeError("argument val is invalid");
  let d3 = e5 + "=" + c3;
  if (void 0 !== s4.maxAge && null !== s4.maxAge) {
    const e6 = s4.maxAge - 0;
    if (Number.isNaN(e6) || !Number.isFinite(e6)) throw new TypeError("option maxAge is invalid");
    d3 += "; Max-Age=" + Math.floor(e6);
  }
  if (s4.domain) {
    if (!$t3.test(s4.domain)) throw new TypeError("option domain is invalid");
    d3 += "; Domain=" + s4.domain;
  }
  if (s4.path) {
    if (!$t3.test(s4.path)) throw new TypeError("option path is invalid");
    d3 += "; Path=" + s4.path;
  }
  if (s4.expires) {
    if (u2 = s4.expires, !("[object Date]" === Object.prototype.toString.call(u2) || u2 instanceof Date) || Number.isNaN(s4.expires.valueOf())) throw new TypeError("option expires is invalid");
    d3 += "; Expires=" + s4.expires.toUTCString();
  }
  var u2;
  if (s4.httpOnly && (d3 += "; HttpOnly"), s4.secure && (d3 += "; Secure"), s4.priority) {
    switch ("string" == typeof s4.priority ? s4.priority.toLowerCase() : s4.priority) {
      case "low":
        d3 += "; Priority=Low";
        break;
      case "medium":
        d3 += "; Priority=Medium";
        break;
      case "high":
        d3 += "; Priority=High";
        break;
      default:
        throw new TypeError("option priority is invalid");
    }
  }
  if (s4.sameSite) {
    switch ("string" == typeof s4.sameSite ? s4.sameSite.toLowerCase() : s4.sameSite) {
      case true:
        d3 += "; SameSite=Strict";
        break;
      case "lax":
        d3 += "; SameSite=Lax";
        break;
      case "strict":
        d3 += "; SameSite=Strict";
        break;
      case "none":
        d3 += "; SameSite=None";
        break;
      default:
        throw new TypeError("option sameSite is invalid");
    }
  }
  return s4.partitioned && (d3 += "; Partitioned"), d3;
}
function parseSetCookie(e5, t4) {
  const r7 = (e5 || "").split(";").filter((e6) => "string" == typeof e6 && !!e6.trim()), s4 = (function(e6) {
    let t5 = "", r8 = "";
    const s5 = e6.split("=");
    s5.length > 1 ? (t5 = s5.shift(), r8 = s5.join("=")) : r8 = e6;
    return { name: t5, value: r8 };
  })(r7.shift() || ""), a7 = s4.name;
  let c3 = s4.value;
  try {
    c3 = false === t4?.decode ? c3 : (t4?.decode || decodeURIComponent)(c3);
  } catch {
  }
  const d3 = { name: a7, value: c3 };
  for (const e6 of r7) {
    const t5 = e6.split("="), r8 = (t5.shift() || "").trimStart().toLowerCase(), s5 = t5.join("=");
    switch (r8) {
      case "expires":
        d3.expires = new Date(s5);
        break;
      case "max-age":
        d3.maxAge = Number.parseInt(s5, 10);
        break;
      case "secure":
        d3.secure = true;
        break;
      case "httponly":
        d3.httpOnly = true;
        break;
      case "samesite":
        d3.sameSite = s5;
        break;
      default:
        d3[r8] = s5;
    }
  }
  return d3;
}
function createRouter$1(e5 = {}) {
  const t4 = { options: e5, rootNode: createRadixNode(), staticRoutesMap: {} }, normalizeTrailingSlash = /* @__PURE__ */ __name((t5) => e5.strictTrailingSlash ? t5 : t5.replace(/\/$/, "") || "/", "normalizeTrailingSlash");
  if (e5.routes) for (const r7 in e5.routes) insert(t4, normalizeTrailingSlash(r7), e5.routes[r7]);
  return { ctx: t4, lookup: /* @__PURE__ */ __name((e6) => (function(e7, t5) {
    const r7 = e7.staticRoutesMap[t5];
    if (r7) return r7.data;
    const s4 = t5.split("/"), a7 = {};
    let c3 = false, d3 = null, u2 = e7.rootNode, h3 = null;
    for (let e8 = 0; e8 < s4.length; e8++) {
      const t6 = s4[e8];
      null !== u2.wildcardChildNode && (d3 = u2.wildcardChildNode, h3 = s4.slice(e8).join("/"));
      const r8 = u2.children.get(t6);
      if (void 0 === r8) {
        if (u2 && u2.placeholderChildren.length > 1) {
          const t7 = s4.length - e8;
          u2 = u2.placeholderChildren.find((e9) => e9.maxDepth === t7) || null;
        } else u2 = u2.placeholderChildren[0] || null;
        if (!u2) break;
        u2.paramName && (a7[u2.paramName] = t6), c3 = true;
      } else u2 = r8;
    }
    null !== u2 && null !== u2.data || null === d3 || (u2 = d3, a7[u2.paramName || "_"] = h3, c3 = true);
    if (!u2) return null;
    if (c3) return { ...u2.data, params: c3 ? a7 : void 0 };
    return u2.data;
  })(t4, normalizeTrailingSlash(e6)), "lookup"), insert: /* @__PURE__ */ __name((e6, r7) => insert(t4, normalizeTrailingSlash(e6), r7), "insert"), remove: /* @__PURE__ */ __name((e6) => (function(e7, t5) {
    let r7 = false;
    const s4 = t5.split("/");
    let a7 = e7.rootNode;
    for (const e8 of s4) if (a7 = a7.children.get(e8), !a7) return r7;
    if (a7.data) {
      const e8 = s4.at(-1) || "";
      a7.data = null, 0 === Object.keys(a7.children).length && a7.parent && (a7.parent.children.delete(e8), a7.parent.wildcardChildNode = null, a7.parent.placeholderChildren = []), r7 = true;
    }
    return r7;
  })(t4, normalizeTrailingSlash(e6)), "remove") };
}
function insert(e5, t4, r7) {
  let s4 = true;
  const a7 = t4.split("/");
  let c3 = e5.rootNode, d3 = 0;
  const u2 = [c3];
  for (const e6 of a7) {
    let t5;
    if (t5 = c3.children.get(e6)) c3 = t5;
    else {
      const r8 = getNodeType(e6);
      t5 = createRadixNode({ type: r8, parent: c3 }), c3.children.set(e6, t5), r8 === Dt3 ? (t5.paramName = "*" === e6 ? "_" + d3++ : e6.slice(1), c3.placeholderChildren.push(t5), s4 = false) : r8 === Lt3 && (c3.wildcardChildNode = t5, t5.paramName = e6.slice(3) || "_", s4 = false), u2.push(t5), c3 = t5;
    }
  }
  for (const [e6, t5] of u2.entries()) t5.maxDepth = Math.max(u2.length - e6, t5.maxDepth || 0);
  return c3.data = r7, true === s4 && (e5.staticRoutesMap[t4] = c3), c3;
}
function createRadixNode(e5 = {}) {
  return { type: e5.type || Ut3, maxDepth: 0, parent: e5.parent || null, children: /* @__PURE__ */ new Map(), data: e5.data || null, paramName: e5.paramName || null, wildcardChildNode: null, placeholderChildren: [] };
}
function getNodeType(e5) {
  return e5.startsWith("**") ? Lt3 : ":" === e5[0] || "*" === e5 ? Dt3 : Ut3;
}
function toRouteMatcher(e5) {
  return /* @__PURE__ */ (function(e6, t4) {
    return { ctx: { table: e6 }, matchAll: /* @__PURE__ */ __name((r7) => _matchRoutes(r7, e6, t4), "matchAll") };
  })(_routerNodeToTable("", e5.ctx.rootNode), e5.ctx.options.strictTrailingSlash);
}
function _matchRoutes(e5, t4, r7) {
  true !== r7 && e5.endsWith("/") && (e5 = e5.slice(0, -1) || "/");
  const s4 = [];
  for (const [r8, a8] of _sortRoutesMap(t4.wildcard)) (e5 === r8 || e5.startsWith(r8 + "/")) && s4.push(a8);
  for (const [r8, a8] of _sortRoutesMap(t4.dynamic)) if (e5.startsWith(r8 + "/")) {
    const t5 = "/" + e5.slice(r8.length).split("/").splice(2).join("/");
    s4.push(..._matchRoutes(t5, a8));
  }
  const a7 = t4.static.get(e5);
  return a7 && s4.push(a7), s4.filter(Boolean);
}
function _sortRoutesMap(e5) {
  return [...e5.entries()].sort((e6, t4) => e6[0].length - t4[0].length);
}
function _routerNodeToTable(e5, t4) {
  const r7 = { static: /* @__PURE__ */ new Map(), wildcard: /* @__PURE__ */ new Map(), dynamic: /* @__PURE__ */ new Map() };
  return (/* @__PURE__ */ __name(function _addNode(e6, t5) {
    if (e6) if (t5.type !== Ut3 || e6.includes("*") || e6.includes(":")) {
      if (t5.type === Lt3) r7.wildcard.set(e6.replace("/**", ""), t5.data);
      else if (t5.type === Dt3) {
        const s4 = _routerNodeToTable("", t5);
        return t5.data && s4.static.set("/", t5.data), void r7.dynamic.set(e6.replace(/\/\*|\/:\w+/, ""), s4);
      }
    } else t5.data && r7.static.set(e6, t5.data);
    for (const [r8, s4] of t5.children.entries()) _addNode(`${e6}/${r8}`.replace("//", "/"), s4);
  }, "_addNode"))(e5, t4), r7;
}
function isPlainObject2(e5) {
  if (null === e5 || "object" != typeof e5) return false;
  const t4 = Object.getPrototypeOf(e5);
  return (null === t4 || t4 === Object.prototype || null === Object.getPrototypeOf(t4)) && (!(Symbol.iterator in e5) && (!(Symbol.toStringTag in e5) || "[object Module]" === Object.prototype.toString.call(e5)));
}
function _defu(e5, t4, r7 = ".", s4) {
  if (!isPlainObject2(t4)) return _defu(e5, {}, r7, s4);
  const a7 = Object.assign({}, t4);
  for (const t5 in e5) {
    if ("__proto__" === t5 || "constructor" === t5) continue;
    const c3 = e5[t5];
    null != c3 && (s4 && s4(a7, t5, c3, r7) || (Array.isArray(c3) && Array.isArray(a7[t5]) ? a7[t5] = [...c3, ...a7[t5]] : isPlainObject2(c3) && isPlainObject2(a7[t5]) ? a7[t5] = _defu(c3, a7[t5], (r7 ? `${r7}.` : "") + t5.toString(), s4) : a7[t5] = c3));
  }
  return a7;
}
function createDefu(e5) {
  return (...t4) => t4.reduce((t5, r7) => _defu(t5, r7, "", e5), {});
}
function o3(e5) {
  throw new Error(`${e5} is not implemented yet!`);
}
function p3(e5) {
  const t4 = {};
  for (const [r7, s4] of Object.entries(e5)) r7 && (t4[r7] = (Array.isArray(s4) ? s4 : [s4]).filter(Boolean));
  return t4;
}
function v2(e5 = {}) {
  if (e5 instanceof Headers) return e5;
  const t4 = new Headers();
  for (const [r7, s4] of Object.entries(e5)) if (void 0 !== s4) {
    if (Array.isArray(s4)) {
      for (const e6 of s4) t4.append(r7, String(e6));
      continue;
    }
    t4.set(r7, String(s4));
  }
  return t4;
}
async function b3(e5, t4) {
  const r7 = new y3(), s4 = new w2(r7);
  let a7;
  if (r7.url = t4.url?.toString() || "/", !r7.url.startsWith("/")) {
    const e6 = new URL(r7.url);
    a7 = e6.host, r7.url = e6.pathname + e6.search + e6.hash;
  }
  r7.method = t4.method || "GET", r7.headers = (function(e6 = {}) {
    const t5 = new Qt3(), r8 = Array.isArray(e6) || (function(e7) {
      return "function" == typeof e7?.entries;
    })(e6) ? e6 : Object.entries(e6);
    for (const [e7, s5] of r8) if (s5) {
      if (void 0 === t5[e7]) {
        t5[e7] = s5;
        continue;
      }
      t5[e7] = [...Array.isArray(t5[e7]) ? t5[e7] : [t5[e7]], ...Array.isArray(s5) ? s5 : [s5]];
    }
    return t5;
  })(t4.headers || {}), r7.headers.host || (r7.headers.host = t4.host || a7 || "localhost"), r7.connection.encrypted = r7.connection.encrypted || "https" === t4.protocol, r7.body = t4.body || null, r7.__unenv__ = t4.context, await e5(r7, s4);
  let c3 = s4._data;
  (Zt3.has(s4.statusCode) || "HEAD" === r7.method.toUpperCase()) && (c3 = null, delete s4._headers["content-length"]);
  const d3 = { status: s4.statusCode, statusText: s4.statusMessage, headers: s4._headers, body: c3 };
  return r7.destroy(), s4.destroy(), d3;
}
function hasProp2(e5, t4) {
  try {
    return t4 in e5;
  } catch {
    return false;
  }
}
function createError(e5) {
  if ("string" == typeof e5) return new H3Error(e5);
  if (isError(e5)) return e5;
  const t4 = new H3Error(e5.message ?? e5.statusMessage ?? "", { cause: e5.cause || e5 });
  if (hasProp2(e5, "stack")) try {
    Object.defineProperty(t4, "stack", { get: /* @__PURE__ */ __name(() => e5.stack, "get") });
  } catch {
    try {
      t4.stack = e5.stack;
    } catch {
    }
  }
  if (e5.data && (t4.data = e5.data), e5.statusCode ? t4.statusCode = sanitizeStatusCode(e5.statusCode, t4.statusCode) : e5.status && (t4.statusCode = sanitizeStatusCode(e5.status, t4.statusCode)), e5.statusMessage ? t4.statusMessage = e5.statusMessage : e5.statusText && (t4.statusMessage = e5.statusText), t4.statusMessage) {
    const e6 = t4.statusMessage;
    sanitizeStatusMessage(t4.statusMessage) !== e6 && console.warn("[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default.");
  }
  return void 0 !== e5.fatal && (t4.fatal = e5.fatal), void 0 !== e5.unhandled && (t4.unhandled = e5.unhandled), t4;
}
function isError(e5) {
  return true === e5?.constructor?.__h3_error__;
}
function getQuery(e5) {
  return getQuery$1(e5.path || "");
}
function getRequestHeaders(e5) {
  const t4 = {};
  for (const r7 in e5.node.req.headers) {
    const s4 = e5.node.req.headers[r7];
    t4[r7] = Array.isArray(s4) ? s4.filter(Boolean).join(", ") : s4;
  }
  return t4;
}
function getRequestHeader(e5, t4) {
  return getRequestHeaders(e5)[t4.toLowerCase()];
}
function getRequestURL(e5, t4 = {}) {
  const r7 = (function(e6, t5 = {}) {
    if (t5.xForwardedHost) {
      const t6 = e6.node.req.headers["x-forwarded-host"], r8 = (t6 || "").split(",").shift()?.trim();
      if (r8) return r8;
    }
    return e6.node.req.headers.host || "localhost";
  })(e5, t4), s4 = (function(e6, t5 = {}) {
    return false !== t5.xForwardedProto && "https" === e6.node.req.headers["x-forwarded-proto"] || e6.node.req.connection?.encrypted ? "https" : "http";
  })(e5, t4), a7 = (e5.node.req.originalUrl || e5.path).replace(/^[/\\]+/g, "/");
  return new URL(a7, `${s4}://${r7}`);
}
function readRawBody(e5, t4 = "utf8") {
  !(function(e6, t5) {
    if (!(function(e7, t6) {
      if ("string" == typeof t6) {
        if (e7.method === t6) return true;
      } else if (t6.includes(e7.method)) return true;
      return false;
    })(e6, t5)) throw createError({ statusCode: 405, statusMessage: "HTTP method is not allowed." });
  })(e5, er2);
  const r7 = e5._requestBody || e5.web?.request?.body || e5.node.req[Yt3] || e5.node.req.rawBody || e5.node.req.body;
  if (r7) {
    const e6 = Promise.resolve(r7).then((e7) => s3.isBuffer(e7) ? e7 : "function" == typeof e7.pipeTo ? new Promise((t5, r8) => {
      const a8 = [];
      e7.pipeTo(new WritableStream({ write(e8) {
        a8.push(e8);
      }, close() {
        t5(s3.concat(a8));
      }, abort(e8) {
        r8(e8);
      } })).catch(r8);
    }) : "function" == typeof e7.pipe ? new Promise((t5, r8) => {
      const a8 = [];
      e7.on("data", (e8) => {
        a8.push(e8);
      }).on("end", () => {
        t5(s3.concat(a8));
      }).on("error", r8);
    }) : e7.constructor === Object ? s3.from(JSON.stringify(e7)) : e7 instanceof URLSearchParams ? s3.from(e7.toString()) : e7 instanceof FormData ? new Response(e7).bytes().then((e8) => s3.from(e8)) : s3.from(e7));
    return t4 ? e6.then((e7) => e7.toString(t4)) : e6;
  }
  if (!Number.parseInt(e5.node.req.headers["content-length"] || "") && !/\bchunked\b/i.test(String(e5.node.req.headers["transfer-encoding"] ?? ""))) return Promise.resolve(void 0);
  const a7 = e5.node.req[Yt3] = new Promise((t5, r8) => {
    const a8 = [];
    e5.node.req.on("error", (e6) => {
      r8(e6);
    }).on("data", (e6) => {
      a8.push(e6);
    }).on("end", () => {
      t5(s3.concat(a8));
    });
  });
  return t4 ? a7.then((e6) => e6.toString(t4)) : a7;
}
async function readBody(e5, t4 = {}) {
  const r7 = e5.node.req;
  if (hasProp2(r7, Xt3)) return r7[Xt3];
  const s4 = r7.headers["content-type"] || "", a7 = await readRawBody(e5);
  let c3;
  return c3 = "application/json" === s4 ? _parseJSON(a7, t4.strict ?? true) : s4.startsWith("application/x-www-form-urlencoded") ? (function(e6) {
    const t5 = new URLSearchParams(e6), r8 = /* @__PURE__ */ Object.create(null);
    for (const [e7, s5] of t5.entries()) hasProp2(r8, e7) ? (Array.isArray(r8[e7]) || (r8[e7] = [r8[e7]]), r8[e7].push(s5)) : r8[e7] = s5;
    return r8;
  })(a7) : s4.startsWith("text/") ? a7 : _parseJSON(a7, t4.strict ?? false), r7[Xt3] = c3, c3;
}
function _parseJSON(e5 = "", t4) {
  if (e5) try {
    return destr(e5, { strict: t4 });
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Bad Request", message: "Invalid JSON body" });
  }
}
function handleCacheHeaders(e5, t4) {
  const r7 = ["public", ...t4.cacheControls || []];
  let s4 = false;
  if (void 0 !== t4.maxAge && r7.push("max-age=" + +t4.maxAge, "s-maxage=" + +t4.maxAge), t4.modifiedTime) {
    const r8 = new Date(t4.modifiedTime), a7 = e5.node.req.headers["if-modified-since"];
    e5.node.res.setHeader("last-modified", r8.toUTCString()), a7 && new Date(a7) >= r8 && (s4 = true);
  }
  if (t4.etag) {
    e5.node.res.setHeader("etag", t4.etag);
    e5.node.req.headers["if-none-match"] === t4.etag && (s4 = true);
  }
  return e5.node.res.setHeader("cache-control", r7.join(", ")), !!s4 && (e5.node.res.statusCode = 304, e5.handled || e5.node.res.end(), true);
}
function sanitizeStatusMessage(e5 = "") {
  return e5.replace(rr2, "");
}
function sanitizeStatusCode(e5, t4 = 200) {
  return e5 ? ("string" == typeof e5 && (e5 = Number.parseInt(e5, 10)), e5 < 100 || e5 > 999 ? t4 : e5) : t4;
}
function getDistinctCookieKey(e5, t4) {
  return [e5, t4.domain || "", t4.path || "/"].join(";");
}
function parseCookies(e5) {
  return (function(e6) {
    if ("string" != typeof e6) throw new TypeError("argument str must be a string");
    const t4 = {}, r7 = {}, s4 = r7.decode || decode$1;
    let a7 = 0;
    for (; a7 < e6.length; ) {
      const c3 = e6.indexOf("=", a7);
      if (-1 === c3) break;
      let d3 = e6.indexOf(";", a7);
      if (-1 === d3) d3 = e6.length;
      else if (d3 < c3) {
        a7 = e6.lastIndexOf(";", c3 - 1) + 1;
        continue;
      }
      const u2 = e6.slice(a7, c3).trim();
      if (!r7?.filter || r7?.filter(u2)) {
        if (void 0 === t4[u2]) {
          let r8 = e6.slice(c3 + 1, d3).trim();
          34 === r8.codePointAt(0) && (r8 = r8.slice(1, -1)), t4[u2] = tryDecode(r8, s4);
        }
        a7 = d3 + 1;
      } else a7 = d3 + 1;
    }
    return t4;
  })(e5.node.req.headers.cookie || "");
}
function getCookie(e5, t4) {
  return parseCookies(e5)[t4];
}
function setCookie(e5, t4, r7, s4 = {}) {
  s4.path || (s4 = { path: "/", ...s4 });
  const a7 = serialize$2(t4, r7, s4), c3 = splitCookiesString(e5.node.res.getHeader("set-cookie"));
  if (0 === c3.length) return void e5.node.res.setHeader("set-cookie", a7);
  const d3 = getDistinctCookieKey(t4, s4);
  e5.node.res.removeHeader("set-cookie");
  for (const t5 of c3) {
    const r8 = parseSetCookie(t5);
    getDistinctCookieKey(r8.name, r8) !== d3 && e5.node.res.appendHeader("set-cookie", t5);
  }
  e5.node.res.appendHeader("set-cookie", a7);
}
function deleteCookie(e5, t4, r7) {
  setCookie(e5, t4, "", { ...r7, maxAge: 0 });
}
function splitCookiesString(e5) {
  if (Array.isArray(e5)) return e5.flatMap((e6) => splitCookiesString(e6));
  if ("string" != typeof e5) return [];
  const t4 = [];
  let r7, s4, a7, c3, d3, u2 = 0;
  const skipWhitespace = /* @__PURE__ */ __name(() => {
    for (; u2 < e5.length && /\s/.test(e5.charAt(u2)); ) u2 += 1;
    return u2 < e5.length;
  }, "skipWhitespace"), notSpecialChar = /* @__PURE__ */ __name(() => (s4 = e5.charAt(u2), "=" !== s4 && ";" !== s4 && "," !== s4), "notSpecialChar");
  for (; u2 < e5.length; ) {
    for (r7 = u2, d3 = false; skipWhitespace(); ) if (s4 = e5.charAt(u2), "," === s4) {
      for (a7 = u2, u2 += 1, skipWhitespace(), c3 = u2; u2 < e5.length && notSpecialChar(); ) u2 += 1;
      u2 < e5.length && "=" === e5.charAt(u2) ? (d3 = true, u2 = c3, t4.push(e5.slice(r7, a7)), r7 = u2) : u2 = a7 + 1;
    } else u2 += 1;
    (!d3 || u2 >= e5.length) && t4.push(e5.slice(r7));
  }
  return t4;
}
function send2(e5, t4, r7) {
  return r7 && (function(e6, t5) {
    t5 && 304 !== e6.node.res.statusCode && !e6.node.res.getHeader("content-type") && e6.node.res.setHeader("content-type", t5);
  })(e5, r7), new Promise((r8) => {
    or2(() => {
      e5.handled || e5.node.res.end(t4), r8();
    });
  });
}
function setResponseStatus(e5, t4, r7) {
  t4 && (e5.node.res.statusCode = sanitizeStatusCode(t4, e5.node.res.statusCode)), r7 && (e5.node.res.statusMessage = sanitizeStatusMessage(r7));
}
function getResponseStatus(e5) {
  return e5.node.res.statusCode;
}
function getResponseStatusText(e5) {
  return e5.node.res.statusMessage;
}
function sendRedirect(e5, t4, r7 = 302) {
  e5.node.res.statusCode = sanitizeStatusCode(r7, e5.node.res.statusCode), e5.node.res.setHeader("location", t4);
  return send2(e5, `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${t4.replace(/"/g, "%22")}"></head></html>`, tr2.html);
}
function setResponseHeaders(e5, t4) {
  for (const [r7, s4] of Object.entries(t4)) e5.node.res.setHeader(r7, s4);
}
function setResponseHeader(e5, t4, r7) {
  e5.node.res.setHeader(t4, r7);
}
function sendStream(e5, t4) {
  if (!t4 || "object" != typeof t4) throw new Error("[h3] Invalid stream provided.");
  if (e5.node.res._data = t4, !e5.node.res.socket) return e5._handled = true, Promise.resolve();
  if (hasProp2(t4, "pipeTo") && "function" == typeof t4.pipeTo) return t4.pipeTo(new WritableStream({ write(t5) {
    e5.node.res.write(t5);
  } })).then(() => {
    e5.node.res.end();
  });
  if (hasProp2(t4, "pipe") && "function" == typeof t4.pipe) return new Promise((r7, s4) => {
    t4.pipe(e5.node.res), t4.on && (t4.on("end", () => {
      e5.node.res.end(), r7();
    }), t4.on("error", (e6) => {
      s4(e6);
    })), e5.node.res.on("close", () => {
      t4.abort && t4.abort();
    });
  });
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
function sendWebResponse(e5, t4) {
  for (const [r7, s4] of t4.headers) "set-cookie" === r7 ? e5.node.res.appendHeader(r7, splitCookiesString(s4)) : e5.node.res.setHeader(r7, s4);
  if (t4.status && (e5.node.res.statusCode = sanitizeStatusCode(t4.status, e5.node.res.statusCode)), t4.statusText && (e5.node.res.statusMessage = sanitizeStatusMessage(t4.statusText)), t4.redirected && e5.node.res.setHeader("location", t4.url), t4.body) return sendStream(e5, t4.body);
  e5.node.res.end();
}
async function proxyRequest(e5, t4, r7 = {}) {
  let s4, a7;
  sr2.has(e5.method) && (r7.streamRequest ? (s4 = (function(e6) {
    if (!er2.includes(e6.method)) return;
    const t5 = e6.web?.request?.body || e6._requestBody;
    return t5 || (Yt3 in e6.node.req || "rawBody" in e6.node.req || "body" in e6.node.req || "__unenv__" in e6.node.req ? new ReadableStream({ async start(t6) {
      const r8 = await readRawBody(e6, false);
      r8 && t6.enqueue(r8), t6.close();
    } }) : new ReadableStream({ start: /* @__PURE__ */ __name((t6) => {
      e6.node.req.on("data", (e7) => {
        t6.enqueue(e7);
      }), e6.node.req.on("end", () => {
        t6.close();
      }), e6.node.req.on("error", (e7) => {
        t6.error(e7);
      });
    }, "start") }));
  })(e5), a7 = "half") : s4 = await readRawBody(e5, false).catch(() => {
  }));
  const c3 = r7.fetchOptions?.method || e5.method, d3 = (function(e6, ...t5) {
    const r8 = t5.filter(Boolean);
    if (0 === r8.length) return e6;
    const s5 = new Headers(e6);
    for (const e7 of r8) {
      const t6 = Array.isArray(e7) ? e7 : "function" == typeof e7.entries ? e7.entries() : Object.entries(e7);
      for (const [e8, r9] of t6) void 0 !== r9 && s5.set(e8, r9);
    }
    return s5;
  })(getProxyRequestHeaders(e5, { host: t4.startsWith("/") }), r7.fetchOptions?.headers, r7.headers);
  return (async function(e6, t5, r8 = {}) {
    let s5;
    try {
      s5 = await _getFetch(r8.fetch)(t5, { headers: r8.headers, ignoreResponseError: true, ...r8.fetchOptions });
    } catch (e7) {
      throw createError({ status: 502, statusMessage: "Bad Gateway", cause: e7 });
    }
    e6.node.res.statusCode = sanitizeStatusCode(s5.status, e6.node.res.statusCode), e6.node.res.statusMessage = sanitizeStatusMessage(s5.statusText);
    const a8 = [];
    for (const [t6, r9] of s5.headers.entries()) "content-encoding" !== t6 && "content-length" !== t6 && ("set-cookie" !== t6 ? e6.node.res.setHeader(t6, r9) : a8.push(...splitCookiesString(r9)));
    a8.length > 0 && e6.node.res.setHeader("set-cookie", a8.map((e7) => (r8.cookieDomainRewrite && (e7 = rewriteCookieProperty(e7, r8.cookieDomainRewrite, "domain")), r8.cookiePathRewrite && (e7 = rewriteCookieProperty(e7, r8.cookiePathRewrite, "path")), e7)));
    r8.onResponse && await r8.onResponse(e6, s5);
    if (void 0 !== s5._data) return s5._data;
    if (e6.handled) return;
    if (false === r8.sendStream) {
      const t6 = new Uint8Array(await s5.arrayBuffer());
      return e6.node.res.end(t6);
    }
    if (s5.body) for await (const t6 of s5.body) e6.node.res.write(t6);
    return e6.node.res.end();
  })(e5, t4, { ...r7, fetchOptions: { method: c3, body: s4, duplex: a7, ...r7.fetchOptions, headers: d3 } });
}
function getProxyRequestHeaders(e5, t4) {
  const r7 = /* @__PURE__ */ Object.create(null), s4 = getRequestHeaders(e5);
  for (const e6 in s4) (!ar2.has(e6) || "host" === e6 && t4?.host) && (r7[e6] = s4[e6]);
  return r7;
}
function fetchWithEvent(e5, t4, r7, s4) {
  return _getFetch(s4?.fetch)(t4, { ...r7, context: r7?.context || e5.context, headers: { ...getProxyRequestHeaders(e5, { host: "string" == typeof t4 && t4.startsWith("/") }), ...r7?.headers } });
}
function _getFetch(e5) {
  if (e5) return e5;
  if (globalThis.fetch) return globalThis.fetch;
  throw new Error("fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js.");
}
function rewriteCookieProperty(e5, t4, r7) {
  const s4 = "string" == typeof t4 ? { "*": t4 } : t4;
  return e5.replace(new RegExp(`(;\\s*${r7}=)([^;]+)`, "gi"), (e6, t5, r8) => {
    let a7;
    if (r8 in s4) a7 = s4[r8];
    else {
      if (!("*" in s4)) return e6;
      a7 = s4["*"];
    }
    return a7 ? t5 + a7 : "";
  });
}
function isEvent(e5) {
  return hasProp2(e5, "__is_event__");
}
function createEvent(e5, t4) {
  return new H3Event(e5, t4);
}
function defineEventHandler(e5) {
  if ("function" == typeof e5) return e5.__is_handler__ = true, e5;
  const t4 = { onRequest: _normalizeArray(e5.onRequest), onBeforeResponse: _normalizeArray(e5.onBeforeResponse) }, _handler = /* @__PURE__ */ __name((r7) => (async function(e6, t5, r8) {
    if (r8.onRequest) {
      for (const t6 of r8.onRequest) if (await t6(e6), e6.handled) return;
    }
    const s4 = await t5(e6), a7 = { body: s4 };
    if (r8.onBeforeResponse) for (const t6 of r8.onBeforeResponse) await t6(e6, a7);
    return a7.body;
  })(r7, e5.handler, t4), "_handler");
  return _handler.__is_handler__ = true, _handler.__resolve__ = e5.handler.__resolve__, _handler.__websocket__ = e5.websocket, _handler;
}
function _normalizeArray(e5) {
  return e5 ? Array.isArray(e5) ? e5 : [e5] : void 0;
}
function isEventHandler(e5) {
  return hasProp2(e5, "__is_handler__");
}
function toEventHandler(e5, t4, r7) {
  return isEventHandler(e5) || console.warn("[h3] Implicit event handler conversion is deprecated. Use `eventHandler()` or `fromNodeMiddleware()` to define event handlers.", r7 && "/" !== r7 ? `
     Route: ${r7}` : "", `
     Handler: ${e5}`), e5;
}
function createApp2(e5 = {}) {
  const t4 = [], r7 = (function(e6, t5) {
    const r8 = t5.debug ? 2 : void 0;
    return ir2(async (s5) => {
      s5.node.req.originalUrl = s5.node.req.originalUrl || s5.node.req.url || "/";
      const a8 = s5._path || s5.node.req.url || "/";
      let c4;
      t5.onRequest && await t5.onRequest(s5);
      for (const d3 of e6) {
        if (d3.route.length > 1) {
          if (!a8.startsWith(d3.route)) continue;
          c4 = a8.slice(d3.route.length) || "/";
        } else c4 = a8;
        if (d3.match && !d3.match(c4, s5)) continue;
        s5._path = c4, s5.node.req.url = c4;
        const e7 = await d3.handler(s5), u2 = void 0 === e7 ? void 0 : await e7;
        if (void 0 !== u2) {
          const e8 = { body: u2 };
          return t5.onBeforeResponse && (s5._onBeforeResponseCalled = true, await t5.onBeforeResponse(s5, e8)), await handleHandlerResponse(s5, e8.body, r8), void (t5.onAfterResponse && (s5._onAfterResponseCalled = true, await t5.onAfterResponse(s5, e8)));
        }
        if (s5.handled) return void (t5.onAfterResponse && (s5._onAfterResponseCalled = true, await t5.onAfterResponse(s5, void 0)));
      }
      if (!s5.handled) throw createError({ statusCode: 404, statusMessage: `Cannot find any path matching ${s5.path || "/"}.` });
      t5.onAfterResponse && (s5._onAfterResponseCalled = true, await t5.onAfterResponse(s5, void 0));
    });
  })(t4, e5), s4 = /* @__PURE__ */ (function(e6) {
    return async (t5) => {
      let r8;
      for (const s5 of e6) {
        if ("/" === s5.route && !s5.handler.__resolve__) continue;
        if (!t5.startsWith(s5.route)) continue;
        if (r8 = t5.slice(s5.route.length) || "/", s5.match && !s5.match(r8, void 0)) continue;
        let e7 = { route: s5.route, handler: s5.handler };
        if (e7.handler.__resolve__) {
          const t6 = await e7.handler.__resolve__(r8);
          if (!t6) continue;
          e7 = { ...e7, ...t6, route: joinURL(e7.route || "/", t6.route || "/") };
        }
        return e7;
      }
    };
  })(t4);
  r7.__resolve__ = s4;
  const a7 = /* @__PURE__ */ (function(e6) {
    let t5;
    return () => (t5 || (t5 = e6()), t5);
  })(() => {
    return t5 = s4, { ...e5.websocket, async resolve(e6) {
      const r8 = e6.request?.url || e6.url || "/", { pathname: s5 } = "string" == typeof r8 ? parseURL(r8) : r8, a8 = await t5(s5);
      return a8?.handler?.__websocket__ || {};
    } };
    var t5;
  }), c3 = { use: /* @__PURE__ */ __name((e6, t5, r8) => use(c3, e6, t5, r8), "use"), resolve: s4, handler: r7, stack: t4, options: e5, get websocket() {
    return a7();
  } };
  return c3;
}
function use(e5, t4, r7, s4) {
  if (Array.isArray(t4)) for (const a7 of t4) use(e5, a7, r7, s4);
  else if (Array.isArray(r7)) for (const a7 of r7) use(e5, t4, a7, s4);
  else "string" == typeof t4 ? e5.stack.push(normalizeLayer({ ...s4, route: t4, handler: r7 })) : "function" == typeof t4 ? e5.stack.push(normalizeLayer({ ...r7, handler: t4 })) : e5.stack.push(normalizeLayer({ ...t4 }));
  return e5;
}
function normalizeLayer(e5) {
  let t4 = e5.handler;
  return t4.handler && (t4 = t4.handler), e5.lazy ? t4 = lazyEventHandler(t4) : isEventHandler(t4) || (t4 = toEventHandler(t4, 0, e5.route)), { route: withoutTrailingSlash(e5.route), match: e5.match, handler: t4 };
}
function handleHandlerResponse(e5, t4, r7) {
  if (null === t4) return (function(e6, t5) {
    if (e6.handled) return;
    t5 || 200 === e6.node.res.statusCode || (t5 = e6.node.res.statusCode);
    const r8 = sanitizeStatusCode(t5, 204);
    204 === r8 && e6.node.res.removeHeader("content-length"), e6.node.res.writeHead(r8), e6.node.res.end();
  })(e5);
  if (t4) {
    if (a7 = t4, "undefined" != typeof Response && a7 instanceof Response) return sendWebResponse(e5, t4);
    if ((function(e6) {
      if (!e6 || "object" != typeof e6) return false;
      if ("function" == typeof e6.pipe) {
        if ("function" == typeof e6._read) return true;
        if ("function" == typeof e6.abort) return true;
      }
      return "function" == typeof e6.pipeTo;
    })(t4)) return sendStream(e5, t4);
    if (t4.buffer) return send2(e5, t4);
    if (t4.arrayBuffer && "function" == typeof t4.arrayBuffer) return t4.arrayBuffer().then((r8) => send2(e5, s3.from(r8), t4.type));
    if (t4 instanceof Error) throw createError(t4);
    if ("function" == typeof t4.end) return true;
  }
  var a7;
  const c3 = typeof t4;
  if ("string" === c3) return send2(e5, t4, tr2.html);
  if ("object" === c3 || "boolean" === c3 || "number" === c3) return send2(e5, JSON.stringify(t4, void 0, r7), tr2.json);
  if ("bigint" === c3) return send2(e5, t4.toString(), tr2.json);
  throw createError({ statusCode: 500, statusMessage: `[h3] Cannot send ${c3} as response.` });
}
function toNodeListener(e5) {
  return async function(t4, r7) {
    const s4 = createEvent(t4, r7);
    try {
      await e5.handler(s4);
    } catch (t5) {
      const r8 = createError(t5);
      if (isError(t5) || (r8.unhandled = true), setResponseStatus(s4, r8.statusCode, r8.statusMessage), e5.options.onError && await e5.options.onError(r8, s4), s4.handled) return;
      (r8.unhandled || r8.fatal) && console.error("[h3]", r8.fatal ? "[fatal]" : "[unhandled]", r8), e5.options.onBeforeResponse && !s4._onBeforeResponseCalled && await e5.options.onBeforeResponse(s4, { body: r8 }), await (function(e6, t6, r9) {
        if (e6.handled) return;
        const s5 = isError(t6) ? t6 : createError(t6), a7 = { statusCode: s5.statusCode, statusMessage: s5.statusMessage, stack: [], data: s5.data };
        if (r9 && (a7.stack = (s5.stack || "").split("\n").map((e7) => e7.trim())), e6.handled) return;
        setResponseStatus(e6, Number.parseInt(s5.statusCode), s5.statusMessage), e6.node.res.setHeader("content-type", tr2.json), e6.node.res.end(JSON.stringify(a7, void 0, 2));
      })(s4, r8, !!e5.options.debug), e5.options.onAfterResponse && !s4._onAfterResponseCalled && await e5.options.onAfterResponse(s4, { body: r8 });
    }
  };
}
function flatHooks2(e5, t4 = {}, r7) {
  for (const s4 in e5) {
    const a7 = e5[s4], c3 = r7 ? `${r7}:${s4}` : s4;
    "object" == typeof a7 && null !== a7 ? flatHooks2(a7, t4, c3) : "function" == typeof a7 && (t4[c3] = a7);
  }
  return t4;
}
function serialTaskCaller2(e5, t4) {
  const r7 = t4.shift(), s4 = dr2(r7);
  return e5.reduce((e6, r8) => e6.then(() => s4.run(() => r8(...t4))), Promise.resolve());
}
function parallelTaskCaller2(e5, t4) {
  const r7 = t4.shift(), s4 = dr2(r7);
  return Promise.all(e5.map((e6) => s4.run(() => e6(...t4))));
}
function callEachWith2(e5, t4) {
  for (const r7 of [...e5]) r7(t4);
}
function createHooks() {
  return new Hookable();
}
function isPayloadMethod(e5 = "GET") {
  return hr2.has(e5.toUpperCase());
}
function resolveFetchOptions(e5, t4, r7, s4) {
  const a7 = (function(e6, t5, r8) {
    if (!t5) return new r8(e6);
    const s5 = new r8(t5);
    if (e6) for (const [t6, a8] of Symbol.iterator in e6 || Array.isArray(e6) ? e6 : new r8(e6)) s5.set(t6, a8);
    return s5;
  })(t4?.headers ?? e5?.headers, r7?.headers, s4);
  let c3;
  return (r7?.query || r7?.params || t4?.params || t4?.query) && (c3 = { ...r7?.params, ...r7?.query, ...t4?.params, ...t4?.query }), { ...r7, ...t4, query: c3, params: c3, headers: a7 };
}
async function callHooks2(e5, t4) {
  if (t4) if (Array.isArray(t4)) for (const r7 of t4) await r7(e5);
  else await t4(e5);
}
function createFetch(e5 = {}) {
  const { fetch: t4 = globalThis.fetch, Headers: r7 = globalThis.Headers, AbortController: s4 = globalThis.AbortController } = e5;
  async function onError(e6) {
    const t5 = e6.error && "AbortError" === e6.error.name && !e6.options.timeout || false;
    if (false !== e6.options.retry && !t5) {
      let t6;
      t6 = "number" == typeof e6.options.retry ? e6.options.retry : isPayloadMethod(e6.options.method) ? 0 : 1;
      const r9 = e6.response && e6.response.status || 500;
      if (t6 > 0 && (Array.isArray(e6.options.retryStatusCodes) ? e6.options.retryStatusCodes.includes(r9) : yr2.has(r9))) {
        const r10 = "function" == typeof e6.options.retryDelay ? e6.options.retryDelay(e6) : e6.options.retryDelay || 0;
        return r10 > 0 && await new Promise((e7) => setTimeout(e7, r10)), $fetchRaw(e6.request, { ...e6.options, retry: t6 - 1 });
      }
    }
    const r8 = (function(e7) {
      const t6 = e7.error?.message || e7.error?.toString() || "", r9 = e7.request?.method || e7.options?.method || "GET", s5 = e7.request?.url || String(e7.request) || "/", a7 = `[${r9}] ${JSON.stringify(s5)}`, c3 = e7.response ? `${e7.response.status} ${e7.response.statusText}` : "<no response>", d3 = new FetchError(`${a7}: ${c3}${t6 ? ` ${t6}` : ""}`, e7.error ? { cause: e7.error } : void 0);
      for (const t7 of ["request", "options", "response"]) Object.defineProperty(d3, t7, { get: /* @__PURE__ */ __name(() => e7[t7], "get") });
      for (const [t7, r10] of [["data", "_data"], ["status", "status"], ["statusCode", "status"], ["statusText", "statusText"], ["statusMessage", "statusText"]]) Object.defineProperty(d3, t7, { get: /* @__PURE__ */ __name(() => e7.response && e7.response[r10], "get") });
      return d3;
    })(e6);
    throw Error.captureStackTrace && Error.captureStackTrace(r8, $fetchRaw), r8;
  }
  __name(onError, "onError");
  const $fetchRaw = /* @__PURE__ */ __name(async function(a7, c3 = {}) {
    const d3 = { request: a7, options: resolveFetchOptions(a7, c3, e5.defaults, r7), response: void 0, error: void 0 };
    if (d3.options.method && (d3.options.method = d3.options.method.toUpperCase()), d3.options.onRequest && (await callHooks2(d3, d3.options.onRequest), d3.options.headers instanceof r7 || (d3.options.headers = new r7(d3.options.headers || {}))), "string" == typeof d3.request && (d3.options.baseURL && (d3.request = (function(e6, t5) {
      if (isEmptyURL(t5) || hasProtocol(e6)) return e6;
      const r8 = withoutTrailingSlash(t5);
      if (e6.startsWith(r8)) {
        const t6 = e6[r8.length];
        if (!t6 || "/" === t6 || "?" === t6) return e6;
      }
      return joinURL(r8, e6);
    })(d3.request, d3.options.baseURL)), d3.options.query && (d3.request = withQuery(d3.request, d3.options.query), delete d3.options.query), "query" in d3.options && delete d3.options.query, "params" in d3.options && delete d3.options.params), d3.options.body && isPayloadMethod(d3.options.method)) if ((function(e6) {
      if (void 0 === e6) return false;
      const t5 = typeof e6;
      return "string" === t5 || "number" === t5 || "boolean" === t5 || null === t5 || "object" === t5 && (!!Array.isArray(e6) || !e6.buffer && !(e6 instanceof FormData || e6 instanceof URLSearchParams) && (e6.constructor && "Object" === e6.constructor.name || "function" == typeof e6.toJSON));
    })(d3.options.body)) {
      const e6 = d3.options.headers.get("content-type");
      "string" != typeof d3.options.body && (d3.options.body = "application/x-www-form-urlencoded" === e6 ? new URLSearchParams(d3.options.body).toString() : JSON.stringify(d3.options.body)), e6 || d3.options.headers.set("content-type", "application/json"), d3.options.headers.has("accept") || d3.options.headers.set("accept", "application/json");
    } else ("pipeTo" in d3.options.body && "function" == typeof d3.options.body.pipeTo || "function" == typeof d3.options.body.pipe) && ("duplex" in d3.options || (d3.options.duplex = "half"));
    let u2;
    if (!d3.options.signal && d3.options.timeout) {
      const e6 = new s4();
      u2 = setTimeout(() => {
        const t5 = new Error("[TimeoutError]: The operation was aborted due to timeout");
        t5.name = "TimeoutError", t5.code = 23, e6.abort(t5);
      }, d3.options.timeout), d3.options.signal = e6.signal;
    }
    try {
      d3.response = await t4(d3.request, d3.options);
    } catch (e6) {
      return d3.error = e6, d3.options.onRequestError && await callHooks2(d3, d3.options.onRequestError), await onError(d3);
    } finally {
      u2 && clearTimeout(u2);
    }
    if ((d3.response.body || d3.response._bodyInit) && !mr2.has(d3.response.status) && "HEAD" !== d3.options.method) {
      const e6 = (d3.options.parseResponse ? "json" : d3.options.responseType) || (function(e7 = "") {
        if (!e7) return "json";
        const t5 = e7.split(";").shift() || "";
        return fr2.test(t5) ? "json" : "text/event-stream" === t5 ? "stream" : pr2.has(t5) || t5.startsWith("text/") ? "text" : "blob";
      })(d3.response.headers.get("content-type") || "");
      switch (e6) {
        case "json": {
          const e7 = await d3.response.text(), t5 = d3.options.parseResponse || destr;
          d3.response._data = t5(e7);
          break;
        }
        case "stream":
          d3.response._data = d3.response.body || d3.response._bodyInit;
          break;
        default:
          d3.response._data = await d3.response[e6]();
      }
    }
    return d3.options.onResponse && await callHooks2(d3, d3.options.onResponse), !d3.options.ignoreResponseError && d3.response.status >= 400 && d3.response.status < 600 ? (d3.options.onResponseError && await callHooks2(d3, d3.options.onResponseError), await onError(d3)) : d3.response;
  }, "$fetchRaw"), $fetch = /* @__PURE__ */ __name(async function(e6, t5) {
    return (await $fetchRaw(e6, t5))._data;
  }, "$fetch");
  return $fetch.raw = $fetchRaw, $fetch.native = (...e6) => t4(...e6), $fetch.create = (t5 = {}, r8 = {}) => createFetch({ ...e5, ...r8, defaults: { ...e5.defaults, ...r8.defaults, ...t5 } }), $fetch;
}
function asyncCall(e5, ...t4) {
  try {
    return (r7 = e5(...t4)) && "function" == typeof r7.then ? r7 : Promise.resolve(r7);
  } catch (e6) {
    return Promise.reject(e6);
  }
  var r7;
}
function stringify2(e5) {
  if (/* @__PURE__ */ (function(e6) {
    const t4 = typeof e6;
    return null === e6 || "object" !== t4 && "function" !== t4;
  })(e5)) return String(e5);
  if ((function(e6) {
    const t4 = Object.getPrototypeOf(e6);
    return !t4 || t4.isPrototypeOf(Object);
  })(e5) || Array.isArray(e5)) return JSON.stringify(e5);
  if ("function" == typeof e5.toJSON) return stringify2(e5.toJSON());
  throw new Error("[unstorage] Cannot stringify value!");
}
function serializeRaw(e5) {
  return "string" == typeof e5 ? e5 : Sr2 + (function(e6) {
    if (globalThis.Buffer) return s3.from(e6).toString("base64");
    return globalThis.btoa(String.fromCodePoint(...e6));
  })(e5);
}
function deserializeRaw(e5) {
  return "string" != typeof e5 ? e5 : e5.startsWith(Sr2) ? (function(e6) {
    if (globalThis.Buffer) return s3.from(e6, "base64");
    return Uint8Array.from(globalThis.atob(e6), (e7) => e7.codePointAt(0));
  })(e5.slice(7)) : e5;
}
function normalizeKey$2(e5) {
  return e5 && e5.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function joinKeys(...e5) {
  return normalizeKey$2(e5.join(":"));
}
function normalizeBaseKey(e5) {
  return (e5 = normalizeKey$2(e5)) ? e5 + ":" : "";
}
function watch2(e5, t4, r7) {
  return e5.watch ? e5.watch((e6, s4) => t4(e6, r7 + s4)) : () => {
  };
}
async function dispose(e5) {
  "function" == typeof e5.dispose && await asyncCall(e5.dispose);
}
function useStorage(e5 = "") {
  return e5 ? (function(e6, t4) {
    if (!(t4 = normalizeBaseKey(t4))) return e6;
    const r7 = { ...e6 };
    for (const s4 of _r2) r7[s4] = (r8 = "", ...a7) => e6[s4](t4 + r8, ...a7);
    return r7.getKeys = (r8 = "", ...s4) => e6.getKeys(t4 + r8, ...s4).then((e7) => e7.map((e8) => e8.slice(t4.length))), r7.keys = r7.getKeys, r7.getItems = async (r8, s4) => {
      const a7 = r8.map((e7) => "string" == typeof e7 ? t4 + e7 : { ...e7, key: t4 + e7.key });
      return (await e6.getItems(a7, s4)).map((e7) => ({ key: e7.key.slice(t4.length), value: e7.value }));
    }, r7.setItems = async (r8, s4) => {
      const a7 = r8.map((e7) => ({ key: t4 + e7.key, value: e7.value, options: e7.options }));
      return e6.setItems(a7, s4);
    }, r7;
  })(kr2, e5) : kr2;
}
function digest(e5) {
  return new k2().finalize(e5).toBase64();
}
function hash$1(e5) {
  return digest((function(e6) {
    return "string" == typeof e6 ? `'${e6}'` : new Rr2().serialize(e6);
  })(e5));
}
function hash(e5) {
  return digest("string" == typeof e5 ? e5 : (function(e6) {
    const t4 = new Hr2();
    return t4.dispatch(e6), t4.buff;
  })(e5)).replace(/[-_]/g, "").slice(0, 10);
}
function defineCachedFunction(e5, t4 = {}) {
  t4 = { name: "_", base: "/cache", swr: true, maxAge: 1, ...t4 };
  const r7 = {}, s4 = t4.group || "nitro/functions", a7 = t4.name || e5.name || "_", c3 = t4.integrity || hash([e5, t4]), d3 = t4.validate || ((e6) => void 0 !== e6.value);
  return async (...u2) => {
    if (await t4.shouldBypassCache?.(...u2)) return e5(...u2);
    const h3 = await (t4.getKey || getKey)(...u2), f3 = await t4.shouldInvalidateCache?.(...u2), m4 = await (async function(e6, u3, h4, f4) {
      const m5 = [t4.base, s4, a7, e6 + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
      let g5 = await useStorage().getItem(m5).catch((e7) => {
        console.error("[cache] Cache read error.", e7), useNitroApp().captureError(e7, { event: f4, tags: ["cache"] });
      }) || {};
      if ("object" != typeof g5) {
        g5 = {};
        const e7 = new Error("Malformed data read from cache.");
        console.error("[cache]", e7), useNitroApp().captureError(e7, { event: f4, tags: ["cache"] });
      }
      const S3 = 1e3 * (t4.maxAge ?? 0);
      S3 && (g5.expires = Date.now() + S3);
      const _3 = h4 || g5.integrity !== c3 || S3 && Date.now() - (g5.mtime || 0) > S3 || false === d3(g5), E3 = _3 ? (async () => {
        const s5 = r7[e6];
        s5 || (void 0 !== g5.value && (t4.staleMaxAge || 0) >= 0 && false === t4.swr && (g5.value = void 0, g5.integrity = void 0, g5.mtime = void 0, g5.expires = void 0), r7[e6] = Promise.resolve(u3()));
        try {
          g5.value = await r7[e6];
        } catch (t5) {
          throw s5 || delete r7[e6], t5;
        }
        if (!s5 && (g5.mtime = Date.now(), g5.integrity = c3, delete r7[e6], false !== d3(g5))) {
          let e7;
          t4.maxAge && !t4.swr && (e7 = { ttl: t4.maxAge });
          const r8 = useStorage().setItem(m5, g5, e7).catch((e8) => {
            console.error("[cache] Cache write error.", e8), useNitroApp().captureError(e8, { event: f4, tags: ["cache"] });
          });
          f4?.waitUntil && f4.waitUntil(r8);
        }
      })() : Promise.resolve();
      return void 0 === g5.value ? await E3 : _3 && f4 && f4.waitUntil && f4.waitUntil(E3), t4.swr && false !== d3(g5) ? (E3.catch((e7) => {
        console.error("[cache] SWR handler error.", e7), useNitroApp().captureError(e7, { event: f4, tags: ["cache"] });
      }), g5) : E3.then(() => g5);
    })(h3, () => e5(...u2), f3, u2[0] && isEvent(u2[0]) ? u2[0] : void 0);
    let g4 = m4.value;
    return t4.transform && (g4 = await t4.transform(m4, ...u2) || g4), g4;
  };
}
function getKey(...e5) {
  return e5.length > 0 ? hash(e5) : "";
}
function escapeKey(e5) {
  return String(e5).replace(/\W/g, "");
}
function cloneWithProxy(e5, t4) {
  return new Proxy(e5, { get: /* @__PURE__ */ __name((e6, r7, s4) => r7 in t4 ? t4[r7] : Reflect.get(e6, r7, s4), "get"), set: /* @__PURE__ */ __name((e6, r7, s4, a7) => r7 in t4 ? (t4[r7] = s4, true) : Reflect.set(e6, r7, s4, a7), "set") });
}
function klona(e5) {
  if ("object" != typeof e5) return e5;
  var t4, r7, s4 = Object.prototype.toString.call(e5);
  if ("[object Object]" === s4) {
    if (e5.constructor !== Object && "function" == typeof e5.constructor) for (t4 in r7 = new e5.constructor(), e5) e5.hasOwnProperty(t4) && r7[t4] !== e5[t4] && (r7[t4] = klona(e5[t4]));
    else for (t4 in r7 = {}, e5) "__proto__" === t4 ? Object.defineProperty(r7, t4, { value: klona(e5[t4]), configurable: true, enumerable: true, writable: true }) : r7[t4] = klona(e5[t4]);
    return r7;
  }
  if ("[object Array]" === s4) {
    for (t4 = e5.length, r7 = Array(t4); t4--; ) r7[t4] = klona(e5[t4]);
    return r7;
  }
  return "[object Set]" === s4 ? (r7 = /* @__PURE__ */ new Set(), e5.forEach(function(e6) {
    r7.add(klona(e6));
  }), r7) : "[object Map]" === s4 ? (r7 = /* @__PURE__ */ new Map(), e5.forEach(function(e6, t5) {
    r7.set(klona(t5), klona(e6));
  }), r7) : "[object Date]" === s4 ? /* @__PURE__ */ new Date(+e5) : "[object RegExp]" === s4 ? ((r7 = new RegExp(e5.source, e5.flags)).lastIndex = e5.lastIndex, r7) : "[object DataView]" === s4 ? new e5.constructor(klona(e5.buffer)) : "[object ArrayBuffer]" === s4 ? e5.slice(0) : "Array]" === s4.slice(-6) ? new e5.constructor(e5) : e5;
}
function isUppercase(e5 = "") {
  if (!Pr2.test(e5)) return e5 !== e5.toLowerCase();
}
function kebabCase(e5, t4) {
  return e5 ? (Array.isArray(e5) ? e5 : (function(e6) {
    const t5 = Ir2, r7 = [];
    if (!e6 || "string" != typeof e6) return r7;
    let s4, a7, c3 = "";
    for (const d3 of e6) {
      const e7 = t5.includes(d3);
      if (true === e7) {
        r7.push(c3), c3 = "", s4 = void 0;
        continue;
      }
      const u2 = isUppercase(d3);
      if (false === a7) {
        if (false === s4 && true === u2) {
          r7.push(c3), c3 = d3, s4 = u2;
          continue;
        }
        if (true === s4 && false === u2 && c3.length > 1) {
          const e8 = c3.at(-1);
          r7.push(c3.slice(0, Math.max(0, c3.length - 1))), c3 = e8 + d3, s4 = u2;
          continue;
        }
      }
      c3 += d3, s4 = u2, a7 = e7;
    }
    return r7.push(c3), r7;
  })(e5)).map((e6) => e6.toLowerCase()).join(t4) : "";
}
function getEnv(e5, t4) {
  const r7 = (s4 = e5, kebabCase(s4 || "", "_")).toUpperCase();
  var s4;
  return destr(g3.env[t4.prefix + r7] ?? g3.env[t4.altPrefix + r7]);
}
function _isObject(e5) {
  return "object" == typeof e5 && !Array.isArray(e5);
}
function applyEnv(e5, t4, r7 = "") {
  for (const s4 in e5) {
    const a7 = r7 ? `${r7}_${s4}` : s4, c3 = getEnv(a7, t4);
    _isObject(e5[s4]) ? _isObject(c3) ? (e5[s4] = { ...e5[s4], ...c3 }, applyEnv(e5[s4], t4, a7)) : void 0 === c3 ? applyEnv(e5[s4], t4, a7) : e5[s4] = c3 ?? e5[s4] : e5[s4] = c3 ?? e5[s4], t4.envExpansion && "string" == typeof e5[s4] && (e5[s4] = _expandFromEnv(e5[s4]));
  }
  return e5;
}
function _expandFromEnv(e5) {
  return e5.replace(Or2, (e6, t4) => g3.env[t4] || e6);
}
function useRuntimeConfig2(e5) {
  if (!e5) return Mr2;
  if (e5.context.nitro.runtimeConfig) return e5.context.nitro.runtimeConfig;
  const t4 = klona(Wr);
  return applyEnv(t4, Kr), e5.context.nitro.runtimeConfig = t4, t4;
}
function _deepFreeze(e5) {
  const t4 = Object.getOwnPropertyNames(e5);
  for (const r7 of t4) {
    const t5 = e5[r7];
    t5 && "object" == typeof t5 && _deepFreeze(t5);
  }
  return Object.freeze(e5);
}
function getRouteRules(e5) {
  return e5.context._nitro = e5.context._nitro || {}, e5.context._nitro.routeRules || (e5.context._nitro.routeRules = getRouteRulesForPath(withoutBase(e5.path.split("?")[0], useRuntimeConfig2().app.baseURL))), e5.context._nitro.routeRules;
}
function getRouteRulesForPath(e5) {
  return Bt({}, ...Dr2.matchAll(e5).reverse());
}
function joinHeaders(e5) {
  return Array.isArray(e5) ? e5.join(", ") : String(e5);
}
function normalizeCookieHeader(e5 = "") {
  return splitCookiesString(joinHeaders(e5));
}
function normalizeCookieHeaders(e5) {
  const t4 = new Headers();
  for (const [r7, s4] of e5) if ("set-cookie" === r7) for (const e6 of normalizeCookieHeader(s4)) t4.append("set-cookie", e6);
  else t4.set(r7, joinHeaders(s4));
  return t4;
}
function hasReqHeader(e5, t4, r7) {
  const s4 = getRequestHeader(e5, t4);
  return s4 && "string" == typeof s4 && s4.toLowerCase().includes(r7);
}
function defaultHandler(e5, t4, r7) {
  const s4 = e5.unhandled || e5.fatal, a7 = e5.statusCode || 500, c3 = e5.statusMessage || "Server Error", d3 = getRequestURL(t4, { xForwardedHost: true, xForwardedProto: true });
  if (404 === a7) {
    const e6 = "/";
    if (/^\/[^/]/.test(e6) && !d3.pathname.startsWith(e6)) {
      return { status: 302, statusText: "Found", headers: { location: `${e6}${d3.pathname.slice(1)}${d3.search}` }, body: "Redirecting..." };
    }
  }
  if (s4 && !r7?.silent) {
    const r8 = [e5.unhandled && "[unhandled]", e5.fatal && "[fatal]"].filter(Boolean).join(" ");
    console.error(`[request error] ${r8} [${t4.method}] ${d3}
`, e5);
  }
  const u2 = { "content-type": "application/json", "x-content-type-options": "nosniff", "x-frame-options": "DENY", "referrer-policy": "no-referrer", "content-security-policy": "script-src 'none'; frame-ancestors 'none';" };
  setResponseStatus(t4, a7, c3), 404 !== a7 && (function(e6, t5) {
    return e6.node.res.getHeader(t5);
  })(t4, "cache-control") || (u2["cache-control"] = "no-cache");
  return { status: a7, statusText: c3, headers: u2, body: { error: true, url: d3.href, statusCode: a7, statusMessage: c3, message: s4 ? "Server Error" : e5.message, data: s4 ? void 0 : e5.data } };
}
function concat(...e5) {
  const t4 = e5.reduce((e6, { length: t5 }) => e6 + t5, 0), r7 = new Uint8Array(t4);
  let s4 = 0;
  for (const t5 of e5) r7.set(t5, s4), s4 += t5.length;
  return r7;
}
function encode$1(e5) {
  const t4 = new Uint8Array(e5.length);
  for (let r7 = 0; r7 < e5.length; r7++) {
    const s4 = e5.charCodeAt(r7);
    if (s4 > 127) throw new TypeError("non-ASCII string encountered in encode()");
    t4[r7] = s4;
  }
  return t4;
}
function decode(e5) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64("string" == typeof e5 ? e5 : Vr2.decode(e5), { alphabet: "base64url" });
  let t4 = e5;
  t4 instanceof Uint8Array && (t4 = Vr2.decode(t4)), t4 = t4.replace(/-/g, "+").replace(/_/g, "/");
  try {
    return (function(e6) {
      if (Uint8Array.fromBase64) return Uint8Array.fromBase64(e6);
      const t5 = atob(e6), r7 = new Uint8Array(t5.length);
      for (let e7 = 0; e7 < t5.length; e7++) r7[e7] = t5.charCodeAt(e7);
      return r7;
    })(t4);
  } catch {
    throw new TypeError("The input to be decoded is not correctly encoded.");
  }
}
function encode(e5) {
  let t4 = e5;
  return "string" == typeof t4 && (t4 = Fr2.encode(t4)), Uint8Array.prototype.toBase64 ? t4.toBase64({ alphabet: "base64url", omitPadding: true }) : (function(e6) {
    if (Uint8Array.prototype.toBase64) return e6.toBase64();
    const t5 = [];
    for (let r7 = 0; r7 < e6.length; r7 += 32768) t5.push(String.fromCharCode.apply(null, e6.subarray(r7, r7 + 32768)));
    return btoa(t5.join(""));
  })(t4).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function checkHashLength(e5, t4) {
  const r7 = (function(e6) {
    return parseInt(e6.name.slice(4), 10);
  })(e5.hash);
  if (r7 !== t4) throw unusable(`SHA-${t4}`, "algorithm.hash");
}
function checkSigCryptoKey(e5, t4, r7) {
  switch (t4) {
    case "HS256":
    case "HS384":
    case "HS512":
      if (!isAlgorithm(e5.algorithm, "HMAC")) throw unusable("HMAC");
      checkHashLength(e5.algorithm, parseInt(t4.slice(2), 10));
      break;
    case "RS256":
    case "RS384":
    case "RS512":
      if (!isAlgorithm(e5.algorithm, "RSASSA-PKCS1-v1_5")) throw unusable("RSASSA-PKCS1-v1_5");
      checkHashLength(e5.algorithm, parseInt(t4.slice(2), 10));
      break;
    case "PS256":
    case "PS384":
    case "PS512":
      if (!isAlgorithm(e5.algorithm, "RSA-PSS")) throw unusable("RSA-PSS");
      checkHashLength(e5.algorithm, parseInt(t4.slice(2), 10));
      break;
    case "Ed25519":
    case "EdDSA":
      if (!isAlgorithm(e5.algorithm, "Ed25519")) throw unusable("Ed25519");
      break;
    case "ML-DSA-44":
    case "ML-DSA-65":
    case "ML-DSA-87":
      if (!isAlgorithm(e5.algorithm, t4)) throw unusable(t4);
      break;
    case "ES256":
    case "ES384":
    case "ES512": {
      if (!isAlgorithm(e5.algorithm, "ECDSA")) throw unusable("ECDSA");
      const r8 = (function(e6) {
        switch (e6) {
          case "ES256":
            return "P-256";
          case "ES384":
            return "P-384";
          case "ES512":
            return "P-521";
          default:
            throw new Error("unreachable");
        }
      })(t4);
      if (e5.algorithm.namedCurve !== r8) throw unusable(r8, "algorithm.namedCurve");
      break;
    }
    default:
      throw new TypeError("CryptoKey does not support this operation");
  }
  !(function(e6, t5) {
    if (t5 && !e6.usages.includes(t5)) throw new TypeError(`CryptoKey does not support this operation, its usages must include ${t5}.`);
  })(e5, r7);
}
function message(e5, t4, ...r7) {
  if ((r7 = r7.filter(Boolean)).length > 2) {
    const t5 = r7.pop();
    e5 += `one of type ${r7.join(", ")}, or ${t5}.`;
  } else 2 === r7.length ? e5 += `one of type ${r7[0]} or ${r7[1]}.` : e5 += `of type ${r7[0]}.`;
  return null == t4 ? e5 += ` Received ${t4}` : "function" == typeof t4 && t4.name ? e5 += ` Received function ${t4.name}` : "object" == typeof t4 && null != t4 && t4.constructor?.name && (e5 += ` Received an instance of ${t4.constructor.name}`), e5;
}
function assertNotSet(e5, t4) {
  if (e5) throw new TypeError(`${t4} can only be called once`);
}
function decodeBase64url(e5, t4, r7) {
  try {
    return decode(e5);
  } catch {
    throw new r7(`Failed to base64url decode the ${t4}`);
  }
}
function isObject2(e5) {
  if ("object" != typeof (t4 = e5) || null === t4 || "[object Object]" !== Object.prototype.toString.call(e5)) return false;
  var t4;
  if (null === Object.getPrototypeOf(e5)) return true;
  let r7 = e5;
  for (; null !== Object.getPrototypeOf(r7); ) r7 = Object.getPrototypeOf(r7);
  return Object.getPrototypeOf(e5) === r7;
}
function isDisjoint(...e5) {
  const t4 = e5.filter(Boolean);
  if (0 === t4.length || 1 === t4.length) return true;
  let r7;
  for (const e6 of t4) {
    const t5 = Object.keys(e6);
    if (r7 && 0 !== r7.size) for (const e7 of t5) {
      if (r7.has(e7)) return false;
      r7.add(e7);
    }
    else r7 = new Set(t5);
  }
  return true;
}
function checkKeyLength(e5, t4) {
  if (e5.startsWith("RS") || e5.startsWith("PS")) {
    const { modulusLength: r7 } = t4.algorithm;
    if ("number" != typeof r7 || r7 < 2048) throw new TypeError(`${e5} requires key modulusLength to be 2048 bits or larger`);
  }
}
function subtleAlgorithm(e5, t4) {
  const r7 = `SHA-${e5.slice(-3)}`;
  switch (e5) {
    case "HS256":
    case "HS384":
    case "HS512":
      return { hash: r7, name: "HMAC" };
    case "PS256":
    case "PS384":
    case "PS512":
      return { hash: r7, name: "RSA-PSS", saltLength: parseInt(e5.slice(-3), 10) >> 3 };
    case "RS256":
    case "RS384":
    case "RS512":
      return { hash: r7, name: "RSASSA-PKCS1-v1_5" };
    case "ES256":
    case "ES384":
    case "ES512":
      return { hash: r7, name: "ECDSA", namedCurve: t4.namedCurve };
    case "Ed25519":
    case "EdDSA":
      return { name: "Ed25519" };
    case "ML-DSA-44":
    case "ML-DSA-65":
    case "ML-DSA-87":
      return { name: e5 };
    default:
      throw new JOSENotSupported(`alg ${e5} is not supported either by JOSE or your javascript runtime`);
  }
}
async function getSigKey(e5, t4, r7) {
  if (t4 instanceof Uint8Array) {
    if (!e5.startsWith("HS")) throw new TypeError(((e6, ...t5) => message("Key must be ", e6, ...t5))(t4, "CryptoKey", "KeyObject", "JSON Web Key"));
    return crypto.subtle.importKey("raw", t4, { hash: `SHA-${e5.slice(-3)}`, name: "HMAC" }, false, [r7]);
  }
  return checkSigCryptoKey(t4, e5, r7), t4;
}
async function jwkToKey(e5) {
  if (!e5.alg) throw new TypeError('"alg" argument is required when "jwk.alg" is not present');
  const { algorithm: t4, keyUsages: r7 } = (function(e6) {
    let t5, r8;
    switch (e6.kty) {
      case "AKP":
        switch (e6.alg) {
          case "ML-DSA-44":
          case "ML-DSA-65":
          case "ML-DSA-87":
            t5 = { name: e6.alg }, r8 = e6.priv ? ["sign"] : ["verify"];
            break;
          default:
            throw new JOSENotSupported(Qr);
        }
        break;
      case "RSA":
        switch (e6.alg) {
          case "PS256":
          case "PS384":
          case "PS512":
            t5 = { name: "RSA-PSS", hash: `SHA-${e6.alg.slice(-3)}` }, r8 = e6.d ? ["sign"] : ["verify"];
            break;
          case "RS256":
          case "RS384":
          case "RS512":
            t5 = { name: "RSASSA-PKCS1-v1_5", hash: `SHA-${e6.alg.slice(-3)}` }, r8 = e6.d ? ["sign"] : ["verify"];
            break;
          case "RSA-OAEP":
          case "RSA-OAEP-256":
          case "RSA-OAEP-384":
          case "RSA-OAEP-512":
            t5 = { name: "RSA-OAEP", hash: `SHA-${parseInt(e6.alg.slice(-3), 10) || 1}` }, r8 = e6.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
            break;
          default:
            throw new JOSENotSupported(Qr);
        }
        break;
      case "EC":
        switch (e6.alg) {
          case "ES256":
          case "ES384":
          case "ES512":
            t5 = { name: "ECDSA", namedCurve: { ES256: "P-256", ES384: "P-384", ES512: "P-521" }[e6.alg] }, r8 = e6.d ? ["sign"] : ["verify"];
            break;
          case "ECDH-ES":
          case "ECDH-ES+A128KW":
          case "ECDH-ES+A192KW":
          case "ECDH-ES+A256KW":
            t5 = { name: "ECDH", namedCurve: e6.crv }, r8 = e6.d ? ["deriveBits"] : [];
            break;
          default:
            throw new JOSENotSupported(Qr);
        }
        break;
      case "OKP":
        switch (e6.alg) {
          case "Ed25519":
          case "EdDSA":
            t5 = { name: "Ed25519" }, r8 = e6.d ? ["sign"] : ["verify"];
            break;
          case "ECDH-ES":
          case "ECDH-ES+A128KW":
          case "ECDH-ES+A192KW":
          case "ECDH-ES+A256KW":
            t5 = { name: e6.crv }, r8 = e6.d ? ["deriveBits"] : [];
            break;
          default:
            throw new JOSENotSupported(Qr);
        }
        break;
      default:
        throw new JOSENotSupported('Invalid or unsupported JWK "kty" (Key Type) Parameter value');
    }
    return { algorithm: t5, keyUsages: r8 };
  })(e5), s4 = { ...e5 };
  return "AKP" !== s4.kty && delete s4.alg, delete s4.use, crypto.subtle.importKey("jwk", s4, t4, e5.ext ?? (!e5.d && !e5.priv), e5.key_ops ?? r7);
}
async function normalizeKey2(e5, t4) {
  if (e5 instanceof Uint8Array) return e5;
  if (isCryptoKey(e5)) return e5;
  if (isKeyObject(e5)) {
    if ("secret" === e5.type) return e5.export();
    if ("toCryptoKey" in e5 && "function" == typeof e5.toCryptoKey) try {
      return ((e6, t5) => {
        Gr ||= /* @__PURE__ */ new WeakMap();
        let r8 = Gr.get(e6);
        if (r8?.[t5]) return r8[t5];
        const s4 = "public" === e6.type, a7 = !!s4;
        let c3;
        if ("x25519" === e6.asymmetricKeyType) {
          switch (t5) {
            case "ECDH-ES":
            case "ECDH-ES+A128KW":
            case "ECDH-ES+A192KW":
            case "ECDH-ES+A256KW":
              break;
            default:
              throw new TypeError(Zr);
          }
          c3 = e6.toCryptoKey(e6.asymmetricKeyType, a7, s4 ? [] : ["deriveBits"]);
        }
        if ("ed25519" === e6.asymmetricKeyType) {
          if ("EdDSA" !== t5 && "Ed25519" !== t5) throw new TypeError(Zr);
          c3 = e6.toCryptoKey(e6.asymmetricKeyType, a7, [s4 ? "verify" : "sign"]);
        }
        switch (e6.asymmetricKeyType) {
          case "ml-dsa-44":
          case "ml-dsa-65":
          case "ml-dsa-87":
            if (t5 !== e6.asymmetricKeyType.toUpperCase()) throw new TypeError(Zr);
            c3 = e6.toCryptoKey(e6.asymmetricKeyType, a7, [s4 ? "verify" : "sign"]);
        }
        if ("rsa" === e6.asymmetricKeyType) {
          let r9;
          switch (t5) {
            case "RSA-OAEP":
              r9 = "SHA-1";
              break;
            case "RS256":
            case "PS256":
            case "RSA-OAEP-256":
              r9 = "SHA-256";
              break;
            case "RS384":
            case "PS384":
            case "RSA-OAEP-384":
              r9 = "SHA-384";
              break;
            case "RS512":
            case "PS512":
            case "RSA-OAEP-512":
              r9 = "SHA-512";
              break;
            default:
              throw new TypeError(Zr);
          }
          if (t5.startsWith("RSA-OAEP")) return e6.toCryptoKey({ name: "RSA-OAEP", hash: r9 }, a7, s4 ? ["encrypt"] : ["decrypt"]);
          c3 = e6.toCryptoKey({ name: t5.startsWith("PS") ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: r9 }, a7, [s4 ? "verify" : "sign"]);
        }
        if ("ec" === e6.asymmetricKeyType) {
          const r9 = (/* @__PURE__ */ new Map([["prime256v1", "P-256"], ["secp384r1", "P-384"], ["secp521r1", "P-521"]])).get(e6.asymmetricKeyDetails?.namedCurve);
          if (!r9) throw new TypeError(Zr);
          const d3 = { ES256: "P-256", ES384: "P-384", ES512: "P-521" };
          d3[t5] && r9 === d3[t5] && (c3 = e6.toCryptoKey({ name: "ECDSA", namedCurve: r9 }, a7, [s4 ? "verify" : "sign"])), t5.startsWith("ECDH-ES") && (c3 = e6.toCryptoKey({ name: "ECDH", namedCurve: r9 }, a7, s4 ? [] : ["deriveBits"]));
        }
        if (!c3) throw new TypeError(Zr);
        return r8 ? r8[t5] = c3 : Gr.set(e6, { [t5]: c3 }), c3;
      })(e5, t4);
    } catch (e6) {
      if (e6 instanceof TypeError) throw e6;
    }
    let r7 = e5.export({ format: "jwk" });
    return handleJWK(e5, r7, t4);
  }
  if (isJWK(e5)) return e5.k ? decode(e5.k) : handleJWK(e5, e5, t4, true);
  throw new Error("unreachable");
}
function validateCrit(e5, t4, r7, s4, a7) {
  if (void 0 !== a7.crit && void 0 === s4?.crit) throw new e5('"crit" (Critical) Header Parameter MUST be integrity protected');
  if (!s4 || void 0 === s4.crit) return /* @__PURE__ */ new Set();
  if (!Array.isArray(s4.crit) || 0 === s4.crit.length || s4.crit.some((e6) => "string" != typeof e6 || 0 === e6.length)) throw new e5('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
  let c3;
  c3 = void 0 !== r7 ? new Map([...Object.entries(r7), ...t4.entries()]) : t4;
  for (const t5 of s4.crit) {
    if (!c3.has(t5)) throw new JOSENotSupported(`Extension Header Parameter "${t5}" is not recognized`);
    if (void 0 === a7[t5]) throw new e5(`Extension Header Parameter "${t5}" is missing`);
    if (c3.get(t5) && void 0 === s4[t5]) throw new e5(`Extension Header Parameter "${t5}" MUST be integrity protected`);
  }
  return new Set(s4.crit);
}
function checkKeyType(e5, t4, r7) {
  switch (e5.substring(0, 2)) {
    case "A1":
    case "A2":
    case "di":
    case "HS":
    case "PB":
      ((e6, t5, r8) => {
        if (!(t5 instanceof Uint8Array)) {
          if (isJWK(t5)) {
            if (((e7) => "oct" === e7.kty && "string" == typeof e7.k)(t5) && jwkMatchesOp(e6, t5, r8)) return;
            throw new TypeError('JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present');
          }
          if (!isKeyLike(t5)) throw new TypeError(withAlg(e6, t5, "CryptoKey", "KeyObject", "JSON Web Key", "Uint8Array"));
          if ("secret" !== t5.type) throw new TypeError(`${tag(t5)} instances for symmetric algorithms must be of type "secret"`);
        }
      })(e5, t4, r7);
      break;
    default:
      ((e6, t5, r8) => {
        if (isJWK(t5)) switch (r8) {
          case "decrypt":
          case "sign":
            if (((e7) => "oct" !== e7.kty && ("AKP" === e7.kty && "string" == typeof e7.priv || "string" == typeof e7.d))(t5) && jwkMatchesOp(e6, t5, r8)) return;
            throw new TypeError("JSON Web Key for this operation must be a private JWK");
          case "encrypt":
          case "verify":
            if (((e7) => "oct" !== e7.kty && void 0 === e7.d && void 0 === e7.priv)(t5) && jwkMatchesOp(e6, t5, r8)) return;
            throw new TypeError("JSON Web Key for this operation must be a public JWK");
        }
        if (!isKeyLike(t5)) throw new TypeError(withAlg(e6, t5, "CryptoKey", "KeyObject", "JSON Web Key"));
        if ("secret" === t5.type) throw new TypeError(`${tag(t5)} instances for asymmetric algorithms must not be of type "secret"`);
        if ("public" === t5.type) switch (r8) {
          case "sign":
            throw new TypeError(`${tag(t5)} instances for asymmetric algorithm signing must be of type "private"`);
          case "decrypt":
            throw new TypeError(`${tag(t5)} instances for asymmetric algorithm decryption must be of type "private"`);
        }
        if ("private" === t5.type) switch (r8) {
          case "verify":
            throw new TypeError(`${tag(t5)} instances for asymmetric algorithm verifying must be of type "public"`);
          case "encrypt":
            throw new TypeError(`${tag(t5)} instances for asymmetric algorithm encryption must be of type "public"`);
        }
      })(e5, t4, r7);
  }
}
async function flattenedVerify(e5, t4, r7) {
  if (!isObject2(e5)) throw new JWSInvalid("Flattened JWS must be an object");
  if (void 0 === e5.protected && void 0 === e5.header) throw new JWSInvalid('Flattened JWS must have either of the "protected" or "header" members');
  if (void 0 !== e5.protected && "string" != typeof e5.protected) throw new JWSInvalid("JWS Protected Header incorrect type");
  if (void 0 === e5.payload) throw new JWSInvalid("JWS Payload missing");
  if ("string" != typeof e5.signature) throw new JWSInvalid("JWS Signature missing or incorrect type");
  if (void 0 !== e5.header && !isObject2(e5.header)) throw new JWSInvalid("JWS Unprotected Header incorrect type");
  let s4 = {};
  if (e5.protected) try {
    const t5 = decode(e5.protected);
    s4 = JSON.parse(Vr2.decode(t5));
  } catch {
    throw new JWSInvalid("JWS Protected Header is invalid");
  }
  if (!isDisjoint(s4, e5.header)) throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
  const a7 = { ...s4, ...e5.header };
  let c3 = true;
  if (validateCrit(JWSInvalid, /* @__PURE__ */ new Map([["b64", true]]), r7?.crit, s4, a7).has("b64") && (c3 = s4.b64, "boolean" != typeof c3)) throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
  const { alg: d3 } = a7;
  if ("string" != typeof d3 || !d3) throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
  const u2 = r7 && (function(e6, t5) {
    if (void 0 !== t5 && (!Array.isArray(t5) || t5.some((e7) => "string" != typeof e7))) throw new TypeError(`"${e6}" option must be an array of strings`);
    if (t5) return new Set(t5);
  })("algorithms", r7.algorithms);
  if (u2 && !u2.has(d3)) throw new JOSEAlgNotAllowed('"alg" (Algorithm) Header Parameter value not allowed');
  if (c3) {
    if ("string" != typeof e5.payload) throw new JWSInvalid("JWS Payload must be a string");
  } else if ("string" != typeof e5.payload && !(e5.payload instanceof Uint8Array)) throw new JWSInvalid("JWS Payload must be a string or an Uint8Array instance");
  let h3 = false;
  "function" == typeof t4 && (t4 = await t4(s4, e5), h3 = true), checkKeyType(d3, t4, "verify");
  const f3 = concat(void 0 !== e5.protected ? encode$1(e5.protected) : new Uint8Array(), encode$1("."), "string" == typeof e5.payload ? c3 ? encode$1(e5.payload) : Fr2.encode(e5.payload) : e5.payload), m4 = decodeBase64url(e5.signature, "signature", JWSInvalid), g4 = await normalizeKey2(t4, d3), S3 = await (async function(e6, t5, r8, s5) {
    const a8 = await getSigKey(e6, t5, "verify");
    checkKeyLength(e6, a8);
    const c4 = subtleAlgorithm(e6, a8.algorithm);
    try {
      return await crypto.subtle.verify(c4, a8, r8, s5);
    } catch {
      return false;
    }
  })(d3, g4, m4, f3);
  if (!S3) throw new JWSSignatureVerificationFailed();
  let _3;
  _3 = c3 ? decodeBase64url(e5.payload, "payload", JWSInvalid) : "string" == typeof e5.payload ? Fr2.encode(e5.payload) : e5.payload;
  const E3 = { payload: _3 };
  return void 0 !== e5.protected && (E3.protectedHeader = s4), void 0 !== e5.header && (E3.unprotectedHeader = e5.header), h3 ? { ...E3, key: g4 } : E3;
}
function secs(e5) {
  const t4 = Xr.exec(e5);
  if (!t4 || t4[4] && t4[1]) throw new TypeError("Invalid time period format");
  const r7 = parseFloat(t4[2]);
  let s4;
  switch (t4[3].toLowerCase()) {
    case "sec":
    case "secs":
    case "second":
    case "seconds":
    case "s":
      s4 = Math.round(r7);
      break;
    case "minute":
    case "minutes":
    case "min":
    case "mins":
    case "m":
      s4 = Math.round(60 * r7);
      break;
    case "hour":
    case "hours":
    case "hr":
    case "hrs":
    case "h":
      s4 = Math.round(3600 * r7);
      break;
    case "day":
    case "days":
    case "d":
      s4 = Math.round(r7 * Yr);
      break;
    case "week":
    case "weeks":
    case "w":
      s4 = Math.round(604800 * r7);
      break;
    default:
      s4 = Math.round(31557600 * r7);
  }
  return "-" === t4[1] || "ago" === t4[4] ? -s4 : s4;
}
function validateInput(e5, t4) {
  if (!Number.isFinite(t4)) throw new TypeError(`Invalid ${e5} input`);
  return t4;
}
function validateClaimsSet(e5, t4, r7 = {}) {
  let s4;
  try {
    s4 = JSON.parse(Vr2.decode(t4));
  } catch {
  }
  if (!isObject2(s4)) throw new JWTInvalid("JWT Claims Set must be a top-level JSON object");
  const { typ: a7 } = r7;
  if (a7 && ("string" != typeof e5.typ || normalizeTyp(e5.typ) !== normalizeTyp(a7))) throw new JWTClaimValidationFailed('unexpected "typ" JWT header value', s4, "typ", "check_failed");
  const { requiredClaims: c3 = [], issuer: d3, subject: u2, audience: h3, maxTokenAge: f3 } = r7, m4 = [...c3];
  void 0 !== f3 && m4.push("iat"), void 0 !== h3 && m4.push("aud"), void 0 !== u2 && m4.push("sub"), void 0 !== d3 && m4.push("iss");
  for (const e6 of new Set(m4.reverse())) if (!(e6 in s4)) throw new JWTClaimValidationFailed(`missing required "${e6}" claim`, s4, e6, "missing");
  if (d3 && !(Array.isArray(d3) ? d3 : [d3]).includes(s4.iss)) throw new JWTClaimValidationFailed('unexpected "iss" claim value', s4, "iss", "check_failed");
  if (u2 && s4.sub !== u2) throw new JWTClaimValidationFailed('unexpected "sub" claim value', s4, "sub", "check_failed");
  if (h3 && (g4 = s4.aud, S3 = "string" == typeof h3 ? [h3] : h3, !("string" == typeof g4 ? S3.includes(g4) : Array.isArray(g4) && S3.some(Set.prototype.has.bind(new Set(g4)))))) throw new JWTClaimValidationFailed('unexpected "aud" claim value', s4, "aud", "check_failed");
  var g4, S3;
  let _3;
  switch (typeof r7.clockTolerance) {
    case "string":
      _3 = secs(r7.clockTolerance);
      break;
    case "number":
      _3 = r7.clockTolerance;
      break;
    case "undefined":
      _3 = 0;
      break;
    default:
      throw new TypeError("Invalid clockTolerance option type");
  }
  const { currentDate: E3 } = r7, R3 = epoch(E3 || /* @__PURE__ */ new Date());
  if ((void 0 !== s4.iat || f3) && "number" != typeof s4.iat) throw new JWTClaimValidationFailed('"iat" claim must be a number', s4, "iat", "invalid");
  if (void 0 !== s4.nbf) {
    if ("number" != typeof s4.nbf) throw new JWTClaimValidationFailed('"nbf" claim must be a number', s4, "nbf", "invalid");
    if (s4.nbf > R3 + _3) throw new JWTClaimValidationFailed('"nbf" claim timestamp check failed', s4, "nbf", "check_failed");
  }
  if (void 0 !== s4.exp) {
    if ("number" != typeof s4.exp) throw new JWTClaimValidationFailed('"exp" claim must be a number', s4, "exp", "invalid");
    if (s4.exp <= R3 - _3) throw new JWTExpired('"exp" claim timestamp check failed', s4, "exp", "check_failed");
  }
  if (f3) {
    const e6 = R3 - s4.iat;
    if (e6 - _3 > ("number" == typeof f3 ? f3 : secs(f3))) throw new JWTExpired('"iat" claim timestamp check failed (too far in the past)', s4, "iat", "check_failed");
    if (e6 < 0 - _3) throw new JWTClaimValidationFailed('"iat" claim timestamp check failed (it should be in the past)', s4, "iat", "check_failed");
  }
  return s4;
}
async function jwtVerify(e5, t4, r7) {
  const s4 = await (async function(e6, t5, r8) {
    if (e6 instanceof Uint8Array && (e6 = Vr2.decode(e6)), "string" != typeof e6) throw new JWSInvalid("Compact JWS must be a string or Uint8Array");
    const { 0: s5, 1: a8, 2: c3, length: d3 } = e6.split(".");
    if (3 !== d3) throw new JWSInvalid("Invalid Compact JWS");
    const u2 = await flattenedVerify({ payload: a8, protected: s5, signature: c3 }, t5, r8), h3 = { payload: u2.payload, protectedHeader: u2.protectedHeader };
    return "function" == typeof t5 ? { ...h3, key: u2.key } : h3;
  })(e5, t4, r7);
  if (s4.protectedHeader.crit?.includes("b64") && false === s4.protectedHeader.b64) throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
  const a7 = { payload: validateClaimsSet(s4.protectedHeader, s4.payload, r7), protectedHeader: s4.protectedHeader };
  return "function" == typeof t4 ? { ...a7, key: s4.key } : a7;
}
function isJWKLike(e5) {
  return isObject2(e5);
}
async function importWithAlgCache(e5, t4, r7) {
  const s4 = e5.get(t4) || e5.set(t4, {}).get(t4);
  if (void 0 === s4[r7]) {
    const e6 = await (async function(e7, t5) {
      if (!isObject2(e7)) throw new TypeError("JWK must be an object");
      let r8;
      switch (t5 ??= e7.alg, r8 ??= e7.ext, e7.kty) {
        case "oct":
          if ("string" != typeof e7.k || !e7.k) throw new TypeError('missing "k" (Key Value) Parameter value');
          return decode(e7.k);
        case "RSA":
          if ("oth" in e7 && void 0 !== e7.oth) throw new JOSENotSupported('RSA JWK "oth" (Other Primes Info) Parameter value is not supported');
          return jwkToKey({ ...e7, alg: t5, ext: r8 });
        case "AKP":
          if ("string" != typeof e7.alg || !e7.alg) throw new TypeError('missing "alg" (Algorithm) Parameter value');
          if (void 0 !== t5 && t5 !== e7.alg) throw new TypeError("JWK alg and alg option value mismatch");
          return jwkToKey({ ...e7, ext: r8 });
        case "EC":
        case "OKP":
          return jwkToKey({ ...e7, alg: t5, ext: r8 });
        default:
          throw new JOSENotSupported('Unsupported "kty" (Key Type) Parameter value');
      }
    })({ ...t4, ext: true }, r7);
    if (e6 instanceof Uint8Array || "public" !== e6.type) throw new JWKSInvalid("JSON Web Key Set members must be public keys");
    s4[r7] = e6;
  }
  return s4[r7];
}
function createLocalJWKSet(e5) {
  const t4 = new LocalJWKSet(e5), localJWKSet = /* @__PURE__ */ __name(async (e6, r7) => t4.getKey(e6, r7), "localJWKSet");
  return Object.defineProperties(localJWKSet, { jwks: { value: /* @__PURE__ */ __name(() => structuredClone(t4.jwks()), "value"), enumerable: false, configurable: false, writable: false } }), localJWKSet;
}
function createRemoteJWKSet(e5, t4) {
  const r7 = new RemoteJWKSet(e5, t4), remoteJWKSet = /* @__PURE__ */ __name(async (e6, t5) => r7.getKey(e6, t5), "remoteJWKSet");
  return Object.defineProperties(remoteJWKSet, { coolingDown: { get: /* @__PURE__ */ __name(() => r7.coolingDown(), "get"), enumerable: true, configurable: false }, fresh: { get: /* @__PURE__ */ __name(() => r7.fresh(), "get"), enumerable: true, configurable: false }, reload: { value: /* @__PURE__ */ __name(() => r7.reload(), "value"), enumerable: true, configurable: false, writable: false }, reloading: { get: /* @__PURE__ */ __name(() => r7.pendingFetch(), "get"), enumerable: true, configurable: false }, jwks: { value: /* @__PURE__ */ __name(() => r7.jwks(), "value"), enumerable: true, configurable: false, writable: false } }), remoteJWKSet;
}
function matchesHostPattern(e5, t4) {
  if (!t4) return false;
  if (t4.startsWith("*.")) {
    const r7 = t4.slice(1);
    return e5.endsWith(r7) && e5.length > r7.length;
  }
  return e5 === t4;
}
function parseHostList(e5) {
  return e5.split(",").map((e6) => e6.trim().toLowerCase()).filter(Boolean);
}
function normalizeHost(e5) {
  return e5.split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
}
function useNitroApp() {
  return io;
}
function defineRenderHandler(e5) {
  const t4 = useRuntimeConfig2();
  return ir2(async (r7) => {
    const s4 = useNitroApp(), a7 = { event: r7, render: e5, response: void 0 };
    if (await s4.hooks.callHook("render:before", a7), !a7.response) {
      if (r7.path === `${t4.app.baseURL}favicon.ico`) return setResponseHeader(r7, "Content-Type", "image/x-icon"), send2(r7, "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7");
      if (a7.response = await a7.render(r7), !a7.response) {
        const e6 = getResponseStatus(r7);
        return setResponseStatus(r7, 200 === e6 ? 500 : e6), send2(r7, "No response returned from render handler: " + r7.path);
      }
    }
    return await s4.hooks.callHook("render:response", a7.response, a7), a7.response.headers && setResponseHeaders(r7, a7.response.headers), (a7.response.statusCode || a7.response.statusMessage) && setResponseStatus(r7, a7.response.statusCode, a7.response.statusMessage), a7.response.body;
  });
}
var ReadStream2, WriteStream2, d2, Process2, u, h2, _getEnv, f2, m3, g3, S2, _2, E2, R2, C2, T2, x3, H2, j2, P2, I2, O2, W2, K3, M2, N2, J3, $2, U2, L2, D2, B2, z3, q3, F2, V2, Q3, Z3, G3, Y3, X2, ee3, te3, re3, oe3, ne3, se3, ae3, ie3, ce3, le3, de3, ue3, he3, pe3, fe3, ye3, me3, ge3, we3, be3, ve3, Se3, _e3, Ee3, Ae3, ke3, Re3, Ce3, Te3, xe3, He3, je3, Pe3, Ie3, Oe3, We3, Ke3, Me3, Ne3, Je3, $e3, Ue3, Le3, De3, Be3, ze3, qe3, Fe3, Ve3, Qe3, Ze3, Ge3, Ye3, Xe3, et3, tt3, rt3, ot3, nt3, st3, at3, it3, ct3, lt3, dt3, ut3, ht3, pt3, ft3, yt3, mt3, gt3, wt3, bt3, vt3, St3, _t3, Et3, At3, kt3, Rt3, Ct3, Tt3, xt3, Ht3, jt3, Pt3, It3, Ot3, Wt3, Kt3, Mt3, Nt3, Jt3, $t3, Ut3, Lt3, Dt3, Bt, zt3, i2, qt3, Ft3, Vt3, A2, y3, w2, Qt3, Zt3, H3Error, Gt3, Yt3, Xt3, er2, tr2, rr2, or2, nr2, sr2, ar2, H3Event, ir2, lazyEventHandler, cr2, lr2, dr2, Hookable, ur2, FetchError, hr2, pr2, fr2, yr2, mr2, gr2, wr2, br2, vr2, Sr2, _r2, memory, Er2, normalizeKey$1, Ar2, kr2, Rr2, Cr2, Tr2, xr2, k2, l2, Hr2, cachedEventHandler, jr2, Pr2, Ir2, Or2, Wr, Kr, Mr2, Nr2, Jr, $r2, getContext, Ur2, Lr2, Dr2, Br2, zr2, qr, Fr2, Vr2, unusable, isAlgorithm, withAlg, JOSEError, JWTClaimValidationFailed, JWTExpired, JOSEAlgNotAllowed, JOSENotSupported, JWSInvalid, JWTInvalid, JWKSInvalid, JWKSNoMatchingKey, JWKSMultipleMatchingKeys, JWKSTimeout, JWSSignatureVerificationFailed, isCryptoKey, isKeyObject, isKeyLike, isJWK, Qr, Zr, Gr, handleJWK, tag, jwkMatchesOp, epoch, Yr, Xr, normalizeTyp, JWTClaimsBuilder, FlattenedSign, CompactSign, SignJWT, LocalJWKSet, eo, to, ro, RemoteJWKSet, oo, no, so, _lazy_1siUfB, ao, io, co, lo, uo;
var init_nitro = __esm({
  ".output/server/chunks/nitro/nitro.mjs"() {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_process2();
    "global" in globalThis || (globalThis.global = globalThis);
    ReadStream2 = class {
      static {
        __name(this, "ReadStream");
      }
      fd;
      isRaw = false;
      isTTY = false;
      constructor(e5) {
        this.fd = e5;
      }
      setRawMode(e5) {
        return this.isRaw = e5, this;
      }
    };
    WriteStream2 = class {
      static {
        __name(this, "WriteStream");
      }
      fd;
      columns = 80;
      rows = 24;
      isTTY = false;
      constructor(e5) {
        this.fd = e5;
      }
      clearLine(e5, t4) {
        return t4 && t4(), false;
      }
      clearScreenDown(e5) {
        return e5 && e5(), false;
      }
      cursorTo(e5, t4, r7) {
        return r7 && "function" == typeof r7 && r7(), false;
      }
      moveCursor(e5, t4, r7) {
        return r7 && r7(), false;
      }
      getColorDepth(e5) {
        return 1;
      }
      hasColors(e5, t4) {
        return false;
      }
      getWindowSize() {
        return [this.columns, this.rows];
      }
      write(e5, t4, r7) {
        e5 instanceof Uint8Array && (e5 = new TextDecoder().decode(e5));
        try {
          console.log(e5);
        } catch {
        }
        return r7 && "function" == typeof r7 && r7(), false;
      }
    };
    __name(createNotImplementedError2, "createNotImplementedError");
    __name(notImplemented2, "notImplemented");
    d2 = "22.14.0";
    Process2 = class _Process extends r6 {
      static {
        __name(this, "Process");
      }
      env;
      hrtime;
      nextTick;
      constructor(e5) {
        super(), this.env = e5.env, this.hrtime = e5.hrtime, this.nextTick = e5.nextTick;
        for (const e6 of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(r6.prototype)]) {
          const t4 = this[e6];
          "function" == typeof t4 && (this[e6] = t4.bind(this));
        }
      }
      emitWarning(e5, t4, r7) {
        console.warn(`${r7 ? `[${r7}] ` : ""}${t4 ? `${t4}: ` : ""}${e5}`);
      }
      emit(...e5) {
        return super.emit(...e5);
      }
      listeners(e5) {
        return super.listeners(e5);
      }
      #e;
      #t;
      #r;
      get stdin() {
        return this.#e ??= new ReadStream2(0);
      }
      get stdout() {
        return this.#t ??= new WriteStream2(1);
      }
      get stderr() {
        return this.#r ??= new WriteStream2(2);
      }
      #o = "/";
      chdir(e5) {
        this.#o = e5;
      }
      cwd() {
        return this.#o;
      }
      arch = "";
      platform = "";
      argv = [];
      argv0 = "";
      execArgv = [];
      execPath = "";
      title = "";
      pid = 200;
      ppid = 100;
      get version() {
        return `v${d2}`;
      }
      get versions() {
        return { node: d2 };
      }
      get allowedNodeEnvironmentFlags() {
        return /* @__PURE__ */ new Set();
      }
      get sourceMapsEnabled() {
        return false;
      }
      get debugPort() {
        return 0;
      }
      get throwDeprecation() {
        return false;
      }
      get traceDeprecation() {
        return false;
      }
      get features() {
        return {};
      }
      get release() {
        return {};
      }
      get connected() {
        return false;
      }
      get config() {
        return {};
      }
      get moduleLoadList() {
        return [];
      }
      constrainedMemory() {
        return 0;
      }
      availableMemory() {
        return 0;
      }
      uptime() {
        return 0;
      }
      resourceUsage() {
        return {};
      }
      ref() {
      }
      unref() {
      }
      umask() {
        throw createNotImplementedError2("process.umask");
      }
      getBuiltinModule() {
      }
      getActiveResourcesInfo() {
        throw createNotImplementedError2("process.getActiveResourcesInfo");
      }
      exit() {
        throw createNotImplementedError2("process.exit");
      }
      reallyExit() {
        throw createNotImplementedError2("process.reallyExit");
      }
      kill() {
        throw createNotImplementedError2("process.kill");
      }
      abort() {
        throw createNotImplementedError2("process.abort");
      }
      dlopen() {
        throw createNotImplementedError2("process.dlopen");
      }
      setSourceMapsEnabled() {
        throw createNotImplementedError2("process.setSourceMapsEnabled");
      }
      loadEnvFile() {
        throw createNotImplementedError2("process.loadEnvFile");
      }
      disconnect() {
        throw createNotImplementedError2("process.disconnect");
      }
      cpuUsage() {
        throw createNotImplementedError2("process.cpuUsage");
      }
      setUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError2("process.setUncaughtExceptionCaptureCallback");
      }
      hasUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError2("process.hasUncaughtExceptionCaptureCallback");
      }
      initgroups() {
        throw createNotImplementedError2("process.initgroups");
      }
      openStdin() {
        throw createNotImplementedError2("process.openStdin");
      }
      assert() {
        throw createNotImplementedError2("process.assert");
      }
      binding() {
        throw createNotImplementedError2("process.binding");
      }
      permission = { has: notImplemented2("process.permission.has") };
      report = { directory: "", filename: "", signal: "SIGUSR2", compact: false, reportOnFatalError: false, reportOnSignal: false, reportOnUncaughtException: false, getReport: notImplemented2("process.report.getReport"), writeReport: notImplemented2("process.report.writeReport") };
      finalization = { register: notImplemented2("process.finalization.register"), unregister: notImplemented2("process.finalization.unregister"), registerBeforeExit: notImplemented2("process.finalization.registerBeforeExit") };
      memoryUsage = Object.assign(() => ({ arrayBuffers: 0, rss: 0, external: 0, heapTotal: 0, heapUsed: 0 }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
      mainModule = void 0;
      domain = void 0;
      send = void 0;
      exitCode = void 0;
      channel = void 0;
      getegid = void 0;
      geteuid = void 0;
      getgid = void 0;
      getgroups = void 0;
      getuid = void 0;
      setegid = void 0;
      seteuid = void 0;
      setgid = void 0;
      setgroups = void 0;
      setuid = void 0;
      _events = void 0;
      _eventsCount = void 0;
      _exiting = void 0;
      _maxListeners = void 0;
      _debugEnd = void 0;
      _debugProcess = void 0;
      _fatalException = void 0;
      _getActiveHandles = void 0;
      _getActiveRequests = void 0;
      _kill = void 0;
      _preload_modules = void 0;
      _rawDebug = void 0;
      _startProfilerIdleNotifier = void 0;
      _stopProfilerIdleNotifier = void 0;
      _tickCallback = void 0;
      _disconnect = void 0;
      _handleQueue = void 0;
      _pendingMessage = void 0;
      _channel = void 0;
      _send = void 0;
      _linkedBinding = void 0;
    };
    u = /* @__PURE__ */ Object.create(null);
    h2 = globalThis.process;
    _getEnv = /* @__PURE__ */ __name((e5) => globalThis.__env__ || h2?.env || (e5 ? u : globalThis), "_getEnv");
    f2 = new Proxy(u, { get: /* @__PURE__ */ __name((e5, t4) => _getEnv()[t4] ?? u[t4], "get"), has: /* @__PURE__ */ __name((e5, t4) => t4 in _getEnv() || t4 in u, "has"), set: /* @__PURE__ */ __name((e5, t4, r7) => (_getEnv(true)[t4] = r7, true), "set"), deleteProperty: /* @__PURE__ */ __name((e5, t4) => (delete _getEnv(true)[t4], true), "deleteProperty"), ownKeys() {
      const e5 = _getEnv();
      return Object.keys(e5);
    }, getOwnPropertyDescriptor(e5, t4) {
      const r7 = _getEnv();
      if (t4 in r7) return { value: r7[t4], writable: true, enumerable: true, configurable: true };
    } });
    m3 = Object.assign(function(e5) {
      const t4 = Date.now(), r7 = Math.trunc(t4 / 1e3), s4 = t4 % 1e3 * 1e6;
      if (e5) {
        let t5 = r7 - e5[0], a7 = s4 - e5[0];
        return a7 < 0 && (t5 -= 1, a7 = 1e9 + a7), [t5, a7];
      }
      return [r7, s4];
    }, { bigint: /* @__PURE__ */ __name(function() {
      return BigInt(1e6 * Date.now());
    }, "bigint") });
    globalThis.__env__ = t3;
    g3 = new Process2({ env: f2, hrtime: m3, nextTick: process_default.nextTick });
    for (const t4 of ["exit", "getBuiltinModule", "platform"]) t4 in process_default && (g3[t4] = process_default[t4]);
    process_default.features && Object.defineProperty(g3, "features", { get: /* @__PURE__ */ __name(() => process_default.features, "get") });
    ({ abort: S2, addListener: _2, allowedNodeEnvironmentFlags: E2, hasUncaughtExceptionCaptureCallback: R2, setUncaughtExceptionCaptureCallback: C2, loadEnvFile: T2, sourceMapsEnabled: x3, arch: H2, argv: j2, argv0: P2, chdir: I2, config: O2, connected: W2, constrainedMemory: K3, availableMemory: M2, cpuUsage: N2, cwd: J3, debugPort: $2, dlopen: U2, disconnect: L2, emit: D2, emitWarning: B2, env: z3, eventNames: q3, execArgv: F2, execPath: V2, exit: Q3, finalization: Z3, features: G3, getBuiltinModule: Y3, getActiveResourcesInfo: X2, getMaxListeners: ee3, hrtime: te3, kill: re3, listeners: oe3, listenerCount: ne3, memoryUsage: se3, nextTick: ae3, on: ie3, off: ce3, once: le3, pid: de3, platform: ue3, ppid: he3, prependListener: pe3, prependOnceListener: fe3, rawListeners: ye3, release: me3, removeAllListeners: ge3, removeListener: we3, report: be3, resourceUsage: ve3, setMaxListeners: Se3, setSourceMapsEnabled: _e3, stderr: Ee3, stdin: Ae3, stdout: ke3, title: Re3, umask: Ce3, uptime: Te3, version: xe3, versions: He3, domain: je3, initgroups: Pe3, moduleLoadList: Ie3, reallyExit: Oe3, openStdin: We3, assert: Ke3, binding: Me3, send: Ne3, exitCode: Je3, channel: $e3, getegid: Ue3, geteuid: Le3, getgid: De3, getgroups: Be3, getuid: ze3, setegid: qe3, seteuid: Fe3, setgid: Ve3, setgroups: Qe3, setuid: Ze3, permission: Ge3, mainModule: Ye3, _events: Xe3, _eventsCount: et3, _exiting: tt3, _maxListeners: rt3, _debugEnd: ot3, _debugProcess: nt3, _fatalException: st3, _getActiveHandles: at3, _getActiveRequests: it3, _kill: ct3, _preload_modules: lt3, _rawDebug: dt3, _startProfilerIdleNotifier: ut3, _stopProfilerIdleNotifier: ht3, _tickCallback: pt3, _disconnect: ft3, _handleQueue: yt3, _pendingMessage: mt3, _channel: gt3, _send: wt3, _linkedBinding: bt3 } = g3);
    vt3 = globalThis.process;
    globalThis.process = vt3 ? new Proxy(vt3, { get: /* @__PURE__ */ __name((e5, t4, r7) => Reflect.has(e5, t4) ? Reflect.get(e5, t4, r7) : Reflect.get(g3, t4, r7), "get") }) : g3, globalThis.Buffer || (globalThis.Buffer = s3), globalThis.setImmediate || (globalThis.setImmediate = a6), globalThis.clearImmediate || (globalThis.clearImmediate = c2);
    St3 = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
    _t3 = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
    Et3 = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
    __name(jsonParseTransform, "jsonParseTransform");
    __name(destr, "destr");
    At3 = /#/g;
    kt3 = /&/g;
    Rt3 = /\//g;
    Ct3 = /=/g;
    Tt3 = /\+/g;
    xt3 = /%5e/gi;
    Ht3 = /%60/gi;
    jt3 = /%7c/gi;
    Pt3 = /%20/gi;
    __name(encodeQueryValue, "encodeQueryValue");
    __name(encodeQueryKey, "encodeQueryKey");
    __name(decode$2, "decode$2");
    __name(decodeQueryKey, "decodeQueryKey");
    __name(decodeQueryValue, "decodeQueryValue");
    __name(parseQuery, "parseQuery");
    __name(stringifyQuery, "stringifyQuery");
    It3 = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
    Ot3 = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
    Wt3 = /^([/\\]\s*){2,}[^/\\]/;
    Kt3 = /^[\s\0]*(blob|data|javascript|vbscript):$/i;
    Mt3 = /\/$|\/\?|\/#/;
    Nt3 = /^\.?\//;
    __name(hasProtocol, "hasProtocol");
    __name(isScriptProtocol, "isScriptProtocol");
    __name(hasTrailingSlash, "hasTrailingSlash");
    __name(withoutTrailingSlash, "withoutTrailingSlash");
    __name(withTrailingSlash, "withTrailingSlash");
    __name(withLeadingSlash, "withLeadingSlash");
    __name(withoutBase, "withoutBase");
    __name(withQuery, "withQuery");
    __name(getQuery$1, "getQuery$1");
    __name(isEmptyURL, "isEmptyURL");
    __name(joinURL, "joinURL");
    __name(joinRelativeURL, "joinRelativeURL");
    __name(isEqual, "isEqual");
    Jt3 = /* @__PURE__ */ Symbol.for("ufo:protocolRelative");
    __name(parseURL, "parseURL");
    __name(parsePath, "parsePath");
    __name(stringifyParsedURL, "stringifyParsedURL");
    __name(decode$1, "decode$1");
    __name(tryDecode, "tryDecode");
    $t3 = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
    __name(serialize$2, "serialize$2");
    __name(parseSetCookie, "parseSetCookie");
    Ut3 = 0;
    Lt3 = 1;
    Dt3 = 2;
    __name(createRouter$1, "createRouter$1");
    __name(insert, "insert");
    __name(createRadixNode, "createRadixNode");
    __name(getNodeType, "getNodeType");
    __name(toRouteMatcher, "toRouteMatcher");
    __name(_matchRoutes, "_matchRoutes");
    __name(_sortRoutesMap, "_sortRoutesMap");
    __name(_routerNodeToTable, "_routerNodeToTable");
    __name(isPlainObject2, "isPlainObject");
    __name(_defu, "_defu");
    __name(createDefu, "createDefu");
    Bt = createDefu();
    zt3 = createDefu((e5, t4, r7) => {
      if (void 0 !== e5[t4] && "function" == typeof r7) return e5[t4] = r7(e5[t4]), true;
    });
    __name(o3, "o");
    i2 = class _i extends r6 {
      static {
        __name(this, "i");
      }
      __unenv__ = {};
      readableEncoding = null;
      readableEnded = true;
      readableFlowing = false;
      readableHighWaterMark = 0;
      readableLength = 0;
      readableObjectMode = false;
      readableAborted = false;
      readableDidRead = false;
      closed = false;
      errored = null;
      readable = false;
      destroyed = false;
      static from(e5, t4) {
        return new _i(t4);
      }
      constructor(e5) {
        super();
      }
      _read(e5) {
      }
      read(e5) {
      }
      setEncoding(e5) {
        return this;
      }
      pause() {
        return this;
      }
      resume() {
        return this;
      }
      isPaused() {
        return true;
      }
      unpipe(e5) {
        return this;
      }
      unshift(e5, t4) {
      }
      wrap(e5) {
        return this;
      }
      push(e5, t4) {
        return false;
      }
      _destroy(e5, t4) {
        this.removeAllListeners();
      }
      destroy(e5) {
        return this.destroyed = true, this._destroy(e5), this;
      }
      pipe(e5, t4) {
        return {};
      }
      compose(e5, t4) {
        throw new Error("Method not implemented.");
      }
      [Symbol.asyncDispose]() {
        return this.destroy(), Promise.resolve();
      }
      async *[Symbol.asyncIterator]() {
        throw o3("Readable.asyncIterator");
      }
      iterator(e5) {
        throw o3("Readable.iterator");
      }
      map(e5, t4) {
        throw o3("Readable.map");
      }
      filter(e5, t4) {
        throw o3("Readable.filter");
      }
      forEach(e5, t4) {
        throw o3("Readable.forEach");
      }
      reduce(e5, t4, r7) {
        throw o3("Readable.reduce");
      }
      find(e5, t4) {
        throw o3("Readable.find");
      }
      findIndex(e5, t4) {
        throw o3("Readable.findIndex");
      }
      some(e5, t4) {
        throw o3("Readable.some");
      }
      toArray(e5) {
        throw o3("Readable.toArray");
      }
      every(e5, t4) {
        throw o3("Readable.every");
      }
      flatMap(e5, t4) {
        throw o3("Readable.flatMap");
      }
      drop(e5, t4) {
        throw o3("Readable.drop");
      }
      take(e5, t4) {
        throw o3("Readable.take");
      }
      asIndexedPairs(e5) {
        throw o3("Readable.asIndexedPairs");
      }
    };
    qt3 = class extends r6 {
      static {
        __name(this, "qt");
      }
      __unenv__ = {};
      writable = true;
      writableEnded = false;
      writableFinished = false;
      writableHighWaterMark = 0;
      writableLength = 0;
      writableObjectMode = false;
      writableCorked = 0;
      closed = false;
      errored = null;
      writableNeedDrain = false;
      writableAborted = false;
      destroyed = false;
      _data;
      _encoding = "utf8";
      constructor(e5) {
        super();
      }
      pipe(e5, t4) {
        return {};
      }
      _write(e5, t4, r7) {
        if (this.writableEnded) r7 && r7();
        else {
          if (void 0 === this._data) this._data = e5;
          else {
            const r8 = "string" == typeof this._data ? s3.from(this._data, this._encoding || t4 || "utf8") : this._data, a7 = "string" == typeof e5 ? s3.from(e5, t4 || this._encoding || "utf8") : e5;
            this._data = s3.concat([r8, a7]);
          }
          this._encoding = t4, r7 && r7();
        }
      }
      _writev(e5, t4) {
      }
      _destroy(e5, t4) {
      }
      _final(e5) {
      }
      write(e5, t4, r7) {
        const s4 = "string" == typeof t4 ? this._encoding : "utf8", a7 = "function" == typeof t4 ? t4 : "function" == typeof r7 ? r7 : void 0;
        return this._write(e5, s4, a7), true;
      }
      setDefaultEncoding(e5) {
        return this;
      }
      end(e5, t4, r7) {
        const s4 = "function" == typeof e5 ? e5 : "function" == typeof t4 ? t4 : "function" == typeof r7 ? r7 : void 0;
        if (this.writableEnded) return s4 && s4(), this;
        const a7 = e5 === s4 ? void 0 : e5;
        if (a7) {
          const e6 = t4 === s4 ? void 0 : t4;
          this.write(a7, e6, s4);
        }
        return this.writableEnded = true, this.writableFinished = true, this.emit("close"), this.emit("finish"), this;
      }
      cork() {
      }
      uncork() {
      }
      destroy(e5) {
        return this.destroyed = true, delete this._data, this.removeAllListeners(), this;
      }
      compose(e5, t4) {
        throw new Error("Method not implemented.");
      }
      [Symbol.asyncDispose]() {
        return Promise.resolve();
      }
    };
    Ft3 = class {
      static {
        __name(this, "Ft");
      }
      allowHalfOpen = true;
      _destroy;
      constructor(e5 = new i2(), t4 = new qt3()) {
        Object.assign(this, e5), Object.assign(this, t4), this._destroy = /* @__PURE__ */ (function(...e6) {
          return function(...t5) {
            for (const r7 of e6) r7(...t5);
          };
        })(e5._destroy, t4._destroy);
      }
    };
    Vt3 = (Object.assign(Ft3.prototype, i2.prototype), Object.assign(Ft3.prototype, qt3.prototype), Ft3);
    A2 = class extends Vt3 {
      static {
        __name(this, "A");
      }
      __unenv__ = {};
      bufferSize = 0;
      bytesRead = 0;
      bytesWritten = 0;
      connecting = false;
      destroyed = false;
      pending = false;
      localAddress = "";
      localPort = 0;
      remoteAddress = "";
      remoteFamily = "";
      remotePort = 0;
      autoSelectFamilyAttemptedAddresses = [];
      readyState = "readOnly";
      constructor(e5) {
        super();
      }
      write(e5, t4, r7) {
        return false;
      }
      connect(e5, t4, r7) {
        return this;
      }
      end(e5, t4, r7) {
        return this;
      }
      setEncoding(e5) {
        return this;
      }
      pause() {
        return this;
      }
      resume() {
        return this;
      }
      setTimeout(e5, t4) {
        return this;
      }
      setNoDelay(e5) {
        return this;
      }
      setKeepAlive(e5, t4) {
        return this;
      }
      address() {
        return {};
      }
      unref() {
        return this;
      }
      ref() {
        return this;
      }
      destroySoon() {
        this.destroy();
      }
      resetAndDestroy() {
        const e5 = new Error("ERR_SOCKET_CLOSED");
        return e5.code = "ERR_SOCKET_CLOSED", this.destroy(e5), this;
      }
    };
    y3 = class extends i2 {
      static {
        __name(this, "y");
      }
      aborted = false;
      httpVersion = "1.1";
      httpVersionMajor = 1;
      httpVersionMinor = 1;
      complete = true;
      connection;
      socket;
      headers = {};
      trailers = {};
      method = "GET";
      url = "/";
      statusCode = 200;
      statusMessage = "";
      closed = false;
      errored = null;
      readable = false;
      constructor(e5) {
        super(), this.socket = this.connection = e5 || new A2();
      }
      get rawHeaders() {
        const e5 = this.headers, t4 = [];
        for (const r7 in e5) if (Array.isArray(e5[r7])) for (const s4 of e5[r7]) t4.push(r7, s4);
        else t4.push(r7, e5[r7]);
        return t4;
      }
      get rawTrailers() {
        return [];
      }
      setTimeout(e5, t4) {
        return this;
      }
      get headersDistinct() {
        return p3(this.headers);
      }
      get trailersDistinct() {
        return p3(this.trailers);
      }
    };
    __name(p3, "p");
    w2 = class extends qt3 {
      static {
        __name(this, "w");
      }
      statusCode = 200;
      statusMessage = "";
      upgrading = false;
      chunkedEncoding = false;
      shouldKeepAlive = false;
      useChunkedEncodingByDefault = false;
      sendDate = false;
      finished = false;
      headersSent = false;
      strictContentLength = false;
      connection = null;
      socket = null;
      req;
      _headers = {};
      constructor(e5) {
        super(), this.req = e5;
      }
      assignSocket(e5) {
        e5._httpMessage = this, this.socket = e5, this.connection = e5, this.emit("socket", e5), this._flush();
      }
      _flush() {
        this.flushHeaders();
      }
      detachSocket(e5) {
      }
      writeContinue(e5) {
      }
      writeHead(e5, t4, r7) {
        e5 && (this.statusCode = e5), "string" == typeof t4 && (this.statusMessage = t4, t4 = void 0);
        const s4 = r7 || t4;
        if (s4 && !Array.isArray(s4)) for (const e6 in s4) this.setHeader(e6, s4[e6]);
        return this.headersSent = true, this;
      }
      writeProcessing() {
      }
      setTimeout(e5, t4) {
        return this;
      }
      appendHeader(e5, t4) {
        e5 = e5.toLowerCase();
        const r7 = this._headers[e5], s4 = [...Array.isArray(r7) ? r7 : [r7], ...Array.isArray(t4) ? t4 : [t4]].filter(Boolean);
        return this._headers[e5] = s4.length > 1 ? s4 : s4[0], this;
      }
      setHeader(e5, t4) {
        return this._headers[e5.toLowerCase()] = t4, this;
      }
      setHeaders(e5) {
        for (const [t4, r7] of Object.entries(e5)) this.setHeader(t4, r7);
        return this;
      }
      getHeader(e5) {
        return this._headers[e5.toLowerCase()];
      }
      getHeaders() {
        return this._headers;
      }
      getHeaderNames() {
        return Object.keys(this._headers);
      }
      hasHeader(e5) {
        return e5.toLowerCase() in this._headers;
      }
      removeHeader(e5) {
        delete this._headers[e5.toLowerCase()];
      }
      addTrailers(e5) {
      }
      flushHeaders() {
      }
      writeEarlyHints(e5, t4) {
        "function" == typeof t4 && t4();
      }
    };
    Qt3 = (() => {
      const n = /* @__PURE__ */ __name(function() {
      }, "n");
      return n.prototype = /* @__PURE__ */ Object.create(null), n;
    })();
    __name(v2, "v");
    Zt3 = /* @__PURE__ */ new Set([101, 204, 205, 304]);
    __name(b3, "b");
    __name(hasProp2, "hasProp");
    H3Error = class extends Error {
      static {
        __name(this, "H3Error");
      }
      static __h3_error__ = true;
      statusCode = 500;
      fatal = false;
      unhandled = false;
      statusMessage;
      data;
      cause;
      constructor(e5, t4 = {}) {
        super(e5, t4), t4.cause && !this.cause && (this.cause = t4.cause);
      }
      toJSON() {
        const e5 = { message: this.message, statusCode: sanitizeStatusCode(this.statusCode, 500) };
        return this.statusMessage && (e5.statusMessage = sanitizeStatusMessage(this.statusMessage)), void 0 !== this.data && (e5.data = this.data), e5;
      }
    };
    __name(createError, "createError");
    __name(isError, "isError");
    __name(getQuery, "getQuery");
    __name(getRequestHeaders, "getRequestHeaders");
    __name(getRequestHeader, "getRequestHeader");
    Gt3 = getRequestHeader;
    __name(getRequestURL, "getRequestURL");
    Yt3 = /* @__PURE__ */ Symbol.for("h3RawBody");
    Xt3 = /* @__PURE__ */ Symbol.for("h3ParsedBody");
    er2 = ["PATCH", "POST", "PUT", "DELETE"];
    __name(readRawBody, "readRawBody");
    __name(readBody, "readBody");
    __name(_parseJSON, "_parseJSON");
    __name(handleCacheHeaders, "handleCacheHeaders");
    tr2 = { html: "text/html", json: "application/json" };
    rr2 = /[^\u0009\u0020-\u007E]/g;
    __name(sanitizeStatusMessage, "sanitizeStatusMessage");
    __name(sanitizeStatusCode, "sanitizeStatusCode");
    __name(getDistinctCookieKey, "getDistinctCookieKey");
    __name(parseCookies, "parseCookies");
    __name(getCookie, "getCookie");
    __name(setCookie, "setCookie");
    __name(deleteCookie, "deleteCookie");
    __name(splitCookiesString, "splitCookiesString");
    or2 = void 0 === a6 ? (e5) => e5() : a6;
    __name(send2, "send");
    __name(setResponseStatus, "setResponseStatus");
    __name(getResponseStatus, "getResponseStatus");
    __name(getResponseStatusText, "getResponseStatusText");
    __name(sendRedirect, "sendRedirect");
    __name(setResponseHeaders, "setResponseHeaders");
    nr2 = setResponseHeaders;
    __name(setResponseHeader, "setResponseHeader");
    __name(sendStream, "sendStream");
    __name(sendWebResponse, "sendWebResponse");
    sr2 = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
    ar2 = /* @__PURE__ */ new Set(["transfer-encoding", "accept-encoding", "connection", "keep-alive", "upgrade", "expect", "host", "accept"]);
    __name(proxyRequest, "proxyRequest");
    __name(getProxyRequestHeaders, "getProxyRequestHeaders");
    __name(fetchWithEvent, "fetchWithEvent");
    __name(_getFetch, "_getFetch");
    __name(rewriteCookieProperty, "rewriteCookieProperty");
    H3Event = class {
      static {
        __name(this, "H3Event");
      }
      __is_event__ = true;
      node;
      web;
      context = {};
      _method;
      _path;
      _headers;
      _requestBody;
      _handled = false;
      _onBeforeResponseCalled;
      _onAfterResponseCalled;
      constructor(e5, t4) {
        this.node = { req: e5, res: t4 };
      }
      get method() {
        return this._method || (this._method = (this.node.req.method || "GET").toUpperCase()), this._method;
      }
      get path() {
        return this._path || this.node.req.url || "/";
      }
      get headers() {
        return this._headers || (this._headers = (function(e5) {
          const t4 = new Headers();
          for (const [r7, s4] of Object.entries(e5)) if (Array.isArray(s4)) for (const e6 of s4) t4.append(r7, e6);
          else s4 && t4.set(r7, s4);
          return t4;
        })(this.node.req.headers)), this._headers;
      }
      get handled() {
        return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
      }
      respondWith(e5) {
        return Promise.resolve(e5).then((e6) => sendWebResponse(this, e6));
      }
      toString() {
        return `[${this.method}] ${this.path}`;
      }
      toJSON() {
        return this.toString();
      }
      get req() {
        return this.node.req;
      }
      get res() {
        return this.node.res;
      }
    };
    __name(isEvent, "isEvent");
    __name(createEvent, "createEvent");
    __name(defineEventHandler, "defineEventHandler");
    __name(_normalizeArray, "_normalizeArray");
    ir2 = defineEventHandler;
    __name(isEventHandler, "isEventHandler");
    __name(toEventHandler, "toEventHandler");
    lazyEventHandler = /* @__PURE__ */ __name(function(e5) {
      let t4, r7;
      const resolveHandler = /* @__PURE__ */ __name(() => r7 ? Promise.resolve(r7) : (t4 || (t4 = Promise.resolve(e5()).then((e6) => {
        const t5 = e6.default || e6;
        if ("function" != typeof t5) throw new TypeError("Invalid lazy handler result. It should be a function:", t5);
        return r7 = { handler: toEventHandler(e6.default || e6) }, r7;
      })), t4), "resolveHandler"), s4 = ir2((e6) => r7 ? r7.handler(e6) : resolveHandler().then((t5) => t5.handler(e6)));
      return s4.__resolve__ = resolveHandler, s4;
    }, "lazyEventHandler");
    __name(createApp2, "createApp");
    __name(use, "use");
    __name(normalizeLayer, "normalizeLayer");
    __name(handleHandlerResponse, "handleHandlerResponse");
    cr2 = ["connect", "delete", "get", "head", "options", "post", "put", "trace", "patch"];
    __name(toNodeListener, "toNodeListener");
    __name(flatHooks2, "flatHooks");
    lr2 = { run: /* @__PURE__ */ __name((e5) => e5(), "run") };
    dr2 = void 0 !== console.createTask ? console.createTask : () => lr2;
    __name(serialTaskCaller2, "serialTaskCaller");
    __name(parallelTaskCaller2, "parallelTaskCaller");
    __name(callEachWith2, "callEachWith");
    Hookable = class {
      static {
        __name(this, "Hookable");
      }
      constructor() {
        this._hooks = {}, this._before = void 0, this._after = void 0, this._deprecatedMessages = void 0, this._deprecatedHooks = {}, this.hook = this.hook.bind(this), this.callHook = this.callHook.bind(this), this.callHookWith = this.callHookWith.bind(this);
      }
      hook(e5, t4, r7 = {}) {
        if (!e5 || "function" != typeof t4) return () => {
        };
        const s4 = e5;
        let a7;
        for (; this._deprecatedHooks[e5]; ) a7 = this._deprecatedHooks[e5], e5 = a7.to;
        if (a7 && !r7.allowDeprecated) {
          let e6 = a7.message;
          e6 || (e6 = `${s4} hook has been deprecated` + (a7.to ? `, please use ${a7.to}` : "")), this._deprecatedMessages || (this._deprecatedMessages = /* @__PURE__ */ new Set()), this._deprecatedMessages.has(e6) || (console.warn(e6), this._deprecatedMessages.add(e6));
        }
        if (!t4.name) try {
          Object.defineProperty(t4, "name", { get: /* @__PURE__ */ __name(() => "_" + e5.replace(/\W+/g, "_") + "_hook_cb", "get"), configurable: true });
        } catch {
        }
        return this._hooks[e5] = this._hooks[e5] || [], this._hooks[e5].push(t4), () => {
          t4 && (this.removeHook(e5, t4), t4 = void 0);
        };
      }
      hookOnce(e5, t4) {
        let r7, _function = /* @__PURE__ */ __name((...e6) => ("function" == typeof r7 && r7(), r7 = void 0, _function = void 0, t4(...e6)), "_function");
        return r7 = this.hook(e5, _function), r7;
      }
      removeHook(e5, t4) {
        if (this._hooks[e5]) {
          const r7 = this._hooks[e5].indexOf(t4);
          -1 !== r7 && this._hooks[e5].splice(r7, 1), 0 === this._hooks[e5].length && delete this._hooks[e5];
        }
      }
      deprecateHook(e5, t4) {
        this._deprecatedHooks[e5] = "string" == typeof t4 ? { to: t4 } : t4;
        const r7 = this._hooks[e5] || [];
        delete this._hooks[e5];
        for (const t5 of r7) this.hook(e5, t5);
      }
      deprecateHooks(e5) {
        Object.assign(this._deprecatedHooks, e5);
        for (const t4 in e5) this.deprecateHook(t4, e5[t4]);
      }
      addHooks(e5) {
        const t4 = flatHooks2(e5), r7 = Object.keys(t4).map((e6) => this.hook(e6, t4[e6]));
        return () => {
          for (const e6 of r7.splice(0, r7.length)) e6();
        };
      }
      removeHooks(e5) {
        const t4 = flatHooks2(e5);
        for (const e6 in t4) this.removeHook(e6, t4[e6]);
      }
      removeAllHooks() {
        for (const e5 in this._hooks) delete this._hooks[e5];
      }
      callHook(e5, ...t4) {
        return t4.unshift(e5), this.callHookWith(serialTaskCaller2, e5, ...t4);
      }
      callHookParallel(e5, ...t4) {
        return t4.unshift(e5), this.callHookWith(parallelTaskCaller2, e5, ...t4);
      }
      callHookWith(e5, t4, ...r7) {
        const s4 = this._before || this._after ? { name: t4, args: r7, context: {} } : void 0;
        this._before && callEachWith2(this._before, s4);
        const a7 = e5(t4 in this._hooks ? [...this._hooks[t4]] : [], r7);
        return a7 instanceof Promise ? a7.finally(() => {
          this._after && s4 && callEachWith2(this._after, s4);
        }) : (this._after && s4 && callEachWith2(this._after, s4), a7);
      }
      beforeEach(e5) {
        return this._before = this._before || [], this._before.push(e5), () => {
          if (void 0 !== this._before) {
            const t4 = this._before.indexOf(e5);
            -1 !== t4 && this._before.splice(t4, 1);
          }
        };
      }
      afterEach(e5) {
        return this._after = this._after || [], this._after.push(e5), () => {
          if (void 0 !== this._after) {
            const t4 = this._after.indexOf(e5);
            -1 !== t4 && this._after.splice(t4, 1);
          }
        };
      }
    };
    __name(createHooks, "createHooks");
    ur2 = globalThis;
    FetchError = class extends Error {
      static {
        __name(this, "FetchError");
      }
      constructor(e5, t4) {
        super(e5, t4), this.name = "FetchError", t4?.cause && !this.cause && (this.cause = t4.cause);
      }
    };
    hr2 = new Set(Object.freeze(["PATCH", "POST", "PUT", "DELETE"]));
    __name(isPayloadMethod, "isPayloadMethod");
    pr2 = /* @__PURE__ */ new Set(["image/svg", "application/xml", "application/xhtml", "application/html"]);
    fr2 = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
    __name(resolveFetchOptions, "resolveFetchOptions");
    __name(callHooks2, "callHooks");
    yr2 = /* @__PURE__ */ new Set([408, 409, 425, 429, 500, 502, 503, 504]);
    mr2 = /* @__PURE__ */ new Set([101, 204, 205, 304]);
    __name(createFetch, "createFetch");
    gr2 = (function() {
      if ("undefined" != typeof globalThis) return globalThis;
      if ("undefined" != typeof self) return self;
      if (void 0 !== ur2) return ur2;
      throw new Error("unable to locate global object");
    })();
    wr2 = gr2.fetch ? (...e5) => gr2.fetch(...e5) : () => Promise.reject(new Error("[ofetch] global.fetch is not supported!"));
    br2 = gr2.Headers;
    vr2 = gr2.AbortController;
    __name(asyncCall, "asyncCall");
    __name(stringify2, "stringify");
    createFetch({ fetch: wr2, Headers: br2, AbortController: vr2 });
    Sr2 = "base64:";
    __name(serializeRaw, "serializeRaw");
    __name(deserializeRaw, "deserializeRaw");
    _r2 = ["has", "hasItem", "get", "getItem", "getItemRaw", "set", "setItem", "setItemRaw", "del", "remove", "removeItem", "getMeta", "setMeta", "removeMeta", "getKeys", "clear", "mount", "unmount"];
    __name(normalizeKey$2, "normalizeKey$2");
    __name(joinKeys, "joinKeys");
    __name(normalizeBaseKey, "normalizeBaseKey");
    memory = /* @__PURE__ */ __name(() => {
      const e5 = /* @__PURE__ */ new Map();
      return { name: "memory", getInstance: /* @__PURE__ */ __name(() => e5, "getInstance"), hasItem: /* @__PURE__ */ __name((t4) => e5.has(t4), "hasItem"), getItem: /* @__PURE__ */ __name((t4) => e5.get(t4) ?? null, "getItem"), getItemRaw: /* @__PURE__ */ __name((t4) => e5.get(t4) ?? null, "getItemRaw"), setItem(t4, r7) {
        e5.set(t4, r7);
      }, setItemRaw(t4, r7) {
        e5.set(t4, r7);
      }, removeItem(t4) {
        e5.delete(t4);
      }, getKeys: /* @__PURE__ */ __name(() => [...e5.keys()], "getKeys"), clear() {
        e5.clear();
      }, dispose() {
        e5.clear();
      } };
    }, "memory");
    __name(watch2, "watch");
    __name(dispose, "dispose");
    Er2 = {};
    normalizeKey$1 = /* @__PURE__ */ __name(function(e5) {
      return e5 && e5.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
    }, "normalizeKey$1");
    Ar2 = { getKeys: /* @__PURE__ */ __name(() => Promise.resolve(Object.keys(Er2)), "getKeys"), hasItem: /* @__PURE__ */ __name((e5) => (e5 = normalizeKey$1(e5), Promise.resolve(e5 in Er2)), "hasItem"), getItem: /* @__PURE__ */ __name((e5) => (e5 = normalizeKey$1(e5), Promise.resolve(Er2[e5] ? Er2[e5].import() : null)), "getItem"), getMeta: /* @__PURE__ */ __name((e5) => (e5 = normalizeKey$1(e5), Promise.resolve(Er2[e5] ? Er2[e5].meta : {})), "getMeta") };
    kr2 = (function(e5 = {}) {
      const t4 = { mounts: { "": e5.driver || memory() }, mountpoints: [""], watching: false, watchListeners: [], unwatch: {} }, getMount = /* @__PURE__ */ __name((e6) => {
        for (const r8 of t4.mountpoints) if (e6.startsWith(r8)) return { base: r8, relativeKey: e6.slice(r8.length), driver: t4.mounts[r8] };
        return { base: "", relativeKey: e6, driver: t4.mounts[""] };
      }, "getMount"), getMounts = /* @__PURE__ */ __name((e6, r8) => t4.mountpoints.filter((t5) => t5.startsWith(e6) || r8 && e6.startsWith(t5)).map((r9) => ({ relativeBase: e6.length > r9.length ? e6.slice(r9.length) : void 0, mountpoint: r9, driver: t4.mounts[r9] })), "getMounts"), onChange = /* @__PURE__ */ __name((e6, r8) => {
        if (t4.watching) {
          r8 = normalizeKey$2(r8);
          for (const s4 of t4.watchListeners) s4(e6, r8);
        }
      }, "onChange"), stopWatch = /* @__PURE__ */ __name(async () => {
        if (t4.watching) {
          for (const e6 in t4.unwatch) await t4.unwatch[e6]();
          t4.unwatch = {}, t4.watching = false;
        }
      }, "stopWatch"), runBatch = /* @__PURE__ */ __name((e6, t5, r8) => {
        const s4 = /* @__PURE__ */ new Map(), getBatch = /* @__PURE__ */ __name((e7) => {
          let t6 = s4.get(e7.base);
          return t6 || (t6 = { driver: e7.driver, base: e7.base, items: [] }, s4.set(e7.base, t6)), t6;
        }, "getBatch");
        for (const r9 of e6) {
          const e7 = "string" == typeof r9, s5 = normalizeKey$2(e7 ? r9 : r9.key), a7 = e7 ? void 0 : r9.value, c3 = e7 || !r9.options ? t5 : { ...t5, ...r9.options }, d3 = getMount(s5);
          getBatch(d3).items.push({ key: s5, value: a7, relativeKey: d3.relativeKey, options: c3 });
        }
        return Promise.all([...s4.values()].map((e7) => r8(e7))).then((e7) => e7.flat());
      }, "runBatch"), r7 = { hasItem(e6, t5 = {}) {
        e6 = normalizeKey$2(e6);
        const { relativeKey: r8, driver: s4 } = getMount(e6);
        return asyncCall(s4.hasItem, r8, t5);
      }, getItem(e6, t5 = {}) {
        e6 = normalizeKey$2(e6);
        const { relativeKey: r8, driver: s4 } = getMount(e6);
        return asyncCall(s4.getItem, r8, t5).then((e7) => destr(e7));
      }, getItems: /* @__PURE__ */ __name((e6, t5 = {}) => runBatch(e6, t5, (e7) => e7.driver.getItems ? asyncCall(e7.driver.getItems, e7.items.map((e8) => ({ key: e8.relativeKey, options: e8.options })), t5).then((t6) => t6.map((t7) => ({ key: joinKeys(e7.base, t7.key), value: destr(t7.value) }))) : Promise.all(e7.items.map((t6) => asyncCall(e7.driver.getItem, t6.relativeKey, t6.options).then((e8) => ({ key: t6.key, value: destr(e8) }))))), "getItems"), getItemRaw(e6, t5 = {}) {
        e6 = normalizeKey$2(e6);
        const { relativeKey: r8, driver: s4 } = getMount(e6);
        return s4.getItemRaw ? asyncCall(s4.getItemRaw, r8, t5) : asyncCall(s4.getItem, r8, t5).then((e7) => deserializeRaw(e7));
      }, async setItem(e6, t5, s4 = {}) {
        if (void 0 === t5) return r7.removeItem(e6);
        e6 = normalizeKey$2(e6);
        const { relativeKey: a7, driver: c3 } = getMount(e6);
        c3.setItem && (await asyncCall(c3.setItem, a7, stringify2(t5), s4), c3.watch || onChange("update", e6));
      }, async setItems(e6, t5) {
        await runBatch(e6, t5, async (e7) => {
          if (e7.driver.setItems) return asyncCall(e7.driver.setItems, e7.items.map((e8) => ({ key: e8.relativeKey, value: stringify2(e8.value), options: e8.options })), t5);
          e7.driver.setItem && await Promise.all(e7.items.map((t6) => asyncCall(e7.driver.setItem, t6.relativeKey, stringify2(t6.value), t6.options)));
        });
      }, async setItemRaw(e6, t5, s4 = {}) {
        if (void 0 === t5) return r7.removeItem(e6, s4);
        e6 = normalizeKey$2(e6);
        const { relativeKey: a7, driver: c3 } = getMount(e6);
        if (c3.setItemRaw) await asyncCall(c3.setItemRaw, a7, t5, s4);
        else {
          if (!c3.setItem) return;
          await asyncCall(c3.setItem, a7, serializeRaw(t5), s4);
        }
        c3.watch || onChange("update", e6);
      }, async removeItem(e6, t5 = {}) {
        "boolean" == typeof t5 && (t5 = { removeMeta: t5 }), e6 = normalizeKey$2(e6);
        const { relativeKey: r8, driver: s4 } = getMount(e6);
        s4.removeItem && (await asyncCall(s4.removeItem, r8, t5), (t5.removeMeta || t5.removeMata) && await asyncCall(s4.removeItem, r8 + "$", t5), s4.watch || onChange("remove", e6));
      }, async getMeta(e6, t5 = {}) {
        "boolean" == typeof t5 && (t5 = { nativeOnly: t5 }), e6 = normalizeKey$2(e6);
        const { relativeKey: r8, driver: s4 } = getMount(e6), a7 = /* @__PURE__ */ Object.create(null);
        if (s4.getMeta && Object.assign(a7, await asyncCall(s4.getMeta, r8, t5)), !t5.nativeOnly) {
          const e7 = await asyncCall(s4.getItem, r8 + "$", t5).then((e8) => destr(e8));
          e7 && "object" == typeof e7 && ("string" == typeof e7.atime && (e7.atime = new Date(e7.atime)), "string" == typeof e7.mtime && (e7.mtime = new Date(e7.mtime)), Object.assign(a7, e7));
        }
        return a7;
      }, setMeta(e6, t5, r8 = {}) {
        return this.setItem(e6 + "$", t5, r8);
      }, removeMeta(e6, t5 = {}) {
        return this.removeItem(e6 + "$", t5);
      }, async getKeys(e6, t5 = {}) {
        e6 = normalizeBaseKey(e6);
        const r8 = getMounts(e6, true);
        let s4 = [];
        const a7 = [];
        let c3 = true;
        for (const e7 of r8) {
          e7.driver.flags?.maxDepth || (c3 = false);
          const r9 = await asyncCall(e7.driver.getKeys, e7.relativeBase, t5);
          for (const t6 of r9) {
            const r10 = e7.mountpoint + normalizeKey$2(t6);
            s4.some((e8) => r10.startsWith(e8)) || a7.push(r10);
          }
          s4 = [e7.mountpoint, ...s4.filter((t6) => !t6.startsWith(e7.mountpoint))];
        }
        const d3 = void 0 !== t5.maxDepth && !c3;
        return a7.filter((r9) => (!d3 || (function(e7, t6) {
          if (void 0 === t6) return true;
          let r10 = 0, s5 = e7.indexOf(":");
          for (; s5 > -1; ) r10++, s5 = e7.indexOf(":", s5 + 1);
          return r10 <= t6;
        })(r9, t5.maxDepth)) && (function(e7, t6) {
          return t6 ? e7.startsWith(t6) && "$" !== e7[e7.length - 1] : "$" !== e7[e7.length - 1];
        })(r9, e6));
      }, async clear(e6, t5 = {}) {
        e6 = normalizeBaseKey(e6), await Promise.all(getMounts(e6, false).map(async (e7) => {
          if (e7.driver.clear) return asyncCall(e7.driver.clear, e7.relativeBase, t5);
          if (e7.driver.removeItem) {
            const r8 = await e7.driver.getKeys(e7.relativeBase || "", t5);
            return Promise.all(r8.map((r9) => e7.driver.removeItem(r9, t5)));
          }
        }));
      }, async dispose() {
        await Promise.all(Object.values(t4.mounts).map((e6) => dispose(e6)));
      }, watch: /* @__PURE__ */ __name(async (e6) => (await (async () => {
        if (!t4.watching) {
          t4.watching = true;
          for (const e7 in t4.mounts) t4.unwatch[e7] = await watch2(t4.mounts[e7], onChange, e7);
        }
      })(), t4.watchListeners.push(e6), async () => {
        t4.watchListeners = t4.watchListeners.filter((t5) => t5 !== e6), 0 === t4.watchListeners.length && await stopWatch();
      }), "watch"), async unwatch() {
        t4.watchListeners = [], await stopWatch();
      }, mount(e6, s4) {
        if ((e6 = normalizeBaseKey(e6)) && t4.mounts[e6]) throw new Error(`already mounted at ${e6}`);
        return e6 && (t4.mountpoints.push(e6), t4.mountpoints.sort((e7, t5) => t5.length - e7.length)), t4.mounts[e6] = s4, t4.watching && Promise.resolve(watch2(s4, onChange, e6)).then((r8) => {
          t4.unwatch[e6] = r8;
        }).catch(console.error), r7;
      }, async unmount(e6, r8 = true) {
        (e6 = normalizeBaseKey(e6)) && t4.mounts[e6] && (t4.watching && e6 in t4.unwatch && (t4.unwatch[e6]?.(), delete t4.unwatch[e6]), r8 && await dispose(t4.mounts[e6]), t4.mountpoints = t4.mountpoints.filter((t5) => t5 !== e6), delete t4.mounts[e6]);
      }, getMount(e6 = "") {
        e6 = normalizeKey$2(e6) + ":";
        const t5 = getMount(e6);
        return { driver: t5.driver, base: t5.base };
      }, getMounts(e6 = "", t5 = {}) {
        e6 = normalizeKey$2(e6);
        return getMounts(e6, t5.parents).map((e7) => ({ driver: e7.driver, base: e7.mountpoint }));
      }, keys: /* @__PURE__ */ __name((e6, t5 = {}) => r7.getKeys(e6, t5), "keys"), get: /* @__PURE__ */ __name((e6, t5 = {}) => r7.getItem(e6, t5), "get"), set: /* @__PURE__ */ __name((e6, t5, s4 = {}) => r7.setItem(e6, t5, s4), "set"), has: /* @__PURE__ */ __name((e6, t5 = {}) => r7.hasItem(e6, t5), "has"), del: /* @__PURE__ */ __name((e6, t5 = {}) => r7.removeItem(e6, t5), "del"), remove: /* @__PURE__ */ __name((e6, t5 = {}) => r7.removeItem(e6, t5), "remove") };
      return r7;
    })({});
    __name(useStorage, "useStorage");
    kr2.mount("/assets", Ar2);
    Rr2 = (function() {
      class o4 {
        static {
          __name(this, "o");
        }
        #n = /* @__PURE__ */ new Map();
        compare(e5, t4) {
          const r7 = typeof e5, s4 = typeof t4;
          return "string" === r7 && "string" === s4 ? e5.localeCompare(t4) : "number" === r7 && "number" === s4 ? e5 - t4 : String.prototype.localeCompare.call(this.serialize(e5, true), this.serialize(t4, true));
        }
        serialize(e5, t4) {
          if (null === e5) return "null";
          switch (typeof e5) {
            case "string":
              return t4 ? e5 : `'${e5}'`;
            case "bigint":
              return `${e5}n`;
            case "object":
              return this.$object(e5);
            case "function":
              return this.$function(e5);
          }
          return String(e5);
        }
        serializeObject(e5) {
          const t4 = Object.prototype.toString.call(e5);
          if ("[object Object]" !== t4) return this.serializeBuiltInType(t4.length < 10 ? `unknown:${t4}` : t4.slice(8, -1), e5);
          const r7 = e5.constructor, s4 = r7 === Object || void 0 === r7 ? "" : r7.name;
          if ("" !== s4 && globalThis[s4] === r7) return this.serializeBuiltInType(s4, e5);
          if ("function" == typeof e5.toJSON) {
            const t5 = e5.toJSON();
            return s4 + (null !== t5 && "object" == typeof t5 ? this.$object(t5) : `(${this.serialize(t5)})`);
          }
          return this.serializeObjectEntries(s4, Object.entries(e5));
        }
        serializeBuiltInType(e5, t4) {
          const r7 = this["$" + e5];
          if (r7) return r7.call(this, t4);
          if ("function" == typeof t4?.entries) return this.serializeObjectEntries(e5, t4.entries());
          throw new Error(`Cannot serialize ${e5}`);
        }
        serializeObjectEntries(e5, t4) {
          const r7 = Array.from(t4).sort((e6, t5) => this.compare(e6[0], t5[0]));
          let s4 = `${e5}{`;
          for (let e6 = 0; e6 < r7.length; e6++) {
            const [t5, a7] = r7[e6];
            s4 += `${this.serialize(t5, true)}:${this.serialize(a7)}`, e6 < r7.length - 1 && (s4 += ",");
          }
          return s4 + "}";
        }
        $object(e5) {
          let t4 = this.#n.get(e5);
          return void 0 === t4 && (this.#n.set(e5, `#${this.#n.size}`), t4 = this.serializeObject(e5), this.#n.set(e5, t4)), t4;
        }
        $function(e5) {
          const t4 = Function.prototype.toString.call(e5);
          return "[native code] }" === t4.slice(-15) ? `${e5.name || ""}()[native]` : `${e5.name}(${e5.length})${t4.replace(/\s*\n\s*/g, "")}`;
        }
        $Array(e5) {
          let t4 = "[";
          for (let r7 = 0; r7 < e5.length; r7++) t4 += this.serialize(e5[r7]), r7 < e5.length - 1 && (t4 += ",");
          return t4 + "]";
        }
        $Date(e5) {
          try {
            return `Date(${e5.toISOString()})`;
          } catch {
            return "Date(null)";
          }
        }
        $ArrayBuffer(e5) {
          return `ArrayBuffer[${new Uint8Array(e5).join(",")}]`;
        }
        $Set(e5) {
          return `Set${this.$Array(Array.from(e5).sort((e6, t4) => this.compare(e6, t4)))}`;
        }
        $Map(e5) {
          return this.serializeObjectEntries("Map", e5.entries());
        }
      }
      for (const e5 of ["Error", "RegExp", "URL"]) o4.prototype["$" + e5] = function(t4) {
        return `${e5}(${t4})`;
      };
      for (const e5 of ["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float32Array", "Float64Array"]) o4.prototype["$" + e5] = function(t4) {
        return `${e5}[${t4.join(",")}]`;
      };
      for (const e5 of ["BigInt64Array", "BigUint64Array"]) o4.prototype["$" + e5] = function(t4) {
        return `${e5}[${t4.join("n,")}${t4.length > 0 ? "n" : ""}]`;
      };
      return o4;
    })();
    Cr2 = [1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225];
    Tr2 = [1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998];
    xr2 = [];
    k2 = class {
      static {
        __name(this, "k");
      }
      _data = new l2();
      _hash = new l2([...Cr2]);
      _nDataBytes = 0;
      _minBufferSize = 0;
      finalize(e5) {
        e5 && this._append(e5);
        const t4 = 8 * this._nDataBytes, r7 = 8 * this._data.sigBytes;
        return this._data.words[r7 >>> 5] |= 128 << 24 - r7 % 32, this._data.words[14 + (r7 + 64 >>> 9 << 4)] = Math.floor(t4 / 4294967296), this._data.words[15 + (r7 + 64 >>> 9 << 4)] = t4, this._data.sigBytes = 4 * this._data.words.length, this._process(), this._hash;
      }
      _doProcessBlock(e5, t4) {
        const r7 = this._hash.words;
        let s4 = r7[0], a7 = r7[1], c3 = r7[2], d3 = r7[3], u2 = r7[4], h3 = r7[5], f3 = r7[6], m4 = r7[7];
        for (let r8 = 0; r8 < 64; r8++) {
          if (r8 < 16) xr2[r8] = 0 | e5[t4 + r8];
          else {
            const e6 = xr2[r8 - 15], t5 = (e6 << 25 | e6 >>> 7) ^ (e6 << 14 | e6 >>> 18) ^ e6 >>> 3, s5 = xr2[r8 - 2], a8 = (s5 << 15 | s5 >>> 17) ^ (s5 << 13 | s5 >>> 19) ^ s5 >>> 10;
            xr2[r8] = t5 + xr2[r8 - 7] + a8 + xr2[r8 - 16];
          }
          const g4 = s4 & a7 ^ s4 & c3 ^ a7 & c3, S3 = (s4 << 30 | s4 >>> 2) ^ (s4 << 19 | s4 >>> 13) ^ (s4 << 10 | s4 >>> 22), _3 = m4 + ((u2 << 26 | u2 >>> 6) ^ (u2 << 21 | u2 >>> 11) ^ (u2 << 7 | u2 >>> 25)) + (u2 & h3 ^ ~u2 & f3) + Tr2[r8] + xr2[r8];
          m4 = f3, f3 = h3, h3 = u2, u2 = d3 + _3 | 0, d3 = c3, c3 = a7, a7 = s4, s4 = _3 + (S3 + g4) | 0;
        }
        r7[0] = r7[0] + s4 | 0, r7[1] = r7[1] + a7 | 0, r7[2] = r7[2] + c3 | 0, r7[3] = r7[3] + d3 | 0, r7[4] = r7[4] + u2 | 0, r7[5] = r7[5] + h3 | 0, r7[6] = r7[6] + f3 | 0, r7[7] = r7[7] + m4 | 0;
      }
      _append(e5) {
        "string" == typeof e5 && (e5 = l2.fromUtf8(e5)), this._data.concat(e5), this._nDataBytes += e5.sigBytes;
      }
      _process(e5) {
        let t4, r7 = this._data.sigBytes / 64;
        r7 = e5 ? Math.ceil(r7) : Math.max((0 | r7) - this._minBufferSize, 0);
        const s4 = 16 * r7, a7 = Math.min(4 * s4, this._data.sigBytes);
        if (s4) {
          for (let e6 = 0; e6 < s4; e6 += 16) this._doProcessBlock(this._data.words, e6);
          t4 = this._data.words.splice(0, s4), this._data.sigBytes -= a7;
        }
        return new l2(t4, a7);
      }
    };
    l2 = class _l {
      static {
        __name(this, "l");
      }
      words;
      sigBytes;
      constructor(e5, t4) {
        e5 = this.words = e5 || [], this.sigBytes = void 0 === t4 ? 4 * e5.length : t4;
      }
      static fromUtf8(e5) {
        const t4 = unescape(encodeURIComponent(e5)), r7 = t4.length, s4 = [];
        for (let e6 = 0; e6 < r7; e6++) s4[e6 >>> 2] |= (255 & t4.charCodeAt(e6)) << 24 - e6 % 4 * 8;
        return new _l(s4, r7);
      }
      toBase64() {
        const e5 = [];
        for (let t4 = 0; t4 < this.sigBytes; t4 += 3) {
          const r7 = (this.words[t4 >>> 2] >>> 24 - t4 % 4 * 8 & 255) << 16 | (this.words[t4 + 1 >>> 2] >>> 24 - (t4 + 1) % 4 * 8 & 255) << 8 | this.words[t4 + 2 >>> 2] >>> 24 - (t4 + 2) % 4 * 8 & 255;
          for (let s4 = 0; s4 < 4 && 8 * t4 + 6 * s4 < 8 * this.sigBytes; s4++) e5.push("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".charAt(r7 >>> 6 * (3 - s4) & 63));
        }
        return e5.join("");
      }
      concat(e5) {
        if (this.words[this.sigBytes >>> 2] &= 4294967295 << 32 - this.sigBytes % 4 * 8, this.words.length = Math.ceil(this.sigBytes / 4), this.sigBytes % 4) for (let t4 = 0; t4 < e5.sigBytes; t4++) {
          const r7 = e5.words[t4 >>> 2] >>> 24 - t4 % 4 * 8 & 255;
          this.words[this.sigBytes + t4 >>> 2] |= r7 << 24 - (this.sigBytes + t4) % 4 * 8;
        }
        else for (let t4 = 0; t4 < e5.sigBytes; t4 += 4) this.words[this.sigBytes + t4 >>> 2] = e5.words[t4 >>> 2];
        this.sigBytes += e5.sigBytes;
      }
    };
    __name(digest, "digest");
    __name(hash$1, "hash$1");
    Hr2 = (() => {
      class Hasher2 {
        static {
          __name(this, "Hasher2");
        }
        buff = "";
        #s = /* @__PURE__ */ new Map();
        write(e5) {
          this.buff += e5;
        }
        dispatch(e5) {
          return this[null === e5 ? "null" : typeof e5](e5);
        }
        object(e5) {
          if (e5 && "function" == typeof e5.toJSON) return this.object(e5.toJSON());
          const t4 = Object.prototype.toString.call(e5);
          let r7 = "";
          const a7 = t4.length;
          r7 = a7 < 10 ? "unknown:[" + t4 + "]" : t4.slice(8, a7 - 1), r7 = r7.toLowerCase();
          let c3 = null;
          if (void 0 !== (c3 = this.#s.get(e5))) return this.dispatch("[CIRCULAR:" + c3 + "]");
          if (this.#s.set(e5, this.#s.size), void 0 !== s3 && s3.isBuffer && s3.isBuffer(e5)) return this.write("buffer:"), this.write(e5.toString("utf8"));
          if ("object" !== r7 && "function" !== r7 && "asyncfunction" !== r7) this[r7] ? this[r7](e5) : this.unknown(e5, r7);
          else {
            const t5 = Object.keys(e5).sort(), r8 = [];
            this.write("object:" + (t5.length + r8.length) + ":");
            const dispatchForKey = /* @__PURE__ */ __name((t6) => {
              this.dispatch(t6), this.write(":"), this.dispatch(e5[t6]), this.write(",");
            }, "dispatchForKey");
            for (const e6 of t5) dispatchForKey(e6);
            for (const e6 of r8) dispatchForKey(e6);
          }
        }
        array(e5, t4) {
          if (t4 = void 0 !== t4 && t4, this.write("array:" + e5.length + ":"), !t4 || e5.length <= 1) {
            for (const t5 of e5) this.dispatch(t5);
            return;
          }
          const r7 = /* @__PURE__ */ new Map(), s4 = e5.map((e6) => {
            const t5 = new Hasher2();
            t5.dispatch(e6);
            for (const [e7, s5] of t5.#s) r7.set(e7, s5);
            return t5.toString();
          });
          return this.#s = r7, s4.sort(), this.array(s4, false);
        }
        date(e5) {
          return this.write("date:" + e5.toJSON());
        }
        symbol(e5) {
          return this.write("symbol:" + e5.toString());
        }
        unknown(e5, t4) {
          if (this.write(t4), e5) return this.write(":"), e5 && "function" == typeof e5.entries ? this.array([...e5.entries()], true) : void 0;
        }
        error(e5) {
          return this.write("error:" + e5.toString());
        }
        boolean(e5) {
          return this.write("bool:" + e5);
        }
        string(e5) {
          this.write("string:" + e5.length + ":"), this.write(e5);
        }
        function(e5) {
          this.write("fn:"), !(function(e6) {
            if ("function" != typeof e6) return false;
            return "[native code] }" === Function.prototype.toString.call(e6).slice(-15);
          })(e5) ? this.dispatch(e5.toString()) : this.dispatch("[native]");
        }
        number(e5) {
          return this.write("number:" + e5);
        }
        null() {
          return this.write("Null");
        }
        undefined() {
          return this.write("Undefined");
        }
        regexp(e5) {
          return this.write("regex:" + e5.toString());
        }
        arraybuffer(e5) {
          return this.write("arraybuffer:"), this.dispatch(new Uint8Array(e5));
        }
        url(e5) {
          return this.write("url:" + e5.toString());
        }
        map(e5) {
          this.write("map:");
          const t4 = [...e5];
          return this.array(t4, false);
        }
        set(e5) {
          this.write("set:");
          const t4 = [...e5];
          return this.array(t4, false);
        }
        bigint(e5) {
          return this.write("bigint:" + e5.toString());
        }
      }
      for (const e5 of ["uint8array", "uint8clampedarray", "unt8array", "uint16array", "unt16array", "uint32array", "unt32array", "float32array", "float64array"]) Hasher2.prototype[e5] = function(t4) {
        return this.write(e5 + ":"), this.array([...t4], false);
      };
      return Hasher2;
    })();
    __name(hash, "hash");
    __name(defineCachedFunction, "defineCachedFunction");
    __name(getKey, "getKey");
    __name(escapeKey, "escapeKey");
    __name(cloneWithProxy, "cloneWithProxy");
    cachedEventHandler = /* @__PURE__ */ __name(function(e5, t4 = { name: "_", base: "/cache", swr: true, maxAge: 1 }) {
      const r7 = (t4.varies || []).filter(Boolean).map((e6) => e6.toLowerCase()).sort(), s4 = { ...t4, getKey: /* @__PURE__ */ __name(async (e6) => {
        const s5 = await t4.getKey?.(e6);
        if (s5) return escapeKey(s5);
        const a8 = e6.node.req.originalUrl || e6.node.req.url || e6.path;
        let c3;
        try {
          c3 = escapeKey(decodeURI(parseURL(a8).pathname)).slice(0, 16) || "index";
        } catch {
          c3 = "-";
        }
        return [`${c3}.${hash(a8)}`, ...r7.map((t5) => [t5, e6.node.req.headers[t5]]).map(([e7, t5]) => `${escapeKey(e7)}.${hash(t5)}`)].join(":");
      }, "getKey"), validate: /* @__PURE__ */ __name((e6) => !!e6.value && (!(e6.value.code >= 400) && (void 0 !== e6.value.body && ("undefined" !== e6.value.headers.etag && "undefined" !== e6.value.headers["last-modified"]))), "validate"), group: t4.group || "nitro/handlers", integrity: t4.integrity || hash([e5, t4]) }, a7 = (function(e6, t5 = {}) {
        return defineCachedFunction(e6, t5);
      })(async (a8) => {
        const c3 = {};
        for (const e6 of r7) {
          const t5 = a8.node.req.headers[e6];
          void 0 !== t5 && (c3[e6] = t5);
        }
        const d3 = cloneWithProxy(a8.node.req, { headers: c3 }), u2 = {};
        let h3;
        const f3 = createEvent(d3, cloneWithProxy(a8.node.res, { statusCode: 200, writableEnded: false, writableFinished: false, headersSent: false, closed: false, getHeader: /* @__PURE__ */ __name((e6) => u2[e6], "getHeader"), setHeader(e6, t5) {
          return u2[e6] = t5, this;
        }, getHeaderNames: /* @__PURE__ */ __name(() => Object.keys(u2), "getHeaderNames"), hasHeader: /* @__PURE__ */ __name((e6) => e6 in u2, "hasHeader"), removeHeader(e6) {
          delete u2[e6];
        }, getHeaders: /* @__PURE__ */ __name(() => u2, "getHeaders"), end(e6, t5, r8) {
          return "string" == typeof e6 && (h3 = e6), "function" == typeof t5 && t5(), "function" == typeof r8 && r8(), this;
        }, write: /* @__PURE__ */ __name((e6, t5, r8) => ("string" == typeof e6 && (h3 = e6), "function" == typeof t5 && t5(void 0), "function" == typeof r8 && r8(), true), "write"), writeHead(e6, t5) {
          if (this.statusCode = e6, t5) {
            if (Array.isArray(t5) || "string" == typeof t5) throw new TypeError("Raw headers  is not supported.");
            for (const e7 in t5) {
              const r8 = t5[e7];
              void 0 !== r8 && this.setHeader(e7, r8);
            }
          }
          return this;
        } }));
        f3.fetch = (e6, t5) => fetchWithEvent(f3, e6, t5, { fetch: useNitroApp().localFetch }), f3.$fetch = (e6, t5) => fetchWithEvent(f3, e6, t5, { fetch: globalThis.$fetch }), f3.waitUntil = a8.waitUntil, f3.context = a8.context, f3.context.cache = { options: s4 };
        const m4 = await e5(f3) || h3, g4 = f3.node.res.getHeaders();
        g4.etag = String(g4.Etag || g4.etag || `W/"${hash(m4)}"`), g4["last-modified"] = String(g4["Last-Modified"] || g4["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString());
        const S3 = [];
        t4.swr ? (t4.maxAge && S3.push(`s-maxage=${t4.maxAge}`), t4.staleMaxAge ? S3.push(`stale-while-revalidate=${t4.staleMaxAge}`) : S3.push("stale-while-revalidate")) : t4.maxAge && S3.push(`max-age=${t4.maxAge}`), S3.length > 0 && (g4["cache-control"] = S3.join(", "));
        return { code: f3.node.res.statusCode, headers: g4, body: m4 };
      }, s4);
      return defineEventHandler(async (r8) => {
        if (t4.headersOnly) {
          if (handleCacheHeaders(r8, { maxAge: t4.maxAge })) return;
          return e5(r8);
        }
        const s5 = await a7(r8);
        if (r8.node.res.headersSent || r8.node.res.writableEnded) return s5.body;
        if (!handleCacheHeaders(r8, { modifiedTime: new Date(s5.headers["last-modified"]), etag: s5.headers.etag, maxAge: t4.maxAge })) {
          r8.node.res.statusCode = s5.code;
          for (const e6 in s5.headers) {
            const t5 = s5.headers[e6];
            "set-cookie" === e6 ? r8.node.res.appendHeader(e6, splitCookiesString(t5)) : void 0 !== t5 && r8.node.res.setHeader(e6, t5);
          }
          return s5.body;
        }
      });
    }, "cachedEventHandler");
    __name(klona, "klona");
    jr2 = zt3({ nuxt: {} });
    Pr2 = /\d/;
    Ir2 = ["-", "_", "/", "."];
    __name(isUppercase, "isUppercase");
    __name(kebabCase, "kebabCase");
    __name(getEnv, "getEnv");
    __name(_isObject, "_isObject");
    __name(applyEnv, "applyEnv");
    Or2 = /\{\{([^{}]*)\}\}/g;
    __name(_expandFromEnv, "_expandFromEnv");
    Wr = { app: { baseURL: "/", buildId: "abf52cff-1180-41ab-9daa-6c3e9fc9ad54", buildAssetsDir: "/_nuxt/", cdnURL: "" }, nitro: { envPrefix: "NUXT_", routeRules: { "/__nuxt_error": { cache: false }, "/_nuxt/builds/meta/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } }, "/_nuxt/builds/**": { headers: { "cache-control": "public, max-age=1, immutable" } }, "/_nuxt/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } } } }, public: { spacetimeHost: "https://maincloud.spacetimedb.com", defaultSpacetimeDbName: "dace", streamApiKey: "" }, streamApiKey: "", streamApiSecret: "", streamCallType: "default", streamTokenTtlSeconds: 3600, allowedHosts: "dace.lol,*.dace.lol,dace.oladapo.workers.dev", controlPlaneHosts: "dace.lol,dace.oladapo.workers.dev", tenantBaseDomain: "dace.lol", cloudflareAccessProtectedHosts: "dace.oladapo.workers.dev", cloudflareAccessEnforce: "false", cloudflareAccessAud: "", cloudflareAccessJwksUrl: "", googleClientId: "", googleClientSecret: "", googleRedirectUri: "", controlPlaneSessionSecret: "" };
    Kr = { prefix: "NITRO_", altPrefix: Wr.nitro.envPrefix ?? g3.env.NITRO_ENV_PREFIX ?? "_", envExpansion: Wr.nitro.envExpansion ?? g3.env.NITRO_ENV_EXPANSION ?? false };
    Mr2 = _deepFreeze(applyEnv(klona(Wr), Kr));
    __name(useRuntimeConfig2, "useRuntimeConfig");
    __name(_deepFreeze, "_deepFreeze");
    _deepFreeze(klona(jr2)), new Proxy(/* @__PURE__ */ Object.create(null), { get: /* @__PURE__ */ __name((e5, t4) => {
      console.warn("Please use `useRuntimeConfig()` instead of accessing config directly.");
      const r7 = useRuntimeConfig2();
      if (t4 in r7) return r7[t4];
    }, "get") });
    Nr2 = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : void 0 !== ur2 ? ur2 : {};
    Jr = "__unctx__";
    $r2 = Nr2[Jr] || (Nr2[Jr] = /* @__PURE__ */ (function(e5 = {}) {
      const t4 = {};
      return { get: /* @__PURE__ */ __name((r7, s4 = {}) => (t4[r7] || (t4[r7] = (function(e6 = {}) {
        let t5, r8 = false;
        const checkConflict = /* @__PURE__ */ __name((e7) => {
          if (t5 && t5 !== e7) throw new Error("Context conflict");
        }, "checkConflict");
        let s5;
        if (e6.asyncContext) {
          const t6 = e6.AsyncLocalStorage || globalThis.AsyncLocalStorage;
          t6 ? s5 = new t6() : console.warn("[unctx] `AsyncLocalStorage` is not provided.");
        }
        const _getCurrentInstance = /* @__PURE__ */ __name(() => {
          if (s5) {
            const e7 = s5.getStore();
            if (void 0 !== e7) return e7;
          }
          return t5;
        }, "_getCurrentInstance");
        return { use: /* @__PURE__ */ __name(() => {
          const e7 = _getCurrentInstance();
          if (void 0 === e7) throw new Error("Context is not available");
          return e7;
        }, "use"), tryUse: /* @__PURE__ */ __name(() => _getCurrentInstance(), "tryUse"), set: /* @__PURE__ */ __name((e7, s6) => {
          s6 || checkConflict(e7), t5 = e7, r8 = true;
        }, "set"), unset: /* @__PURE__ */ __name(() => {
          t5 = void 0, r8 = false;
        }, "unset"), call: /* @__PURE__ */ __name((e7, a7) => {
          checkConflict(e7), t5 = e7;
          try {
            return s5 ? s5.run(e7, a7) : a7();
          } finally {
            r8 || (t5 = void 0);
          }
        }, "call"), async callAsync(e7, a7) {
          t5 = e7;
          const onRestore = /* @__PURE__ */ __name(() => {
            t5 = e7;
          }, "onRestore"), onLeave = /* @__PURE__ */ __name(() => t5 === e7 ? onRestore : void 0, "onLeave");
          Lr2.add(onLeave);
          try {
            const c3 = s5 ? s5.run(e7, a7) : a7();
            return r8 || (t5 = void 0), await c3;
          } finally {
            Lr2.delete(onLeave);
          }
        } };
      })({ ...e5, ...s4 })), t4[r7]), "get") };
    })());
    getContext = /* @__PURE__ */ __name((e5, t4 = {}) => $r2.get(e5, t4), "getContext");
    Ur2 = "__unctx_async_handlers__";
    Lr2 = Nr2[Ur2] || (Nr2[Ur2] = /* @__PURE__ */ new Set());
    getContext("nitro-app", { asyncContext: false, AsyncLocalStorage: void 0 });
    Dr2 = toRouteMatcher(createRouter$1({ routes: useRuntimeConfig2().nitro.routeRules }));
    __name(getRouteRules, "getRouteRules");
    __name(getRouteRulesForPath, "getRouteRulesForPath");
    Br2 = /post|put|patch/i;
    __name(joinHeaders, "joinHeaders");
    __name(normalizeCookieHeader, "normalizeCookieHeader");
    __name(normalizeCookieHeaders, "normalizeCookieHeaders");
    __name(hasReqHeader, "hasReqHeader");
    __name(defaultHandler, "defaultHandler");
    zr2 = [async function(e5, t4, { defaultHandler: r7 }) {
      if ((function(e6) {
        return !hasReqHeader(e6, "accept", "text/html") && (hasReqHeader(e6, "accept", "application/json") || hasReqHeader(e6, "user-agent", "curl/") || hasReqHeader(e6, "user-agent", "httpie/") || hasReqHeader(e6, "sec-fetch-mode", "cors") || e6.path.startsWith("/api/") || e6.path.endsWith(".json"));
      })(t4)) return;
      const s4 = await r7(e5, t4, { json: true });
      if (404 === (e5.statusCode || 500) && 302 === s4.status) return setResponseHeaders(t4, s4.headers), setResponseStatus(t4, s4.status, s4.statusText), send2(t4, JSON.stringify(s4.body, null, 2));
      const a7 = s4.body, c3 = new URL(a7.url);
      a7.url = c3.pathname + c3.search + c3.hash, a7.message ||= "Server Error", a7.data ||= e5.data, delete s4.headers["content-type"], delete s4.headers["content-security-policy"], setResponseHeaders(t4, s4.headers);
      const d3 = getRequestHeaders(t4), u2 = t4.path.startsWith("/__nuxt_error") || !!d3["x-nuxt-error"] ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig2(t4).app.baseURL, "/__nuxt_error"), a7), { headers: { ...d3, "x-nuxt-error": "true" }, redirect: "manual" }).catch(() => null);
      if (t4.handled) return;
      if (!u2) {
        const { template: e6 } = await Promise.resolve().then(() => (init_error_500(), error_500_exports));
        return setResponseHeader(t4, "Content-Type", "text/html;charset=UTF-8"), send2(t4, e6(a7));
      }
      const h3 = await u2.text();
      for (const [e6, r8] of u2.headers.entries()) setResponseHeader(t4, e6, r8);
      return setResponseStatus(t4, u2.status && 200 !== u2.status ? u2.status : s4.status, u2.statusText || s4.statusText), send2(t4, h3);
    }, function(e5, t4) {
      const r7 = defaultHandler(e5, t4);
      return setResponseHeaders(t4, r7.headers), setResponseStatus(t4, r7.status, r7.statusText), send2(t4, JSON.stringify(r7.body, null, 2));
    }];
    qr = [];
    Fr2 = new TextEncoder();
    Vr2 = new TextDecoder();
    __name(concat, "concat");
    __name(encode$1, "encode$1");
    __name(decode, "decode");
    __name(encode, "encode");
    unusable = /* @__PURE__ */ __name((e5, t4 = "algorithm.name") => new TypeError(`CryptoKey does not support this operation, its ${t4} must be ${e5}`), "unusable");
    isAlgorithm = /* @__PURE__ */ __name((e5, t4) => e5.name === t4, "isAlgorithm");
    __name(checkHashLength, "checkHashLength");
    __name(checkSigCryptoKey, "checkSigCryptoKey");
    __name(message, "message");
    withAlg = /* @__PURE__ */ __name((e5, t4, ...r7) => message(`Key for the ${e5} algorithm must be `, t4, ...r7), "withAlg");
    JOSEError = class extends Error {
      static {
        __name(this, "JOSEError");
      }
      static code = "ERR_JOSE_GENERIC";
      code = "ERR_JOSE_GENERIC";
      constructor(e5, t4) {
        super(e5, t4), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
      }
    };
    JWTClaimValidationFailed = class extends JOSEError {
      static {
        __name(this, "JWTClaimValidationFailed");
      }
      static code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
      code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
      claim;
      reason;
      payload;
      constructor(e5, t4, r7 = "unspecified", s4 = "unspecified") {
        super(e5, { cause: { claim: r7, reason: s4, payload: t4 } }), this.claim = r7, this.reason = s4, this.payload = t4;
      }
    };
    JWTExpired = class extends JOSEError {
      static {
        __name(this, "JWTExpired");
      }
      static code = "ERR_JWT_EXPIRED";
      code = "ERR_JWT_EXPIRED";
      claim;
      reason;
      payload;
      constructor(e5, t4, r7 = "unspecified", s4 = "unspecified") {
        super(e5, { cause: { claim: r7, reason: s4, payload: t4 } }), this.claim = r7, this.reason = s4, this.payload = t4;
      }
    };
    JOSEAlgNotAllowed = class extends JOSEError {
      static {
        __name(this, "JOSEAlgNotAllowed");
      }
      static code = "ERR_JOSE_ALG_NOT_ALLOWED";
      code = "ERR_JOSE_ALG_NOT_ALLOWED";
    };
    JOSENotSupported = class extends JOSEError {
      static {
        __name(this, "JOSENotSupported");
      }
      static code = "ERR_JOSE_NOT_SUPPORTED";
      code = "ERR_JOSE_NOT_SUPPORTED";
    };
    JWSInvalid = class extends JOSEError {
      static {
        __name(this, "JWSInvalid");
      }
      static code = "ERR_JWS_INVALID";
      code = "ERR_JWS_INVALID";
    };
    JWTInvalid = class extends JOSEError {
      static {
        __name(this, "JWTInvalid");
      }
      static code = "ERR_JWT_INVALID";
      code = "ERR_JWT_INVALID";
    };
    JWKSInvalid = class extends JOSEError {
      static {
        __name(this, "JWKSInvalid");
      }
      static code = "ERR_JWKS_INVALID";
      code = "ERR_JWKS_INVALID";
    };
    JWKSNoMatchingKey = class extends JOSEError {
      static {
        __name(this, "JWKSNoMatchingKey");
      }
      static code = "ERR_JWKS_NO_MATCHING_KEY";
      code = "ERR_JWKS_NO_MATCHING_KEY";
      constructor(e5 = "no applicable key found in the JSON Web Key Set", t4) {
        super(e5, t4);
      }
    };
    JWKSMultipleMatchingKeys = class extends JOSEError {
      static {
        __name(this, "JWKSMultipleMatchingKeys");
      }
      [Symbol.asyncIterator];
      static code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
      code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
      constructor(e5 = "multiple matching keys found in the JSON Web Key Set", t4) {
        super(e5, t4);
      }
    };
    JWKSTimeout = class extends JOSEError {
      static {
        __name(this, "JWKSTimeout");
      }
      static code = "ERR_JWKS_TIMEOUT";
      code = "ERR_JWKS_TIMEOUT";
      constructor(e5 = "request timed out", t4) {
        super(e5, t4);
      }
    };
    JWSSignatureVerificationFailed = class extends JOSEError {
      static {
        __name(this, "JWSSignatureVerificationFailed");
      }
      static code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
      code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
      constructor(e5 = "signature verification failed", t4) {
        super(e5, t4);
      }
    };
    isCryptoKey = /* @__PURE__ */ __name((e5) => {
      if ("CryptoKey" === e5?.[Symbol.toStringTag]) return true;
      try {
        return e5 instanceof CryptoKey;
      } catch {
        return false;
      }
    }, "isCryptoKey");
    isKeyObject = /* @__PURE__ */ __name((e5) => "KeyObject" === e5?.[Symbol.toStringTag], "isKeyObject");
    isKeyLike = /* @__PURE__ */ __name((e5) => isCryptoKey(e5) || isKeyObject(e5), "isKeyLike");
    __name(assertNotSet, "assertNotSet");
    __name(decodeBase64url, "decodeBase64url");
    __name(isObject2, "isObject");
    __name(isDisjoint, "isDisjoint");
    isJWK = /* @__PURE__ */ __name((e5) => isObject2(e5) && "string" == typeof e5.kty, "isJWK");
    __name(checkKeyLength, "checkKeyLength");
    __name(subtleAlgorithm, "subtleAlgorithm");
    __name(getSigKey, "getSigKey");
    Qr = 'Invalid or unsupported JWK "alg" (Algorithm) Parameter value';
    __name(jwkToKey, "jwkToKey");
    Zr = "given KeyObject instance cannot be used for this algorithm";
    handleJWK = /* @__PURE__ */ __name(async (e5, t4, r7, s4 = false) => {
      Gr ||= /* @__PURE__ */ new WeakMap();
      let a7 = Gr.get(e5);
      if (a7?.[r7]) return a7[r7];
      const c3 = await jwkToKey({ ...t4, alg: r7 });
      return s4 && Object.freeze(e5), a7 ? a7[r7] = c3 : Gr.set(e5, { [r7]: c3 }), c3;
    }, "handleJWK");
    __name(normalizeKey2, "normalizeKey");
    __name(validateCrit, "validateCrit");
    tag = /* @__PURE__ */ __name((e5) => e5?.[Symbol.toStringTag], "tag");
    jwkMatchesOp = /* @__PURE__ */ __name((e5, t4, r7) => {
      if (void 0 !== t4.use) {
        let e6;
        switch (r7) {
          case "sign":
          case "verify":
            e6 = "sig";
            break;
          case "encrypt":
          case "decrypt":
            e6 = "enc";
        }
        if (t4.use !== e6) throw new TypeError(`Invalid key for this operation, its "use" must be "${e6}" when present`);
      }
      if (void 0 !== t4.alg && t4.alg !== e5) throw new TypeError(`Invalid key for this operation, its "alg" must be "${e5}" when present`);
      if (Array.isArray(t4.key_ops)) {
        let s4;
        switch (true) {
          case ("sign" === r7 || "verify" === r7):
          case "dir" === e5:
          case e5.includes("CBC-HS"):
            s4 = r7;
            break;
          case e5.startsWith("PBES2"):
            s4 = "deriveBits";
            break;
          case /^A\d{3}(?:GCM)?(?:KW)?$/.test(e5):
            s4 = !e5.includes("GCM") && e5.endsWith("KW") ? "encrypt" === r7 ? "wrapKey" : "unwrapKey" : r7;
            break;
          case ("encrypt" === r7 && e5.startsWith("RSA")):
            s4 = "wrapKey";
            break;
          case "decrypt" === r7:
            s4 = e5.startsWith("RSA") ? "unwrapKey" : "deriveBits";
        }
        if (s4 && false === t4.key_ops?.includes?.(s4)) throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${s4}" when present`);
      }
      return true;
    }, "jwkMatchesOp");
    __name(checkKeyType, "checkKeyType");
    __name(flattenedVerify, "flattenedVerify");
    epoch = /* @__PURE__ */ __name((e5) => Math.floor(e5.getTime() / 1e3), "epoch");
    Yr = 86400;
    Xr = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
    __name(secs, "secs");
    __name(validateInput, "validateInput");
    normalizeTyp = /* @__PURE__ */ __name((e5) => e5.includes("/") ? e5.toLowerCase() : `application/${e5.toLowerCase()}`, "normalizeTyp");
    __name(validateClaimsSet, "validateClaimsSet");
    JWTClaimsBuilder = class {
      static {
        __name(this, "JWTClaimsBuilder");
      }
      #a;
      constructor(e5) {
        if (!isObject2(e5)) throw new TypeError("JWT Claims Set MUST be an object");
        this.#a = structuredClone(e5);
      }
      data() {
        return Fr2.encode(JSON.stringify(this.#a));
      }
      get iss() {
        return this.#a.iss;
      }
      set iss(e5) {
        this.#a.iss = e5;
      }
      get sub() {
        return this.#a.sub;
      }
      set sub(e5) {
        this.#a.sub = e5;
      }
      get aud() {
        return this.#a.aud;
      }
      set aud(e5) {
        this.#a.aud = e5;
      }
      set jti(e5) {
        this.#a.jti = e5;
      }
      set nbf(e5) {
        "number" == typeof e5 ? this.#a.nbf = validateInput("setNotBefore", e5) : e5 instanceof Date ? this.#a.nbf = validateInput("setNotBefore", epoch(e5)) : this.#a.nbf = epoch(/* @__PURE__ */ new Date()) + secs(e5);
      }
      set exp(e5) {
        "number" == typeof e5 ? this.#a.exp = validateInput("setExpirationTime", e5) : e5 instanceof Date ? this.#a.exp = validateInput("setExpirationTime", epoch(e5)) : this.#a.exp = epoch(/* @__PURE__ */ new Date()) + secs(e5);
      }
      set iat(e5) {
        void 0 === e5 ? this.#a.iat = epoch(/* @__PURE__ */ new Date()) : e5 instanceof Date ? this.#a.iat = validateInput("setIssuedAt", epoch(e5)) : this.#a.iat = validateInput("setIssuedAt", "string" == typeof e5 ? epoch(/* @__PURE__ */ new Date()) + secs(e5) : e5);
      }
    };
    __name(jwtVerify, "jwtVerify");
    FlattenedSign = class {
      static {
        __name(this, "FlattenedSign");
      }
      #a;
      #i;
      #c;
      constructor(e5) {
        if (!(e5 instanceof Uint8Array)) throw new TypeError("payload must be an instance of Uint8Array");
        this.#a = e5;
      }
      setProtectedHeader(e5) {
        return assertNotSet(this.#i, "setProtectedHeader"), this.#i = e5, this;
      }
      setUnprotectedHeader(e5) {
        return assertNotSet(this.#c, "setUnprotectedHeader"), this.#c = e5, this;
      }
      async sign(e5, t4) {
        if (!this.#i && !this.#c) throw new JWSInvalid("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
        if (!isDisjoint(this.#i, this.#c)) throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
        const r7 = { ...this.#i, ...this.#c };
        let s4 = true;
        if (validateCrit(JWSInvalid, /* @__PURE__ */ new Map([["b64", true]]), t4?.crit, this.#i, r7).has("b64") && (s4 = this.#i.b64, "boolean" != typeof s4)) throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
        const { alg: a7 } = r7;
        if ("string" != typeof a7 || !a7) throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
        let c3, d3, u2, h3;
        checkKeyType(a7, e5, "sign"), s4 ? (c3 = encode(this.#a), d3 = encode$1(c3)) : (d3 = this.#a, c3 = ""), this.#i ? (u2 = encode(JSON.stringify(this.#i)), h3 = encode$1(u2)) : (u2 = "", h3 = new Uint8Array());
        const f3 = concat(h3, encode$1("."), d3), m4 = await normalizeKey2(e5, a7), g4 = await (async function(e6, t5, r8) {
          const s5 = await getSigKey(e6, t5, "sign");
          checkKeyLength(e6, s5);
          const a8 = await crypto.subtle.sign(subtleAlgorithm(e6, s5.algorithm), s5, r8);
          return new Uint8Array(a8);
        })(a7, m4, f3), S3 = { signature: encode(g4), payload: c3 };
        return this.#c && (S3.header = this.#c), this.#i && (S3.protected = u2), S3;
      }
    };
    CompactSign = class {
      static {
        __name(this, "CompactSign");
      }
      #l;
      constructor(e5) {
        this.#l = new FlattenedSign(e5);
      }
      setProtectedHeader(e5) {
        return this.#l.setProtectedHeader(e5), this;
      }
      async sign(e5, t4) {
        const r7 = await this.#l.sign(e5, t4);
        if (void 0 === r7.payload) throw new TypeError("use the flattened module for creating JWS with b64: false");
        return `${r7.protected}.${r7.payload}.${r7.signature}`;
      }
    };
    SignJWT = class {
      static {
        __name(this, "SignJWT");
      }
      #i;
      #d;
      constructor(e5 = {}) {
        this.#d = new JWTClaimsBuilder(e5);
      }
      setIssuer(e5) {
        return this.#d.iss = e5, this;
      }
      setSubject(e5) {
        return this.#d.sub = e5, this;
      }
      setAudience(e5) {
        return this.#d.aud = e5, this;
      }
      setJti(e5) {
        return this.#d.jti = e5, this;
      }
      setNotBefore(e5) {
        return this.#d.nbf = e5, this;
      }
      setExpirationTime(e5) {
        return this.#d.exp = e5, this;
      }
      setIssuedAt(e5) {
        return this.#d.iat = e5, this;
      }
      setProtectedHeader(e5) {
        return this.#i = e5, this;
      }
      async sign(e5, t4) {
        const r7 = new CompactSign(this.#d.data());
        if (r7.setProtectedHeader(this.#i), Array.isArray(this.#i?.crit) && this.#i.crit.includes("b64") && false === this.#i.b64) throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
        return r7.sign(e5, t4);
      }
    };
    __name(isJWKLike, "isJWKLike");
    LocalJWKSet = class {
      static {
        __name(this, "LocalJWKSet");
      }
      #u;
      #h = /* @__PURE__ */ new WeakMap();
      constructor(e5) {
        if (!(function(e6) {
          return e6 && "object" == typeof e6 && Array.isArray(e6.keys) && e6.keys.every(isJWKLike);
        })(e5)) throw new JWKSInvalid("JSON Web Key Set malformed");
        this.#u = structuredClone(e5);
      }
      jwks() {
        return this.#u;
      }
      async getKey(e5, t4) {
        const { alg: r7, kid: s4 } = { ...e5, ...t4?.header }, a7 = (function(e6) {
          switch ("string" == typeof e6 && e6.slice(0, 2)) {
            case "RS":
            case "PS":
              return "RSA";
            case "ES":
              return "EC";
            case "Ed":
              return "OKP";
            case "ML":
              return "AKP";
            default:
              throw new JOSENotSupported('Unsupported "alg" value for a JSON Web Key Set');
          }
        })(r7), c3 = this.#u.keys.filter((e6) => {
          let t5 = a7 === e6.kty;
          if (t5 && "string" == typeof s4 && (t5 = s4 === e6.kid), !t5 || "string" != typeof e6.alg && "AKP" !== a7 || (t5 = r7 === e6.alg), t5 && "string" == typeof e6.use && (t5 = "sig" === e6.use), t5 && Array.isArray(e6.key_ops) && (t5 = e6.key_ops.includes("verify")), t5) switch (r7) {
            case "ES256":
              t5 = "P-256" === e6.crv;
              break;
            case "ES384":
              t5 = "P-384" === e6.crv;
              break;
            case "ES512":
              t5 = "P-521" === e6.crv;
              break;
            case "Ed25519":
            case "EdDSA":
              t5 = "Ed25519" === e6.crv;
          }
          return t5;
        }), { 0: d3, length: u2 } = c3;
        if (0 === u2) throw new JWKSNoMatchingKey();
        if (1 !== u2) {
          const e6 = new JWKSMultipleMatchingKeys(), t5 = this.#h;
          throw e6[Symbol.asyncIterator] = async function* () {
            for (const e7 of c3) try {
              yield await importWithAlgCache(t5, e7, r7);
            } catch {
            }
          }, e6;
        }
        return importWithAlgCache(this.#h, d3, r7);
      }
    };
    __name(importWithAlgCache, "importWithAlgCache");
    __name(createLocalJWKSet, "createLocalJWKSet");
    if ("undefined" == typeof navigator || !"Cloudflare-Workers"?.startsWith?.("Mozilla/5.0 ")) {
      eo = `${"jose"}/${"v6.2.1"}`;
    }
    to = /* @__PURE__ */ Symbol();
    ro = /* @__PURE__ */ Symbol();
    RemoteJWKSet = class {
      static {
        __name(this, "RemoteJWKSet");
      }
      #p;
      #f;
      #y;
      #m;
      #g;
      #w;
      #b;
      #v;
      #S;
      #_;
      constructor(e5, t4) {
        if (!(e5 instanceof URL)) throw new TypeError("url must be an instance of URL");
        var r7, s4;
        this.#p = new URL(e5.href), this.#f = "number" == typeof t4?.timeoutDuration ? t4?.timeoutDuration : 5e3, this.#y = "number" == typeof t4?.cooldownDuration ? t4?.cooldownDuration : 3e4, this.#m = "number" == typeof t4?.cacheMaxAge ? t4?.cacheMaxAge : 6e5, this.#b = new Headers(t4?.headers), eo && !this.#b.has("User-Agent") && this.#b.set("User-Agent", eo), this.#b.has("accept") || (this.#b.set("accept", "application/json"), this.#b.append("accept", "application/jwk-set+json")), this.#v = t4?.[to], void 0 !== t4?.[ro] && (this.#_ = t4?.[ro], r7 = t4?.[ro], s4 = this.#m, "object" == typeof r7 && null !== r7 && "uat" in r7 && "number" == typeof r7.uat && !(Date.now() - r7.uat >= s4) && "jwks" in r7 && isObject2(r7.jwks) && Array.isArray(r7.jwks.keys) && Array.prototype.every.call(r7.jwks.keys, isObject2) && (this.#g = this.#_.uat, this.#S = createLocalJWKSet(this.#_.jwks)));
      }
      pendingFetch() {
        return !!this.#w;
      }
      coolingDown() {
        return "number" == typeof this.#g && Date.now() < this.#g + this.#y;
      }
      fresh() {
        return "number" == typeof this.#g && Date.now() < this.#g + this.#m;
      }
      jwks() {
        return this.#S?.jwks();
      }
      async getKey(e5, t4) {
        this.#S && this.fresh() || await this.reload();
        try {
          return await this.#S(e5, t4);
        } catch (r7) {
          if (r7 instanceof JWKSNoMatchingKey && false === this.coolingDown()) return await this.reload(), this.#S(e5, t4);
          throw r7;
        }
      }
      async reload() {
        this.#w && ("undefined" != typeof WebSocketPair || "undefined" != typeof navigator && true || "undefined" != typeof EdgeRuntime && "vercel" === EdgeRuntime) && (this.#w = void 0), this.#w ||= (async function(e5, t4, r7, s4 = fetch) {
          const a7 = await s4(e5, { method: "GET", signal: r7, redirect: "manual", headers: t4 }).catch((e6) => {
            if ("TimeoutError" === e6.name) throw new JWKSTimeout();
            throw e6;
          });
          if (200 !== a7.status) throw new JOSEError("Expected 200 OK from the JSON Web Key Set HTTP response");
          try {
            return await a7.json();
          } catch {
            throw new JOSEError("Failed to parse the JSON Web Key Set HTTP response as JSON");
          }
        })(this.#p.href, this.#b, AbortSignal.timeout(this.#f), this.#v).then((e5) => {
          this.#S = createLocalJWKSet(e5), this.#_ && (this.#_.uat = Date.now(), this.#_.jwks = e5), this.#g = Date.now(), this.#w = void 0;
        }).catch((e5) => {
          throw this.#w = void 0, e5;
        }), await this.#w;
      }
    };
    __name(createRemoteJWKSet, "createRemoteJWKSet");
    no = "";
    __name(matchesHostPattern, "matchesHostPattern");
    __name(parseHostList, "parseHostList");
    __name(normalizeHost, "normalizeHost");
    so = defineEventHandler(async (e5) => {
      var t4;
      const r7 = useRuntimeConfig2(e5), s4 = parseHostList(String(r7.allowedHosts || "")), a7 = parseHostList(String(r7.cloudflareAccessProtectedHosts || "")), c3 = normalizeHost(String(Gt3(e5, "x-forwarded-host") || Gt3(e5, "host") || "")), d3 = normalizeHost(getRequestURL(e5).host || "");
      if ("localhost" === c3 || "127.0.0.1" === c3 || "localhost" === d3 || "127.0.0.1" === d3) return;
      const u2 = s4.some((e6) => matchesHostPattern(c3, e6));
      if (s4.length > 0 && c3 && !u2) {
        const r8 = getRequestURL(e5), a8 = null != (t4 = s4.find((e6) => !e6.startsWith("*."))) ? t4 : s4[0];
        return sendRedirect(e5, `${r8.protocol}//${a8}${r8.pathname}${r8.search}`, 308);
      }
      const h3 = "true" === String(r7.cloudflareAccessEnforce || "").trim().toLowerCase(), f3 = a7.some((e6) => matchesHostPattern(c3, e6));
      if (!h3 || !f3) return;
      const m4 = String(r7.cloudflareAccessAud || "").trim(), g4 = String(r7.cloudflareAccessJwksUrl || "").trim();
      if (!m4 || !g4) return;
      const S3 = (function(e6) {
        const t5 = Gt3(e6, "cf-access-jwt-assertion");
        if (t5 && t5.trim().length > 0) return t5.trim();
        const r8 = getCookie(e6, "CF_Authorization");
        return r8 && r8.trim().length > 0 ? r8.trim() : void 0;
      })(e5);
      if (!S3) throw createError({ statusCode: 401, statusMessage: "Missing Cloudflare Access token" });
      const _3 = (function(e6) {
        return e6.replace(/\/cdn-cgi\/access\/certs\/?$/, "");
      })(g4);
      if (!_3.startsWith("https://")) throw createError({ statusCode: 500, statusMessage: "Invalid Cloudflare Access JWKs URL configuration" });
      oo && no === g4 || (oo = createRemoteJWKSet(new URL(g4)), no = g4);
      try {
        await jwtVerify(S3, oo, { audience: m4, issuer: _3 });
      } catch {
        throw createError({ statusCode: 401, statusMessage: "Invalid Cloudflare Access token" });
      }
    });
    _lazy_1siUfB = /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_renderer(), renderer_exports)).then(function(e5) {
      return e5.F;
    }), "_lazy_1siUfB");
    ao = [{ route: "", handler: so, lazy: false, middleware: true, method: void 0 }, { route: "/api/app-context", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_app_context_get(), app_context_get_exports)), "handler"), lazy: true, middleware: false, method: "get" }, { route: "/api/auth/chat-session", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_chat_session_post(), chat_session_post_exports)), "handler"), lazy: true, middleware: false, method: "post" }, { route: "/api/auth/google/callback", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_callback_get(), callback_get_exports)), "handler"), lazy: true, middleware: false, method: "get" }, { route: "/api/auth/google/start", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_start_get(), start_get_exports)), "handler"), lazy: true, middleware: false, method: "get" }, { route: "/api/auth/logout", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_logout_post(), logout_post_exports)), "handler"), lazy: true, middleware: false, method: "post" }, { route: "/api/control-plane/dashboard", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_dashboard_get(), dashboard_get_exports)), "handler"), lazy: true, middleware: false, method: "get" }, { route: "/api/control-plane/provision", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_provision_post(), provision_post_exports)), "handler"), lazy: true, middleware: false, method: "post" }, { route: "/api/stream-video-token", handler: /* @__PURE__ */ __name(() => Promise.resolve().then(() => (init_stream_video_token_get(), stream_video_token_get_exports)), "handler"), lazy: true, middleware: false, method: "get" }, { route: "/__nuxt_error", handler: _lazy_1siUfB, lazy: true, middleware: false, method: void 0 }, { route: "/**", handler: _lazy_1siUfB, lazy: true, middleware: false, method: void 0 }];
    io = (function() {
      const e5 = useRuntimeConfig2(), t4 = createHooks(), captureError = /* @__PURE__ */ __name((e6, r8 = {}) => {
        const s5 = t4.callHookParallel("error", e6, r8).catch((e7) => {
          console.error("Error while capturing another error", e7);
        });
        if (r8.event && isEvent(r8.event)) {
          const t5 = r8.event.context.nitro?.errors;
          t5 && t5.push({ error: e6, context: r8 }), r8.event.waitUntil && r8.event.waitUntil(s5);
        }
      }, "captureError"), r7 = createApp2({ debug: destr(false), onError: /* @__PURE__ */ __name((e6, t5) => (captureError(e6, { event: t5, tags: ["request"] }), (async function(e7, t6) {
        for (const r8 of zr2) try {
          if (await r8(e7, t6, { defaultHandler }), t6.handled) return;
        } catch (e8) {
          console.error(e8);
        }
      })(e6, t5)), "onError"), onRequest: /* @__PURE__ */ __name(async (e6) => {
        e6.context.nitro = e6.context.nitro || { errors: [] };
        const t5 = e6.node.req?.__unenv__;
        t5?._platform && (e6.context = { _platform: t5?._platform, ...t5._platform, ...e6.context }), !e6.context.waitUntil && t5?.waitUntil && (e6.context.waitUntil = t5.waitUntil), e6.fetch = (t6, r8) => fetchWithEvent(e6, t6, r8, { fetch: localFetch }), e6.$fetch = (t6, r8) => fetchWithEvent(e6, t6, r8, { fetch: c3 }), e6.waitUntil = (t6) => {
          e6.context.nitro._waitUntilPromises || (e6.context.nitro._waitUntilPromises = []), e6.context.nitro._waitUntilPromises.push(t6), e6.context.waitUntil && e6.context.waitUntil(t6);
        }, e6.captureError = (t6, r8) => {
          captureError(t6, { event: e6, ...r8 });
        }, await io.hooks.callHook("request", e6).catch((t6) => {
          captureError(t6, { event: e6, tags: ["request"] });
        });
      }, "onRequest"), onBeforeResponse: /* @__PURE__ */ __name(async (e6, t5) => {
        await io.hooks.callHook("beforeResponse", e6, t5).catch((t6) => {
          captureError(t6, { event: e6, tags: ["request", "response"] });
        });
      }, "onBeforeResponse"), onAfterResponse: /* @__PURE__ */ __name(async (e6, t5) => {
        await io.hooks.callHook("afterResponse", e6, t5).catch((t6) => {
          captureError(t6, { event: e6, tags: ["request", "response"] });
        });
      }, "onAfterResponse") }), s4 = (function(e6 = {}) {
        const t5 = createRouter$1({}), r8 = {};
        let s5;
        const a8 = {}, addRoute = /* @__PURE__ */ __name((e7, s6, c5) => {
          let d4 = r8[e7];
          if (d4 || (r8[e7] = d4 = { path: e7, handlers: {} }, t5.insert(e7, d4)), Array.isArray(c5)) for (const t6 of c5) addRoute(e7, s6, t6);
          else d4.handlers[c5] = toEventHandler(s6, 0, e7);
          return a8;
        }, "addRoute");
        a8.use = a8.add = (e7, t6, r9) => addRoute(e7, t6, r9 || "all");
        for (const e7 of cr2) a8[e7] = (t6, r9) => a8.add(t6, r9, e7);
        const matchHandler = /* @__PURE__ */ __name((e7 = "/", r9 = "get") => {
          const a9 = e7.indexOf("?");
          -1 !== a9 && (e7 = e7.slice(0, Math.max(0, a9)));
          const c5 = t5.lookup(e7);
          if (!c5 || !c5.handlers) return { error: createError({ statusCode: 404, name: "Not Found", statusMessage: `Cannot find any route matching ${e7 || "/"}.` }) };
          let d4 = c5.handlers[r9] || c5.handlers.all;
          if (!d4) {
            s5 || (s5 = toRouteMatcher(t5));
            const a10 = s5.matchAll(e7).reverse();
            for (const e8 of a10) {
              if (e8.handlers[r9]) {
                d4 = e8.handlers[r9], c5.handlers[r9] = c5.handlers[r9] || d4;
                break;
              }
              if (e8.handlers.all) {
                d4 = e8.handlers.all, c5.handlers.all = c5.handlers.all || d4;
                break;
              }
            }
          }
          return d4 ? { matched: c5, handler: d4 } : { error: createError({ statusCode: 405, name: "Method Not Allowed", statusMessage: `Method ${r9} is not allowed on this route.` }) };
        }, "matchHandler"), c4 = e6.preemptive || e6.preemtive;
        return a8.handler = ir2((e7) => {
          const t6 = matchHandler(e7.path, e7.method.toLowerCase());
          if ("error" in t6) {
            if (c4) throw t6.error;
            return;
          }
          e7.context.matchedRoute = t6.matched;
          const r9 = t6.matched.params || {};
          return e7.context.params = r9, Promise.resolve(t6.handler(e7)).then((e8) => void 0 === e8 && c4 ? null : e8);
        }), a8.handler.__resolve__ = async (e7) => {
          e7 = withLeadingSlash(e7);
          const t6 = matchHandler(e7);
          if ("error" in t6) return;
          let r9 = { route: t6.matched.path, handler: t6.handler };
          if (t6.handler.__resolve__) {
            const s6 = await t6.handler.__resolve__(e7);
            if (!s6) return;
            r9 = { ...r9, ...s6 };
          }
          return r9;
        }, a8;
      })({ preemptive: true }), a7 = toNodeListener(r7), localFetch = /* @__PURE__ */ __name((e6, t5) => e6.toString().startsWith("/") ? (async function(e7, t6, r8 = {}) {
        try {
          const s5 = await b3(e7, { url: t6, ...r8 });
          return new Response(s5.body, { status: s5.status, statusText: s5.statusText, headers: v2(s5.headers) });
        } catch (e8) {
          return new Response(e8.toString(), { status: Number.parseInt(e8.statusCode || e8.code) || 500, statusText: e8.statusText });
        }
      })(a7, e6, t5).then((e7) => (function(e8) {
        return e8.headers.has("set-cookie") ? new Response(e8.body, { status: e8.status, statusText: e8.statusText, headers: normalizeCookieHeaders(e8.headers) }) : e8;
      })(e7)) : globalThis.fetch(e6, t5), "localFetch"), c3 = createFetch({ fetch: localFetch, Headers: br2, defaults: { baseURL: e5.app.baseURL } });
      var d3;
      globalThis.$fetch = c3, r7.use((d3 = { localFetch }, ir2((e6) => {
        const t5 = getRouteRules(e6);
        if (t5.headers && nr2(e6, t5.headers), t5.redirect) {
          let r8 = t5.redirect.to;
          if (r8.endsWith("/**")) {
            let s5 = e6.path;
            const a8 = t5.redirect._redirectStripBase;
            a8 && (s5 = withoutBase(s5, a8)), r8 = joinURL(r8.slice(0, -3), s5);
          } else e6.path.includes("?") && (r8 = withQuery(r8, getQuery$1(e6.path)));
          return sendRedirect(e6, r8, t5.redirect.statusCode);
        }
        if (t5.proxy) {
          let r8 = t5.proxy.to;
          if (r8.endsWith("/**")) {
            let s5 = e6.path;
            const a8 = t5.proxy._proxyStripBase;
            a8 && (s5 = withoutBase(s5, a8)), r8 = joinURL(r8.slice(0, -3), s5);
          } else e6.path.includes("?") && (r8 = withQuery(r8, getQuery$1(e6.path)));
          return proxyRequest(e6, r8, { fetch: d3.localFetch, ...t5.proxy });
        }
      })));
      for (const t5 of ao) {
        let a8 = t5.lazy ? lazyEventHandler(t5.handler) : t5.handler;
        if (t5.middleware || !t5.route) {
          const s5 = (e5.app.baseURL + (t5.route || "/")).replace(/\/+/g, "/");
          r7.use(s5, a8);
        } else {
          const e6 = getRouteRulesForPath(t5.route.replace(/:\w+|\*\*/g, "_"));
          e6.cache && (a8 = cachedEventHandler(a8, { group: "nitro/routes", ...e6.cache })), s4.use(t5.route, a8, t5.method);
        }
      }
      return r7.use(e5.app.baseURL, s4.handler), { hooks: t4, h3App: r7, router: s4, localCall: /* @__PURE__ */ __name((e6) => b3(a7, e6), "localCall"), localFetch, captureError };
    })();
    __name(useNitroApp, "useNitroApp");
    __name(defineRenderHandler, "defineRenderHandler");
    !(function(e5) {
      for (const t4 of qr) try {
        t4(e5);
      } catch (t5) {
        throw e5.captureError(t5, { tags: ["plugin"] }), t5;
      }
    })(io);
    co = { "/favicon-squircle.svg": { type: "image/svg+xml", etag: '"2ea-cC35dsdlMtqXjvii0SfuwTfGIV4"', mtime: "2026-03-16T03:07:26.621Z", size: 746, path: "../public/favicon-squircle.svg" }, "/favicon-192.webp": { type: "image/webp", etag: '"3418-4jxBK0PKNrokWoTwQpFj9lcIVTg"', mtime: "2026-03-16T03:07:26.621Z", size: 13336, path: "../public/favicon-192.webp" }, "/favicon-512.webp": { type: "image/webp", etag: '"946a-EeSflXwSgw8iSTJQuj0mY7AH8RM"', mtime: "2026-03-16T03:07:26.621Z", size: 37994, path: "../public/favicon-512.webp" }, "/favicon-round.webp": { type: "image/webp", etag: '"6dba-6KX1HKwGTmSrAUzm78Fm/wU5XR0"', mtime: "2026-03-16T03:07:26.621Z", size: 28090, path: "../public/favicon-round.webp" }, "/favicon-squircle.webp": { type: "image/webp", etag: '"1dbd2-iP5OEiQnBK2DQ0w3CIQLUICyxEU"', mtime: "2026-03-16T03:07:26.621Z", size: 121810, path: "../public/favicon-squircle.webp" }, "/favicon.webp": { type: "image/webp", etag: '"952c-aZ50T7bFnznCj7SHj/DPJ2TwZHw"', mtime: "2026-03-16T03:07:26.621Z", size: 38188, path: "../public/favicon.webp" }, "/og-preview-twitter.jpg": { type: "image/jpeg", etag: '"10551-gfhrGiAeiWKOovUqp5gnlXQdoKQ"', mtime: "2026-03-16T03:07:26.621Z", size: 66897, path: "../public/og-preview-twitter.jpg" }, "/og-preview.jpg": { type: "image/jpeg", etag: '"14391-4jy5QkUe00gEGBMgNUrXiKLcG7w"', mtime: "2026-03-16T03:07:26.621Z", size: 82833, path: "../public/og-preview.jpg" }, "/_nuxt/BR7pUcao.js": { type: "text/javascript; charset=utf-8", etag: '"12e-mQJf1k0KxfFtV57NaA6vKessjfA"', mtime: "2026-03-16T03:07:26.606Z", size: 302, path: "../public/_nuxt/BR7pUcao.js" }, "/og-preview-source.png": { type: "image/png", etag: '"4b72f-LEN2O+GsZYv+3rG7wmiZkg+lBc0"', mtime: "2026-03-16T03:07:26.622Z", size: 309039, path: "../public/og-preview-source.png" }, "/_nuxt/B7fytT72.js": { type: "text/javascript; charset=utf-8", etag: '"d54-iDt1e76nyX9geEV5vcaOf3i4mV0"', mtime: "2026-03-16T03:07:26.606Z", size: 3412, path: "../public/_nuxt/B7fytT72.js" }, "/og-preview-mobile.jpg": { type: "image/jpeg", etag: '"27ff2-zAp9VKlVM/GQp/wCXWzrpYoLx3s"', mtime: "2026-03-16T03:07:26.622Z", size: 163826, path: "../public/og-preview-mobile.jpg" }, "/_nuxt/CikukMfK.js": { type: "text/javascript; charset=utf-8", etag: '"24e9-yoXogwtWFsUrYxA+hNOPFGzMIsU"', mtime: "2026-03-16T03:07:26.607Z", size: 9449, path: "../public/_nuxt/CikukMfK.js" }, "/_nuxt/Image2.B8Xsd6n1.webp": { type: "image/webp", etag: '"17d4e-dT1yGe7pWMlzbsUadN2TPOqZjFM"', mtime: "2026-03-16T03:07:26.607Z", size: 97614, path: "../public/_nuxt/Image2.B8Xsd6n1.webp" }, "/_nuxt/Image3.CDnHpbYI.webp": { type: "image/webp", etag: '"1e9dc-E9GHWImDMgE2pgPxPuBKLM0DEso"', mtime: "2026-03-16T03:07:26.608Z", size: 125404, path: "../public/_nuxt/Image3.CDnHpbYI.webp" }, "/_nuxt/Image4.DcTIBEHd.webp": { type: "image/webp", etag: '"1078c-L5+XVw6WK67TvSFrYMtT2uif0Wc"', mtime: "2026-03-16T03:07:26.607Z", size: 67468, path: "../public/_nuxt/Image4.DcTIBEHd.webp" }, "/_nuxt/Image5.BdFpaZAz.webp": { type: "image/webp", etag: '"dc42-3Tb9kHFHARBwr8emuAonGZ+6li0"', mtime: "2026-03-16T03:07:26.607Z", size: 56386, path: "../public/_nuxt/Image5.BdFpaZAz.webp" }, "/_nuxt/error-404.C4u8F94N.css": { type: "text/css; charset=utf-8", etag: '"de0-MFKHhvBjJZWMYcWxGQpj25qc20Q"', mtime: "2026-03-16T03:07:26.608Z", size: 3552, path: "../public/_nuxt/error-404.C4u8F94N.css" }, "/_nuxt/error-500.CLa2BtMT.css": { type: "text/css; charset=utf-8", etag: '"75a-LQtz0K7L/AnHzMhFmJ0hA0RJ/R4"', mtime: "2026-03-16T03:07:26.608Z", size: 1882, path: "../public/_nuxt/error-500.CLa2BtMT.css" }, "/_nuxt/builds/latest.json": { type: "application/json", etag: '"47-tsUviCZ6TLM86m+fXPUpOHgrmjw"', mtime: "2026-03-16T03:07:26.587Z", size: 71, path: "../public/_nuxt/builds/latest.json" }, "/_nuxt/builds/meta/abf52cff-1180-41ab-9daa-6c3e9fc9ad54.json": { type: "application/json", etag: '"8b-BqWzZe/ABp9t0CJRiXplETpDaNw"', mtime: "2026-03-16T03:07:26.575Z", size: 139, path: "../public/_nuxt/builds/meta/abf52cff-1180-41ab-9daa-6c3e9fc9ad54.json" }, "/_nuxt/Image6.CTQeLaf3.webp": { type: "image/webp", etag: '"1353e-N0k1Hu8fziEylmF2w+N8hqCoRL0"', mtime: "2026-03-16T03:07:26.607Z", size: 79166, path: "../public/_nuxt/Image6.CTQeLaf3.webp" }, "/_nuxt/DoQZ4ME2.js": { type: "text/javascript; charset=utf-8", etag: '"cdf72-3RyA+YGsbY62LA+W1oXXqb528EI"', mtime: "2026-03-16T03:07:26.607Z", size: 843634, path: "../public/_nuxt/DoQZ4ME2.js" }, "/_nuxt/Image7.C0Ypg4-_.webp": { type: "image/webp", etag: '"152f2-GmR4KpCYUVzPJ19D0na/TTHOdko"', mtime: "2026-03-16T03:07:26.608Z", size: 86770, path: "../public/_nuxt/Image7.C0Ypg4-_.webp" }, "/_nuxt/entry.CktZD1Uu.css": { type: "text/css; charset=utf-8", etag: '"9a3-FpPa/NJRbHMoHxuFahWOuDvnD3k"', mtime: "2026-03-16T03:07:26.608Z", size: 2467, path: "../public/_nuxt/entry.CktZD1Uu.css" } };
    lo = { "/_nuxt/builds/meta/": { maxAge: 31536e3 }, "/_nuxt/builds/": { maxAge: 1 }, "/__spacetimedb/": { maxAge: 0 }, "/_nuxt/": { maxAge: 31536e3 } };
    uo = (function(e5) {
      const t4 = useNitroApp();
      return { async fetch(r7, a7, c3) {
        const d3 = {}, u2 = new URL(r7.url);
        if (e5.fetch) {
          const t5 = await e5.fetch(r7, a7, c3, u2, d3);
          if (t5) return t5;
        }
        return (async function(e6, t5, r8, a8 = new URL(e6.url), c4 = useNitroApp(), d4) {
          let u3;
          (function(e7) {
            return Br2.test(e7.method);
          })(e6) && (u3 = s3.from(await e6.arrayBuffer()));
          return globalThis.__env__ = t5, c4.localFetch(a8.pathname + a8.search, { context: { waitUntil: /* @__PURE__ */ __name((e7) => r8.waitUntil(e7), "waitUntil"), _platform: { cf: e6.cf, cloudflare: { request: e6, env: t5, context: r8, url: a8, ...d4 } } }, host: a8.hostname, protocol: a8.protocol, method: e6.method, headers: e6.headers, body: u3 });
        })(r7, a7, c3, u2, t4, d3);
      }, scheduled(e6, r7, s4) {
        globalThis.__env__ = r7, s4.waitUntil(t4.hooks.callHook("cloudflare:scheduled", { controller: e6, env: r7, context: s4 }));
      }, email(e6, r7, s4) {
        globalThis.__env__ = r7, s4.waitUntil(t4.hooks.callHook("cloudflare:email", { message: e6, event: e6, env: r7, context: s4 }));
      }, queue(e6, r7, s4) {
        globalThis.__env__ = r7, s4.waitUntil(t4.hooks.callHook("cloudflare:queue", { batch: e6, event: e6, env: r7, context: s4 }));
      }, tail(e6, r7, s4) {
        globalThis.__env__ = r7, s4.waitUntil(t4.hooks.callHook("cloudflare:tail", { traces: e6, env: r7, context: s4 }));
      }, trace(e6, r7, s4) {
        globalThis.__env__ = r7, s4.waitUntil(t4.hooks.callHook("cloudflare:trace", { traces: e6, env: r7, context: s4 }));
      } };
    })({ fetch(e5, t4, r7, s4) {
      if (t4.ASSETS && (function(e6 = "") {
        if (co[e6]) return true;
        for (const t5 in lo) if (e6.startsWith(t5)) return true;
        return false;
      })(s4.pathname)) return t4.ASSETS.fetch(e5);
    } });
  }
});

// .wrangler/tmp/bundle-x06FKy/middleware-loader.entry.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();

// .wrangler/tmp/bundle-x06FKy/middleware-insertion-facade.js
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();

// .output/server/index.mjs
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
init_nitro();
import "cloudflare:workers";
import "node:events";
import "node:buffer";
import "node:timers";
globalThis._importMeta_ = { url: "file:///_entry.js", env: {} };

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var drainBody = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e5) {
      console.error("Failed to drain the unused request body.", e5);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
function reduceError(e5) {
  return {
    name: e5?.name,
    message: e5?.message ?? String(e5),
    stack: e5?.stack,
    cause: e5?.cause === void 0 ? void 0 : reduceError(e5.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e5) {
    const error3 = reduceError(e5);
    return Response.json(error3, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-x06FKy/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = uo;

// node_modules/wrangler/templates/middleware/common.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-x06FKy/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
