/**
 * 简易全局状态管理 — Pub/Sub 模式
 * 组件之间不直接通信，通过 state 事件订阅/发布机制解耦
 */
const State = {
  _data: {
    activeProjects: 0,
    recommendationCount: 0,
    currentRoute: "",
  },
  _listeners: {},

  get(key) {
    return this._data[key];
  },

  set(key, value) {
    const prev = this._data[key];
    this._data[key] = value;
    if (prev !== value) {
      this._emit(key, value);
    }
  },

  on(key, fn) {
    if (!this._listeners[key]) this._listeners[key] = [];
    this._listeners[key].push(fn);
  },

  _emit(key, value) {
    (this._listeners[key] || []).forEach((fn) => fn(value));
  },
};

window.State = State;
