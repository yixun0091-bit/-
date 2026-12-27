import { r as __toESM, t as __commonJSMin } from "./rolldown-runtime-nwr4M8im.js";
import { A as LinearMipMapLinearFilter, D as IntType, E as HalfFloatType, G as RGBAFormat, H as PerspectiveCamera, I as Mesh, J as Scene, K as Raycaster, L as MeshBasicMaterial, M as Loader, N as LoadingManager, O as Layers, P as Material, Q as Texture, R as MeshNormalMaterial, S as EventDispatcher, T as FloatType, U as PlaneGeometry, V as OrthographicCamera, Y as ShaderMaterial, Z as ShortType, _ as CubeTextureLoader, a as WebGLRenderer, at as Vector3, b as DepthTexture, c as BufferAttribute, ct as WebGLRenderTarget, et as Uniform, g as ColorManagement, h as Color, i as GroundProjectedEnv, it as Vector2, j as LinearSRGBColorSpace, k as LinearFilter, l as BufferGeometry, m as Clock, n as RGBELoader, nt as UnsignedInt248Type, o as three_module_exports, ot as Vector4, p as ClampToEdgeWrapping, q as SRGBColorSpace, r as OrbitControls$1, rt as UnsignedIntType, s as BasicDepthPacking, st as WebGLCubeRenderTarget, t as EXRLoader, tt as UnsignedByteType, u as ByteType, v as DataTexture, w as FileLoader, y as DepthStencilFormat, z as NearestFilter } from "./three-core-DGGynUfN.js";
// node_modules/scheduler/cjs/scheduler.production.js
/**
* @license React
* scheduler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_scheduler_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	function push(heap, node) {
		var index = heap.length;
		heap.push(node);
		a: for (; 0 < index;) {
			var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
			if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
			else break a;
		}
	}
	function peek(heap) {
		return 0 === heap.length ? null : heap[0];
	}
	function pop(heap) {
		if (0 === heap.length) return null;
		var first = heap[0], last = heap.pop();
		if (last !== first) {
			heap[0] = last;
			a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;) {
				var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
				if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
				else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
				else break a;
			}
		}
		return first;
	}
	function compare(a, b) {
		var diff = a.sortIndex - b.sortIndex;
		return 0 !== diff ? diff : a.id - b.id;
	}
	exports.unstable_now = void 0;
	if ("object" === typeof performance && "function" === typeof performance.now) {
		var localPerformance = performance;
		exports.unstable_now = function() {
			return localPerformance.now();
		};
	} else {
		var localDate = Date, initialTime = localDate.now();
		exports.unstable_now = function() {
			return localDate.now() - initialTime;
		};
	}
	var taskQueue = [];
	var timerQueue = [];
	var taskIdCounter = 1;
	var currentTask = null;
	var currentPriorityLevel = 3;
	var isPerformingWork = !1;
	var isHostCallbackScheduled = !1;
	var isHostTimeoutScheduled = !1;
	var needsPaint = !1;
	var localSetTimeout = "function" === typeof setTimeout ? setTimeout : null;
	var localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null;
	var localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
	function advanceTimers(currentTime) {
		for (var timer = peek(timerQueue); null !== timer;) {
			if (null === timer.callback) pop(timerQueue);
			else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
			else break;
			timer = peek(timerQueue);
		}
	}
	function handleTimeout(currentTime) {
		isHostTimeoutScheduled = !1;
		advanceTimers(currentTime);
		if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
		else {
			var firstTimer = peek(timerQueue);
			null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
		}
	}
	var isMessageLoopRunning = !1;
	var taskTimeoutID = -1;
	var frameInterval = 5;
	var startTime = -1;
	function shouldYieldToHost() {
		return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
	}
	function performWorkUntilDeadline() {
		needsPaint = !1;
		if (isMessageLoopRunning) {
			var currentTime = exports.unstable_now();
			startTime = currentTime;
			var hasMoreWork = !0;
			try {
				a: {
					isHostCallbackScheduled = !1;
					isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
					isPerformingWork = !0;
					var previousPriorityLevel = currentPriorityLevel;
					try {
						b: {
							advanceTimers(currentTime);
							for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());) {
								var callback = currentTask.callback;
								if ("function" === typeof callback) {
									currentTask.callback = null;
									currentPriorityLevel = currentTask.priorityLevel;
									var continuationCallback = callback(currentTask.expirationTime <= currentTime);
									currentTime = exports.unstable_now();
									if ("function" === typeof continuationCallback) {
										currentTask.callback = continuationCallback;
										advanceTimers(currentTime);
										hasMoreWork = !0;
										break b;
									}
									currentTask === peek(taskQueue) && pop(taskQueue);
									advanceTimers(currentTime);
								} else pop(taskQueue);
								currentTask = peek(taskQueue);
							}
							if (null !== currentTask) hasMoreWork = !0;
							else {
								var firstTimer = peek(timerQueue);
								null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
								hasMoreWork = !1;
							}
						}
						break a;
					} finally {
						currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
					}
					hasMoreWork = void 0;
				}
			} finally {
				hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
			}
		}
	}
	var schedulePerformWorkUntilDeadline;
	if ("function" === typeof localSetImmediate) schedulePerformWorkUntilDeadline = function() {
		localSetImmediate(performWorkUntilDeadline);
	};
	else if ("undefined" !== typeof MessageChannel) {
		var channel = new MessageChannel(), port = channel.port2;
		channel.port1.onmessage = performWorkUntilDeadline;
		schedulePerformWorkUntilDeadline = function() {
			port.postMessage(null);
		};
	} else schedulePerformWorkUntilDeadline = function() {
		localSetTimeout(performWorkUntilDeadline, 0);
	};
	function requestHostTimeout(callback, ms) {
		taskTimeoutID = localSetTimeout(function() {
			callback(exports.unstable_now());
		}, ms);
	}
	exports.unstable_IdlePriority = 5;
	exports.unstable_ImmediatePriority = 1;
	exports.unstable_LowPriority = 4;
	exports.unstable_NormalPriority = 3;
	exports.unstable_Profiling = null;
	exports.unstable_UserBlockingPriority = 2;
	exports.unstable_cancelCallback = function(task) {
		task.callback = null;
	};
	exports.unstable_forceFrameRate = function(fps) {
		0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
	};
	exports.unstable_getCurrentPriorityLevel = function() {
		return currentPriorityLevel;
	};
	exports.unstable_next = function(eventHandler) {
		switch (currentPriorityLevel) {
			case 1:
			case 2:
			case 3:
				var priorityLevel = 3;
				break;
			default: priorityLevel = currentPriorityLevel;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_requestPaint = function() {
		needsPaint = !0;
	};
	exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
		switch (priorityLevel) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: priorityLevel = 3;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
		var currentTime = exports.unstable_now();
		"object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
		switch (priorityLevel) {
			case 1:
				var timeout = -1;
				break;
			case 2:
				timeout = 250;
				break;
			case 5:
				timeout = 0x3fffffff;
				break;
			case 4:
				timeout = 1e4;
				break;
			default: timeout = 5e3;
		}
		timeout = options + timeout;
		priorityLevel = {
			id: taskIdCounter++,
			callback,
			priorityLevel,
			startTime: options,
			expirationTime: timeout,
			sortIndex: -1
		};
		options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
		return priorityLevel;
	};
	exports.unstable_shouldYield = shouldYieldToHost;
	exports.unstable_wrapCallback = function(callback) {
		var parentPriorityLevel = currentPriorityLevel;
		return function() {
			var previousPriorityLevel = currentPriorityLevel;
			currentPriorityLevel = parentPriorityLevel;
			try {
				return callback.apply(this, arguments);
			} finally {
				currentPriorityLevel = previousPriorityLevel;
			}
		};
	};
}));
// node_modules/scheduler/index.js
var require_scheduler = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_scheduler_production();
}));
// node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var thenable = (0, payload._result)();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
// node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = Symbol.for("react.fragment");
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
// node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
/**
* @license React
* use-sync-external-store-shim.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_use_sync_external_store_shim_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var useState = React.useState;
	var useEffect = React.useEffect;
	var useLayoutEffect = React.useLayoutEffect;
	var useDebugValue = React.useDebugValue;
	function useSyncExternalStore$2(subscribe, getSnapshot) {
		var value = getSnapshot(), _useState = useState({ inst: {
			value,
			getSnapshot
		} }), inst = _useState[0].inst, forceUpdate = _useState[1];
		useLayoutEffect(function() {
			inst.value = value;
			inst.getSnapshot = getSnapshot;
			checkIfSnapshotChanged(inst) && forceUpdate({ inst });
		}, [
			subscribe,
			value,
			getSnapshot
		]);
		useEffect(function() {
			checkIfSnapshotChanged(inst) && forceUpdate({ inst });
			return subscribe(function() {
				checkIfSnapshotChanged(inst) && forceUpdate({ inst });
			});
		}, [subscribe]);
		useDebugValue(value);
		return value;
	}
	function checkIfSnapshotChanged(inst) {
		var latestGetSnapshot = inst.getSnapshot;
		inst = inst.value;
		try {
			var nextValue = latestGetSnapshot();
			return !objectIs(inst, nextValue);
		} catch (error) {
			return !0;
		}
	}
	function useSyncExternalStore$1(subscribe, getSnapshot) {
		return getSnapshot();
	}
	var shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
	exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
}));
// node_modules/use-sync-external-store/shim/index.js
var require_shim = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_use_sync_external_store_shim_production();
}));
// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
/**
* @license React
* use-sync-external-store-shim/with-selector.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_with_selector_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	var shim = require_shim();
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var useSyncExternalStore = shim.useSyncExternalStore;
	var useRef = React.useRef;
	var useEffect = React.useEffect;
	var useMemo = React.useMemo;
	var useDebugValue = React.useDebugValue;
	exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
		var instRef = useRef(null);
		if (null === instRef.current) {
			var inst = {
				hasValue: !1,
				value: null
			};
			instRef.current = inst;
		} else inst = instRef.current;
		instRef = useMemo(function() {
			function memoizedSelector(nextSnapshot) {
				if (!hasMemo) {
					hasMemo = !0;
					memoizedSnapshot = nextSnapshot;
					nextSnapshot = selector(nextSnapshot);
					if (void 0 !== isEqual && inst.hasValue) {
						var currentSelection = inst.value;
						if (isEqual(currentSelection, nextSnapshot)) return memoizedSelection = currentSelection;
					}
					return memoizedSelection = nextSnapshot;
				}
				currentSelection = memoizedSelection;
				if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
				var nextSelection = selector(nextSnapshot);
				if (void 0 !== isEqual && isEqual(currentSelection, nextSelection)) return memoizedSnapshot = nextSnapshot, currentSelection;
				memoizedSnapshot = nextSnapshot;
				return memoizedSelection = nextSelection;
			}
			var hasMemo = !1, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
			return [function() {
				return memoizedSelector(getSnapshot());
			}, null === maybeGetServerSnapshot ? void 0 : function() {
				return memoizedSelector(maybeGetServerSnapshot());
			}];
		}, [
			getSnapshot,
			getServerSnapshot,
			selector,
			isEqual
		]);
		var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
		useEffect(function() {
			inst.hasValue = !0;
			inst.value = value;
		}, [value]);
		useDebugValue(value);
		return value;
	};
}));
// node_modules/use-sync-external-store/shim/with-selector.js
var require_with_selector = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_with_selector_production();
}));
// node_modules/zustand/esm/vanilla.mjs
var import_react$1 = /* @__PURE__ */ __toESM(require_react(), 1), import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_with_selector = /* @__PURE__ */ __toESM(require_with_selector(), 1);
var createStoreImpl = (createState) => {
	let state;
	const listeners = /* @__PURE__ */ new Set();
	const setState = (partial, replace) => {
		const nextState = typeof partial === "function" ? partial(state) : partial;
		if (!Object.is(nextState, state)) {
			const previousState = state;
			state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
			listeners.forEach((listener) => listener(state, previousState));
		}
	};
	const getState = () => state;
	const getInitialState = () => initialState;
	const subscribe = (listener) => {
		listeners.add(listener);
		return () => listeners.delete(listener);
	};
	const api = {
		setState,
		getState,
		getInitialState,
		subscribe
	};
	const initialState = state = createState(setState, getState, api);
	return api;
};
var createStore$1 = ((createState) => createState ? createStoreImpl(createState) : createStoreImpl);
// node_modules/zustand/esm/traditional.mjs
var { useSyncExternalStoreWithSelector } = import_with_selector.default;
var identity = (arg) => arg;
function useStoreWithEqualityFn(api, selector = identity, equalityFn) {
	const slice = useSyncExternalStoreWithSelector(api.subscribe, api.getState, api.getInitialState, selector, equalityFn);
	import_react$1.useDebugValue(slice);
	return slice;
}
var createWithEqualityFnImpl = (createState, defaultEqualityFn) => {
	const api = createStore$1(createState);
	const useBoundStoreWithEqualityFn = (selector, equalityFn = defaultEqualityFn) => useStoreWithEqualityFn(api, selector, equalityFn);
	Object.assign(useBoundStoreWithEqualityFn, api);
	return useBoundStoreWithEqualityFn;
};
var createWithEqualityFn = ((createState, defaultEqualityFn) => createState ? createWithEqualityFnImpl(createState, defaultEqualityFn) : createWithEqualityFnImpl);
// node_modules/suspend-react/index.js
var isPromise = (promise) => typeof promise === "object" && typeof promise.then === "function";
var globalCache = [];
function shallowEqualArrays(arrA, arrB, equal = (a, b) => a === b) {
	if (arrA === arrB) return true;
	if (!arrA || !arrB) return false;
	const len = arrA.length;
	if (arrB.length !== len) return false;
	for (let i = 0; i < len; i++) if (!equal(arrA[i], arrB[i])) return false;
	return true;
}
function query(fn, keys = null, preload = false, config = {}) {
	if (keys === null) keys = [fn];
	for (const entry of globalCache) if (shallowEqualArrays(keys, entry.keys, entry.equal)) {
		if (preload) return void 0;
		if (Object.prototype.hasOwnProperty.call(entry, "error")) throw entry.error;
		if (Object.prototype.hasOwnProperty.call(entry, "response")) {
			if (config.lifespan && config.lifespan > 0) {
				if (entry.timeout) clearTimeout(entry.timeout);
				entry.timeout = setTimeout(entry.remove, config.lifespan);
			}
			return entry.response;
		}
		if (!preload) throw entry.promise;
	}
	const entry = {
		keys,
		equal: config.equal,
		remove: () => {
			const index = globalCache.indexOf(entry);
			if (index !== -1) globalCache.splice(index, 1);
		},
		promise: (isPromise(fn) ? fn : fn(...keys)).then((response) => {
			entry.response = response;
			if (config.lifespan && config.lifespan > 0) entry.timeout = setTimeout(entry.remove, config.lifespan);
		}).catch((error) => entry.error = error)
	};
	globalCache.push(entry);
	if (!preload) throw entry.promise;
}
var suspend = (fn, keys, config) => query(fn, keys, false, config);
var preload = (fn, keys, config) => void query(fn, keys, true, config);
var clear = (keys) => {
	if (keys === void 0 || keys.length === 0) globalCache.splice(0, globalCache.length);
	else {
		const entry = globalCache.find((entry) => shallowEqualArrays(keys, entry.keys, entry.equal));
		if (entry) entry.remove();
	}
};
/* @__PURE__ */ (() => {
	var e, t;
	return typeof window != "undefined" && (((e = window.document) == null ? void 0 : e.createElement) || ((t = window.navigator) == null ? void 0 : t.product) === "ReactNative");
})() ? import_react$1.useLayoutEffect : import_react$1.useEffect;
function l(e, t, i) {
	if (!e) return;
	if (i(e) === !0) return e;
	let n = t ? e.return : e.child;
	for (; n;) {
		const o = l(n, t, i);
		if (o) return o;
		n = t ? null : n.sibling;
	}
}
function b(e) {
	try {
		return Object.defineProperties(e, {
			_currentRenderer: {
				get() {
					return null;
				},
				set() {}
			},
			_currentRenderer2: {
				get() {
					return null;
				},
				set() {}
			}
		});
	} catch (t) {
		return e;
	}
}
var p$2 = /* @__PURE__ */ b(/* @__PURE__ */ import_react$1.createContext(null));
var h = class extends import_react$1.Component {
	render() {
		return /* @__PURE__ */ import_react$1.createElement(p$2.Provider, { value: this._reactInternals }, this.props.children);
	}
};
function m() {
	const e = import_react$1.useContext(p$2);
	if (e === null) throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");
	const t = import_react$1.useId();
	return import_react$1.useMemo(() => {
		for (const n of [e, e == null ? void 0 : e.alternate]) {
			if (!n) continue;
			const o = l(n, !1, (d) => {
				let s = d.memoizedState;
				for (; s;) {
					if (s.memoizedState === t) return !0;
					s = s.next;
				}
			});
			if (o) return o;
		}
	}, [e, t]);
}
var w = Symbol.for("react.context");
var E$1 = (e) => e !== null && typeof e == "object" && "$$typeof" in e && e.$$typeof === w;
function g$1() {
	const e = m(), [t] = import_react$1.useState(() => /* @__PURE__ */ new Map());
	t.clear();
	let i = e;
	for (; i;) {
		const n = i.type;
		E$1(n) && n !== p$2 && !t.has(n) && t.set(n, import_react$1.use(b(n))), i = i.return;
	}
	return t;
}
function M$1() {
	const e = g$1();
	return import_react$1.useMemo(() => Array.from(e.keys()).reduce((t, i) => (n) => /* @__PURE__ */ import_react$1.createElement(t, null, /* @__PURE__ */ import_react$1.createElement(i.Provider, {
		...n,
		value: e.get(i)
	})), (t) => /* @__PURE__ */ import_react$1.createElement(h, { ...t })), [e]);
}
function x(e) {
	if (typeof requestAnimationFrame == "function") {
		const i = requestAnimationFrame(e);
		return () => cancelAnimationFrame(i);
	}
	const t = setTimeout(e, 16);
	return () => clearTimeout(t);
}
function N() {
	if (!import_react$1.Activity) throw new Error("its-fine: useActivityBridge requires React 19.2 or later!");
	const e = m(), [t] = import_react$1.useState(() => {
		const i = [];
		let n = !1;
		l(e, !0, (u) => {
			var c, a;
			if (u.elementType === import_react$1.Activity) {
				const y = ((c = u.child) == null ? void 0 : c.tag) === 22 ? u.child.stateNode : null;
				if (typeof (y == null ? void 0 : y._visibility) != "number") throw new Error("its-fine: unsupported React Activity internals!");
				i.push(y);
			} else u.tag === 22 && ((a = u.return) == null ? void 0 : a.elementType) !== import_react$1.Activity && (n = !0);
		});
		let o = "hidden";
		const d = /* @__PURE__ */ new Set();
		let s;
		const f = {
			mounted: !1,
			connected: !1,
			subscribe(u) {
				return d.add(u), () => {
					d.delete(u);
				};
			},
			sync(u) {
				f.mounted && !f.connected && n && i.length > 0 ? s || (s = x(() => {
					s = void 0, f.sync(!0);
				})) : (s?.(), s = void 0);
				let c = o;
				if (f.mounted ? f.connected ? c = "visible" : u && (c = i.every((a) => (a._visibility & 1) !== 0) ? "visible" : "hidden") : c = "hidden", o !== c) {
					o = c;
					for (const a of d) a();
				}
			},
			Bridge({ children: u }) {
				return /* @__PURE__ */ import_react$1.createElement(import_react$1.Activity, { mode: import_react$1.useSyncExternalStore(f.subscribe, () => o, () => "hidden") }, u);
			}
		};
		return f;
	});
	return import_react$1.useInsertionEffect(() => (t.mounted = !0, queueMicrotask(() => t.sync(!1)), () => {
		t.mounted = !1, queueMicrotask(() => t.sync(!1));
	}), [t]), import_react$1.useLayoutEffect(() => (t.connected = !0, t.sync(!1), () => {
		t.connected = !1, t.sync(!0);
	}), [t]), t.Bridge;
}
// node_modules/@react-three/fiber/dist/events-e51d7528.esm.js
var import_scheduler = /* @__PURE__ */ __toESM(require_scheduler());
/**
* An SSR-friendly useLayoutEffect.
*
* React currently throws a warning when using useLayoutEffect on the server.
* To get around it, we can conditionally useEffect on the server (no-op) and
* useLayoutEffect elsewhere.
*
* @see https://github.com/facebook/react/issues/14927
*/
var useIsomorphicLayoutEffect = /* @__PURE__ */ ((_window$document, _window$navigator) => typeof window !== "undefined" && (((_window$document = window.document) == null ? void 0 : _window$document.createElement) || ((_window$navigator = window.navigator) == null ? void 0 : _window$navigator.product) === "ReactNative"))() ? import_react.useLayoutEffect : import_react.useEffect;
function useMutableCallback(fn) {
	const ref = import_react.useRef(fn);
	useIsomorphicLayoutEffect(() => void (ref.current = fn), [fn]);
	return ref;
}
function Gate({ promise, onSettled }) {
	import_react.use(promise);
	useIsomorphicLayoutEffect(onSettled, [onSettled]);
	return null;
}
/** Waits for a promise in a null subtree, re-rendering the caller once it settles either way. */
function useGate() {
	const [promise, setPromise] = import_react.useState(null);
	const onSettled = import_react.useCallback(() => setPromise(null), []);
	const waitFor = import_react.useCallback((next) => setPromise((current) => current != null ? current : Promise.resolve(next).then(() => {}, () => {})), []);
	return [promise ? /*#__PURE__*/ import_jsx_runtime.jsx(import_react.Suspense, {
		fallback: null,
		children: /*#__PURE__*/ import_jsx_runtime.jsx(Gate, {
			promise,
			onSettled
		})
	}) : null, waitFor];
}
var useActivityBridge = import_react.Activity ? N : () => import_react.Fragment;
/**
* Bridges Context, StrictMode, and Activity visibility from a primary renderer.
*/
function useBridge() {
	const fiber = m();
	const ContextBridge = M$1();
	const ActivityBridge = useActivityBridge();
	return import_react.useMemo(() => ({ children }) => {
		const Root = !!l(fiber, true, (node) => node.type === import_react.StrictMode) ? import_react.StrictMode : import_react.Fragment;
		return /*#__PURE__*/ import_jsx_runtime.jsx(Root, { children: /*#__PURE__*/ import_jsx_runtime.jsx(ActivityBridge, { children: /*#__PURE__*/ import_jsx_runtime.jsx(ContextBridge, { children }) }) });
	}, [
		fiber,
		ContextBridge,
		ActivityBridge
	]);
}
function Block({ set }) {
	useIsomorphicLayoutEffect(() => {
		set(new Promise(() => null));
		return () => set(false);
	}, [set]);
	return null;
}
var ErrorBoundary = /* @__PURE__ */ ((_ErrorBoundary) => (_ErrorBoundary = class ErrorBoundary extends import_react.Component {
	constructor(...args) {
		super(...args);
		this.state = { error: false };
	}
	componentDidCatch(err) {
		this.props.set(err);
	}
	render() {
		return this.state.error ? null : this.props.children;
	}
}, _ErrorBoundary.getDerivedStateFromError = () => ({ error: true }), _ErrorBoundary))();
/**
* Returns the instance's initial (outmost) root.
*/
function findInitialRoot(instance) {
	let root = instance.root;
	while (root.getState().previousRoot) root = root.getState().previousRoot;
	return root;
}
var isOrthographicCamera = (def) => def && def.isOrthographicCamera;
var isRef$1 = (obj) => obj && obj.hasOwnProperty("current");
var isColorRepresentation = (value) => value != null && (typeof value === "string" || typeof value === "number" || value.isColor);
var noop = () => {};
function calculateDpr(dpr) {
	var _window$devicePixelRa;
	const target = typeof window !== "undefined" ? (_window$devicePixelRa = window.devicePixelRatio) != null ? _window$devicePixelRa : 2 : 1;
	return Array.isArray(dpr) ? Math.min(Math.max(dpr[0], target), dpr[1]) : dpr;
}
/**
* Calls `onChange` whenever window.devicePixelRatio changes: moving to another display or zooming.
* Neither resizes the canvas, so resize observers won't see it. A resolution query only matches the
* current ratio, so it is re-created after every change. Returns the unsubscribe function.
*/
function watchDpr(onChange) {
	if (typeof window === "undefined" || typeof window.matchMedia !== "function" || !window.devicePixelRatio) return () => {};
	let query;
	const listen = () => {
		try {
			var _query, _query2;
			query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
			if (typeof ((_query = query) == null ? void 0 : _query.addEventListener) === "function") query.addEventListener("change", handleChange);
			else (_query2 = query) == null || _query2.addListener == null || _query2.addListener(handleChange);
		} catch {
			query = void 0;
		}
	};
	const unlisten = () => {
		var _query3, _query4;
		if (typeof ((_query3 = query) == null ? void 0 : _query3.removeEventListener) === "function") query.removeEventListener("change", handleChange);
		else (_query4 = query) == null || _query4.removeListener == null || _query4.removeListener(handleChange);
		query = void 0;
	};
	const handleChange = () => {
		unlisten();
		listen();
		onChange();
	};
	listen();
	return unlisten;
}
/**
* Returns instance root state
*/
function getRootState(obj) {
	var _r3f;
	return (_r3f = obj.__r3f) == null ? void 0 : _r3f.root.getState();
}
var is = {
	obj: (a) => a === Object(a) && !is.arr(a) && typeof a !== "function",
	fun: (a) => typeof a === "function",
	str: (a) => typeof a === "string",
	num: (a) => typeof a === "number",
	boo: (a) => typeof a === "boolean",
	und: (a) => a === void 0,
	nul: (a) => a === null,
	arr: (a) => Array.isArray(a),
	equ(a, b, { arrays = "shallow", objects = "reference", strict = true } = {}) {
		if (typeof a !== typeof b || !!a !== !!b) return false;
		if (is.str(a) || is.num(a) || is.boo(a)) return a === b;
		const isObj = is.obj(a);
		if (isObj && objects === "reference") return a === b;
		const isArr = is.arr(a);
		if (isArr && arrays === "reference") return a === b;
		if ((isArr || isObj) && a === b) return true;
		let i;
		for (i in a) if (!(i in b)) return false;
		if (isObj && arrays === "shallow" && objects === "shallow") {
			for (i in strict ? b : a) if (!is.equ(a[i], b[i], {
				strict,
				objects: "reference"
			})) return false;
		} else for (i in strict ? b : a) if (a[i] !== b[i]) return false;
		if (is.und(i)) {
			if (isArr && a.length === 0 && b.length === 0) return true;
			if (isObj && Object.keys(a).length === 0 && Object.keys(b).length === 0) return true;
			if (a !== b) return false;
		}
		return true;
	}
};
function buildGraph(object) {
	const data = {
		nodes: {},
		materials: {},
		meshes: {}
	};
	if (object) object.traverse((obj) => {
		if (obj.name) data.nodes[obj.name] = obj;
		if (obj.material && !data.materials[obj.material.name]) data.materials[obj.material.name] = obj.material;
		if (obj.isMesh && !data.meshes[obj.name]) data.meshes[obj.name] = obj;
	});
	return data;
}
function dispose(obj) {
	if (obj.type !== "Scene") obj.dispose == null || obj.dispose();
	for (const p in obj) {
		const prop = obj[p];
		if ((prop == null ? void 0 : prop.type) !== "Scene") prop == null || prop.dispose == null || prop.dispose();
	}
}
var REACT_INTERNAL_PROPS = [
	"children",
	"key",
	"ref"
];
function getInstanceProps(pendingProps) {
	const props = {};
	for (const key in pendingProps) if (!REACT_INTERNAL_PROPS.includes(key)) props[key] = pendingProps[key];
	return props;
}
function prepare(target, root, type, props) {
	const object = target;
	let instance = object == null ? void 0 : object.__r3f;
	if (!instance) {
		instance = {
			root,
			type,
			parent: null,
			children: [],
			props: getInstanceProps(props),
			object,
			eventCount: 0,
			handlers: {},
			previousVisible: void 0,
			isHidden: false
		};
		if (object) object.__r3f = instance;
	}
	return instance;
}
function resolve(root, key) {
	if (!key.includes("-")) return {
		root,
		key,
		target: root[key]
	};
	if (key in root) return {
		root,
		key,
		target: root[key]
	};
	let target = root;
	const parts = key.split("-");
	for (const part of parts) {
		if (typeof target !== "object" || target === null) {
			if (target !== void 0) {
				const remaining = parts.slice(parts.indexOf(part)).join("-");
				return {
					root: target,
					key: remaining,
					target: void 0
				};
			}
			return {
				root,
				key,
				target: void 0
			};
		}
		key = part;
		root = target;
		target = target[key];
	}
	return {
		root,
		key,
		target
	};
}
var INDEX_REGEX = /-\d+$/;
function attach(parent, child) {
	if (is.str(child.props.attach)) {
		if (INDEX_REGEX.test(child.props.attach)) {
			const index = child.props.attach.replace(INDEX_REGEX, "");
			const { root, key } = resolve(parent.object, index);
			if (!Array.isArray(root[key])) root[key] = [];
		}
		const { root, key } = resolve(parent.object, child.props.attach);
		child.previousAttach = root[key];
		root[key] = child.object;
	} else if (is.fun(child.props.attach)) child.previousAttach = child.props.attach(parent.object, child.object);
}
function detach(parent, child) {
	if (is.str(child.props.attach)) {
		const { root, key } = resolve(parent.object, child.props.attach);
		const previous = child.previousAttach;
		if (previous === void 0) delete root[key];
		else root[key] = previous;
	} else child.previousAttach == null || child.previousAttach(parent.object, child.object);
	delete child.previousAttach;
}
var RESERVED_PROPS = [
	...REACT_INTERNAL_PROPS,
	"args",
	"dispose",
	"attach",
	"object",
	"onUpdate",
	"dispose"
];
var MEMOIZED_PROTOTYPES = /* @__PURE__ */ new Map();
function getMemoizedPrototype(root) {
	let ctor = MEMOIZED_PROTOTYPES.get(root.constructor);
	try {
		if (!ctor) {
			ctor = new root.constructor();
			MEMOIZED_PROTOTYPES.set(root.constructor, ctor);
		}
	} catch (e) {}
	return ctor;
}
function diffProps(instance, newProps) {
	const changedProps = {};
	for (const prop in newProps) {
		if (RESERVED_PROPS.includes(prop)) continue;
		if (is.equ(newProps[prop], instance.props[prop])) continue;
		changedProps[prop] = newProps[prop];
		for (const other in newProps) if (other.startsWith(`${prop}-`)) changedProps[other] = newProps[other];
	}
	for (const prop in instance.props) {
		if (RESERVED_PROPS.includes(prop) || newProps.hasOwnProperty(prop)) continue;
		const { root, key } = resolve(instance.object, prop);
		if (root.constructor && root.constructor.length === 0) {
			const ctor = getMemoizedPrototype(root);
			if (!is.und(ctor)) changedProps[prop] = ctor[key];
		} else changedProps[prop] = 0;
	}
	return changedProps;
}
var colorMaps = [
	"map",
	"emissiveMap",
	"sheenColorMap",
	"specularColorMap",
	"envMap"
];
var EVENT_REGEX = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function applyProps(object, props) {
	var _instance$object;
	const instance = object.__r3f;
	const rootState = instance && findInitialRoot(instance).getState();
	const prevHandlers = instance == null ? void 0 : instance.eventCount;
	for (const prop in props) {
		let value = props[prop];
		if (RESERVED_PROPS.includes(prop)) continue;
		if (instance && EVENT_REGEX.test(prop)) {
			if (typeof value === "function") instance.handlers[prop] = value;
			else delete instance.handlers[prop];
			instance.eventCount = Object.keys(instance.handlers).length;
			continue;
		}
		if (value === void 0) continue;
		if (prop === "visible" && instance != null && instance.isHidden && instance.previousVisible !== void 0) {
			instance.previousVisible = value;
			continue;
		}
		let { root, key, target } = resolve(object, prop);
		if (target === void 0 && (typeof root !== "object" || root === null)) throw Error(`R3F: Cannot set "${prop}". Ensure it is an object before setting "${key}".`);
		if (target instanceof Layers && value instanceof Layers) target.mask = value.mask;
		else if (target instanceof Color && isColorRepresentation(value)) target.set(value);
		else if (target !== null && typeof target === "object" && typeof target.set === "function" && typeof target.copy === "function" && value != null && value.constructor && target.constructor === value.constructor) target.copy(value);
		else if (target !== null && typeof target === "object" && typeof target.set === "function" && Array.isArray(value)) {
			if (typeof target.fromArray === "function") target.fromArray(value);
			else target.set(...value);
		} else if (target !== null && typeof target === "object" && typeof target.set === "function" && typeof value === "number") {
			if (typeof target.setScalar === "function") target.setScalar(value);
			else target.set(value);
		} else if (root instanceof ShaderMaterial && key === "uniforms" && is.obj(value)) {
			if (!is.obj(root.uniforms)) root.uniforms = {};
			const uniforms = root.uniforms;
			const nextUniforms = value;
			for (const name in nextUniforms) {
				const uniform = nextUniforms[name];
				const targetUniform = uniforms[name];
				if (targetUniform) Object.assign(targetUniform, uniform);
				else uniforms[name] = { ...uniform };
			}
		} else {
			var _root$key;
			root[key] = value;
			if (rootState && !rootState.linear && colorMaps.includes(key) && (_root$key = root[key]) != null && _root$key.isTexture && root[key].format === 1023 && root[key].type === 1009) root[key].colorSpace = SRGBColorSpace;
		}
	}
	if (instance != null && instance.parent && rootState != null && rootState.internal && (_instance$object = instance.object) != null && _instance$object.isObject3D && prevHandlers !== instance.eventCount) {
		const object = instance.object;
		const index = rootState.internal.interaction.indexOf(object);
		if (index > -1) rootState.internal.interaction.splice(index, 1);
		if (instance.eventCount && object.raycast !== null) rootState.internal.interaction.push(object);
	}
	if (instance && instance.props.attach === void 0) {
		if (instance.object.isBufferGeometry) instance.props.attach = "geometry";
		else if (instance.object.isMaterial) instance.props.attach = "material";
	}
	if (instance) invalidateInstance(instance);
	return object;
}
function invalidateInstance(instance) {
	var _instance$root;
	if (!instance.parent) return;
	instance.props.onUpdate == null || instance.props.onUpdate(instance.object);
	const state = (_instance$root = instance.root) == null ? void 0 : _instance$root.getState == null ? void 0 : _instance$root.getState();
	if (state && state.internal.frames === 0) state.invalidate();
}
function updateCamera(camera, size) {
	if (camera.manual) return;
	if (isOrthographicCamera(camera)) {
		camera.left = size.width / -2;
		camera.right = size.width / 2;
		camera.top = size.height / 2;
		camera.bottom = size.height / -2;
	} else camera.aspect = size.width / size.height;
	camera.updateProjectionMatrix();
}
var isObject3D = (object) => object == null ? void 0 : object.isObject3D;
function makeId(event) {
	return (event.eventObject || event.object).uuid + "/" + event.index + event.instanceId;
}
/**
* Release pointer captures.
* This is called by releasePointerCapture in the API, and when an object is removed.
*/
function releaseInternalPointerCapture(capturedMap, obj, captures, pointerId) {
	const captureData = captures.get(obj);
	if (captureData) {
		captures.delete(obj);
		if (captures.size === 0) {
			capturedMap.delete(pointerId);
			captureData.target.releasePointerCapture(pointerId);
		}
	}
}
/** This function transfers all interactivity state from one object instance to another. Used when swapping instances due to reconstruction. */
function swapInteractivity(store, object, newObject) {
	const { internal } = store.getState();
	for (let i = 0; i < internal.interaction.length; i++) if (internal.interaction[i] === object) internal.interaction[i] = newObject;
	for (let i = 0; i < internal.initialHits.length; i++) if (internal.initialHits[i] === object) internal.initialHits[i] = newObject;
	internal.hovered.forEach((value, key) => {
		if (value.eventObject === object || value.object === object) {
			internal.hovered.delete(key);
			const next = {
				...value,
				eventObject: value.eventObject === object ? newObject : value.eventObject,
				object: value.object === object ? newObject : value.object
			};
			internal.hovered.set(makeId(next), next);
		}
	});
	internal.capturedMap.forEach((captures) => {
		for (const [key, captureData] of Array.from(captures)) {
			const { intersection } = captureData;
			if (key !== object && intersection.object !== object && intersection.eventObject !== object) continue;
			if (key === object) captures.delete(key);
			captures.set(key === object ? newObject : key, {
				...captureData,
				intersection: {
					...intersection,
					object: intersection.object === object ? newObject : intersection.object,
					eventObject: intersection.eventObject === object ? newObject : intersection.eventObject
				}
			});
		}
	});
}
function removeInteractivity(store, object) {
	const { internal } = store.getState();
	internal.interaction = internal.interaction.filter((o) => o !== object);
	internal.initialHits = internal.initialHits.filter((o) => o !== object);
	internal.hovered.forEach((value, key) => {
		if (value.eventObject === object || value.object === object) internal.hovered.delete(key);
	});
	internal.capturedMap.forEach((captures, pointerId) => {
		releaseInternalPointerCapture(internal.capturedMap, object, captures, pointerId);
	});
}
function createEvents(store) {
	/** Calculates delta */
	function calculateDistance(event) {
		const { internal } = store.getState();
		const dx = event.offsetX - internal.initialClick[0];
		const dy = event.offsetY - internal.initialClick[1];
		return Math.round(Math.sqrt(dx * dx + dy * dy));
	}
	/** Returns true if an instance has a valid pointer-event registered, this excludes scroll, clicks etc */
	function filterPointerEvents(objects) {
		return objects.filter((obj) => [
			"Move",
			"Over",
			"Enter",
			"Out",
			"Leave"
		].some((name) => {
			var _r3f;
			return (_r3f = obj.__r3f) == null ? void 0 : _r3f.handlers["onPointer" + name];
		}));
	}
	function intersect(event, filter) {
		const state = store.getState();
		const duplicates = /* @__PURE__ */ new Set();
		const intersections = [];
		const eventsObjects = filter ? filter(state.internal.interaction) : state.internal.interaction;
		for (let i = 0; i < eventsObjects.length; i++) {
			const state = getRootState(eventsObjects[i]);
			if (state) state.raycaster.camera = void 0;
		}
		if (!state.previousRoot) state.events.compute == null || state.events.compute(event, state);
		function handleRaycast(obj) {
			const state = getRootState(obj);
			if (!state || !state.events.enabled || state.raycaster.camera === null) return [];
			if (state.raycaster.camera === void 0) {
				var _state$previousRoot;
				state.events.compute == null || state.events.compute(event, state, (_state$previousRoot = state.previousRoot) == null ? void 0 : _state$previousRoot.getState());
				if (state.raycaster.camera === void 0) state.raycaster.camera = null;
			}
			return state.raycaster.camera ? state.raycaster.intersectObject(obj, true) : [];
		}
		let hits = eventsObjects.flatMap(handleRaycast).sort((a, b) => {
			const aState = getRootState(a.object);
			const bState = getRootState(b.object);
			if (!aState || !bState) return a.distance - b.distance;
			return bState.events.priority - aState.events.priority || a.distance - b.distance;
		}).filter((item) => {
			const id = makeId(item);
			if (duplicates.has(id)) return false;
			duplicates.add(id);
			return true;
		});
		if (state.events.filter) hits = state.events.filter(hits, state);
		for (const hit of hits) {
			let eventObject = hit.object;
			while (eventObject) {
				var _r3f2;
				if ((_r3f2 = eventObject.__r3f) != null && _r3f2.eventCount) intersections.push({
					...hit,
					eventObject
				});
				eventObject = eventObject.parent;
			}
		}
		if ("pointerId" in event && state.internal.capturedMap.has(event.pointerId)) {
			for (let captureData of state.internal.capturedMap.get(event.pointerId).values()) if (!duplicates.has(makeId(captureData.intersection))) intersections.push(captureData.intersection);
		}
		return intersections;
	}
	/**  Handles intersections by forwarding them to handlers */
	function handleIntersects(intersections, event, delta, callback) {
		if (intersections.length) {
			const localState = { stopped: false };
			for (const hit of intersections) {
				let state = getRootState(hit.object);
				if (!state) hit.object.traverseAncestors((obj) => {
					const parentState = getRootState(obj);
					if (parentState) {
						state = parentState;
						return false;
					}
				});
				if (state) {
					const { raycaster, pointer, camera, internal } = state;
					const unprojectedPoint = new Vector3(pointer.x, pointer.y, 0).unproject(camera);
					const hasPointerCapture = (id) => {
						var _internal$capturedMap, _internal$capturedMap2;
						return (_internal$capturedMap = (_internal$capturedMap2 = internal.capturedMap.get(id)) == null ? void 0 : _internal$capturedMap2.has(hit.eventObject)) != null ? _internal$capturedMap : false;
					};
					const setPointerCapture = (id) => {
						const captureData = {
							intersection: hit,
							target: event.target
						};
						if (internal.capturedMap.has(id)) internal.capturedMap.get(id).set(hit.eventObject, captureData);
						else internal.capturedMap.set(id, /* @__PURE__ */ new Map([[hit.eventObject, captureData]]));
						event.target.setPointerCapture(id);
					};
					const releasePointerCapture = (id) => {
						const captures = internal.capturedMap.get(id);
						if (captures) releaseInternalPointerCapture(internal.capturedMap, hit.eventObject, captures, id);
					};
					let extractEventProps = {};
					for (let prop in event) {
						let property = event[prop];
						if (typeof property !== "function") extractEventProps[prop] = property;
					}
					let raycastEvent = {
						...hit,
						...extractEventProps,
						pointer,
						intersections,
						stopped: localState.stopped,
						delta,
						unprojectedPoint,
						ray: raycaster.ray,
						camera,
						stopPropagation() {
							const capturesForPointer = "pointerId" in event && internal.capturedMap.get(event.pointerId);
							if (!capturesForPointer || capturesForPointer.has(hit.eventObject)) {
								raycastEvent.stopped = localState.stopped = true;
								if (internal.hovered.size && Array.from(internal.hovered.values()).find((i) => i.eventObject === hit.eventObject)) cancelPointer([...intersections.slice(0, intersections.indexOf(hit)), hit]);
							}
						},
						target: {
							hasPointerCapture,
							setPointerCapture,
							releasePointerCapture
						},
						currentTarget: {
							hasPointerCapture,
							setPointerCapture,
							releasePointerCapture
						},
						nativeEvent: event
					};
					callback(raycastEvent);
					if (localState.stopped === true) break;
				}
			}
		}
		return intersections;
	}
	function cancelPointer(intersections) {
		const { internal } = store.getState();
		for (const hoveredObj of internal.hovered.values()) if (!intersections.length || !intersections.find((hit) => hit.object === hoveredObj.object && hit.index === hoveredObj.index && hit.instanceId === hoveredObj.instanceId)) {
			const instance = hoveredObj.eventObject.__r3f;
			internal.hovered.delete(makeId(hoveredObj));
			if (instance != null && instance.eventCount) {
				const handlers = instance.handlers;
				const data = {
					...hoveredObj,
					intersections
				};
				handlers.onPointerOut == null || handlers.onPointerOut(data);
				handlers.onPointerLeave == null || handlers.onPointerLeave(data);
			}
		}
	}
	function pointerMissed(event, objects) {
		for (let i = 0; i < objects.length; i++) {
			const instance = objects[i].__r3f;
			instance == null || instance.handlers.onPointerMissed == null || instance.handlers.onPointerMissed(event);
		}
	}
	function handlePointer(name) {
		switch (name) {
			case "onPointerLeave":
			case "onPointerCancel": return () => cancelPointer([]);
			case "onLostPointerCapture": return (event) => {
				const { internal } = store.getState();
				if ("pointerId" in event && internal.capturedMap.has(event.pointerId)) requestAnimationFrame(() => {
					if (internal.capturedMap.has(event.pointerId)) {
						internal.capturedMap.delete(event.pointerId);
						cancelPointer([]);
					}
				});
			};
		}
		return function handleEvent(event) {
			const { onPointerMissed, internal } = store.getState();
			internal.lastEvent.current = event;
			const isPointerMove = name === "onPointerMove";
			const isClickEvent = name === "onClick" || name === "onContextMenu" || name === "onDoubleClick";
			const hits = intersect(event, isPointerMove ? filterPointerEvents : void 0);
			const delta = isClickEvent ? calculateDistance(event) : 0;
			if (name === "onPointerDown") {
				internal.initialClick = [event.offsetX, event.offsetY];
				internal.initialHits = hits.map((hit) => hit.eventObject);
			}
			if (isClickEvent && !hits.length) {
				if (delta <= 2) {
					pointerMissed(event, internal.interaction);
					if (onPointerMissed) onPointerMissed(event);
				}
			}
			if (isPointerMove) cancelPointer(hits);
			function onIntersect(data) {
				const eventObject = data.eventObject;
				const instance = eventObject.__r3f;
				if (!(instance != null && instance.eventCount)) return;
				const handlers = instance.handlers;
				if (isPointerMove) {
					if (handlers.onPointerOver || handlers.onPointerEnter || handlers.onPointerOut || handlers.onPointerLeave) {
						const id = makeId(data);
						const hoveredItem = internal.hovered.get(id);
						if (!hoveredItem) {
							internal.hovered.set(id, data);
							handlers.onPointerOver == null || handlers.onPointerOver(data);
							handlers.onPointerEnter == null || handlers.onPointerEnter(data);
						} else if (hoveredItem.stopped) data.stopPropagation();
					}
					handlers.onPointerMove == null || handlers.onPointerMove(data);
				} else {
					const handler = handlers[name];
					if (handler) {
						if (!isClickEvent || internal.initialHits.includes(eventObject)) {
							pointerMissed(event, internal.interaction.filter((object) => !internal.initialHits.includes(object)));
							handler(data);
						}
					} else if (isClickEvent && internal.initialHits.includes(eventObject)) pointerMissed(event, internal.interaction.filter((object) => !internal.initialHits.includes(object)));
				}
			}
			handleIntersects(hits, event, delta, onIntersect);
		};
	}
	return { handlePointer };
}
var isPromiseLike = (value) => typeof (value == null ? void 0 : value.then) === "function";
/** A promise tagged with its state, the protocol React's `use` reads */
var fulfilled = (value) => Object.assign(Promise.resolve(value), {
	status: "fulfilled",
	value
});
var rejected = (reason) => {
	const promise = Promise.reject(reason);
	promise.catch(() => {});
	return Object.assign(promise, {
		status: "rejected",
		reason
	});
};
/** A pending promise, settled once from outside. Its `status` updates the moment it settles */
var deferred = () => {
	let resolve;
	let reject;
	const promise = new Promise((yes, no) => {
		resolve = (value) => {
			Object.assign(promise, {
				status: "fulfilled",
				value
			});
			yes(value);
		};
		reject = (reason) => {
			Object.assign(promise, {
				status: "rejected",
				reason
			});
			no(reason);
		};
	});
	promise.status = "pending";
	promise.catch(() => {});
	return {
		promise,
		resolve,
		reject
	};
};
/** Renderer creation and resource release. Root lifetime decides when release is safe. */
var isRenderer = (def) => !!(def != null && def.render);
/** The renderer to configure, or a promise for one from an async factory */
function createRenderer(canvas, gl) {
	const defaults = {
		canvas,
		powerPreference: "high-performance",
		antialias: true,
		alpha: true
	};
	if (typeof gl === "function") return gl(defaults);
	if (isRenderer(gl)) return gl;
	return new WebGLRenderer({
		...defaults,
		...gl
	});
}
/**
* Frees a renderer R3F built. WebGLRenderer.dispose() releases programs and caches but keeps its
* context until garbage collection, and browsers cap live WebGL contexts, so the context is lost
* after it. A WebGPURenderer (from a factory) releases its device and context inside dispose().
*/
function disposeRenderer(gl) {
	if ((gl.hasInitialized == null ? void 0 : gl.hasInitialized()) === false) return;
	const disposed = attempt$1(() => {
		var _gl$renderLists;
		return gl.dispose ? gl.dispose() : (_gl$renderLists = gl.renderLists) == null ? void 0 : _gl$renderLists.dispose == null ? void 0 : _gl$renderLists.dispose();
	});
	if (isPromiseLike(disposed)) return Promise.resolve(disposed).catch((error) => console.warn("[R3F] Error disposing renderer", error)).then(() => attempt$1(() => gl.forceContextLoss == null ? void 0 : gl.forceContextLoss()));
	attempt$1(() => gl.forceContextLoss == null ? void 0 : gl.forceContextLoss());
}
/** Owned renderers are disposed. Caller-provided renderers release caches and their context. */
function releaseRenderer(gl, owned) {
	if (!gl) return;
	if (owned) return disposeRenderer(gl);
	attempt$1(() => {
		var _gl$renderLists2;
		return (_gl$renderLists2 = gl.renderLists) == null ? void 0 : _gl$renderLists2.dispose == null ? void 0 : _gl$renderLists2.dispose();
	});
	attempt$1(() => gl.forceContextLoss == null ? void 0 : gl.forceContextLoss());
}
function attempt$1(step) {
	try {
		return step();
	} catch (error) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", error);
	}
}
var context = /* @__PURE__ */ import_react.createContext(null);
var createStore = (invalidate, advance) => {
	const rootStore = createWithEqualityFn((set, get) => {
		const position = new Vector3();
		const defaultTarget = new Vector3();
		const tempTarget = new Vector3();
		function getCurrentViewport(camera = get().camera, target = defaultTarget, size = get().size) {
			const { width, height, top, left } = size;
			const aspect = width / height;
			if (target.isVector3) tempTarget.copy(target);
			else tempTarget.set(...target);
			const distance = camera.getWorldPosition(position).distanceTo(tempTarget);
			if (isOrthographicCamera(camera)) return {
				width: width / camera.zoom,
				height: height / camera.zoom,
				top,
				left,
				factor: 1,
				distance,
				aspect
			};
			else {
				const fov = camera.fov * Math.PI / 180;
				const h = 2 * Math.tan(fov / 2) * distance;
				const w = h * (width / height);
				return {
					width: w,
					height: h,
					top,
					left,
					factor: width / w,
					distance,
					aspect
				};
			}
		}
		let performanceTimeout = void 0;
		const setPerformanceCurrent = (current) => set((state) => ({ performance: {
			...state.performance,
			current
		} }));
		const pointer = new Vector2();
		return {
			set,
			get,
			gl: null,
			camera: null,
			raycaster: null,
			events: {
				priority: 1,
				enabled: true,
				connected: false
			},
			scene: null,
			xr: null,
			invalidate: (frames = 1) => invalidate(get(), frames),
			advance: (timestamp, runGlobalEffects) => advance(timestamp, runGlobalEffects, get()),
			legacy: false,
			linear: false,
			flat: false,
			controls: null,
			clock: new Clock(),
			pointer,
			mouse: pointer,
			frameloop: "always",
			onPointerMissed: void 0,
			performance: {
				current: 1,
				min: .5,
				max: 1,
				debounce: 200,
				regress: () => {
					const state = get();
					if (performanceTimeout) clearTimeout(performanceTimeout);
					if (state.performance.current !== state.performance.min) setPerformanceCurrent(state.performance.min);
					performanceTimeout = setTimeout(() => setPerformanceCurrent(get().performance.max), state.performance.debounce);
				}
			},
			size: {
				width: 0,
				height: 0,
				top: 0,
				left: 0
			},
			viewport: {
				initialDpr: 0,
				dpr: 0,
				width: 0,
				height: 0,
				top: 0,
				left: 0,
				aspect: 0,
				distance: 0,
				factor: 0,
				getCurrentViewport
			},
			setEvents: (events) => set((state) => ({
				...state,
				events: {
					...state.events,
					...events
				}
			})),
			setSize: (width, height, top = 0, left = 0) => {
				const camera = get().camera;
				const size = {
					width,
					height,
					top,
					left
				};
				set((state) => ({
					size,
					viewport: {
						...state.viewport,
						...getCurrentViewport(camera, defaultTarget, size)
					}
				}));
			},
			setDpr: (dpr) => set((state) => {
				const resolved = calculateDpr(dpr);
				return { viewport: {
					...state.viewport,
					dpr: resolved,
					initialDpr: state.viewport.initialDpr || resolved
				} };
			}),
			setFrameloop: (frameloop = "always") => {
				const clock = get().clock;
				clock.stop();
				clock.elapsedTime = 0;
				if (frameloop !== "never") {
					clock.start();
					clock.elapsedTime = 0;
				}
				set(() => ({ frameloop }));
			},
			previousRoot: void 0,
			internal: {
				interaction: [],
				hovered: /* @__PURE__ */ new Map(),
				subscribers: [],
				initialClick: [0, 0],
				initialHits: [],
				capturedMap: /* @__PURE__ */ new Map(),
				lastEvent: /*#__PURE__*/ import_react.createRef(),
				active: false,
				frames: 0,
				priority: 0,
				subscribe: (ref, priority, store) => {
					const internal = get().internal;
					internal.priority = internal.priority + (priority > 0 ? 1 : 0);
					internal.subscribers.push({
						ref,
						priority,
						store
					});
					internal.subscribers = internal.subscribers.sort((a, b) => a.priority - b.priority);
					return () => {
						const internal = get().internal;
						if (internal != null && internal.subscribers) {
							internal.priority = internal.priority - (priority > 0 ? 1 : 0);
							internal.subscribers = internal.subscribers.filter((s) => s.ref !== ref);
						}
					};
				}
			}
		};
	});
	const state = rootStore.getState();
	let oldSize = state.size;
	let oldDpr = state.viewport.dpr;
	let oldCamera = state.camera;
	rootStore.subscribe(() => {
		const { camera, size, viewport, gl, set } = rootStore.getState();
		if (size.width !== oldSize.width || size.height !== oldSize.height || viewport.dpr !== oldDpr) {
			oldSize = size;
			oldDpr = viewport.dpr;
			updateCamera(camera, size);
			if (viewport.dpr > 0) gl.setPixelRatio(viewport.dpr);
			const updateStyle = typeof HTMLCanvasElement !== "undefined" && gl.domElement instanceof HTMLCanvasElement;
			gl.setSize(size.width, size.height, updateStyle);
		}
		if (camera !== oldCamera) {
			oldCamera = camera;
			set((state) => ({ viewport: {
				...state.viewport,
				...state.viewport.getCurrentViewport(camera)
			} }));
		}
	});
	rootStore.subscribe((state) => invalidate(state));
	return rootStore;
};
/**
* Returns the R3F Canvas' Zustand store. Useful for [transient updates](https://github.com/pmndrs/zustand#transient-updates-for-often-occurring-state-changes).
* @see https://docs.pmnd.rs/react-three-fiber/api/hooks#usestore
*/
function useStore() {
	const store = import_react.useContext(context);
	if (!store) throw new Error("R3F: Hooks can only be used within the Canvas component!");
	return store;
}
/**
* Accesses R3F's internal state, containing renderer, canvas, scene, etc.
* @see https://docs.pmnd.rs/react-three-fiber/api/hooks#usethree
*/
function useThree(selector = (state) => state, equalityFn) {
	return useStore()(selector, equalityFn);
}
/**
* Executes a callback before render in a shared frame loop.
* Can order effects with render priority or manually render with a positive priority.
* @see https://docs.pmnd.rs/react-three-fiber/api/hooks#useframe
*/
function useFrame(callback, renderPriority = 0) {
	const store = useStore();
	const subscribe = store.getState().internal.subscribe;
	const ref = useMutableCallback(callback);
	useIsomorphicLayoutEffect(() => subscribe(ref, renderPriority, store), [
		renderPriority,
		subscribe,
		store
	]);
	return null;
}
var memoizedLoaders = /* @__PURE__ */ new WeakMap();
var isConstructor = (value) => {
	var _value$prototype;
	return typeof value === "function" && (value == null ? void 0 : (_value$prototype = value.prototype) == null ? void 0 : _value$prototype.constructor) === value;
};
function loadingFn(extensions, onProgress) {
	return function(Proto, ...input) {
		let loader;
		if (isConstructor(Proto)) {
			loader = memoizedLoaders.get(Proto);
			if (!loader) {
				loader = new Proto();
				memoizedLoaders.set(Proto, loader);
			}
		} else loader = Proto;
		if (extensions) extensions(loader);
		return Promise.all(input.map((input) => new Promise((res, reject) => loader.load(input, (data) => {
			if (isObject3D(data == null ? void 0 : data.scene)) Object.assign(data, buildGraph(data.scene));
			res(data);
		}, onProgress, (error) => reject(/* @__PURE__ */ new Error(`Could not load ${input}: ${error == null ? void 0 : error.message}`))))));
	};
}
/**
* Synchronously loads and caches assets with a three loader.
*
* Note: this hook's caller must be wrapped with `React.Suspense`
* @see https://docs.pmnd.rs/react-three-fiber/api/hooks#useloader
*/
function useLoader(loader, input, extensions, onProgress) {
	const keys = Array.isArray(input) ? input : [input];
	const results = suspend(loadingFn(extensions, onProgress), [loader, ...keys], { equal: is.equ });
	return Array.isArray(input) ? results : results[0];
}
/**
* Preloads an asset into cache as a side-effect.
*/
useLoader.preload = function(loader, input, extensions) {
	const keys = Array.isArray(input) ? input : [input];
	return preload(loadingFn(extensions), [loader, ...keys]);
};
/**
* Removes a loaded asset from cache.
*/
useLoader.clear = function(loader, input) {
	return clear([loader, ...Array.isArray(input) ? input : [input]]);
};
/**
* @license React
* react-reconciler-constants.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/ var t = 1;
var o = 8;
var r = 32;
var e = 2;
var i$1$1 = 268435456;
/** What a root has applied, so its next configuration applies only what changed */
var shallow = { objects: "shallow" };
function computeInitialSize(canvas, size) {
	if (!size && typeof HTMLCanvasElement !== "undefined" && canvas instanceof HTMLCanvasElement && canvas.parentElement) {
		const { width, height, top, left } = canvas.parentElement.getBoundingClientRect();
		return {
			width,
			height,
			top,
			left
		};
	} else if (!size && typeof OffscreenCanvas !== "undefined" && canvas instanceof OffscreenCanvas) return {
		width: canvas.width,
		height: canvas.height,
		top: 0,
		left: 0
	};
	return {
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		...size
	};
}
/**
* Applies the inputs that changed since the last configuration applied in full, to a root whose
* renderer is installed. A runtime change, such as setFrameloop or an edit to gl.shadowMap, lasts
* until its input changes. The pixel ratio instead follows the device on every call. Objects and
* arrays compare shallowly, so an equal inline value is unchanged.
*/
function applyRootConfiguration({ store, configuration }, canvas, props) {
	const { gl: glConfig, scene: sceneOptions, camera: cameraOptions, shadows = false, linear = false, flat = false, legacy = false, frameloop = "always", dpr = [1, 2], performance, onPointerMissed } = props;
	const size = computeInitialSize(canvas, props.size);
	const next = {
		...props,
		shadows,
		linear,
		flat,
		legacy,
		frameloop,
		size
	};
	const state = store.getState();
	const gl = state.gl;
	const last = configuration.previous;
	const changed = (key) => !last || !is.equ(next[key], last[key], shallow);
	configuration.previous = void 0;
	let raycaster = state.raycaster;
	if (!raycaster) state.set({ raycaster: raycaster = new Raycaster() });
	if (changed("raycaster")) {
		var _props$raycaster;
		const { params, ...options } = (_props$raycaster = props.raycaster) != null ? _props$raycaster : {};
		applyProps(raycaster, {
			...options,
			params: {
				...raycaster.params,
				...params
			}
		});
	}
	if (!state.camera || state.camera === configuration.camera && changed("camera")) {
		configuration.camera = cameraOptions;
		const isCamera = cameraOptions == null ? void 0 : cameraOptions.isCamera;
		const camera = isCamera ? cameraOptions : props.orthographic ? new OrthographicCamera(0, 0, 0, 0, .1, 1e3) : new PerspectiveCamera(75, 0, .1, 1e3);
		if (!isCamera) {
			camera.position.z = 5;
			if (cameraOptions) {
				applyProps(camera, cameraOptions);
				if (!camera.manual) {
					if ("aspect" in cameraOptions || "left" in cameraOptions || "right" in cameraOptions || "bottom" in cameraOptions || "top" in cameraOptions) {
						camera.manual = true;
						camera.updateProjectionMatrix();
					}
				}
			}
			if (!state.camera && !(cameraOptions != null && cameraOptions.rotation)) camera.lookAt(0, 0, 0);
		}
		state.set({ camera });
		raycaster.camera = camera;
	}
	if (!state.scene) {
		let scene;
		if (sceneOptions != null && sceneOptions.isScene) {
			scene = sceneOptions;
			prepare(scene, store, "", {});
		} else {
			scene = new Scene();
			prepare(scene, store, "", {});
			if (sceneOptions) applyProps(scene, sceneOptions);
		}
		state.set({ scene });
	}
	if (props.events && !state.events.handlers) state.set({ events: props.events(store) });
	if (changed("size")) state.setSize(size.width, size.height, size.top, size.left);
	if (state.viewport.dpr !== calculateDpr(dpr)) state.setDpr(dpr);
	if (changed("frameloop")) state.setFrameloop(frameloop);
	if (changed("onPointerMissed")) state.set({ onPointerMissed });
	if (performance && changed("performance")) state.set((state) => ({ performance: {
		...state.performance,
		...performance
	} }));
	if (!state.xr) {
		var _gl$xr;
		const handleXRFrame = (timestamp, frame) => {
			const state = store.getState();
			if (state.frameloop === "never") return;
			advance(timestamp, true, state, frame);
		};
		const handleSessionChange = () => {
			const state = store.getState();
			state.gl.xr.enabled = state.gl.xr.isPresenting;
			state.gl.xr.setAnimationLoop(state.gl.xr.isPresenting ? handleXRFrame : null);
			if (!state.gl.xr.isPresenting) invalidate(state);
		};
		const xr = {
			connect() {
				const gl = store.getState().gl;
				gl.xr.addEventListener("sessionstart", handleSessionChange);
				gl.xr.addEventListener("sessionend", handleSessionChange);
			},
			disconnect() {
				const gl = store.getState().gl;
				gl.xr.removeEventListener("sessionstart", handleSessionChange);
				gl.xr.removeEventListener("sessionend", handleSessionChange);
			}
		};
		if (typeof ((_gl$xr = gl.xr) == null ? void 0 : _gl$xr.addEventListener) === "function") xr.connect();
		state.set({ xr });
	}
	if (gl.shadowMap && changed("shadows")) {
		const oldEnabled = gl.shadowMap.enabled;
		const oldType = gl.shadowMap.type;
		gl.shadowMap.enabled = !!shadows;
		if (is.boo(shadows)) gl.shadowMap.type = 2;
		else if (is.str(shadows)) {
			var _types$shadows;
			const types = {
				basic: 0,
				percentage: 1,
				soft: 2,
				variance: 3
			};
			gl.shadowMap.type = (_types$shadows = types[shadows]) != null ? _types$shadows : 2;
		} else if (is.obj(shadows)) Object.assign(gl.shadowMap, shadows);
		if (oldEnabled !== gl.shadowMap.enabled || oldType !== gl.shadowMap.type) gl.shadowMap.needsUpdate = true;
	}
	const glProps = glConfig && !is.fun(glConfig) && !isRenderer(glConfig) ? glConfig : void 0;
	if (changed("legacy")) {
		ColorManagement.enabled = !legacy;
		state.set({ legacy });
	}
	if (changed("linear")) {
		if ((glProps == null ? void 0 : glProps.outputColorSpace) === void 0) gl.outputColorSpace = linear ? LinearSRGBColorSpace : SRGBColorSpace;
		state.set({ linear });
	}
	if (changed("flat")) {
		if ((glProps == null ? void 0 : glProps.toneMapping) === void 0) gl.toneMapping = flat ? 0 : 4;
		state.set({ flat });
	}
	if (glProps && changed("gl")) applyProps(gl, glProps);
	configuration.previous = next;
}
/**
* Moving to another display or zooming changes window.devicePixelRatio without resizing the canvas,
* so nothing configures the root again. Resolves the ratio the way configuration does, from the last
* applied dpr. Returns the function that stops following.
*/
function followDpr(root) {
	const xr = () => {
		var _root$store$getState$;
		return (_root$store$getState$ = root.store.getState().gl) == null ? void 0 : _root$store$getState$.xr;
	};
	const follow = () => {
		var _xr, _xr2, _xr3, _last$dpr;
		const state = root.store.getState();
		if ((_xr = xr()) != null && _xr.isPresenting || (_xr2 = xr()) != null && _xr2.getSession != null && _xr2.getSession()) {
			xr().addEventListener("sessionend", follow);
			return;
		}
		(_xr3 = xr()) == null || _xr3.removeEventListener == null || _xr3.removeEventListener("sessionend", follow);
		const last = root.configuration.previous;
		if (!last) return;
		const dpr = (_last$dpr = last.dpr) != null ? _last$dpr : [1, 2];
		if (state.viewport.dpr !== calculateDpr(dpr)) state.setDpr(dpr);
	};
	const unwatch = watchDpr(follow);
	return () => {
		var _xr4;
		unwatch();
		(_xr4 = xr()) == null || _xr4.removeEventListener == null || _xr4.removeEventListener("sessionend", follow);
	};
}
var packageData = {
	name: "@react-three/fiber",
	version: "9.8.2",
	description: "A React renderer for Threejs",
	keywords: [
		"react",
		"renderer",
		"fiber",
		"three",
		"threejs"
	],
	author: "Paul Henschel (https://github.com/drcmda)",
	license: "MIT",
	maintainers: [
		"Josh Ellis (https://github.com/joshuaellis)",
		"Cody Bennett (https://github.com/codyjasonbennett)",
		"Kris Baumgarter (https://github.com/krispya)"
	],
	bugs: { url: "https://github.com/pmndrs/react-three-fiber/issues" },
	homepage: "https://github.com/pmndrs/react-three-fiber#readme",
	repository: {
		type: "git",
		url: "git+https://github.com/pmndrs/react-three-fiber.git"
	},
	collective: {
		type: "opencollective",
		url: "https://opencollective.com/react-three-fiber"
	},
	main: "dist/react-three-fiber.cjs.js",
	module: "dist/react-three-fiber.esm.js",
	types: "dist/react-three-fiber.cjs.d.ts",
	"react-native": "native/dist/react-three-fiber-native.cjs.js",
	files: [
		"dist",
		"native",
		"react-reconciler",
		"CHANGELOG.md"
	],
	sideEffects: false,
	preconstruct: { entrypoints: ["index.tsx", "native.tsx"] },
	scripts: { prebuild: "cp ../../readme.md readme.md" },
	devDependencies: {
		"@types/react-reconciler": "^0.33.0",
		"react-reconciler": "^0.34.0"
	},
	dependencies: {
		"@babel/runtime": "^7.17.8",
		"@types/webxr": "*",
		"base64-js": "^1.5.1",
		buffer: "^6.0.3",
		"its-fine": "^2.1.1",
		"react-use-measure": "^2.1.7",
		scheduler: "^0.28.0",
		"suspend-react": "^0.1.3",
		"use-sync-external-store": "^1.4.0",
		zustand: "^5.0.3"
	},
	peerDependencies: {
		expo: ">=43.0",
		"expo-asset": ">=8.4",
		"expo-file-system": ">=11.0",
		"expo-gl": ">=11.0",
		react: ">=19 <19.4",
		"react-dom": ">=19 <19.4",
		"react-native": ">=0.78",
		three: ">=0.156"
	},
	peerDependenciesMeta: {
		"react-dom": { optional: true },
		"react-native": { optional: true },
		expo: { optional: true },
		"expo-asset": { optional: true },
		"expo-file-system": { optional: true },
		"expo-gl": { optional: true }
	}
};
function $1(Ut) {
	return Ut && Ut.__esModule && Object.prototype.hasOwnProperty.call(Ut, "default") ? Ut.default : Ut;
}
var S0 = { exports: {} };
var Ob = { exports: {} };
/**
* @license React
* react-reconciler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
Ob.exports;
var P1;
function Q1() {
	return P1 || (P1 = 1, function(Ut) {
		Ut.exports = function(m) {
			function et(t, r, a, l) {
				return new Fe(t, r, a, l);
			}
			function zf() {}
			function F(t) {
				var r = "https://react.dev/errors/" + t;
				if (1 < arguments.length) {
					r += "?args[]=" + encodeURIComponent(arguments[1]);
					for (var a = 2; a < arguments.length; a++) r += "&args[]=" + encodeURIComponent(arguments[a]);
				}
				return "Minified React error #" + t + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
			}
			function Ef(t) {
				for (var r = t, a = r; a && !a.alternate;) r = a, r.flags & 4098 && (t = r.return), a = r.return;
				for (; r.return;) r = r.return;
				return r.tag === 3 ? t : null;
			}
			function pc(t) {
				if (Ef(t) !== t) throw Error(F(188));
			}
			function hc(t) {
				var r = t.alternate;
				if (!r) {
					if (r = Ef(t), r === null) throw Error(F(188));
					return r !== t ? null : t;
				}
				for (var a = t, l = r;;) {
					var c = a.return;
					if (c === null) break;
					var d = c.alternate;
					if (d === null) {
						if (l = c.return, l !== null) {
							a = l;
							continue;
						}
						break;
					}
					if (c.child === d.child) {
						for (d = c.child; d;) {
							if (d === a) return pc(c), t;
							if (d === l) return pc(c), r;
							d = d.sibling;
						}
						throw Error(F(188));
					}
					if (a.return !== l.return) a = c, l = d;
					else {
						for (var h = !1, y = c.child; y;) {
							if (y === a) {
								h = !0, a = c, l = d;
								break;
							}
							if (y === l) {
								h = !0, l = c, a = d;
								break;
							}
							y = y.sibling;
						}
						if (!h) {
							for (y = d.child; y;) {
								if (y === a) {
									h = !0, a = d, l = c;
									break;
								}
								if (y === l) {
									h = !0, l = d, a = c;
									break;
								}
								y = y.sibling;
							}
							if (!h) throw Error(F(189));
						}
					}
					if (a.alternate !== l) throw Error(F(190));
				}
				if (a.tag !== 3) throw Error(F(188));
				return a.stateNode.current === a ? t : r;
			}
			function mc(t) {
				var r = t.tag;
				if (r === 5 || r === 26 || r === 27 || r === 6) return t;
				for (t = t.child; t !== null;) {
					if (r = mc(t), r !== null) return r;
					t = t.sibling;
				}
				return null;
			}
			function ht(t) {
				var r = t.tag;
				if (r === 5 || r === 26 || r === 27 || r === 6) return t;
				for (t = t.child; t !== null;) {
					if (t.tag !== 4 && (r = ht(t), r !== null)) return r;
					t = t.sibling;
				}
				return null;
			}
			function Ss(t) {
				return t === null || typeof t != "object" ? null : (t = ki && t[ki] || t["@@iterator"], typeof t == "function" ? t : null);
			}
			function gc(t) {
				if (t == null) return null;
				if (typeof t == "function") return t.$$typeof === Po ? null : t.displayName || t.name || null;
				if (typeof t == "string") return t;
				switch (t) {
					case wo: return "Fragment";
					case Pu: return "Profiler";
					case md: return "StrictMode";
					case xu: return "Suspense";
					case Cu: return "SuspenseList";
					case zu: return "Activity";
					case yd: return "ViewTransition";
				}
				if (typeof t == "object") switch (t.$$typeof) {
					case Si: return "Portal";
					case Vr: return t.displayName || "Context";
					case gd: return (t._context.displayName || "Context") + ".Consumer";
					case bd:
						var r = t.render;
						return t = t.displayName, t || (t = r.displayName || r.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
					case Fl: return r = t.displayName || null, r !== null ? r : gc(t.type) || "Memo";
					case Ra:
						r = t._payload, t = t._init;
						try {
							return gc(t(r));
						} catch {}
				}
				return null;
			}
			function oo(t) {
				return { current: t };
			}
			function W(t) {
				0 > Wa || (t.current = Ml[Wa], Ml[Wa] = null, Wa--);
			}
			function Te(t, r) {
				Wa++, Ml[Wa] = t.current, t.current = r;
			}
			function k0(t) {
				return t >>>= 0, t === 0 ? 32 : 31 - (Fd(t) / lh | 0) | 0;
			}
			function ma(t) {
				var r = t & 42;
				if (r !== 0) return r;
				switch (t & -t) {
					case 1: return 1;
					case 2: return 2;
					case 4: return 4;
					case 8: return 8;
					case 16: return 16;
					case 32: return 32;
					case 64: return 64;
					case 128: return 128;
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072: return t & -t;
					case 262144:
					case 524288:
					case 1048576:
					case 2097152: return t & 3932160;
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432: return t & 62914560;
					case 67108864: return 67108864;
					case 0x8000000: return 0x8000000;
					case 268435456: return 268435456;
					case 536870912: return 536870912;
					case 0x40000000: return 0;
					default: return t;
				}
			}
			function ao(t, r, a) {
				var l = t.pendingLanes;
				if (l === 0) return 0;
				var c = 0, d = t.suspendedLanes, h = t.pingedLanes;
				t = t.warmLanes;
				var y = l & 0x7ffffff;
				return y !== 0 ? (l = y & ~d, l !== 0 ? c = ma(l) : (h &= y, h !== 0 ? c = ma(h) : a || (a = y & ~t, a !== 0 && (c = ma(a))))) : (y = l & ~d, y !== 0 ? c = ma(y) : h !== 0 ? c = ma(h) : a || (a = l & ~t, a !== 0 && (c = ma(a)))), c === 0 ? 0 : r !== 0 && r !== c && (r & d) === 0 && (d = c & -c, a = r & -r, d >= a || d === 32 && (a & 4194048) !== 0) ? r : c;
			}
			function Yi(t, r) {
				return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & r) === 0;
			}
			function _f(t, r) {
				r & 8 && (r |= r & 32);
				var a = t.entangledLanes;
				if (a !== 0) for (t = t.entanglements, a &= r; 0 < a;) {
					var l = 31 - sn(a), c = 1 << l;
					r |= t[l], a &= ~c;
				}
				return r;
			}
			function am(t, r) {
				switch (t) {
					case 1:
					case 2:
					case 4:
					case 8:
					case 64: return r + 250;
					case 16:
					case 32:
					case 128:
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072:
					case 262144:
					case 524288:
					case 1048576:
					case 2097152: return r + 5e3;
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432: return -1;
					case 67108864:
					case 0x8000000:
					case 268435456:
					case 536870912:
					case 0x40000000: return -1;
					default: return -1;
				}
			}
			function Nf() {
				var t = qn;
				return qn <<= 1, !(qn & 62914560) && (qn = 4194304), t;
			}
			function bc(t) {
				for (var r = [], a = 0; 31 > a; a++) r.push(t);
				return r;
			}
			function Ki(t, r) {
				t.pendingLanes |= r, r !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
			}
			function ti(t, r, a, l, c, d) {
				var h = t.pendingLanes;
				t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
				var y = t.entanglements, C = t.expirationTimes, R = t.hiddenUpdates;
				for (a = h & ~a; 0 < a;) {
					var D = 31 - sn(a), U = 1 << D;
					y[D] = 0, C[D] = -1;
					var A = R[D];
					if (A !== null) for (R[D] = null, D = 0; D < A.length; D++) {
						var fe = A[D];
						fe !== null && (fe.lane &= -536870913);
					}
					a &= ~U;
				}
				l !== 0 && en(t, l, 0), d !== 0 && c === 0 && t.tag !== 0 && (t.suspendedLanes |= d & ~(h & ~r));
			}
			function en(t, r, a) {
				t.pendingLanes |= r, t.suspendedLanes &= ~r;
				var l = 31 - sn(r);
				t.entangledLanes |= r, t.entanglements[l] = t.entanglements[l] | 0x40000000 | a & 261930;
			}
			function G(t, r) {
				var a = t.entangledLanes |= r;
				for (t = t.entanglements; a;) {
					var l = 31 - sn(a), c = 1 << l;
					c & r | t[l] & r && (t[l] |= r), a &= ~c;
				}
			}
			function Wt(t, r) {
				var a = r & -r;
				return a = (a & 42) !== 0 ? 1 : mn(a), (a & (t.suspendedLanes | r)) !== 0 ? 0 : a;
			}
			function mn(t) {
				switch (t) {
					case 2:
						t = 1;
						break;
					case 8:
						t = 4;
						break;
					case 32:
						t = 16;
						break;
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072:
					case 262144:
					case 524288:
					case 1048576:
					case 2097152:
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432:
						t = 128;
						break;
					case 268435456:
						t = 0x8000000;
						break;
					default: t = 0;
				}
				return t;
			}
			function ze(t) {
				return t &= -t, 2 < t ? 8 < t ? (t & 0x7ffffff) !== 0 ? 32 : 268435456 : 8 : 2;
			}
			function ga(t) {
				if (typeof N == "function" && U0(t), It && typeof It.setStrictMode == "function") try {
					It.setStrictMode(Lu, t);
				} catch {}
			}
			function mt(t, r) {
				if (t.name != null && t.name !== "auto") return t.name;
				if (r.autoName !== null) return r.autoName;
				t = qt.identifierPrefix;
				var a = Ql++;
				return t = "_" + t + "t_" + a.toString(32) + "_", r.autoName = t;
			}
			function ks(t) {
				var _r2;
				if (t == null || typeof t == "string") return t;
				var r = null, a = ts;
				if (a !== null) for (var l = 0; l < a.length; l++) {
					var c = t[a[l]];
					if (c != null) {
						if (c === "none") return "none";
						r = r == null ? c : r + (" " + c);
					}
				}
				return (_r2 = r) != null ? _r2 : t.default;
			}
			function At(t, r) {
				return t = ks(t), r = ks(r), r == null ? t === "auto" ? null : t : r === "auto" ? null : r;
			}
			function im(t, r) {
				return t === r && (t !== 0 || 1 / t === 1 / r) || t !== t && r !== r;
			}
			function ba(t) {
				if (fh === void 0) try {
					throw Error();
				} catch (a) {
					var r = a.stack.trim().match(/\n( *(at )?)/);
					fh = r && r[1] || "", wg = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
				}
				return `
` + fh + t + wg;
			}
			function ws(t, r) {
				if (!t || Fu) return "";
				Fu = !0;
				var a = Error.prepareStackTrace;
				Error.prepareStackTrace = void 0;
				try {
					var l = { DetermineComponentFrameRoot: function() {
						try {
							if (r) {
								var U = function() {
									throw Error();
								};
								if (Object.defineProperty(U.prototype, "props", { set: function() {
									throw Error();
								} }), typeof Reflect == "object" && Reflect.construct) {
									try {
										Reflect.construct(U, []);
									} catch (Ne) {
										var A = Ne;
									}
									Reflect.construct(t, [], U);
								} else {
									try {
										U.call();
									} catch (Ne) {
										A = Ne;
									}
									U = !1;
									try {
										var fe = Object.getOwnPropertyDescriptor(t.prototype, "props");
										Object.defineProperty(t.prototype, "props", {
											configurable: !0,
											set: function() {
												throw Error();
											}
										}), U = !0, new t();
									} finally {
										U && (fe !== void 0 ? Object.defineProperty(t.prototype, "props", fe) : delete t.prototype.props);
									}
								}
							} else {
								try {
									throw Error();
								} catch (Ne) {
									A = Ne;
								}
								(U = t()) && typeof U.catch == "function" && U.catch(function() {});
							}
						} catch (Ne) {
							if (Ne && A && typeof Ne.stack == "string") return [Ne.stack, A.stack];
						}
						return [null, null];
					} };
					l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
					var c = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
					c && c.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
					var d = l.DetermineComponentFrameRoot(), h = d[0], y = d[1];
					if (h && y) {
						var C = h.split(`
`), R = y.split(`
`);
						for (c = l = 0; l < C.length && !C[l].includes("DetermineComponentFrameRoot");) l++;
						for (; c < R.length && !R[c].includes("DetermineComponentFrameRoot");) c++;
						if (l === C.length || c === R.length) for (l = C.length - 1, c = R.length - 1; 1 <= l && 0 <= c && C[l] !== R[c];) c--;
						for (; 1 <= l && 0 <= c; l--, c--) if (C[l] !== R[c]) {
							if (l !== 1 || c !== 1) do
								if (l--, c--, 0 > c || C[l] !== R[c]) {
									var D = `
` + C[l].replace(" at new ", " at ");
									return t.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", t.displayName)), D;
								}
							while (1 <= l && 0 <= c);
							break;
						}
					}
				} finally {
					Fu = !1, Error.prepareStackTrace = a;
				}
				return (a = t ? t.displayName || t.name : "") ? ba(a) : "";
			}
			function Tf(t, r) {
				switch (t.tag) {
					case 26:
					case 27:
					case 5: return ba(t.type);
					case 16: return ba("Lazy");
					case 13: return t.child !== r && r !== null ? ba("Suspense Fallback") : ba("Suspense");
					case 19: return ba("SuspenseList");
					case 0:
					case 15: return ws(t.type, !1);
					case 11: return ws(t.type.render, !1);
					case 1: return ws(t.type, !0);
					case 31: return ba("Activity");
					case 30: return ba("ViewTransition");
					default: return "";
				}
			}
			function el(t) {
				try {
					var r = "", a = null;
					do
						r += Tf(t, a), a = t, t = t.return;
					while (t);
					return r;
				} catch (l) {
					return `
Error generating stack: ` + l.message + `
` + l.stack;
				}
			}
			function Kt(t, r) {
				if (typeof t == "object" && t !== null) {
					var a = ph.get(t);
					return a !== void 0 ? a : (r = {
						value: t,
						source: r,
						stack: el(r)
					}, ph.set(t, r), r);
				}
				return {
					value: t,
					source: r,
					stack: el(r)
				};
			}
			function io(t, r) {
				ea[_i++] = Du, ea[_i++] = Dd, Dd = t, Du = r;
			}
			function If(t, r, a) {
				Wn[yn++] = _n, Wn[yn++] = $e, Wn[yn++] = _e, _e = t;
				var l = _n;
				t = $e;
				var c = 32 - sn(l) - 1;
				l &= ~(1 << c), a += 1;
				var d = 32 - sn(r) + c;
				if (30 < d) {
					var h = c - c % 5;
					d = (l & (1 << h) - 1).toString(32), l >>= h, c -= h, _n = 1 << 32 - sn(r) + c | a << c | l, $e = d + t;
				} else _n = 1 << d | a << c | l, $e = t;
			}
			function Ps(t) {
				t.return !== null && (io(t, 1), If(t, 1, 0));
			}
			function xs(t) {
				for (; t === Dd;) Dd = ea[--_i], ea[_i] = null, Du = ea[--_i], ea[_i] = null;
				for (; t === _e;) _e = Wn[--yn], Wn[yn] = null, $e = Wn[--yn], Wn[yn] = null, _n = Wn[--yn], Wn[yn] = null;
			}
			function Rf(t, r) {
				Wn[yn++] = _n, Wn[yn++] = $e, Wn[yn++] = _e, _n = r.id, $e = r.overflow, _e = t;
			}
			function Cs(t, r) {
				Te(Je, r), Te(ju, t), Te(Jn, null), t = vd(r), W(Jn), Te(Jn, t);
			}
			function ya() {
				W(Jn), W(ju), W(Je);
			}
			function Lf(t) {
				var r = t.memoizedState;
				r !== null && (r = r.memoizedState, lr ? $r._currentValue = r : $r._currentValue2 = r, Te(fr, t)), r = Jn.current;
				var a = Rm(r, t.type);
				r !== a && (Te(ju, t), Te(Jn, a));
			}
			function Oe(t) {
				ju.current === t && (W(Jn), W(ju)), fr.current === t && (W(fr), lr ? $r._currentValue = Fa : $r._currentValue2 = Fa);
			}
			function Mn(t) {
				throw va(Kt(Error(F(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), t)), hh;
			}
			function Ff(t, r) {
				if (!En) throw Error(F(175));
				N0(t.stateNode, t.type, t.memoizedProps, r, t) || Mn(t, !0);
			}
			function er(t) {
				for (Nn = t.return; Nn;) switch (Nn.tag) {
					case 5:
					case 31:
					case 13:
						hr = !1;
						return;
					case 27:
					case 3:
						hr = !0;
						return;
					default: Nn = Nn.return;
				}
			}
			function nl(t) {
				if (!En || t !== Nn) return !1;
				if (!ne) return er(t), ne = !0, !1;
				var r = t.tag;
				if (be ? r !== 3 && r !== 27 && (r !== 5 || Td(t.type) && !kd(t.type, t.memoizedProps)) && Qe && Mn(t) : r !== 3 && (r !== 5 || Td(t.type) && !kd(t.type, t.memoizedProps)) && Qe && Mn(t), er(t), r === 13) {
					if (!En) throw Error(F(316));
					if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(F(317));
					Qe = Ru(t);
				} else if (r === 31) {
					if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(F(317));
					Qe = pg(t);
				} else Qe = be && r === 27 ? lg(t.type, Qe) : Nn ? Nd(t.stateNode) : null;
				return !0;
			}
			function ri() {
				En && (Qe = Nn = null, ne = !1);
			}
			function zs() {
				var t = pr;
				return t !== null && (Ze === null ? Ze = t : Ze.push.apply(Ze, t), pr = null), t;
			}
			function va(t) {
				pr === null ? pr = [t] : pr.push(t);
			}
			function Rn(t, r, a) {
				lr ? (Te(jd, r._currentValue), r._currentValue = a) : (Te(jd, r._currentValue2), r._currentValue2 = a);
			}
			function lo(t) {
				var r = jd.current;
				lr ? t._currentValue = r : t._currentValue2 = r, W(jd);
			}
			function zn(t, r, a) {
				for (; t !== null;) {
					var l = t.alternate;
					if ((t.childLanes & r) !== r ? (t.childLanes |= r, l !== null && (l.childLanes |= r)) : l !== null && (l.childLanes & r) !== r && (l.childLanes |= r), t === a) break;
					t = t.return;
				}
			}
			function nr(t, r, a, l) {
				var c = t.child;
				for (c !== null && (c.return = t); c !== null;) {
					var d = c.dependencies;
					if (d !== null) {
						var h = c.child;
						d = d.firstContext;
						e: for (; d !== null;) {
							var y = d;
							d = c;
							for (var C = 0; C < r.length; C++) if (y.context === r[C]) {
								d.lanes |= a, y = d.alternate, y !== null && (y.lanes |= a), zn(d.return, a, t), l || (h = null);
								break e;
							}
							d = y.next;
						}
					} else if (c.tag === 18) {
						if (h = c.return, h === null) throw Error(F(341));
						h.lanes |= a, d = h.alternate, d !== null && (d.lanes |= a), zn(h, a, t), h = null;
					} else c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= a, h = c.alternate, h !== null && (h.lanes |= a), zn(c.return, a, t), h = c.child, h = h !== null ? h.sibling : null) : h = c.child;
					if (h !== null) h.return = c;
					else for (h = c; h !== null;) {
						if (h === t) {
							h = null;
							break;
						}
						if (c = h.sibling, c !== null) {
							c.return = h.return, h = c;
							break;
						}
						h = h.return;
					}
					c = h;
				}
			}
			function so(t, r, a, l) {
				t = null;
				for (var c = r, d = !1; c !== null;) {
					if (!d) {
						if ((c.flags & 524288) !== 0) d = !0;
						else if ((c.flags & 262144) !== 0) break;
					}
					if (c.tag === 10) {
						var h = c.alternate;
						if (h === null) throw Error(F(387));
						if (h = h.memoizedProps, h !== null) {
							var y = c.type;
							$t(c.pendingProps.value, h.value) || (t !== null ? t.push(y) : t = [y]);
						}
					} else if (c === fr.current) {
						if (h = c.alternate, h === null) throw Error(F(387));
						h.memoizedState.memoizedState !== c.memoizedState.memoizedState && (t !== null ? t.push($r) : t = [$r]);
					}
					c = c.return;
				}
				return t !== null && nr(r, t, a, l), r.flags |= 262144, t !== null;
			}
			function oi(t) {
				for (t = t.firstContext; t !== null;) {
					var r = t.context;
					if (!$t(lr ? r._currentValue : r._currentValue2, t.memoizedValue)) return !0;
					t = t.next;
				}
				return !1;
			}
			function Do(t) {
				Ni = t, qr = null, t = t.dependencies, t !== null && (t.firstContext = null);
			}
			function Me(t) {
				return Df(Ni, t);
			}
			function Es(t, r) {
				return Ni === null && Do(t), Df(t, r);
			}
			function Df(t, r) {
				var a = lr ? r._currentValue : r._currentValue2;
				if (r = {
					context: r,
					memoizedValue: a,
					next: null
				}, qr === null) {
					if (t === null) throw Error(F(308));
					qr = r, t.dependencies = {
						lanes: 0,
						firstContext: r
					}, t.flags |= 524288;
				} else qr = qr.next = r;
				return a;
			}
			function _s() {
				return {
					controller: new Pg(),
					data: /* @__PURE__ */ new Map(),
					refCount: 0
				};
			}
			function Ns(t) {
				t.refCount--, t.refCount === 0 && A0(xg, function() {
					t.controller.abort();
				});
			}
			function jf(t, r) {
				if ((t.pendingLanes & 4194048) !== 0) {
					var a = t.transitionTypes;
					for (a === null && (a = t.transitionTypes = []), t = 0; t < r.length; t++) {
						var l = r[t];
						a.indexOf(l) === -1 && a.push(l);
					}
				}
			}
			function lm(t) {
				var r = t.transitionTypes;
				return t.transitionTypes = null, r;
			}
			function Pr() {}
			function xr(t) {
				t !== Gr && t.next === null && (Gr === null ? ql = Gr = t : Gr = Gr.next = t), Ud = !0, Jr || (Jr = !0, cm());
			}
			function tl(t, r) {
				if (!mh && Ud) {
					mh = !0;
					do
						for (var a = !1, l = ql; l !== null;) {
							if (!r) if (t !== 0) {
								var c = l.pendingLanes;
								if (c === 0) var d = 0;
								else {
									var h = l.suspendedLanes, y = l.pingedLanes;
									d = (1 << 31 - sn(42 | t) + 1) - 1, d &= c & ~(h & ~y), d = d & 0xc000095 ? d & 0xc000095 | 1 : d ? d | 2 : 0;
								}
								d !== 0 && (a = !0, um(l, d));
							} else d = ye, d = ao(l, l === Be ? d : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== La), !(d & 3) || Yi(l, d) || (a = !0, um(l, d));
							l = l.next;
						}
					while (a);
					mh = !1;
				}
			}
			function sm() {
				yc();
			}
			function yc() {
				Ud = Jr = !1;
				var t = 0;
				Ti !== 0 && Wm() && (t = Ti);
				for (var r = Tt(), a = null, l = ql; l !== null;) {
					var c = l.next, d = nt(l, r);
					d === 0 ? (l.next = null, a === null ? ql = c : a.next = c, c === null && (Gr = a)) : (a = l, (t !== 0 || d & 3) && (Ud = !0)), l = c;
				}
				Xe !== 0 && Xe !== 5 || tl(t, !1), Ti !== 0 && (Ti = 0);
			}
			function nt(t, r) {
				for (var a = t.suspendedLanes, l = t.pingedLanes, c = t.expirationTimes, d = t.pendingLanes & -62914561; 0 < d;) {
					var h = 31 - sn(d), y = 1 << h, C = c[h];
					C === -1 ? ((y & a) === 0 || (y & l) !== 0) && (c[h] = am(y, r)) : C <= r && (t.expiredLanes |= y), d &= ~y;
				}
				if (r = Be, a = ye, a = ao(t, t === r ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== La), l = t.callbackNode, a === 0 || t === r && (Ie === 2 || Ie === 9) || t.cancelPendingCommit !== null) return l !== null && l !== null && sh(l), t.callbackNode = null, t.callbackPriority = 0;
				if ((a & 3) === 0 || Yi(t, a)) {
					if (r = a & -a, r === t.callbackPriority) return r;
					switch (l !== null && sh(l), ze(a)) {
						case 2:
						case 8:
							a = Sg;
							break;
						case 32:
							a = dh;
							break;
						case 268435456:
							a = Gn;
							break;
						default: a = dh;
					}
					return l = vc.bind(null, t), a = $l(a, l), t.callbackPriority = r, t.callbackNode = a, r;
				}
				return l !== null && l !== null && sh(l), t.callbackPriority = 2, t.callbackNode = null, 2;
			}
			function vc(t, r) {
				if (Xe !== 0 && Xe !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
				var a = t.callbackNode;
				if (_a() && t.callbackNode !== a) return null;
				var l = ye;
				return l = ao(t, t === Be ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== La), l === 0 ? null : (Il(t, l, r), nt(t, Tt()), t.callbackNode != null && t.callbackNode === a ? vc.bind(null, t) : null);
			}
			function um(t, r) {
				if (_a()) return null;
				Il(t, r, !0);
			}
			function cm() {
				Hm ? jl(function() {
					(de & 6) !== 0 ? $l(ch, sm) : yc();
				}) : $l(ch, sm);
			}
			function Sc() {
				if (Ti === 0) {
					var t = Ii;
					t === 0 && (t = Vl, Vl <<= 1, !(Vl & 261888) && (Vl = 256)), Ti = t;
				}
				return Ti;
			}
			function Ot(t, r) {
				if (Wu === null) {
					var a = Wu = [];
					Oa = 0, Ii = Sc(), Gl = {
						status: "pending",
						value: void 0,
						then: function(l) {
							a.push(l);
						}
					};
				}
				return Oa++, r.then(uo, uo), r;
			}
			function uo() {
				if (--Oa === 0 && (Uu = null, Wu !== null)) {
					Gl !== null && (Gl.status = "fulfilled");
					var t = Wu;
					Wu = null, Ii = 0, Gl = null;
					for (var r = 0; r < t.length; r++) (0, t[r])();
				}
			}
			function dm(t, r) {
				var a = [], l = {
					status: "pending",
					value: null,
					reason: null,
					then: function(c) {
						a.push(c);
					}
				};
				return t.then(function() {
					l.status = "fulfilled", l.value = r;
					for (var c = 0; c < a.length; c++) (0, a[c])(r);
				}, function(c) {
					for (l.status = "rejected", l.reason = c, c = 0; c < a.length; c++) (0, a[c])(void 0);
				}), l;
			}
			function rl() {
				var t = Zr.current;
				return t !== null ? t : Be.pooledCache;
			}
			function ol(t, r) {
				r === null ? Te(Zr, Zr.current) : Te(Zr, r.pool);
			}
			function Uf() {
				var t = rl();
				return t === null ? null : {
					parent: lr ? tn._currentValue : tn._currentValue2,
					pool: t
				};
			}
			function Ts(t, r) {
				if ($t(t, r)) return !0;
				if (typeof t != "object" || t === null || typeof r != "object" || r === null) return !1;
				var a = Object.keys(t), l = Object.keys(r);
				if (a.length !== l.length) return !1;
				for (l = 0; l < a.length; l++) {
					var c = a[l];
					if (!W0.call(r, c) || !$t(t[c], r[c])) return !1;
				}
				return !0;
			}
			function jo(t) {
				return t = t.status, t === "fulfilled" || t === "rejected";
			}
			function Uo(t, r, a) {
				switch (a = t[a], a === void 0 ? t.push(r) : a !== r && (r.then(Pr, Pr), r = a), r.status) {
					case "fulfilled": return r.value;
					case "rejected": throw t = r.reason, Cr(t), t === void 0 && !("reason" in r) ? Error(F(600)) : t;
					default:
						if (typeof r.status == "string") r.then(Pr, Pr);
						else {
							if (t = Be, t !== null && 100 < t.shellSuspendCounter) throw Error(F(482));
							t = r, t.status = "pending", t.then(function(l) {
								if (r.status === "pending") {
									var c = r;
									c.status = "fulfilled", c.value = l;
								}
							}, function(l) {
								if (r.status === "pending") {
									var c = r;
									c.status = "rejected", c.reason = l;
								}
							});
						}
						switch (r.status) {
							case "fulfilled": return r.value;
							case "rejected": throw t = r.reason, Cr(t), t;
						}
						throw Ri = r, Jl;
				}
			}
			function co(t) {
				try {
					return (0, t._init)(t._payload);
				} catch (a) {
					throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ri = a, Jl) : a;
				}
			}
			function ai() {
				if (Ri === null) throw Error(F(459));
				var t = Ri;
				return Ri = null, t;
			}
			function Cr(t) {
				if (t === Jl || t === Wd) throw Error(F(483));
			}
			function al(t) {
				var r = Au;
				return Au += 1, Zl === null && (Zl = []), Uo(Zl, t, r);
			}
			function zr(t, r) {
				r = r.props.ref, t.ref = r !== void 0 ? r : null;
			}
			function Is(t, r) {
				throw r.$$typeof === _m ? Error(F(525)) : (t = Object.prototype.toString.call(r), Error(F(31, t === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : t)));
			}
			function wt(t) {
				function r(x, P) {
					if (t) {
						var E = x.deletions;
						E === null ? (x.deletions = [P], x.flags |= 16) : E.push(P);
					}
				}
				function a(x, P) {
					if (!t) return null;
					for (; P !== null;) r(x, P), P = P.sibling;
					return null;
				}
				function l(x) {
					for (var P = /* @__PURE__ */ new Map(); x !== null;) x.key === null ? P.set(x.index, x) : P.set(x.key, x), x = x.sibling;
					return P;
				}
				function c(x, P) {
					return x = Zo(x, P), x.index = 0, x.sibling = null, x;
				}
				function d(x, P, E) {
					return x.index = E, t ? (E = x.alternate, E !== null ? (E = E.index, E < P ? (x.flags |= 2, P) : E) : (x.flags |= 0x8000002, P)) : (x.flags |= 1048576, P);
				}
				function h(x) {
					return t && x.alternate === null && (x.flags |= 0x8000002), x;
				}
				function y(x, P, E, j) {
					return P === null || P.tag !== 6 ? (P = wu(E, x.mode, j), P.return = x, P) : (P = c(P, E), P.return = x, P);
				}
				function C(x, P, E, j) {
					var q = E.type;
					return q === wo ? (x = D(x, P, E.props.children, j, E.key), zr(x, E), x) : P !== null && (P.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Ra && co(q) === P.type) ? (P = c(P, E.props), zr(P, E), P.return = x, P) : (P = Vt(E.type, E.key, E.props, null, x.mode, j), zr(P, E), P.return = x, P);
				}
				function R(x, P, E, j) {
					return P === null || P.tag !== 4 || P.stateNode.containerInfo !== E.containerInfo || P.stateNode.implementation !== E.implementation ? (P = Ta(E, x.mode, j), P.return = x, P) : (P = c(P, E.children || []), P.return = x, P);
				}
				function D(x, P, E, j, q) {
					return P === null || P.tag !== 7 ? (P = Na(E, x.mode, j, q), P.return = x, P) : (P = c(P, E), P.return = x, P);
				}
				function U(x, P, E) {
					if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint") return P = wu("" + P, x.mode, E), P.return = x, P;
					if (typeof P == "object" && P !== null) {
						switch (P.$$typeof) {
							case Ia: return E = Vt(P.type, P.key, P.props, null, x.mode, E), zr(E, P), E.return = x, E;
							case Si: return P = Ta(P, x.mode, E), P.return = x, P;
							case Ra: return P = co(P), U(x, P, E);
						}
						if (wi(P) || Ss(P)) return P = Na(P, x.mode, E, null), P.return = x, P;
						if (typeof P.then == "function") return U(x, al(P), E);
						if (P.$$typeof === Vr) return U(x, Es(x, P), E);
						Is(x, P);
					}
					return null;
				}
				function A(x, P, E, j) {
					var q = P !== null ? P.key : null;
					if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint") return q !== null ? null : y(x, P, "" + E, j);
					if (typeof E == "object" && E !== null) {
						switch (E.$$typeof) {
							case Ia: return E.key === q ? C(x, P, E, j) : null;
							case Si: return E.key === q ? R(x, P, E, j) : null;
							case Ra: return E = co(E), A(x, P, E, j);
						}
						if (wi(E) || Ss(E)) return q !== null ? null : D(x, P, E, j, null);
						if (typeof E.then == "function") return A(x, P, al(E), j);
						if (E.$$typeof === Vr) return A(x, P, Es(x, E), j);
						Is(x, E);
					}
					return null;
				}
				function fe(x, P, E, j, q) {
					if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint") return x = x.get(E) || null, y(P, x, "" + j, q);
					if (typeof j == "object" && j !== null) {
						switch (j.$$typeof) {
							case Ia: return x = x.get(j.key === null ? E : j.key) || null, C(P, x, j, q);
							case Si: return x = x.get(j.key === null ? E : j.key) || null, R(P, x, j, q);
							case Ra: return j = co(j), fe(x, P, E, j, q);
						}
						if (wi(j) || Ss(j)) return x = x.get(E) || null, D(P, x, j, q, null);
						if (typeof j.then == "function") return fe(x, P, E, al(j), q);
						if (j.$$typeof === Vr) return fe(x, P, E, Es(P, j), q);
						Is(P, j);
					}
					return null;
				}
				function Ne(x, P, E, j) {
					for (var q = null, Ue = null, M = P, ie = P = 0, Le = null; M !== null && ie < E.length; ie++) {
						M.index > ie ? (Le = M, M = null) : Le = M.sibling;
						var Se = A(x, M, E[ie], j);
						if (Se === null) {
							M === null && (M = Le);
							break;
						}
						t && M && Se.alternate === null && r(x, M), P = d(Se, P, ie), Ue === null ? q = Se : Ue.sibling = Se, Ue = Se, M = Le;
					}
					if (ie === E.length) return a(x, M), ne && io(x, ie), q;
					if (M === null) {
						for (; ie < E.length; ie++) M = U(x, E[ie], j), M !== null && (P = d(M, P, ie), Ue === null ? q = M : Ue.sibling = M, Ue = M);
						return ne && io(x, ie), q;
					}
					for (M = l(M); ie < E.length; ie++) Le = fe(M, x, ie, E[ie], j), Le !== null && (t && (Se = Le.alternate, Se !== null && M.delete(Se.key === null ? ie : Se.key)), P = d(Le, P, ie), Ue === null ? q = Le : Ue.sibling = Le, Ue = Le);
					return t && M.forEach(function(la) {
						return r(x, la);
					}), ne && io(x, ie), q;
				}
				function Re(x, P, E, j) {
					if (E == null) throw Error(F(151));
					for (var q = null, Ue = null, M = P, ie = P = 0, Le = null, Se = E.next(); M !== null && !Se.done; ie++, Se = E.next()) {
						M.index > ie ? (Le = M, M = null) : Le = M.sibling;
						var la = A(x, M, Se.value, j);
						if (la === null) {
							M === null && (M = Le);
							break;
						}
						t && M && la.alternate === null && r(x, M), P = d(la, P, ie), Ue === null ? q = la : Ue.sibling = la, Ue = la, M = Le;
					}
					if (Se.done) return a(x, M), ne && io(x, ie), q;
					if (M === null) {
						for (; !Se.done; ie++, Se = E.next()) Se = U(x, Se.value, j), Se !== null && (P = d(Se, P, ie), Ue === null ? q = Se : Ue.sibling = Se, Ue = Se);
						return ne && io(x, ie), q;
					}
					for (M = l(M); !Se.done; ie++, Se = E.next()) Se = fe(M, x, ie, Se.value, j), Se !== null && (t && (Le = Se.alternate, Le !== null && M.delete(Le.key === null ? ie : Le.key)), P = d(Se, P, ie), Ue === null ? q = Se : Ue.sibling = Se, Ue = Se);
					return t && M.forEach(function(V0) {
						return r(x, V0);
					}), ne && io(x, ie), q;
				}
				function ia(x, P, E, j) {
					if (typeof E == "object" && E !== null && E.type === wo && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
						switch (E.$$typeof) {
							case Ia:
								e: {
									for (var q = E.key; P !== null;) {
										if (P.key === q) {
											if (q = E.type, q === wo) {
												if (P.tag === 7) {
													a(x, P.sibling), j = c(P, E.props.children), zr(j, E), j.return = x, x = j;
													break e;
												}
											} else if (P.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Ra && co(q) === P.type) {
												a(x, P.sibling), j = c(P, E.props), zr(j, E), j.return = x, x = j;
												break e;
											}
											a(x, P);
											break;
										} else r(x, P);
										P = P.sibling;
									}
									E.type === wo ? (j = Na(E.props.children, x.mode, j, E.key), zr(j, E), j.return = x, x = j) : (j = Vt(E.type, E.key, E.props, null, x.mode, j), zr(j, E), j.return = x, x = j);
								}
								return h(x);
							case Si:
								e: {
									for (q = E.key; P !== null;) {
										if (P.key === q) {
											if (P.tag === 4 && P.stateNode.containerInfo === E.containerInfo && P.stateNode.implementation === E.implementation) {
												a(x, P.sibling), j = c(P, E.children || []), j.return = x, x = j;
												break e;
											} else {
												a(x, P);
												break;
											}
										} else r(x, P);
										P = P.sibling;
									}
									j = Ta(E, x.mode, j), j.return = x, x = j;
								}
								return h(x);
							case Ra: return E = co(E), ia(x, P, E, j);
						}
						if (wi(E)) return Ne(x, P, E, j);
						if (Ss(E)) {
							if (q = Ss(E), typeof q != "function") throw Error(F(150));
							return E = q.call(E), Re(x, P, E, j);
						}
						if (typeof E.then == "function") return ia(x, P, al(E), j);
						if (E.$$typeof === Vr) return ia(x, P, Es(x, E), j);
						Is(x, E);
					}
					return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, P !== null && P.tag === 6 ? (a(x, P.sibling), j = c(P, E), j.return = x, x = j) : (a(x, P), j = wu(E, x.mode, j), j.return = x, x = j), h(x)) : a(x, P);
				}
				return function(x, P, E, j) {
					try {
						Au = 0;
						var q = ia(x, P, E, j);
						return Zl = null, q;
					} catch (M) {
						if (M === Jl || M === Wd) throw M;
						var Ue = et(29, M, null, x.mode);
						return Ue.lanes = j, Ue.return = x, Ue;
					}
				};
			}
			function Wo() {
				for (var t = Xl, r = bh = Xl = 0; r < t;) {
					var a = mr[r];
					mr[r++] = null;
					var l = mr[r];
					mr[r++] = null;
					var c = mr[r];
					mr[r++] = null;
					var d = mr[r];
					if (mr[r++] = null, l !== null && c !== null) {
						var h = l.pending;
						h === null ? c.next = c : (c.next = h.next, h.next = c), l.pending = c;
					}
					d !== 0 && Rs(a, c, d);
				}
			}
			function fo(t, r, a, l) {
				mr[Xl++] = t, mr[Xl++] = r, mr[Xl++] = a, mr[Xl++] = l, bh |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
			}
			function kc(t, r, a, l) {
				return fo(t, r, a, l), il(t);
			}
			function Er(t, r) {
				return fo(t, null, null, r), il(t);
			}
			function Rs(t, r, a) {
				t.lanes |= a;
				var l = t.alternate;
				l !== null && (l.lanes |= a);
				for (var c = !1, d = t.return; d !== null;) d.childLanes |= a, l = d.alternate, l !== null && (l.childLanes |= a), d.tag === 22 && (t = d.stateNode, t === null || t._visibility & 1 || (c = !0)), t = d, d = d.return;
				return t.tag === 3 ? (d = t.stateNode, c && r !== null && (c = 31 - sn(a), t = d.hiddenUpdates, l = t[c], l === null ? t[c] = [r] : l.push(r), r.lane = a | 536870912), d) : null;
			}
			function il(t) {
				if (50 < rs) throw rs = 0, Qu = null, Error(F(185));
				for (var r = t.return; r !== null;) t = r, r = t.return;
				return t.tag === 3 ? t.stateNode : null;
			}
			function ii(t) {
				t.updateQueue = {
					baseState: t.memoizedState,
					firstBaseUpdate: null,
					lastBaseUpdate: null,
					shared: {
						pending: null,
						lanes: 0,
						hiddenCallbacks: null
					},
					callbacks: null
				};
			}
			function Sa(t, r) {
				t = t.updateQueue, r.updateQueue === t && (r.updateQueue = {
					baseState: t.baseState,
					firstBaseUpdate: t.firstBaseUpdate,
					lastBaseUpdate: t.lastBaseUpdate,
					shared: t.shared,
					callbacks: null
				});
			}
			function po(t) {
				return {
					lane: t,
					tag: 0,
					payload: null,
					callback: null,
					next: null
				};
			}
			function ka(t, r, a) {
				var l = t.updateQueue;
				if (l === null) return null;
				if (l = l.shared, (de & 2) !== 0) {
					var c = l.pending;
					return c === null ? r.next = r : (r.next = c.next, c.next = r), l.pending = r, r = il(t), Rs(t, null, a), r;
				}
				return fo(t, l, r, a), il(t);
			}
			function Ls(t, r, a) {
				if (r = r.updateQueue, r !== null && (r = r.shared, (a & 4194048) !== 0)) {
					var l = r.lanes;
					l &= t.pendingLanes, a |= l, r.lanes = a, G(t, a);
				}
			}
			function wc(t, r) {
				var a = t.updateQueue, l = t.alternate;
				if (l !== null && (l = l.updateQueue, a === l)) {
					var c = null, d = null;
					if (a = a.firstBaseUpdate, a !== null) {
						do {
							var h = {
								lane: a.lane,
								tag: a.tag,
								payload: a.payload,
								callback: null,
								next: null
							};
							d === null ? c = d = h : d = d.next = h, a = a.next;
						} while (a !== null);
						d === null ? c = d = r : d = d.next = r;
					} else c = d = r;
					a = {
						baseState: l.baseState,
						firstBaseUpdate: c,
						lastBaseUpdate: d,
						shared: l.shared,
						callbacks: l.callbacks
					}, t.updateQueue = a;
					return;
				}
				t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = r : t.next = r, a.lastBaseUpdate = r;
			}
			function li() {
				if (yh) {
					var t = Gl;
					if (t !== null) throw t;
				}
			}
			function ll(t, r, a, l) {
				yh = !1;
				var c = t.updateQueue;
				na = !1;
				var d = c.firstBaseUpdate, h = c.lastBaseUpdate, y = c.shared.pending;
				if (y !== null) {
					c.shared.pending = null;
					var C = y, R = C.next;
					C.next = null, h === null ? d = R : h.next = R, h = C;
					var D = t.alternate;
					D !== null && (D = D.updateQueue, y = D.lastBaseUpdate, y !== h && (y === null ? D.firstBaseUpdate = R : y.next = R, D.lastBaseUpdate = C));
				}
				if (d !== null) {
					var U = c.baseState;
					h = 0, D = R = C = null, y = d;
					do {
						var A = y.lane & -536870913, fe = A !== y.lane;
						if (fe ? (ye & A) === A : (l & A) === A) {
							A !== 0 && A === Ii && (yh = !0), D !== null && (D = D.next = {
								lane: 0,
								tag: y.tag,
								payload: y.payload,
								callback: null,
								next: null
							});
							e: {
								var Ne = t, Re = y;
								A = r;
								var ia = a;
								switch (Re.tag) {
									case 1:
										if (Ne = Re.payload, typeof Ne == "function") {
											U = Ne.call(ia, U, A);
											break e;
										}
										U = Ne;
										break e;
									case 3: Ne.flags = Ne.flags & -65537 | 128;
									case 0:
										if (Ne = Re.payload, A = typeof Ne == "function" ? Ne.call(ia, U, A) : Ne, A == null) break e;
										U = Lp({}, U, A);
										break e;
									case 2: na = !0;
								}
							}
							A = y.callback, A !== null && (t.flags |= 64, fe && (t.flags |= 8192), fe = c.callbacks, fe === null ? c.callbacks = [A] : fe.push(A));
						} else fe = {
							lane: A,
							tag: y.tag,
							payload: y.payload,
							callback: y.callback,
							next: null
						}, D === null ? (R = D = fe, C = U) : D = D.next = fe, h |= A;
						if (y = y.next, y === null) {
							if (y = c.shared.pending, y === null) break;
							fe = y, y = fe.next, fe.next = null, c.lastBaseUpdate = fe, c.shared.pending = null;
						}
					} while (!0);
					D === null && (C = U), c.baseState = C, c.firstBaseUpdate = R, c.lastBaseUpdate = D, d === null && (c.shared.lanes = 0), aa |= h, t.lanes = h, t.memoizedState = U;
				}
			}
			function fm(t, r) {
				if (typeof t != "function") throw Error(F(191, t));
				t.call(r);
			}
			function B(t, r) {
				var a = t.callbacks;
				if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) fm(a[t], r);
			}
			function Pc(t, r) {
				t = oa, Te(Od, t), Te(Ba, r), oa = t | r.baseLanes;
			}
			function Ao() {
				Te(Od, oa), Te(Ba, Ba.current);
			}
			function xc() {
				oa = Od.current, W(Ba), W(Od);
			}
			function _r(t) {
				var r = t.alternate;
				Te(Xn, Xn.current & 1), Te(Zn, t), lt === null && (r === null || Ba.current !== null || r.memoizedState !== null) && (lt = t);
			}
			function Nr(t) {
				Te(Xn, Xn.current), Te(Zn, t), lt === null && (lt = t);
			}
			function Wf(t) {
				t.tag === 22 ? (Te(Xn, Xn.current), Te(Zn, t), lt === null && (lt = t)) : Tr();
			}
			function Tr() {
				Te(Xn, Xn.current), Te(Zn, Zn.current);
			}
			function Ln(t) {
				W(Zn), lt === t && (lt = null), W(Xn);
			}
			function sl(t, r) {
				Te(Zn, Zn.current), Te(Xn, r);
			}
			function Oo(t) {
				W(Xn), W(Zn), lt === t && (lt = null);
			}
			function ul(t) {
				for (var r = t; r !== null;) {
					if (r.tag === 13) {
						var a = r.memoizedState;
						if (a !== null && (a = a.dehydrated, a === null || Gp(a) || Jp(a))) return r;
					} else if (r.tag === 19 && r.memoizedProps.revealOrder !== "independent") {
						if ((r.flags & 128) !== 0) return r;
					} else if (r.child !== null) {
						r.child.return = r, r = r.child;
						continue;
					}
					if (r === t) break;
					for (; r.sibling === null;) {
						if (r.return === null || r.return === t) return null;
						r = r.return;
					}
					r.sibling.return = r.return, r = r.sibling;
				}
				return null;
			}
			function Ve() {
				throw Error(F(321));
			}
			function Fs(t, r) {
				if (r === null) return !1;
				for (var a = 0; a < r.length && a < t.length; a++) if (!$t(t[a], r[a])) return !1;
				return !0;
			}
			function cl(t, r, a, l, c, d) {
				return ta = d, re = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, Q.H = t === null || t.memoizedState === null ? Eg : _g, Fi = !1, d = a(l, c), Fi = !1, ra && (d = ho(r, a, l, c)), Bo(t), d;
			}
			function Bo(t) {
				Q.H = Bu;
				var r = De !== null && De.next !== null;
				if (ta = 0, un = De = re = null, Bd = !1, Ou = 0, Yl = null, r) throw Error(F(300));
				t === null || Pn || (t = t.dependencies, t !== null && oi(t) && (Pn = !0));
			}
			function ho(t, r, a, l) {
				re = t;
				var c = 0;
				do {
					if (ra && (Yl = null), Ou = 0, ra = !1, 25 <= c) throw Error(F(301));
					if (c += 1, un = De = null, t.updateQueue != null) {
						var d = t.updateQueue;
						d.lastEffect = null, d.events = null, d.stores = null, d.memoCache != null && (d.memoCache.index = 0);
					}
					Q.H = B0, d = r(a, l);
				} while (ra);
				return d;
			}
			function Cc() {
				var t = Q.H, r = t.useState()[0];
				return r = typeof r.then == "function" ? fl(r) : r, t = t.useState()[0], (De !== null ? De.memoizedState : null) !== t && (re.flags |= 1024), r;
			}
			function Ds() {
				var t = Hd !== 0;
				return Hd = 0, t;
			}
			function Ho(t, r, a) {
				r.updateQueue = t.updateQueue, r.flags &= -2053, t.lanes &= ~a;
			}
			function dl(t) {
				if (Bd) {
					for (t = t.memoizedState; t !== null;) {
						var r = t.queue;
						r !== null && (r.pending = null), t = t.next;
					}
					Bd = !1;
				}
				ta = 0, un = De = re = null, ra = !1, Ou = Hd = 0, Yl = null;
			}
			function gn() {
				var t = {
					memoizedState: null,
					baseState: null,
					baseQueue: null,
					queue: null,
					next: null
				};
				return un === null ? re.memoizedState = un = t : un = un.next = t, un;
			}
			function K() {
				if (De === null) {
					var t = re.alternate;
					t = t !== null ? t.memoizedState : null;
				} else t = De.next;
				var r = un === null ? re.memoizedState : un.next;
				if (r !== null) un = r, De = t;
				else {
					if (t === null) throw re.alternate === null ? Error(F(467)) : Error(F(310));
					De = t, t = {
						memoizedState: De.memoizedState,
						baseState: De.baseState,
						baseQueue: De.baseQueue,
						queue: De.queue,
						next: null
					}, un === null ? re.memoizedState = un = t : un = un.next = t;
				}
				return un;
			}
			function si() {
				return {
					lastEffect: null,
					events: null,
					stores: null,
					memoCache: null
				};
			}
			function fl(t) {
				var r = Ou;
				return Ou += 1, Yl === null && (Yl = []), t = Uo(Yl, t, r), r = re, (un === null ? r.memoizedState : un.next) === null && (r = r.alternate, Q.H = r === null || r.memoizedState === null ? Eg : _g), t;
			}
			function pl(t) {
				if (t !== null && typeof t == "object") {
					if (typeof t.then == "function") return fl(t);
					if (t.$$typeof === Im) return;
					if (t.$$typeof === Vr) return Me(t);
				}
				throw Error(F(438, String(t)));
			}
			function Mo(t) {
				var r = null, a = re.updateQueue;
				if (a !== null && (r = a.memoCache), r == null) {
					var l = re.alternate;
					l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (r = {
						data: l.data.map(function(c) {
							return c.slice();
						}),
						index: 0
					})));
				}
				if (r ??= {
					data: [],
					index: 0
				}, a === null && (a = si(), re.updateQueue = a), a.memoCache = r, a = r.data[r.index], a === void 0) for (a = r.data[r.index] = Array(t), l = 0; l < t; l++) a[l] = Tm;
				return r.index++, a;
			}
			function Bt(t, r) {
				return typeof r == "function" ? r(t) : r;
			}
			function js(t) {
				return Af(K(), De, t);
			}
			function Af(t, r, a) {
				var l = t.queue;
				if (l === null) throw Error(F(311));
				l.lastRenderedReducer = a;
				var c = t.baseQueue, d = l.pending;
				if (d !== null) {
					if (c !== null) {
						var h = c.next;
						c.next = d.next, d.next = h;
					}
					r.baseQueue = c = d, l.pending = null;
				}
				if (d = t.baseState, c === null) t.memoizedState = d;
				else {
					r = c.next;
					var y = h = null, C = null, R = r, D = !1;
					do {
						var U = R.lane & -536870913;
						if (U !== R.lane ? (ye & U) === U : (ta & U) === U) {
							var A = R.revertLane;
							if (A === 0) C !== null && (C = C.next = {
								lane: 0,
								revertLane: 0,
								gesture: null,
								action: R.action,
								hasEagerState: R.hasEagerState,
								eagerState: R.eagerState,
								next: null
							}), U === Ii && (D = !0);
							else if ((ta & A) === A) {
								R = R.next, A === Ii && (D = !0);
								continue;
							} else U = {
								lane: 0,
								revertLane: R.revertLane,
								gesture: null,
								action: R.action,
								hasEagerState: R.hasEagerState,
								eagerState: R.eagerState,
								next: null
							}, C === null ? (y = C = U, h = d) : C = C.next = U, re.lanes |= A, aa |= A;
							U = R.action, Fi && a(d, U), d = R.hasEagerState ? R.eagerState : a(d, U);
						} else A = {
							lane: U,
							revertLane: R.revertLane,
							gesture: R.gesture,
							action: R.action,
							hasEagerState: R.hasEagerState,
							eagerState: R.eagerState,
							next: null
						}, C === null ? (y = C = A, h = d) : C = C.next = A, re.lanes |= U, aa |= U;
						R = R.next;
					} while (R !== null && R !== r);
					if (C === null ? h = d : C.next = y, !$t(d, t.memoizedState) && (Pn = !0, D && (a = Gl, a !== null))) throw a;
					t.memoizedState = d, t.baseState = h, t.baseQueue = C, l.lastRenderedState = d;
				}
				return c === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
			}
			function tr(t) {
				var r = K(), a = r.queue;
				if (a === null) throw Error(F(311));
				a.lastRenderedReducer = t;
				var l = a.dispatch, c = a.pending, d = r.memoizedState;
				if (c !== null) {
					a.pending = null;
					var h = c = c.next;
					do
						d = t(d, h.action), h = h.next;
					while (h !== c);
					$t(d, r.memoizedState) || (Pn = !0), r.memoizedState = d, r.baseQueue === null && (r.baseState = d), a.lastRenderedState = d;
				}
				return [d, l];
			}
			function pm(t, r, a) {
				var l = re, c = K(), d = ne;
				if (d) {
					if (a === void 0) throw Error(F(407));
					a = a();
				} else a = r();
				var h = !$t((De || c).memoizedState, a);
				if (h && (c.memoizedState = a, Pn = !0), c = c.queue, _c(hl.bind(null, l, c, t), [t]), t = c.getSnapshot !== r || h || un !== null && (un.memoizedState.tag & 1) !== 0, Ur(t ? 9 : 8, { destroy: void 0 }, Us.bind(null, l, c, a, r), null), t) {
					if (l.flags |= 2048, Be === null) throw Error(F(349));
					d || ta & 127 || mo(l, r, a);
				}
				return a;
			}
			function mo(t, r, a) {
				t.flags |= 16384, t = {
					getSnapshot: r,
					value: a
				}, r = re.updateQueue, r === null ? (r = si(), re.updateQueue = r, r.stores = [t]) : (a = r.stores, a === null ? r.stores = [t] : a.push(t));
			}
			function Us(t, r, a, l) {
				r.value = a, r.getSnapshot = l, Ws(r) && Pt(t);
			}
			function hl(t, r, a) {
				return a(function() {
					Ws(r) && Pt(t);
				});
			}
			function Ws(t) {
				var r = t.getSnapshot;
				t = t.value;
				try {
					var a = r();
					return !$t(t, a);
				} catch {
					return !0;
				}
			}
			function Pt(t) {
				var r = Er(t, 2);
				r !== null && yt(r, t, 2);
			}
			function gt(t) {
				var r = gn();
				if (typeof t == "function") {
					var a = t;
					if (t = a(), Fi) {
						ga(!0);
						try {
							a();
						} finally {
							ga(!1);
						}
					}
				}
				return r.memoizedState = r.baseState = t, r.queue = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: Bt,
					lastRenderedState: t
				}, r;
			}
			function Ir(t, r, a, l) {
				return t.baseState = a, Af(t, De, typeof l == "function" ? l : Bt);
			}
			function go(t, r, a, l, c) {
				if (Wr(t)) throw Error(F(485));
				if (t = r.action, t !== null) {
					var d = {
						payload: c,
						action: t,
						next: null,
						isTransition: !0,
						status: "pending",
						value: null,
						reason: null,
						listeners: [],
						then: function(h) {
							d.listeners.push(h);
						}
					};
					Q.T !== null ? a(!0) : d.isTransition = !1, l(d), a = r.pending, a === null ? (d.next = r.pending = d, Rr(r, d)) : (d.next = a.next, r.pending = a.next = d);
				}
			}
			function Rr(t, r) {
				var a = r.action, l = r.payload, c = t.state;
				if (r.isTransition) {
					var d = Q.T, h = {};
					h.types = d !== null ? d.types : null, Q.T = h;
					try {
						var y = a(c, l), C = Q.S;
						C !== null && C(h, y), Lr(t, r, y);
					} catch (R) {
						As(t, r, R);
					} finally {
						d !== null && h.types !== null && (d.types = h.types), Q.T = d;
					}
				} else try {
					d = a(c, l), Lr(t, r, d);
				} catch (R) {
					As(t, r, R);
				}
			}
			function Lr(t, r, a) {
				a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(l) {
					zc(t, r, l);
				}, function(l) {
					return As(t, r, l);
				}) : zc(t, r, a);
			}
			function zc(t, r, a) {
				r.status = "fulfilled", r.value = a, Of(r), t.state = a, r = t.pending, r !== null && (a = r.next, a === r ? t.pending = null : (a = a.next, r.next = a, Rr(t, a)));
			}
			function As(t, r, a) {
				var l = t.pending;
				if (t.pending = null, l !== null) {
					l = l.next;
					do
						r.status = "rejected", r.reason = a, Of(r), r = r.next;
					while (r !== l);
				}
				t.action = null;
			}
			function Of(t) {
				t = t.listeners;
				for (var r = 0; r < t.length; r++) (0, t[r])();
			}
			function Fr(t, r) {
				return r;
			}
			function Bf(t, r) {
				if (ne) {
					var a = Be.formState;
					if (a !== null) {
						e: {
							var l = re;
							if (ne) {
								if (Qe) {
									var c = Zp(Qe, hr);
									if (c) {
										Qe = Nd(c), l = Xp(c);
										break e;
									}
								}
								Mn(l);
							}
							l = !1;
						}
						l && (r = a[0]);
					}
				}
				a = gn(), a.memoizedState = a.baseState = r, l = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: Fr,
					lastRenderedState: r
				}, a.queue = l, a = Tc.bind(null, re, l), l.dispatch = a, l = gt(!1);
				var d = yl.bind(null, re, !1, l.queue);
				return l = gn(), c = {
					state: r,
					dispatch: null,
					action: t,
					pending: null
				}, l.queue = c, a = go.bind(null, re, c, d, a), c.dispatch = a, l.memoizedState = t, [
					r,
					a,
					!1
				];
			}
			function Dr(t) {
				return ml(K(), De, t);
			}
			function ml(t, r, a) {
				if (r = Af(t, r, Fr)[0], t = js(Bt)[0], typeof r == "object" && r !== null && typeof r.then == "function") try {
					var l = fl(r);
				} catch (h) {
					throw h === Jl ? Wd : h;
				}
				else l = r;
				r = K();
				var c = r.queue, d = c.dispatch;
				return a !== r.memoizedState && (re.flags |= 2048, Ur(9, { destroy: void 0 }, Ec.bind(null, c, a), null)), [
					l,
					d,
					t
				];
			}
			function Ec(t, r) {
				t.action = r;
			}
			function jr(t) {
				var r = K(), a = De;
				if (a !== null) return ml(r, a, t);
				K(), r = r.memoizedState, a = K();
				var l = a.queue.dispatch;
				return a.memoizedState = t, [
					r,
					l,
					!1
				];
			}
			function Ur(t, r, a, l) {
				return t = {
					tag: t,
					create: a,
					deps: l,
					inst: r,
					next: null
				}, r = re.updateQueue, r === null && (r = si(), re.updateQueue = r), a = r.lastEffect, a === null ? r.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, r.lastEffect = t), t;
			}
			function Hf() {
				return K().memoizedState;
			}
			function gl(t, r, a, l) {
				var c = gn();
				re.flags |= t, c.memoizedState = Ur(1 | r, { destroy: void 0 }, a, l === void 0 ? null : l);
			}
			function Os(t, r, a, l) {
				var c = K();
				l = l === void 0 ? null : l;
				var d = c.memoizedState.inst;
				De !== null && l !== null && Fs(l, De.memoizedState.deps) ? c.memoizedState = Ur(r, d, a, l) : (re.flags |= t, c.memoizedState = Ur(1 | r, d, a, l));
			}
			function Mf(t, r) {
				gl(8390656, 8, t, r);
			}
			function _c(t, r) {
				Os(2048, 8, t, r);
			}
			function Vf(t) {
				re.flags |= 4;
				var r = re.updateQueue;
				if (r === null) r = si(), re.updateQueue = r, r.events = [t];
				else {
					var a = r.events;
					a === null ? r.events = [t] : a.push(t);
				}
			}
			function $f(t) {
				var r = K().memoizedState;
				return Vf({
					ref: r,
					nextImpl: t
				}), function() {
					if ((de & 2) !== 0) throw Error(F(440));
					return r.impl.apply(void 0, arguments);
				};
			}
			function Nc(t, r) {
				return Os(4, 2, t, r);
			}
			function hm(t, r) {
				return Os(4, 4, t, r);
			}
			function Qf(t, r) {
				if (typeof r == "function") {
					t = t();
					var a = r(t);
					return function() {
						typeof a == "function" ? a() : r(null);
					};
				}
				if (r != null) return t = t(), r.current = t, function() {
					r.current = null;
				};
			}
			function mm(t, r, a) {
				a = a != null ? a.concat([t]) : null, Os(4, 4, Qf.bind(null, r, t), a);
			}
			function Bs() {}
			function Hs(t, r) {
				var a = K();
				r = r === void 0 ? null : r;
				var l = a.memoizedState;
				return r !== null && Fs(r, l[1]) ? l[0] : (a.memoizedState = [t, r], t);
			}
			function qf(t, r) {
				var a = K();
				r = r === void 0 ? null : r;
				var l = a.memoizedState;
				if (r !== null && Fs(r, l[1])) return l[0];
				if (l = t(), Fi) {
					ga(!0);
					try {
						t();
					} finally {
						ga(!1);
					}
				}
				return a.memoizedState = [l, r], l;
			}
			function bl(t, r, a) {
				return a === void 0 || (ta & 0x40000000) !== 0 && (ye & 261930) === 0 ? t.memoizedState = r : (t.memoizedState = a, t = vp(), re.lanes |= t, aa |= t, a);
			}
			function Gf(t, r, a, l) {
				return $t(a, r) ? a : Ba.current !== null ? (t = bl(t, a, l), $t(t, r) || (Pn = !0), t) : (ta & 106) === 0 || (ta & 0x40000000) !== 0 && (ye & 261930) === 0 ? (Pn = !0, t.memoizedState = a) : (t = vp(), re.lanes |= t, aa |= t, r);
			}
			function Jf(t, r, a, l, c) {
				var d = sr();
				jn(d !== 0 && 8 > d ? d : 8);
				var h = Q.T, y = {};
				y.types = h !== null ? h.types : null, Q.T = y, yl(t, !1, r, a);
				try {
					var C = c(), R = Q.S;
					if (R !== null && R(y, C), C !== null && typeof C == "object" && typeof C.then == "function") wa(t, r, dm(C, l), zt(t));
					else wa(t, r, l, zt(t));
				} catch (U) {
					wa(t, r, {
						then: function() {},
						status: "rejected",
						reason: U
					}, zt());
				} finally {
					jn(d), h !== null && y.types !== null && (h.types = y.types), Q.T = h;
				}
			}
			function Zf(t) {
				var r = t.memoizedState;
				if (r !== null) return r;
				r = {
					memoizedState: Fa,
					baseState: Fa,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: Bt,
						lastRenderedState: Fa
					},
					next: null
				};
				var a = {};
				return r.next = {
					memoizedState: a,
					baseState: a,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: Bt,
						lastRenderedState: a
					},
					next: null
				}, t.memoizedState = r, t = t.alternate, t !== null && (t.memoizedState = r), r;
			}
			function bo() {
				return Me($r);
			}
			function Xf() {
				return K().memoizedState;
			}
			function Yf() {
				return K().memoizedState;
			}
			function gm(t) {
				for (var r = t.return; r !== null;) {
					switch (r.tag) {
						case 24:
						case 3:
							var a = zt();
							t = po(a);
							var l = ka(r, t, a);
							l !== null && (yt(l, r, a), Ls(l, r, a)), r = { cache: _s() }, t.payload = r;
							return;
					}
					r = r.return;
				}
			}
			function bt(t, r, a) {
				var l = zt();
				a = {
					lane: l,
					revertLane: 0,
					gesture: null,
					action: a,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Wr(t) ? Kf(r, a) : (a = kc(t, r, a, l), a !== null && (yt(a, t, l), Ms(a, r, l)));
			}
			function Tc(t, r, a) {
				wa(t, r, a, zt());
			}
			function wa(t, r, a, l) {
				var c = {
					lane: l,
					revertLane: 0,
					gesture: null,
					action: a,
					hasEagerState: !1,
					eagerState: null,
					next: null
				};
				if (Wr(t)) Kf(r, c);
				else {
					var d = t.alternate;
					if (t.lanes === 0 && (d === null || d.lanes === 0) && (d = r.lastRenderedReducer, d !== null)) try {
						var h = r.lastRenderedState, y = d(h, a);
						if (c.hasEagerState = !0, c.eagerState = y, $t(y, h)) return fo(t, r, c, 0), Be === null && Wo(), !1;
					} catch {}
					if (a = kc(t, r, c, l), a !== null) return yt(a, t, l), Ms(a, r, l), !0;
				}
				return !1;
			}
			function yl(t, r, a, l) {
				if (l = {
					lane: 2,
					revertLane: Sc(),
					gesture: null,
					action: l,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Wr(t)) {
					if (r) throw Error(F(479));
				} else r = kc(t, a, l, 2), r !== null && yt(r, t, 2);
			}
			function Wr(t) {
				var r = t.alternate;
				return t === re || r !== null && r === re;
			}
			function Kf(t, r) {
				ra = Bd = !0;
				var a = t.pending;
				a === null ? r.next = r : (r.next = a.next, a.next = r), t.pending = r;
			}
			function Ms(t, r, a) {
				if ((a & 4194048) !== 0) {
					var l = r.lanes;
					l &= t.pendingLanes, a |= l, r.lanes = a, G(t, a);
				}
			}
			function Ic(t, r, a, l) {
				r = t.memoizedState, a = a(l, r), a = a == null ? r : Lp({}, r, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
			}
			function Vs(t, r, a, l, c, d, h) {
				return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, d, h) : r.prototype && r.prototype.isPureReactComponent ? !Ts(a, l) || !Ts(c, d) : !0;
			}
			function ep(t, r, a, l) {
				t = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(a, l), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(a, l), r.state !== t && Md.enqueueReplaceState(r, r.state, null);
			}
			function yo(t, r) {
				var a = r;
				if ("ref" in r) {
					a = {};
					for (var l in r) l !== "ref" && (a[l] = r[l]);
				}
				if (t = t.defaultProps) {
					a === r && (a = Lp({}, a));
					for (var c in t) a[c] === void 0 && (a[c] = t[c]);
				}
				return a;
			}
			function $s(t, r) {
				try {
					(0, t.onUncaughtError)(r.value, { componentStack: r.stack });
				} catch (l) {
					setTimeout(function() {
						throw l;
					});
				}
			}
			function np(t, r, a) {
				try {
					(0, t.onCaughtError)(a.value, {
						componentStack: a.stack,
						errorBoundary: r.tag === 1 ? r.stateNode : null
					});
				} catch (c) {
					setTimeout(function() {
						throw c;
					});
				}
			}
			function vl(t, r, a) {
				return a = po(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
					$s(t, r);
				}, a;
			}
			function Qs(t) {
				return t = po(t), t.tag = 3, t;
			}
			function Rc(t, r, a, l) {
				var c = a.type.getDerivedStateFromError;
				if (typeof c == "function") {
					var d = l.value;
					t.payload = function() {
						return c(d);
					}, t.callback = function() {
						np(r, a, l);
					};
				}
				var h = a.stateNode;
				h !== null && typeof h.componentDidCatch == "function" && (t.callback = function() {
					np(r, a, l), typeof c != "function" && (Va === null ? Va = /* @__PURE__ */ new Set([this]) : Va.add(this));
					var y = l.stack;
					this.componentDidCatch(l.value, { componentStack: y !== null ? y : "" });
				});
			}
			function tt(t, r, a, l, c) {
				if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
					if (r = a.alternate, r !== null && so(r, a, c, !0), a = Zn.current, a !== null) {
						switch (a.tag) {
							case 31:
							case 13:
							case 19: return lt === null ? Rl() : a.alternate === null && cn === 0 && (cn = 3), a.flags &= -257, a.flags |= 65536, a.lanes = c, l === Ad ? a.flags |= 16384 : (r = a.updateQueue, r === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : r.add(l), dd(t, l, c)), !1;
							case 22: return a.flags |= 65536, l === Ad ? a.flags |= 16384 : (r = a.updateQueue, r === null ? (r = {
								transitions: null,
								markerInstances: null,
								retryQueue: /* @__PURE__ */ new Set([l])
							}, a.updateQueue = r) : (a = r.retryQueue, a === null ? r.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), dd(t, l, c)), !1;
						}
						throw Error(F(435, a.tag));
					}
					return dd(t, l, c), Rl(), !1;
				}
				if (ne) return r = Zn.current, r !== null ? (!(r.flags & 65536) && (r.flags |= 256), r.flags |= 65536, r.lanes = c, l !== hh && (t = Error(F(422), { cause: l }), va(Kt(t, a)))) : (l !== hh && (r = Error(F(423), { cause: l }), va(Kt(r, a))), t = t.current.alternate, t.flags |= 65536, c &= -c, t.lanes |= c, l = Kt(l, a), c = vl(t.stateNode, l, c), wc(t, c), cn !== 4 && (cn = 2)), !1;
				var d = Error(F(520), { cause: l });
				if (d = Kt(d, a), Vu === null ? Vu = [d] : Vu.push(d), cn !== 4 && (cn = 2), r === null) return !0;
				l = Kt(l, a), a = r;
				do {
					switch (a.tag) {
						case 3: return a.flags |= 65536, t = c & -c, a.lanes |= t, t = vl(a.stateNode, l, t), wc(a, t), !1;
						case 1:
							if (r = a.type, d = a.stateNode, (a.flags & 128) === 0 && (typeof r.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Va === null || !Va.has(d)))) return a.flags |= 65536, c &= -c, a.lanes |= c, c = Qs(c), Rc(c, t, a, l), wc(a, c), !1;
							break;
						case 22: if (a.memoizedState !== null) return a.flags |= 65536, !1;
					}
					a = a.return;
				} while (a !== null);
				return !1;
			}
			function wn(t, r, a, l) {
				r.child = t === null ? zg(r, null, a, l) : Li(r, t.child, a, l);
			}
			function qs(t, r, a, l, c) {
				a = a.render;
				var d = r.ref;
				if ("ref" in l) {
					var h = {};
					for (var y in l) y !== "ref" && (h[y] = l[y]);
				} else h = l;
				return Do(r), l = cl(t, r, a, h, d, c), y = Ds(), t !== null && !Pn ? (Ho(t, r, c), Ee(t, r, c)) : (ne && y && Ps(r), r.flags |= 1, wn(t, r, l, c), r.child);
			}
			function Lc(t, r, a, l, c) {
				if (t === null) {
					var d = a.type;
					return typeof d == "function" && !_p(d) && d.defaultProps === void 0 && a.compare === null ? (r.tag = 15, r.type = d, Fc(t, r, d, l, c)) : (t = Vt(a.type, null, l, r, r.mode, c), t.ref = r.ref, t.return = r, r.child = t);
				}
				if (d = t.child, !Ks(t, c)) {
					var h = d.memoizedProps;
					if (a = a.compare, a = a !== null ? a : Ts, a(h, l) && t.ref === r.ref) return Ee(t, r, c);
				}
				return r.flags |= 1, t = Zo(d, l), t.ref = r.ref, t.return = r, r.child = t;
			}
			function Fc(t, r, a, l, c) {
				if (t !== null) {
					var d = t.memoizedProps;
					if (Ts(d, l) && t.ref === r.ref) if (Pn = !1, r.pendingProps = l = d, Ks(t, c)) t.flags & 131072 && (Pn = !0);
					else return r.lanes = t.lanes, Ee(t, r, c);
				}
				return tp(t, r, a, l, c);
			}
			function Vo(t, r, a, l) {
				var c = l.children, d = t !== null ? t.memoizedState : null;
				if (t === null && r.stateNode === null && (r.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), l.mode === "hidden") {
					if ((r.flags & 128) !== 0) {
						if (d = d !== null ? d.baseLanes | a : a, t !== null) {
							for (l = r.child = t.child, c = 0; l !== null;) c = c | l.lanes | l.childLanes, l = l.sibling;
							l = c & ~d;
						} else l = 0, r.child = null;
						return Sl(t, r, d, a, l);
					}
					if ((a & 536870912) !== 0) r.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, t !== null && ol(r, d !== null ? d.cachePool : null), d !== null ? Pc(r, d) : Ao(), Wf(r);
					else return l = r.lanes = 536870912, Sl(t, r, d !== null ? d.baseLanes | a : a, a, l);
				} else d !== null ? (ol(r, d.cachePool), Pc(r, d), Tr(), r.memoizedState = null) : (t !== null && ol(r, null), Ao(), Tr());
				return wn(t, r, c, a), r.child;
			}
			function rr(t, r) {
				return t !== null && t.tag === 22 || r.stateNode !== null || (r.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), r.sibling;
			}
			function Sl(t, r, a, l, c) {
				var d = rl();
				return d = d === null ? null : {
					parent: lr ? tn._currentValue : tn._currentValue2,
					pool: d
				}, r.memoizedState = {
					baseLanes: a,
					cachePool: d
				}, t !== null && ol(r, null), Ao(), Wf(r), t !== null && so(t, r, l, !0), r.childLanes = c, null;
			}
			function ui(t, r) {
				return r = Ar({
					mode: r.mode,
					children: r.children
				}, t.mode), r.ref = t.ref, t.child = r, r.return = t, r;
			}
			function kl(t, r, a) {
				return Li(r, t.child, null, a), t = ui(r, r.pendingProps), t.flags |= 2, Ln(r), r.memoizedState = null, t;
			}
			function Gs(t, r, a) {
				var l = r.pendingProps, c = (r.flags & 128) !== 0;
				if (r.flags &= -129, t === null) {
					if (ne) {
						if (l.mode === "hidden") return t = ui(r, l), r.lanes = 536870912, t.memoizedState = {
							baseLanes: 0,
							cachePool: null
						}, rr(null, t);
						if (Nr(r), (t = Qe) ? (t = cg(t, hr), t !== null && (r.memoizedState = {
							dehydrated: t,
							treeContext: _e !== null ? {
								id: _n,
								overflow: $e
							} : null,
							retryLane: 536870912,
							hydrationErrors: null
						}, a = Ll(t), a.return = r, r.child = a, Nn = r, Qe = null)) : t = null, t === null) throw Mn(r);
						return r.lanes = 536870912, null;
					}
					return ui(r, l);
				}
				var d = t.memoizedState;
				if (d !== null) {
					var h = d.dehydrated;
					if (Nr(r), c) {
						if (r.flags & 256) r.flags &= -257, r = kl(t, r, a);
						else if (r.memoizedState !== null) r.child = t.child, r.flags |= 128, r = null;
						else throw Error(F(558));
					} else if (Pn || so(t, r, a, !1), c = (a & t.childLanes) !== 0, Pn || c) {
						if (Ba.current === null) {
							if (l = Be, l !== null && (h = Wt(l, a), h !== 0 && h !== d.retryLane)) throw d.retryLane = h, Er(t, h), yt(l, t, h), vh;
							Rl();
						}
						r = kl(t, r, a);
					} else t = d.treeContext, En && (Qe = Yp(h), Nn = r, ne = !0, pr = null, hr = !1, t !== null && Rf(r, t)), r = ui(r, l), r.flags |= 0x8001000;
					return r;
				}
				return t = Zo(t.child, {
					mode: l.mode,
					children: l.children
				}), t.ref = r.ref, r.child = t, t.return = r, t;
			}
			function ci(t, r) {
				var a = r.ref;
				if (a === null) t !== null && t.ref !== null && (r.flags |= 4194816);
				else {
					if (typeof a != "function" && typeof a != "object") throw Error(F(284));
					(t === null || t.ref !== a) && (r.flags |= 4194816);
				}
			}
			function tp(t, r, a, l, c) {
				return Do(r), a = cl(t, r, a, l, void 0, c), l = Ds(), t !== null && !Pn ? (Ho(t, r, c), Ee(t, r, c)) : (ne && l && Ps(r), r.flags |= 1, wn(t, r, a, c), r.child);
			}
			function rp(t, r, a, l, c, d) {
				return Do(r), r.updateQueue = null, a = ho(r, l, a, c), Bo(t), l = Ds(), t !== null && !Pn ? (Ho(t, r, d), Ee(t, r, d)) : (ne && l && Ps(r), r.flags |= 1, wn(t, r, a, d), r.child);
			}
			function op(t, r, a, l, c) {
				if (Do(r), r.stateNode === null) {
					var d = Aa, h = a.contextType;
					typeof h == "object" && h !== null && (d = Me(h)), d = new a(l, d), r.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, d.updater = Md, r.stateNode = d, d._reactInternals = r, d = r.stateNode, d.props = l, d.state = r.memoizedState, d.refs = {}, ii(r), h = a.contextType, d.context = typeof h == "object" && h !== null ? Me(h) : Aa, d.state = r.memoizedState, h = a.getDerivedStateFromProps, typeof h == "function" && (Ic(r, a, h, l), d.state = r.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (h = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), h !== d.state && Md.enqueueReplaceState(d, d.state, null), ll(r, l, d, c), li(), d.state = r.memoizedState), typeof d.componentDidMount == "function" && (r.flags |= 4194308), l = !0;
				} else if (t === null) {
					d = r.stateNode;
					var y = r.memoizedProps, C = yo(a, y);
					d.props = C;
					var R = d.context, D = a.contextType;
					h = Aa, typeof D == "object" && D !== null && (h = Me(D));
					var U = a.getDerivedStateFromProps;
					D = typeof U == "function" || typeof d.getSnapshotBeforeUpdate == "function", y = r.pendingProps !== y, D || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (y || R !== h) && ep(r, d, l, h), na = !1;
					var A = r.memoizedState;
					d.state = A, ll(r, l, d, c), li(), R = r.memoizedState, y || A !== R || na ? (typeof U == "function" && (Ic(r, a, U, l), R = r.memoizedState), (C = na || Vs(r, a, C, l, A, R, h)) ? (D || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = l, r.memoizedState = R), d.props = l, d.state = R, d.context = h, l = C) : (typeof d.componentDidMount == "function" && (r.flags |= 4194308), l = !1);
				} else {
					d = r.stateNode, Sa(t, r), h = r.memoizedProps, D = yo(a, h), d.props = D, U = r.pendingProps, A = d.context, R = a.contextType, C = Aa, typeof R == "object" && R !== null && (C = Me(R)), y = a.getDerivedStateFromProps, (R = typeof y == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (h !== U || A !== C) && ep(r, d, l, C), na = !1, A = r.memoizedState, d.state = A, ll(r, l, d, c), li();
					var fe = r.memoizedState;
					h !== U || A !== fe || na || t !== null && t.dependencies !== null && oi(t.dependencies) ? (typeof y == "function" && (Ic(r, a, y, l), fe = r.memoizedState), (D = na || Vs(r, a, D, l, A, fe, C) || t !== null && t.dependencies !== null && oi(t.dependencies)) ? (R || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(l, fe, C), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(l, fe, C)), typeof d.componentDidUpdate == "function" && (r.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || h === t.memoizedProps && A === t.memoizedState || (r.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || h === t.memoizedProps && A === t.memoizedState || (r.flags |= 1024), r.memoizedProps = l, r.memoizedState = fe), d.props = l, d.state = fe, d.context = C, l = D) : (typeof d.componentDidUpdate != "function" || h === t.memoizedProps && A === t.memoizedState || (r.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || h === t.memoizedProps && A === t.memoizedState || (r.flags |= 1024), l = !1);
				}
				return d = l, ci(t, r), l = (r.flags & 128) !== 0, d || l ? (d = r.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : d.render(), r.flags |= 1, t !== null && l ? (r.child = Li(r, t.child, null, c), r.child = Li(r, null, a, c)) : wn(t, r, a, c), r.memoizedState = d.state, t = r.child) : t = Ee(t, r, c), t;
			}
			function Dc(t, r, a, l) {
				return ri(), r.flags |= 256, wn(t, r, a, l), r.child;
			}
			function Js(t) {
				return {
					baseLanes: t,
					cachePool: Uf()
				};
			}
			function vo(t, r, a) {
				return t = t !== null ? t.childLanes & ~a : 0, r && (t |= Ft), t;
			}
			function jc(t, r, a) {
				var l = r.pendingProps, c = !1, d = (r.flags & 128) !== 0, h;
				if ((h = d) || (h = t !== null && t.memoizedState === null ? !1 : (Xn.current & 2) !== 0), h && (c = !0, r.flags &= -129), h = (r.flags & 32) !== 0, r.flags &= -33, t === null) {
					if (ne) {
						if (c ? _r(r) : Tr(), (t = Qe) ? (t = _0(t, hr), t !== null && (r.memoizedState = {
							dehydrated: t,
							treeContext: _e !== null ? {
								id: _n,
								overflow: $e
							} : null,
							retryLane: 536870912,
							hydrationErrors: null
						}, a = Ll(t), a.return = r, r.child = a, Nn = r, Qe = null)) : t = null, t === null) throw Mn(r);
						return Jp(t) ? r.lanes = 32 : r.lanes = 536870912, null;
					}
					return d = l.children, l = l.fallback, c ? (Tr(), c = r.mode, d = Ar({
						mode: "hidden",
						children: d
					}, c), l = Na(l, c, a, null), d.return = r, l.return = r, d.sibling = l, r.child = d, l = r.child, l.memoizedState = Js(a), l.childLanes = vo(t, h, a), r.memoizedState = Vd, rr(null, l)) : (_r(r), Uc(r, d));
				}
				var y = t.memoizedState;
				if (y !== null) {
					var C = y.dehydrated;
					if (C !== null) return Zs(t, r, d, h, l, C, y, a);
				}
				return c ? (Tr(), c = l.fallback, d = r.mode, y = t.child, C = y.sibling, l = Zo(y, {
					mode: "hidden",
					children: l.children
				}), l.subtreeFlags = y.subtreeFlags & 0x47f00000, C !== null ? c = Zo(C, c) : (c = Na(c, d, a, null), c.flags |= 2), c.return = r, l.return = r, l.sibling = c, r.child = l, rr(null, l), l = r.child, c = t.child.memoizedState, c === null ? c = Js(a) : (d = c.cachePool, d !== null ? (y = lr ? tn._currentValue : tn._currentValue2, d = d.parent !== y ? {
					parent: y,
					pool: y
				} : d) : d = Uf(), c = {
					baseLanes: c.baseLanes | a,
					cachePool: d
				}), l.memoizedState = c, l.childLanes = vo(t, h, a), r.memoizedState = Vd, rr(t.child, l)) : (_r(r), a = t.child, t = a.sibling, a = Zo(a, {
					mode: "visible",
					children: l.children
				}), a.return = r, a.sibling = null, t !== null && (h = r.deletions, h === null ? (r.deletions = [t], r.flags |= 16) : h.push(t)), r.child = a, r.memoizedState = null, a);
			}
			function Uc(t, r) {
				return r = Ar({
					mode: "visible",
					children: r
				}, t.mode), r.return = t, t.child = r;
			}
			function Ar(t, r) {
				return t = et(22, t, null, r), t.lanes = 0, t;
			}
			function rt(t, r, a) {
				return Li(r, t.child, null, a), t = Uc(r, r.pendingProps.children), t.flags |= 2, r.memoizedState = null, t;
			}
			function Zs(t, r, a, l, c, d, h, y) {
				if (a) return r.flags & 256 ? (_r(r), r.flags &= -257, rt(t, r, y)) : r.memoizedState !== null ? (Tr(), r.child = t.child, r.flags |= 128, null) : (Tr(), d = c.fallback, h = r.mode, c = Ar({
					mode: "visible",
					children: c.children
				}, h), d = Na(d, h, y, null), d.flags |= 2, c.return = r, d.return = r, c.sibling = d, r.child = c, Li(r, t.child, null, y), c = r.child, c.memoizedState = Js(y), c.childLanes = vo(t, l, y), r.memoizedState = Vd, rr(null, c));
				if (_r(r), Jp(d)) return l = C0(d).digest, l !== "" && (c = Error(F(419)), c.stack = "", c.digest = l, va({
					value: c,
					source: null,
					stack: null
				})), rt(t, r, y);
				if (Pn || so(t, r, y, !1), l = (y & t.childLanes) !== 0, Pn || l) {
					if (Ba.current !== null) return rt(t, r, y);
					if (l = Be, l !== null && (c = Wt(l, y), c !== 0 && c !== h.retryLane)) throw h.retryLane = c, Er(t, c), yt(l, t, c), vh;
					return Gp(d) || Rl(), rt(t, r, y);
				}
				return Gp(d) ? (r.flags |= 192, r.child = t.child, null) : (t = h.treeContext, En && (Qe = ug(d), Nn = r, ne = !0, pr = null, hr = !1, t !== null && Rf(r, t)), r = Uc(r, c.children), r.flags |= 0x8001000, r);
			}
			function Wc(t, r, a) {
				t.lanes |= r;
				var l = t.alternate;
				l !== null && (l.lanes |= r), zn(t.return, r, a);
			}
			function Xs(t) {
				for (var r = null; t !== null;) {
					var a = t.alternate;
					a !== null && ul(a) === null && (r = t), t = t.sibling;
				}
				return r;
			}
			function ee(t, r, a, l, c, d) {
				var h = t.memoizedState;
				h === null ? t.memoizedState = {
					isBackwards: r,
					rendering: null,
					renderingStartTime: 0,
					last: l,
					tail: a,
					tailMode: c,
					treeForkCount: d
				} : (h.isBackwards = r, h.rendering = null, h.renderingStartTime = 0, h.last = l, h.tail = a, h.tailMode = c, h.treeForkCount = d);
			}
			function L(t) {
				var r = t.child;
				for (t.child = null; r !== null;) {
					var a = r.sibling;
					r.sibling = t.child, t.child = r, r = a;
				}
			}
			function Pa(t, r, a) {
				var l = r.pendingProps, c = l.revealOrder, d = l.tail;
				l = l.children;
				var h = Xn.current;
				if (r.flags & 128) return sl(r, h), null;
				var y = (h & 2) !== 0;
				if (y ? (h = h & 1 | 2, r.flags |= 128) : h &= 1, sl(r, h), c === "backwards" && t !== null ? (L(t), wn(t, r, l, a), L(t)) : wn(t, r, l, a), l = ne ? Du : 0, !y && t !== null && (t.flags & 128) !== 0) e: for (t = r.child; t !== null;) {
					if (t.tag === 13) t.memoizedState !== null && Wc(t, a, r);
					else if (t.tag === 19) Wc(t, a, r);
					else if (t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === r) break e;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === r) break e;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
				switch (c) {
					case "backwards":
						a = Xs(r.child), a === null ? (c = r.child, r.child = null) : (c = a.sibling, a.sibling = null, L(r)), ee(r, !0, c, null, d, l);
						break;
					case "unstable_legacy-backwards":
						for (a = null, c = r.child, r.child = null; c !== null;) {
							if (t = c.alternate, t !== null && ul(t) === null) {
								r.child = c;
								break;
							}
							t = c.sibling, c.sibling = a, a = c, c = t;
						}
						ee(r, !0, a, null, d, l);
						break;
					case "together":
						ee(r, !1, null, null, void 0, l);
						break;
					case "independent":
						r.memoizedState = null;
						break;
					default: a = Xs(r.child), a === null ? (c = r.child, r.child = null) : (c = a.sibling, a.sibling = null), ee(r, !1, c, a, d, l);
				}
				return r.child;
			}
			function Ys(t, r, a) {
				var l = r.pendingProps;
				return Rn(r, r.type, l.value), wn(t, r, l.children, a), r.child;
			}
			function Ee(t, r, a) {
				if (t !== null && (r.dependencies = t.dependencies), aa |= r.lanes, (a & r.childLanes) === 0) if (t !== null) {
					if (so(t, r, a, !1), (a & r.childLanes) === 0) return null;
				} else return null;
				if (t !== null && r.child !== t.child) throw Error(F(153));
				if (r.child !== null) {
					for (t = r.child, a = Zo(t, t.pendingProps), r.child = a, a.return = r; t.sibling !== null;) t = t.sibling, a = a.sibling = Zo(t, t.pendingProps), a.return = r;
					a.sibling = null;
				}
				return r.child;
			}
			function Ks(t, r) {
				return (t.lanes & r) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && oi(t)));
			}
			function ap(t, r, a) {
				switch (r.tag) {
					case 3:
						Cs(r, r.stateNode.containerInfo), Rn(r, tn, t.memoizedState.cache), ri();
						break;
					case 27:
					case 5:
						Lf(r);
						break;
					case 4:
						Cs(r, r.stateNode.containerInfo);
						break;
					case 10:
						Rn(r, r.type, r.memoizedProps.value);
						break;
					case 31:
						if (r.memoizedState !== null) return r.flags |= 128, Nr(r), null;
						break;
					case 13:
						var l = r.memoizedState;
						if (l !== null) {
							if (l.dehydrated !== null) return _r(r), r.flags |= 128, null;
							l = so(t, r, a, !1);
							var c = r.child.childLanes;
							return l || (a & c) !== 0 ? jc(t, r, a) : (_r(r), t = Ee(t, r, a), t !== null ? t.sibling : null);
						}
						_r(r);
						break;
					case 19:
						if (r.flags & 128) return Pa(t, r, a);
						if (c = (t.flags & 128) !== 0, l = (a & r.childLanes) !== 0, l || (so(t, r, a, !1), l = (a & r.childLanes) !== 0), c) {
							if (l) return Pa(t, r, a);
							r.flags |= 128;
						}
						if (c = r.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), sl(r, Xn.current), l) break;
						return null;
					case 22: return r.lanes = 0, Vo(t, r, a, r.pendingProps);
					case 24: Rn(r, tn, t.memoizedState.cache);
				}
				return Ee(t, r, a);
			}
			function ip(t, r, a) {
				if (t !== null) {
					if (t.memoizedProps !== r.pendingProps) Pn = !0;
					else {
						if (!Ks(t, a) && (r.flags & 128) === 0) return Pn = !1, ap(t, r, a);
						Pn = (t.flags & 131072) !== 0;
					}
				} else Pn = !1, ne && r.flags & 1048576 && If(r, Du, r.index);
				switch (r.lanes = 0, r.tag) {
					case 16:
						e: {
							var l = r.pendingProps;
							if (t = co(r.elementType), r.type = t, typeof t == "function") _p(t) ? (l = yo(t, l), r.tag = 1, r = op(null, r, t, l, a)) : (r.tag = 0, r = tp(null, r, t, l, a));
							else {
								if (t != null) {
									var c = t.$$typeof;
									if (c === bd) {
										r.tag = 11, r = qs(null, r, t, l, a);
										break e;
									} else if (c === Fl) {
										r.tag = 14, r = Lc(null, r, t, l, a);
										break e;
									} else if (c === Vr) {
										r.tag = 10, r.type = t, r = Ys(null, r, a);
										break e;
									}
								}
								throw r = gc(t) || t, Error(F(306, r, ""));
							}
						}
						return r;
					case 0: return tp(t, r, r.type, r.pendingProps, a);
					case 1: return l = r.type, c = yo(l, r.pendingProps), op(t, r, l, c, a);
					case 3:
						e: {
							if (Cs(r, r.stateNode.containerInfo), t === null) throw Error(F(387));
							var d = r.pendingProps;
							c = r.memoizedState, l = c.element, Sa(t, r), ll(r, d, null, a);
							var h = r.memoizedState;
							if (d = h.cache, Rn(r, tn, d), d !== c.cache && nr(r, [tn], a, !0), li(), d = h.element, En && c.isDehydrated) {
								if (c = {
									element: d,
									isDehydrated: !1,
									cache: h.cache
								}, r.updateQueue.baseState = c, r.memoizedState = c, r.flags & 256) {
									r = Dc(t, r, d, a);
									break e;
								} else if (d !== l) {
									l = Kt(Error(F(424)), r), va(l), r = Dc(t, r, d, a);
									break e;
								} else for (En && (Qe = Ol(r.stateNode.containerInfo), Nn = r, ne = !0, pr = null, hr = !0), a = zg(r, null, d, a), r.child = a; a;) a.flags = a.flags & -3 | 0x8001000, a = a.sibling;
							} else {
								if (ri(), d === l) {
									r = Ee(t, r, a);
									break e;
								}
								wn(t, r, d, a);
							}
							r = r.child;
						}
						return r;
					case 26: if (Nt) return ci(t, r), t === null ? (a = yg(r.type, null, r.pendingProps, null)) ? r.memoizedState = a : ne || (r.stateNode = ah(r.type, r.pendingProps, Je.current, r)) : r.memoizedState = yg(r.type, t.memoizedProps, r.pendingProps, t.memoizedState), null;
					case 27: if (be) return Lf(r), t === null && be && ne && (l = r.stateNode = Un(r.type, r.pendingProps, Je.current, Jn.current, !1), Nn = r, hr = !0, Qe = we(r.type, l, Qe)), wn(t, r, r.pendingProps.children, a), ci(t, r), t === null && (r.flags |= 4194304), r.child;
					case 5: return t === null && ne && (Id(r.type, r.pendingProps, Jn.current), (c = l = Qe) && (l = Kp(l, r.type, r.pendingProps, hr), l !== null ? (r.stateNode = l, Nn = r, Qe = sg(l), hr = !1, c = !0) : c = !1), c || Mn(r)), Lf(r), c = r.type, d = r.pendingProps, h = t !== null ? t.memoizedProps : null, l = d.children, kd(c, d) ? l = null : h !== null && kd(c, h) && (r.flags |= 32), r.memoizedState !== null && (c = cl(t, r, Cc, null, null, a), lr ? $r._currentValue = c : $r._currentValue2 = c), ci(t, r), wn(t, r, l, a), r.child;
					case 6: return t === null && ne && (zi(r.pendingProps, Jn.current), (t = a = Qe) && (a = E0(a, r.pendingProps, hr), a !== null ? (r.stateNode = a, Nn = r, Qe = null, t = !0) : t = !1), t || Mn(r)), null;
					case 13: return jc(t, r, a);
					case 4: return Cs(r, r.stateNode.containerInfo), l = r.pendingProps, t === null ? r.child = Li(r, null, l, a) : wn(t, r, l, a), r.child;
					case 11: return qs(t, r, r.type, r.pendingProps, a);
					case 7: return l = r.pendingProps, ci(t, r), wn(t, r, l, a), r.child;
					case 8: return wn(t, r, r.pendingProps.children, a), r.child;
					case 12: return wn(t, r, r.pendingProps.children, a), r.child;
					case 10: return Ys(t, r, a);
					case 9: return c = r.type._context, l = r.pendingProps.children, Do(r), c = Me(c), l = l(c), r.flags |= 1, wn(t, r, l, a), r.child;
					case 14: return Lc(t, r, r.type, r.pendingProps, a);
					case 15: return Fc(t, r, r.type, r.pendingProps, a);
					case 19: return Pa(t, r, a);
					case 31: return Gs(t, r, a);
					case 22: return Vo(t, r, a, r.pendingProps);
					case 24: return Do(r), l = Me(tn), t === null ? (c = rl(), c === null && (c = Be, d = _s(), c.pooledCache = d, d.refCount++, d !== null && (c.pooledCacheLanes |= a), c = d), r.memoizedState = {
						parent: l,
						cache: c
					}, ii(r), Rn(r, tn, c)) : ((t.lanes & a) !== 0 && (Sa(t, r), ll(r, null, null, a), li()), c = t.memoizedState, d = r.memoizedState, c.parent !== l ? (c = {
						parent: l,
						cache: l
					}, r.memoizedState = c, r.lanes === 0 && (r.memoizedState = r.updateQueue.baseState = c), Rn(r, tn, l)) : (l = d.cache, Rn(r, tn, l), l !== c.cache && nr(r, [tn], a, !0))), wn(t, r, r.pendingProps.children, a), r.child;
					case 30: return r.stateNode === null && (r.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}), l = r.pendingProps, l.name != null && l.name !== "auto" ? r.flags |= t === null ? 18882560 : 18874368 : ne && Ps(r), t !== null && t.memoizedProps.name !== l.name ? r.flags |= 4194816 : ci(t, r), wn(t, r, l.children, a), r.child;
					case 29: throw r.pendingProps;
				}
				throw Error(F(156, r.tag));
			}
			function Ht(t) {
				t.flags |= 4;
			}
			function Ac(t) {
				ln && (t.flags |= 8);
			}
			function Oc(t, r) {
				if (t !== null && t.child === r.child) return !1;
				if ((r.flags & 16) !== 0) return !0;
				for (t = r.child; t !== null;) {
					if ((t.flags & 8218) !== 0 || (t.subtreeFlags & 8218) !== 0) return !0;
					t = t.sibling;
				}
				return !1;
			}
			function eu(t, r, a, l) {
				if (Ye) for (a = r.child; a !== null;) {
					if (a.tag === 5 || a.tag === 6) Sd(t, a.stateNode);
					else if (!(a.tag === 4 || be && a.tag === 27) && a.child !== null) {
						a.child.return = a, a = a.child;
						continue;
					}
					if (a === r) break;
					for (; a.sibling === null;) {
						if (a.return === null || a.return === r) return;
						a = a.return;
					}
					a.sibling.return = a.return, a = a.sibling;
				}
				else if (ln) for (var c = r.child; c !== null;) {
					if (c.tag === 5) {
						var d = c.stateNode;
						a && l && (d = _d(d, c.type, c.memoizedProps)), Sd(t, d);
					} else if (c.tag === 6) d = c.stateNode, a && l && (d = ig(d, c.memoizedProps)), Sd(t, d);
					else if (c.tag !== 4) {
						if (c.tag === 22 && c.memoizedState !== null) d = c.child, d !== null && (d.return = c), eu(t, c, !0, !0);
						else if (c.child !== null) {
							c.child.return = c, c = c.child;
							continue;
						}
					}
					if (c === r) break;
					for (; c.sibling === null;) {
						if (c.return === null || c.return === r) return;
						c = c.return;
					}
					c.sibling.return = c.return, c = c.sibling;
				}
			}
			function Bc(t, r, a, l) {
				var c = !1;
				if (ln) for (var d = r.child; d !== null;) {
					if (d.tag === 5) {
						var h = d.stateNode;
						a && l && (h = _d(h, d.type, d.memoizedProps)), Ci(t, h);
					} else if (d.tag === 6) h = d.stateNode, a && l && (h = ig(h, d.memoizedProps)), Ci(t, h);
					else if (d.tag !== 4) {
						if (d.tag === 22 && d.memoizedState !== null) c = d.child, c !== null && (c.return = d), Bc(t, d, !0, !0), c = !0;
						else if (d.child !== null) {
							d.child.return = d, d = d.child;
							continue;
						}
					}
					if (d === r) break;
					for (; d.sibling === null;) {
						if (d.return === null || d.return === r) return c;
						d = d.return;
					}
					d.sibling.return = d.return, d = d.sibling;
				}
				return c;
			}
			function ot(t, r) {
				if (ln && Oc(t, r)) {
					t = r.stateNode;
					var a = t.containerInfo, l = ag();
					Bc(l, r, !1, !1), t.pendingChildren = l, Ht(r), Ed(a, l);
				}
			}
			function xe(t, r, a, l) {
				if (Ye) t.memoizedProps !== l && Ht(r);
				else if (ln) {
					var c = t.stateNode, d = t.memoizedProps;
					if ((t = Oc(t, r)) || d !== l) {
						var h = Jn.current;
						d = og(c, a, d, l, !t, null), d === c ? r.stateNode = c : (Ac(r), Ap(d, a, l, h) && Ht(r), r.stateNode = d, t && eu(d, r, !1, !1));
					} else r.stateNode = c;
				}
			}
			function wl(t, r, a, l, c) {
				if ((t.mode & 32) !== 0 && (a === null ? Am(r, l) : Dl(r, a, l))) {
					if (t.flags |= 16777216, (c & 335544128) === c || wd(r, l)) if (ur(t.stateNode, r, l)) t.flags |= 8192;
					else if (wp()) t.flags |= 8192;
					else throw Ri = Ad, gh;
				} else t.flags &= -16777217;
			}
			function Pl(t, r) {
				if (L0(r)) {
					if (t.flags |= 16777216, !ce(r)) if (wp()) t.flags |= 8192;
					else throw Ri = Ad, gh;
				} else t.flags &= -16777217;
			}
			function Or(t, r) {
				r !== null && (t.flags |= 4), t.flags & 16384 && (r = t.tag !== 22 ? Nf() : 536870912, t.lanes |= r, es |= r);
			}
			function Br(t, r) {
				if (!ne) switch (t.tailMode) {
					case "visible": break;
					case "collapsed":
						for (var a = t.tail, l = null; a !== null;) a.alternate !== null && (l = a), a = a.sibling;
						l === null ? r || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
						break;
					default:
						for (r = t.tail, a = null; r !== null;) r.alternate !== null && (a = r), r = r.sibling;
						a === null ? t.tail = null : a.sibling = null;
				}
			}
			function ge(t) {
				var r = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
				if (r) for (var c = t.child; c !== null;) a |= c.lanes | c.childLanes, l |= c.subtreeFlags & 0x47f00000, l |= c.flags & 0x47f00000, c.return = t, c = c.sibling;
				else for (c = t.child; c !== null;) a |= c.lanes | c.childLanes, l |= c.subtreeFlags, l |= c.flags, c.return = t, c = c.sibling;
				return t.subtreeFlags |= l, t.childLanes = a, r;
			}
			function lp(t, r, a) {
				var l = r.pendingProps;
				switch (xs(r), r.tag) {
					case 16:
					case 15:
					case 0:
					case 11:
					case 7:
					case 8:
					case 12:
					case 9:
					case 14: return ge(r), null;
					case 1: return ge(r), null;
					case 3: return a = r.stateNode, l = null, t !== null && (l = t.memoizedState.cache), r.memoizedState.cache !== l && (r.flags |= 2048), lo(tn), ya(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (nl(r) ? Ht(r) : t === null || t.memoizedState.isDehydrated && !(r.flags & 256) || (r.flags |= 1024, zs())), ot(t, r), ge(r), null;
					case 26: if (Nt) {
						var c = r.type, d = r.memoizedState;
						return t === null ? (Ht(r), d !== null ? (ge(r), Pl(r, d)) : (ge(r), wl(r, c, null, l, a))) : d ? d !== t.memoizedState ? (Ht(r), ge(r), Pl(r, d)) : (ge(r), r.flags &= -16777217) : (d = t.memoizedProps, Ye ? d !== l && Ht(r) : xe(t, r, c, l), ge(r), wl(r, c, d, l, a)), null;
					}
					case 27: if (be) {
						if (Oe(r), a = Je.current, c = r.type, t !== null && r.stateNode != null) Ye ? t.memoizedProps !== l && Ht(r) : xe(t, r, c, l);
						else {
							if (!l) {
								if (r.stateNode === null) throw Error(F(166));
								return ge(r), r.subtreeFlags &= -33554433, null;
							}
							t = Jn.current, nl(r) ? Ff(r, t) : (t = Un(c, l, a, t, !0), r.stateNode = t, Ht(r));
						}
						return ge(r), r.subtreeFlags &= -33554433, null;
					}
					case 5:
						if (Oe(r), c = r.type, t !== null && r.stateNode != null) xe(t, r, c, l);
						else {
							if (!l) {
								if (r.stateNode === null) throw Error(F(166));
								return ge(r), r.subtreeFlags &= -33554433, null;
							}
							if (d = Jn.current, nl(r)) Ff(r, d), mg(r.stateNode, c, l, d) && (r.flags |= 64);
							else {
								var h = Fm(c, l, Je.current, d, r);
								Ac(r), eu(h, r, !1, !1), r.stateNode = h, Ap(h, c, l, d) && Ht(r);
							}
						}
						return ge(r), r.subtreeFlags &= -33554433, wl(r, r.type, t === null ? null : t.memoizedProps, r.pendingProps, a), null;
					case 6:
						if (t && r.stateNode != null) a = t.memoizedProps, Ye ? a !== l && Ht(r) : ln && (a !== l ? (t = Je.current, a = Jn.current, Ac(r), r.stateNode = Eu(l, t, a, r)) : r.stateNode = t.stateNode);
						else {
							if (typeof l != "string" && r.stateNode === null) throw Error(F(166));
							if (t = Je.current, a = Jn.current, nl(r)) {
								if (!En) throw Error(F(176));
								if (t = r.stateNode, a = r.memoizedProps, l = null, c = Nn, c !== null) switch (c.tag) {
									case 27:
									case 5: l = c.memoizedProps;
								}
								eh(t, a, r, l) || Mn(r, !0);
							} else Ac(r), r.stateNode = Eu(l, t, a, r);
						}
						return ge(r), null;
					case 31:
						if (a = r.memoizedState, t === null || t.memoizedState !== null) {
							if (l = nl(r), a !== null) {
								if (t === null) {
									if (!l) throw Error(F(318));
									if (!En) throw Error(F(556));
									if (t = r.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(F(557));
									dg(t, r);
								} else ri(), !(r.flags & 128) && (r.memoizedState = null), r.flags |= 4;
								ge(r), t = !1;
							} else a = zs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
							if (!t) return r.flags & 256 ? (Ln(r), r) : (Ln(r), null);
							if ((r.flags & 128) !== 0) throw Error(F(558));
						}
						return ge(r), null;
					case 13:
						if (l = r.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
							if (c = nl(r), l !== null && l.dehydrated !== null) {
								if (t === null) {
									if (!c) throw Error(F(318));
									if (!En) throw Error(F(344));
									if (c = r.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(F(317));
									fg(c, r);
								} else ri(), !(r.flags & 128) && (r.memoizedState = null), r.flags |= 4;
								ge(r), c = !1;
							} else c = zs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = c), c = !0;
							if (!c) return r.flags & 256 ? (Ln(r), r) : (Ln(r), null);
						}
						return Ln(r), (r.flags & 128) !== 0 ? (r.lanes = a, r) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = r.child, c = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (c = l.alternate.memoizedState.cachePool.pool), d = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (d = l.memoizedState.cachePool.pool), d !== c && (l.flags |= 2048)), a !== t && a && (r.child.flags |= 8192), Or(r, r.updateQueue), ge(r), null);
					case 4: return ya(), ot(t, r), t === null && Um(r.stateNode.containerInfo), r.flags |= 67108864, ge(r), null;
					case 10: return lo(r.type), ge(r), null;
					case 19:
						if (Oo(r), l = r.memoizedState, l === null) return ge(r), null;
						if (c = (r.flags & 128) !== 0, d = l.rendering, d === null) {
							if (c) Br(l, !1);
							else {
								if (cn !== 0 || t !== null && (t.flags & 128) !== 0) for (t = r.child; t !== null;) {
									if (d = ul(t), d !== null) {
										for (r.flags |= 128, Br(l, !1), t = d.updateQueue, r.updateQueue = t, Or(r, t), r.subtreeFlags = 0, t = a, a = r.child; a !== null;) Np(a, t), a = a.sibling;
										return sl(r, Xn.current & 1 | 2), ne && io(r, l.treeForkCount), r.child;
									}
									t = t.sibling;
								}
								l.tail !== null && Tt() > ns && (r.flags |= 128, c = !0, Br(l, !1), r.lanes = 4194304);
							}
						} else {
							if (!c) if (t = ul(d), t !== null) {
								if (r.flags |= 128, c = !0, t = t.updateQueue, r.updateQueue = t, Or(r, t), Br(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !d.alternate && !ne) return ge(r), null;
							} else 2 * Tt() - l.renderingStartTime > ns && a !== 536870912 && (r.flags |= 128, c = !0, Br(l, !1), r.lanes = 4194304);
							l.isBackwards ? (d.sibling = r.child, r.child = d) : (t = l.last, t !== null ? t.sibling = d : r.child = d, l.last = d);
						}
						if (l.tail !== null) {
							t = l.tail;
							e: {
								for (a = t; a !== null;) {
									if (a.alternate !== null) {
										a = !1;
										break e;
									}
									a = a.sibling;
								}
								a = !0;
							}
							return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Tt(), t.sibling = null, d = Xn.current, d = c ? d & 1 | 2 : d & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || ne ? sl(r, d) : (a = d, Te(Zn, r), Te(Xn, a), lt === null && (lt = r)), ne && io(r, l.treeForkCount), t;
						}
						return ge(r), null;
					case 22:
					case 23: return Ln(r), xc(), l = r.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (r.flags |= 8192) : l && (r.flags |= 8192), l ? a & 536870912 && !(r.flags & 128) && (ge(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : ge(r), a = r.updateQueue, a !== null && Or(r, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (l = r.memoizedState.cachePool.pool), l !== a && (r.flags |= 2048), t !== null && W(Zr), null;
					case 24: return a = null, t !== null && (a = t.memoizedState.cache), r.memoizedState.cache !== a && (r.flags |= 2048), lo(tn), ge(r), null;
					case 25: return null;
					case 30: return r.flags |= 33554432, ge(r), null;
				}
				throw Error(F(156, r.tag));
			}
			function xl(t, r) {
				switch (xs(r), r.tag) {
					case 1: return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
					case 3: return lo(tn), ya(), t = r.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (r.flags = t & -65537 | 128, r) : null;
					case 26:
					case 27:
					case 5: return Oe(r), null;
					case 31:
						if (r.memoizedState !== null) {
							if (Ln(r), r.alternate === null) throw Error(F(340));
							ri();
						}
						return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
					case 13:
						if (Ln(r), t = r.memoizedState, t !== null && t.dehydrated !== null) {
							if (r.alternate === null) throw Error(F(340));
							ri();
						}
						return t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
					case 19: return Oo(r), t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, t = r.memoizedState, t !== null && (t.rendering = null, t.tail = null), r.flags |= 4, r) : null;
					case 4: return ya(), null;
					case 10: return lo(r.type), null;
					case 22:
					case 23: return Ln(r), xc(), t !== null && W(Zr), t = r.flags, t & 65536 ? (r.flags = t & -65537 | 128, r) : null;
					case 24: return lo(tn), null;
					case 25: return null;
					default: return null;
				}
			}
			function Hc(t, r) {
				switch (xs(r), r.tag) {
					case 3:
						lo(tn), ya();
						break;
					case 26:
					case 27:
					case 5:
						Oe(r);
						break;
					case 4:
						ya();
						break;
					case 31:
						r.memoizedState !== null && Ln(r);
						break;
					case 13:
						Ln(r);
						break;
					case 19:
						Oo(r);
						break;
					case 10:
						lo(r.type);
						break;
					case 22:
					case 23:
						Ln(r), xc(), t !== null && W(Zr);
						break;
					case 24: lo(tn);
				}
			}
			function $o(t, r) {
				try {
					var a = r.updateQueue, l = a !== null ? a.lastEffect : null;
					if (l !== null) {
						var c = l.next;
						a = c;
						do {
							if ((a.tag & t) === t) {
								l = void 0;
								var d = a.create, h = a.inst;
								l = d(), h.destroy = l;
							}
							a = a.next;
						} while (a !== c);
					}
				} catch (y) {
					ke(r, r.return, y);
				}
			}
			function So(t, r, a) {
				try {
					var l = r.updateQueue, c = l !== null ? l.lastEffect : null;
					if (c !== null) {
						var d = c.next;
						l = d;
						do {
							if ((l.tag & t) === t) {
								var h = l.inst, y = h.destroy;
								if (y !== void 0) {
									h.destroy = void 0, c = r;
									var C = a, R = y;
									try {
										R();
									} catch (D) {
										ke(c, C, D);
									}
								}
							}
							l = l.next;
						} while (l !== d);
					}
				} catch (D) {
					ke(r, r.return, D);
				}
			}
			function nu(t) {
				var r = t.updateQueue;
				if (r !== null) {
					var a = t.stateNode;
					try {
						B(r, a);
					} catch (l) {
						ke(t, t.return, l);
					}
				}
			}
			function sp(t, r, a) {
				a.props = yo(t.type, t.memoizedProps), a.state = t.memoizedState;
				try {
					a.componentWillUnmount();
				} catch (l) {
					ke(t, r, l);
				}
			}
			function Hr(t, r) {
				try {
					var a = t.ref;
					if (a !== null) {
						switch (t.tag) {
							case 26:
							case 27:
							case 5:
								var l = Pi(t.stateNode);
								break;
							case 30:
								var c = t.stateNode, d = mt(t.memoizedProps, c);
								(c.ref === null || c.ref.name !== d) && (c.ref = Iu(d)), l = c.ref;
								break;
							case 7:
								t.stateNode === null && (t.stateNode = ng(t)), l = t.stateNode;
								break;
							default: l = t.stateNode;
						}
						typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
					}
				} catch (h) {
					ke(t, r, h);
				}
			}
			function Fn(t, r) {
				var a = t.ref, l = t.refCleanup;
				if (a !== null) if (typeof l == "function") try {
					l();
				} catch (c) {
					ke(t, r, c);
				} finally {
					t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
				}
				else if (typeof a == "function") try {
					a(null);
				} catch (c) {
					ke(t, r, c);
				}
				else a.current = null;
			}
			function up() {
				var t = Yn;
				return Yn = !1, t;
			}
			function Cl(t, r) {
				if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && r !== null) for (var a = 0; a < r.length; a++) tg(t.stateNode, r[a]);
			}
			function Mc(t) {
				for (var r = t.return; r !== null && (Vc(r) && tg(t.stateNode, r.stateNode), !tu(r));) r = r.return;
			}
			function di(t) {
				for (var r = t.return; r !== null && (Vc(r) && rg(t.stateNode, r.stateNode), !tu(r));) r = r.return;
			}
			function tu(t) {
				return t.tag === 5 || t.tag === 3 || (be ? t.tag === 27 : !1);
			}
			function Vc(t) {
				return t && t.tag === 7 && t.stateNode !== null;
			}
			function $c(t) {
				var r = t.type, a = t.memoizedProps, l = t.stateNode;
				try {
					Hp(l, r, a, t);
				} catch (c) {
					ke(t, t.return, c);
				}
			}
			function Qc(t, r, a) {
				try {
					Mp(t.stateNode, t.type, a, r, t);
				} catch (l) {
					ke(t, t.return, l);
				}
			}
			function bm(t) {
				return t.tag === 5 || t.tag === 3 || (Nt ? t.tag === 26 : !1) || (be ? t.tag === 27 && Qr(t.type) : !1) || t.tag === 4;
			}
			function qc(t) {
				e: for (;;) {
					for (; t.sibling === null;) {
						if (t.return === null || bm(t.return)) return null;
						t = t.return;
					}
					for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
						if (be && t.tag === 27 && Qr(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue e;
						t.child.return = t, t = t.child;
					}
					if (!(t.flags & 2)) return t.stateNode;
				}
			}
			function Gc(t, r, a, l) {
				var c = t.tag;
				if (c === 5 || c === 6) c = t.stateNode, r ? xd(a, c, r) : Qm(a, c), Cl(t, l), Yn = !0;
				else if (c !== 4 && (be && c === 27 && (Cl(t, l), l = null, Qr(t.type) && (a = t.stateNode, r = null)), t = t.child, t !== null)) for (Gc(t, r, a, l), t = t.sibling; t !== null;) Gc(t, r, a, l), t = t.sibling;
			}
			function ru(t, r, a, l) {
				var c = t.tag;
				if (c === 5 || c === 6) c = t.stateNode, r ? qm(a, c, r) : $m(a, c), Cl(t, l), Yn = !0;
				else if (c !== 4 && (be && c === 27 && (Cl(t, l), l = null, Qr(t.type) && (a = t.stateNode)), t = t.child, t !== null)) for (ru(t, r, a, l), t = t.sibling; t !== null;) ru(t, r, a, l), t = t.sibling;
			}
			function ou(t, r) {
				if (t.tag === 5 || be && t.tag === 27) Cl(t, r);
				else if (t.tag !== 4 && (t = t.child, t !== null)) for (ou(t, r), t = t.sibling; t !== null;) ou(t, r), t = t.sibling;
			}
			function cp(t, r, a) {
				t = t.containerInfo;
				try {
					qp(t, a);
				} catch (l) {
					ke(r, r.return, l);
				}
			}
			function dp(t) {
				var r = t.stateNode, a = t.memoizedProps;
				try {
					D0(t.type, a, r, t);
				} catch (l) {
					ke(t, t.return, l);
				}
			}
			function fi(t) {
				(t.tag === 30 || t.subtreeFlags & 33554432) && ($d = !0);
			}
			function au() {
				var t = Xr;
				return Xr = null, t;
			}
			function pi(t, r, a, l, c) {
				return vt = 0, ym(t.child, r, a, l, c);
			}
			function ym(t, r, a, l, c) {
				if (!Ye) return !1;
				for (var d = !1; t !== null;) {
					if (t.tag === 5) {
						var h = t.stateNode;
						if (l !== null) {
							var y = Tu(h);
							l.push(y), Yo(y) && (d = !0);
						} else d || Yo(Tu(h)) && (d = !0);
						$d = !0, Vp(h, vt === 0 ? r : r + "_" + vt, a), vt++;
					} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c || ym(t.child, r, a, l, c) && (d = !0));
					t = t.sibling;
				}
				return d;
			}
			function Mt(t, r) {
				if (Ye) for (; t !== null;) t.tag === 5 ? P0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && r || Mt(t.child, r)), t = t.sibling;
			}
			function Qo(t) {
				if ((t.subtreeFlags & 18874368) !== 0) for (t = t.child; t !== null;) {
					if ((t.tag !== 22 || t.memoizedState === null) && (Qo(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
						var r = t.memoizedProps;
						if (r.name == null || r.name === "auto") throw Error(F(544));
						var a = r.name;
						r = At(r.default, r.share), r !== "none" && (pi(t, a, r, null, !1) || Mt(t.child, !1));
					}
					t = t.sibling;
				}
			}
			function iu(t, r) {
				if (t.tag === 30) {
					var a = t.stateNode, l = t.memoizedProps, c = mt(l, a), d = At(l.default, a.paired ? l.share : l.enter);
					d !== "none" ? pi(t, c, d, null, !1) ? (Qo(t), a.paired || r || yi(t, l.onEnter)) : Mt(t.child, !1) : Qo(t);
				} else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) iu(t, r), t = t.sibling;
				else Qo(t);
			}
			function qo(t) {
				if (Rt !== null && Rt.size !== 0) {
					var r = Rt;
					if ((t.subtreeFlags & 18874368) !== 0) for (t = t.child; t !== null;) {
						if (t.tag !== 22 || t.memoizedState === null) {
							if (t.tag === 30 && (t.flags & 18874368) !== 0) {
								var a = t.memoizedProps, l = a.name;
								if (l != null && l !== "auto") {
									var c = r.get(l);
									if (c !== void 0) {
										var d = At(a.default, a.share);
										if (d !== "none" && (pi(t, l, d, null, !1) ? (d = t.stateNode, c.paired = d, d.paired = c, yi(t, a.onShare)) : Mt(t.child, !1)), r.delete(l), r.size === 0) break;
									}
								}
							}
							qo(t);
						}
						t = t.sibling;
					}
				}
			}
			function at(t) {
				if (t.tag === 30) {
					var r = t.memoizedProps, a = mt(r, t.stateNode), l = Rt !== null ? Rt.get(a) : void 0, c = At(r.default, l !== void 0 ? r.share : r.exit);
					c !== "none" && (pi(t, a, c, null, !1) ? l !== void 0 ? (c = t.stateNode, l.paired = c, c.paired = l, Rt.delete(a), yi(t, r.onShare)) : yi(t, r.onExit) : Mt(t.child, !1)), Rt !== null && qo(t);
				} else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) at(t), t = t.sibling;
				else Rt !== null && qo(t);
			}
			function lu(t) {
				for (t = t.child; t !== null;) {
					if (t.tag === 30) {
						var r = t.memoizedProps, a = mt(r, t.stateNode);
						r = At(r.default, r.update), t.flags &= -5, r !== "none" && pi(t, a, r, t.memoizedState = [], !1);
					} else t.subtreeFlags & 33554432 && lu(t);
					t = t.sibling;
				}
			}
			function fp(t) {
				if ((t.subtreeFlags & 18874368) !== 0) for (t = t.child; t !== null;) {
					if (t.tag !== 22 || t.memoizedState === null) {
						if (t.tag === 30 && (t.flags & 18874368) !== 0) {
							var r = t.stateNode;
							r.paired !== null && (r.paired = null, Mt(t.child, !1));
						}
						fp(t);
					}
					t = t.sibling;
				}
			}
			function zl(t) {
				if (t.tag === 30) t.stateNode.paired = null, Mt(t.child, !1), fp(t);
				else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) zl(t), t = t.sibling;
				else fp(t);
			}
			function su(t) {
				for (t = t.child; t !== null;) t.tag === 30 ? Mt(t.child, !1) : t.subtreeFlags & 33554432 && su(t), t = t.sibling;
			}
			function uu(t, r, a, l, c, d, h) {
				if (!Ye) return !1;
				for (var y = !1; r !== null;) {
					if (r.tag === 5) {
						var C = r.stateNode;
						if (d !== null && vt < d.length) {
							var R = d[vt], D = Tu(C);
							(Yo(R) || Yo(D)) && (y = !0), !(t.flags & 4) && Xm(R, D) && (t.flags |= 4), Ym(R, D) && (t.flags |= 32);
						} else t.flags |= 32;
						t.flags & 4 && Vp(C, vt === 0 ? a : a + "_" + vt, c), y && t.flags & 4 || (Xr === null && (Xr = []), Xr.push(C, vt === 0 ? l : l + "_" + vt, r.memoizedProps)), vt++;
					} else (r.tag !== 22 || r.memoizedState === null) && (r.tag === 30 && h ? t.flags |= r.flags & 32 : uu(t, r.child, a, l, c, d, h) && (y = !0));
					r = r.sibling;
				}
				return y;
			}
			function pp(t, r) {
				for (t = t.child; t !== null;) {
					if (t.tag === 30) {
						var a = t.memoizedProps, l = t.stateNode, c = mt(a, l), d = At(a.default, a.update);
						if (r) {
							l = l.clones;
							var h = l === null ? null : l.map(xi);
						} else h = t.memoizedState, t.memoizedState = null;
						l = t;
						var y = t.child;
						vt = 0, c = uu(l, y, c, c, d, h, !1), t.flags & 4 && c && (r || yi(t, a.onUpdate));
					} else t.subtreeFlags & 33554432 && pp(t, r);
					t = t.sibling;
				}
			}
			function hp(t, r, a) {
				for (Wp(t.containerInfo), t = (a & 335544064) === a, An = r, r = t ? 9270 : 1024; An !== null;) {
					if (a = An, t) {
						var l = a.deletions;
						if (l !== null) for (var c = 0; c < l.length; c++) t && at(l[c]);
					}
					if (a.alternate === null && (a.flags & 2) !== 0) t && fi(a), hi(t);
					else {
						if (a.tag === 22) {
							if (l = a.alternate, a.memoizedState !== null) {
								l !== null && l.memoizedState === null && t && at(l), hi(t);
								continue;
							} else if (l !== null && l.memoizedState !== null) {
								t && fi(a), hi(t);
								continue;
							}
						}
						l = a.child, (a.subtreeFlags & r) !== 0 && l !== null ? (l.return = a, An = l) : (t && lu(a), hi(t));
					}
				}
				Rt = null;
			}
			function hi(t) {
				for (; An !== null;) {
					var r = An, a = t, l = r.alternate, c = r.flags;
					switch (r.tag) {
						case 0:
						case 11:
						case 15: break;
						case 1:
							if ((c & 1024) !== 0 && l !== null) {
								a = void 0, c = l.memoizedProps, l = l.memoizedState;
								var d = r.stateNode;
								try {
									var h = yo(r.type, c);
									a = d.getSnapshotBeforeUpdate(h, l), d.__reactInternalSnapshotBeforeUpdate = a;
								} catch (y) {
									ke(r, r.return, y);
								}
							}
							break;
						case 3:
							c & 1024 && Ye && Qp(r.stateNode.containerInfo);
							break;
						case 5:
						case 26:
						case 27:
						case 6:
						case 4:
						case 17: break;
						case 30:
							a && l !== null && (a = mt(l.memoizedProps, l.stateNode), c = r.memoizedProps, c = At(c.default, c.update), c !== "none" && pi(l, a, c, l.memoizedState = [], !0));
							break;
						default: if ((c & 1024) !== 0) throw Error(F(163));
					}
					if (l = r.sibling, l !== null) {
						l.return = r.return, An = l;
						break;
					}
					An = r.return;
				}
			}
			function Jc(t, r, a) {
				var l = a.flags;
				switch (a.tag) {
					case 0:
					case 11:
					case 15:
						ar(t, a), l & 4 && $o(5, a);
						break;
					case 1:
						if (ar(t, a), l & 4) if (t = a.stateNode, r === null) try {
							t.componentDidMount();
						} catch (h) {
							ke(a, a.return, h);
						}
						else {
							var c = yo(a.type, r.memoizedProps);
							r = r.memoizedState;
							try {
								t.componentDidUpdate(c, r, t.__reactInternalSnapshotBeforeUpdate);
							} catch (h) {
								ke(a, a.return, h);
							}
						}
						l & 64 && nu(a), l & 512 && Hr(a, a.return);
						break;
					case 3:
						if (ar(t, a), l & 64 && (l = a.updateQueue, l !== null)) {
							if (t = null, a.child !== null) switch (a.child.tag) {
								case 27:
								case 5:
									t = Pi(a.child.stateNode);
									break;
								case 1: t = a.child.stateNode;
							}
							try {
								B(l, t);
							} catch (h) {
								ke(a, a.return, h);
							}
						}
						break;
					case 27: be && r === null && l & 4 && dp(a);
					case 26:
					case 5:
						if (ar(t, a), r === null) {
							if (l & 4) $c(a);
							else if (l & 64) {
								t = a.type, r = a.memoizedProps, c = a.stateNode;
								try {
									T0(c, t, r, a);
								} catch (h) {
									ke(a, a.return, h);
								}
							}
						}
						l & 512 && Hr(a, a.return);
						break;
					case 12:
						ar(t, a);
						break;
					case 31:
						ar(t, a), l & 4 && Kc(t, a);
						break;
					case 13:
						ar(t, a), l & 4 && mp(t, a), l & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = xm.bind(null, a), z0(l, a))));
						break;
					case 22:
						if (l = a.memoizedState !== null || xn, !l) {
							var d = r !== null && r.memoizedState !== null || Ce;
							r = xn, c = Ce, xn = l, (Ce = d) && !c ? (l = be ? 2 : 0, a.subtreeFlags & 8772 && (l |= 1), Mr(t, a, l)) : ar(t, a), xn = r, Ce = c;
						}
						break;
					case 30:
						ar(t, a), l & 512 && Hr(a, a.return);
						break;
					case 7: l & 512 && Hr(a, a.return);
					default: ar(t, a);
				}
			}
			function El(t, r) {
				if (Ye) for (t = t.child; t !== null;) Zc(t, r), t = t.sibling;
			}
			function Zc(t, r) {
				if (Ye) switch (t.tag) {
					case 5:
					case 26:
						try {
							var a = t.stateNode;
							r ? Jm(a) : nn(t.stateNode, t.memoizedProps);
						} catch (d) {
							ke(t, t.return, d);
						}
						_l(t, r);
						break;
					case 6:
						try {
							var l = t.stateNode;
							r ? Al(l) : Zm(l, t.memoizedProps), Yn = !0;
						} catch (d) {
							ke(t, t.return, d);
						}
						break;
					case 18:
						try {
							var c = t.stateNode;
							r ? Ko(c) : bg(t.stateNode);
						} catch (d) {
							ke(t, t.return, d);
						}
						break;
					case 22:
					case 23:
						t.memoizedState === null && El(t, r);
						break;
					default: El(t, r);
				}
			}
			function _l(t, r) {
				if (Ye && t.subtreeFlags & 67108864) for (t = t.child; t !== null;) {
					var a = t, l = r;
					if (Ye) switch (a.tag) {
						case 4:
							Zc(a, l);
							break;
						case 22:
							a.memoizedState === null && _l(a, l);
							break;
						default: _l(a, l);
					}
					t = t.sibling;
				}
			}
			function Xc(t) {
				var r = t.alternate;
				r !== null && (t.alternate = null, Xc(r)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (r = t.stateNode, r !== null && it(r)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
			}
			function xt(t, r, a) {
				for (a = a.child; a !== null;) Yc(t, r, a), a = a.sibling;
			}
			function Yc(t, r, a) {
				if (It && typeof It.onCommitFiberUnmount == "function") try {
					It.onCommitFiberUnmount(Lu, a);
				} catch {}
				switch (a.tag) {
					case 26: if (Nt) {
						Ce || Fn(a, r), xt(t, r, a), a.memoizedState ? oh(a.memoizedState) : a.stateNode && (Ce || Ld(a.stateNode));
						break;
					}
					case 27: if (be) {
						Ce || Fn(a, r), di(a);
						var l = Cn, c = Lt;
						Qr(a.type) && (Cn = a.stateNode, Lt = !1), xt(t, r, a), xo(a.stateNode, a.type, a.memoizedProps), Cn = l, Lt = c;
						break;
					}
					case 5: Ce || Fn(a, r), di(a);
					case 6:
						if (a.tag === 6 && di(a), Ye) {
							if (l = Cn, c = Lt, Cn = null, xt(t, r, a), Cn = l, Lt = c, Cn !== null) if (Lt) try {
								Gm(Cn, a.stateNode), Yn = !0;
							} catch (d) {
								ke(a, r, d);
							}
							else try {
								w0(Cn, a.stateNode), Yn = !0;
							} catch (d) {
								ke(a, r, d);
							}
						} else xt(t, r, a);
						break;
					case 18:
						Ye && Cn !== null && (Lt ? nh(Cn, a.stateNode) : R0(Cn, a.stateNode));
						break;
					case 4:
						Ye ? (l = Cn, c = Lt, Cn = a.stateNode.containerInfo, Lt = !0, xt(t, r, a), Cn = l, Lt = c) : (ln && cp(a.stateNode, a, ag()), xt(t, r, a));
						break;
					case 0:
					case 11:
					case 14:
					case 15:
						So(2, a, r), Ce || So(4, a, r), xt(t, r, a);
						break;
					case 1:
						Ce || (Fn(a, r), l = a.stateNode, typeof l.componentWillUnmount == "function" && sp(a, r, l)), xt(t, r, a);
						break;
					case 21:
						xt(t, r, a);
						break;
					case 22:
						Ce = (l = Ce) || a.memoizedState !== null, xt(t, r, a), Ce = l;
						break;
					case 30:
						Fn(a, r), xt(t, r, a);
						break;
					case 7:
						Ce || Fn(a, r), xt(t, r, a);
						break;
					default: xt(t, r, a);
				}
			}
			function Kc(t, r) {
				if (En && r.memoizedState === null && (t = r.alternate, t !== null && (t = t.memoizedState, t !== null))) {
					t = t.dehydrated;
					try {
						Bl(t);
					} catch (a) {
						ke(r, r.return, a);
					}
				}
			}
			function mp(t, r) {
				if (En && r.memoizedState === null && (t = r.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
					hg(t);
				} catch (a) {
					ke(r, r.return, a);
				}
			}
			function ed(t) {
				switch (t.tag) {
					case 31:
					case 13:
					case 19:
						var r = t.stateNode;
						return r === null && (r = t.stateNode = new Ng()), r;
					case 22: return t = t.stateNode, r = t._retryCache, r === null && (r = t._retryCache = new Ng()), r;
					default: throw Error(F(435, t.tag));
				}
			}
			function cu(t, r) {
				var a = ed(t);
				r.forEach(function(l) {
					if (!a.has(l)) {
						a.add(l);
						var c = pd.bind(null, t, l);
						l.then(c, c);
					}
				});
			}
			function Dn(t, r, a) {
				var l = r.deletions;
				if (l !== null) for (var c = 0; c < l.length; c++) {
					var d = l[c], h = t, y = r;
					if (Ye) {
						var C = y;
						e: for (; C !== null;) {
							switch (C.tag) {
								case 27: if (be) {
									if (Qr(C.type)) {
										Cn = C.stateNode, Lt = !1;
										break e;
									}
									break;
								}
								case 5:
									Cn = C.stateNode, Lt = !1;
									break e;
								case 3:
								case 4:
									Cn = C.stateNode.containerInfo, Lt = !0;
									break e;
							}
							C = C.return;
						}
						if (Cn === null) throw Error(F(160));
						Yc(h, y, d), Cn = null, Lt = !1;
					} else Yc(h, y, d);
					h = d.alternate, h !== null && (h.return = null), d.return = null;
				}
				if (r.subtreeFlags & 13886) for (r = r.child; r !== null;) nd(r, t, a), r = r.sibling;
			}
			function nd(t, r, a) {
				var l = t.alternate, c = t.flags;
				switch (t.tag) {
					case 0:
					case 11:
					case 14:
					case 15:
						if (c & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null)) for (var d = 0; d < l.length; d++) {
							var h = l[d];
							h.ref.impl = h.nextImpl;
						}
						Dn(r, t, a), Vn(t), c & 4 && (So(3, t, t.return), $o(3, t), So(5, t, t.return));
						break;
					case 1:
						Dn(r, t, a), Vn(t), c & 512 && (Ce || l === null || Fn(l, l.return)), c & 64 && xn && (t = t.updateQueue, t !== null && (r = t.callbacks, r !== null && (c = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = c === null ? r : c.concat(r))));
						break;
					case 26: if (Nt) {
						d = Yr, Dn(r, t, a), Vn(t), c & 512 && (Ce || l === null || Fn(l, l.return)), c & 4 && (a = l !== null ? l.memoizedState : null, c = t.memoizedState, l === null ? c === null ? t.stateNode === null ? t.stateNode = xn ? ah(t.type, t.memoizedProps, r.containerInfo, t) : vg(d, t.type, t.memoizedProps, t) : xn || Rd(d, t.type, t.stateNode) : t.stateNode = rh(d, c, t.memoizedProps) : a !== c ? (a === null ? (r = l.stateNode, r === null || Ce || Ld(r)) : oh(a), c === null ? xn || Rd(d, t.type, t.stateNode) : rh(d, c, t.memoizedProps)) : c === null && t.stateNode !== null && Qc(t, t.memoizedProps, l.memoizedProps));
						break;
					}
					case 27: if (be) {
						Dn(r, t, a), Vn(t), c & 512 && (Ce || l === null || Fn(l, l.return)), l !== null && c & 4 && Qc(t, t.memoizedProps, l.memoizedProps);
						break;
					}
					case 5:
						if (d = Co, Co = !1, Dn(r, t, a), Co = d, Vn(t), c & 512 && (Ce || l === null || Fn(l, l.return)), Ye) {
							if (t.flags & 32) {
								r = t.stateNode;
								try {
									_t(r), Yn = !0;
								} catch (D) {
									ke(t, t.return, D);
								}
							}
							c & 4 && t.stateNode != null && (r = t.memoizedProps, Qc(t, r, l !== null ? l.memoizedProps : r)), c & 1024 && (Sh = !0);
						} else ln && t.alternate !== null && (t.alternate.stateNode = t.stateNode);
						break;
					case 6:
						if (Dn(r, t, a), Vn(t), c & 4 && Ye) {
							if (t.stateNode === null) throw Error(F(162));
							r = t.memoizedProps, c = l !== null ? l.memoizedProps : r, a = t.stateNode;
							try {
								Bp(a, c, r), Yn = !0;
							} catch (D) {
								ke(t, t.return, D);
							}
						}
						break;
					case 3:
						if (Yn = !1, Nt ? (ih(), d = Yr, Yr = Hl(r.containerInfo), Dn(r, t, a), Yr = d) : Dn(r, t, a), Vn(t), c & 4) {
							if (Ye && En && l !== null && l.memoizedState.isDehydrated) try {
								I0(r.containerInfo);
							} catch (D) {
								ke(t, t.return, D);
							}
							if (ln) {
								c = r.containerInfo, r = r.pendingChildren;
								try {
									qp(c, r), Yn = !0;
								} catch (D) {
									ke(t, t.return, D);
								}
							}
						}
						Sh && (Sh = !1, gp(t)), Yn = !1;
						break;
					case 4:
						l = Co, Co = xn, d = up(), Nt ? (h = Yr, Yr = Hl(t.stateNode.containerInfo), Dn(r, t, a), Vn(t), Yr = h) : (Dn(r, t, a), Vn(t)), Yn && Hu && (Qd = !0), Yn = d, Co = l, c & 4 && ln && cp(t.stateNode, t, t.stateNode.pendingChildren);
						break;
					case 12:
						Dn(r, t, a), Vn(t);
						break;
					case 31:
						Dn(r, t, a), Vn(t), c & 4 && (r = t.updateQueue, r !== null && (t.updateQueue = null, cu(t, r)));
						break;
					case 13:
						Dn(r, t, a), Vn(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (ji = Tt()), c & 4 && (r = t.updateQueue, r !== null && (t.updateQueue = null, cu(t, r)));
						break;
					case 22:
						d = t.memoizedState !== null, h = l !== null && l.memoizedState !== null;
						var y = xn, C = Ce, R = Co;
						xn = y || d, Co = R || d, Ce = C || h, Dn(r, t, a), Ce = C, Co = R, xn = y, Vn(t), c & 8192 && (r = t.stateNode, r._visibility = d ? r._visibility & -2 : r._visibility | 1, !d || l === null || h || xn || Ce || (r = be ? 2 : 0, a = h || Ce, l = xn, h = Ce, xn = d || xn, Ce = a, xa(t, r), xn = l, Ce = h), Ye && (d || !Co) && El(t, d)), c & 4 && (r = t.updateQueue, r !== null && (c = r.retryQueue, c !== null && (r.retryQueue = null, cu(t, c))));
						break;
					case 19:
						Dn(r, t, a), Vn(t), c & 4 && (r = t.updateQueue, r !== null && (t.updateQueue = null, cu(t, r)));
						break;
					case 30:
						c & 512 && (Ce || l === null || Fn(l, l.return)), c = up(), d = Hu, h = (a & 335544064) === a, y = t.memoizedProps, Hu = h && At(y.default, y.update) !== "none", Dn(r, t, a), Vn(t), h && l !== null && Yn && (t.flags |= 4), Hu = d, Yn = c;
						break;
					case 21: break;
					case 7: c & 512 && (Ce || l === null || Fn(l, l.return)), l && l.stateNode !== null && x0(t, l.stateNode);
					default: Dn(r, t, a), Vn(t);
				}
			}
			function Vn(t) {
				var r = t.flags;
				if (r & 2) {
					try {
						for (var a, l = t.return; l !== null;) {
							if (bm(l)) {
								a = l;
								break;
							}
							l = l.return;
						}
						l = null;
						for (var c = t.return; c !== null;) {
							if (Vc(c)) {
								var d = c.stateNode;
								l === null ? l = [d] : l.push(d);
							}
							if (tu(c)) break;
							c = c.return;
						}
						var h = l;
						if (Ye) {
							if (a == null) throw Error(F(160));
							switch (a.tag) {
								case 27: if (be) {
									var y = a.stateNode;
									ru(t, qc(t), y, h);
									break;
								}
								case 5:
									var R = a.stateNode;
									a.flags & 32 && (_t(R), a.flags &= -33);
									ru(t, qc(t), R, h);
									break;
								case 3:
								case 4:
									var U = a.stateNode.containerInfo;
									Gc(t, qc(t), U, h);
									break;
								default: throw Error(F(161));
							}
						} else ou(t, h);
					} catch (fe) {
						ke(t, t.return, fe);
					}
					t.flags &= -3;
				}
				r & 4096 && (t.flags &= -4097);
			}
			function gp(t) {
				if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
					var r = t;
					gp(r), r.tag === 5 && r.flags & 1024 && dr(r.stateNode), t = t.sibling;
				}
			}
			function or(t, r) {
				if (r.subtreeFlags & 9270) for (r = r.child; r !== null;) td(r, t), r = r.sibling;
				else pp(r, !1);
			}
			function td(t, r) {
				var a = t.alternate;
				if (a === null) iu(t, !1);
				else switch (t.tag) {
					case 3:
						if (kh = gr = !1, au(), or(r, t), !gr && !Qd) {
							if (t = Xr, t !== null) for (var l = 0; l < t.length; l += 3) ja(t[l], t[l + 1], t[l + 2]);
							Cd(r.containerInfo), kh = !0;
						}
						Xr = null;
						break;
					case 5:
						or(r, t);
						break;
					case 4:
						l = gr, gr = !1, or(r, t), gr && (Qd = !0), gr = l;
						break;
					case 22:
						t.memoizedState === null && (a.memoizedState !== null ? iu(t, !1) : or(r, t));
						break;
					case 30:
						l = gr;
						var c = au();
						gr = !1, or(r, t), gr && (t.flags |= 4);
						var d = t.memoizedProps, h = t.stateNode;
						r = mt(d, h), h = mt(a.memoizedProps, h);
						var y = At(d.default, d.update);
						y === "none" ? a = !1 : (d = a.memoizedState, a.memoizedState = null, a = t.child, vt = 0, a = uu(t, a, r, h, y, d, !0), vt !== (d === null ? 0 : d.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && a ? (yi(t, t.memoizedProps.onUpdate), Xr = c) : c !== null && (c.push.apply(c, Xr), Xr = c), gr = (t.flags & 32) !== 0 ? !0 : l;
						break;
					default: or(r, t);
				}
			}
			function ar(t, r) {
				if (r.subtreeFlags & 8772) for (r = r.child; r !== null;) Jc(t, r.alternate, r), r = r.sibling;
			}
			function xa(t, r) {
				for (t = t.child; t !== null;) {
					var a = t, l = r;
					switch (a.tag) {
						case 0:
						case 11:
						case 14:
						case 15:
							So(4, a, a.return), xa(a, l);
							break;
						case 1:
							Fn(a, a.return);
							var c = a.stateNode;
							typeof c.componentWillUnmount == "function" && sp(a, a.return, c), xa(a, l);
							break;
						case 27: be && l & 2 && xo(a.stateNode, a.type, a.memoizedProps);
						case 5:
							Fn(a, a.return), a.tag !== 5 && a.tag !== 27 || di(a), xa(a, l);
							break;
						case 6:
							di(a);
							break;
						case 26:
							Fn(a, a.return), Nt && (c = a.stateNode, a.memoizedState !== null || c === null || Ce || Ld(c)), xa(a, l);
							break;
						case 22:
							a.memoizedState === null && xa(a, l);
							break;
						case 30:
							Fn(a, a.return), xa(a, l);
							break;
						case 7: Fn(a, a.return);
						default: xa(a, l);
					}
					t = t.sibling;
				}
			}
			function Mr(t, r, a) {
				for (a = (r.subtreeFlags & 8772) !== 0 ? a : a & -2, r = r.child; r !== null;) {
					var l = r.alternate, c = t, d = r, h = d.flags, y = (a & 1) !== 0;
					switch (d.tag) {
						case 0:
						case 11:
						case 15:
							Mr(c, d, a), $o(4, d);
							break;
						case 1:
							if (Mr(c, d, a), l = d, c = l.stateNode, typeof c.componentDidMount == "function") try {
								c.componentDidMount();
							} catch (D) {
								ke(l, l.return, D);
							}
							if (l = d, c = l.updateQueue, c !== null) {
								var C = l.stateNode;
								try {
									var R = c.shared.hiddenCallbacks;
									if (R !== null) for (c.shared.hiddenCallbacks = null, c = 0; c < R.length; c++) fm(R[c], C);
								} catch (D) {
									ke(l, l.return, D);
								}
							}
							y && h & 64 && nu(d), Hr(d, d.return);
							break;
						case 27: be && a & 2 && dp(d);
						case 5:
							d.tag !== 5 && d.tag !== 27 || Mc(d), Mr(c, d, a), y && l === null && h & 4 && $c(d), Hr(d, d.return);
							break;
						case 6:
							Mc(d);
							break;
						case 26:
							Nt && (C = d.stateNode, d.memoizedState !== null || C === null || xn || Rd(Hl(C.ownerDocument), d.type, C)), Mr(c, d, a), y && l === null && h & 4 && $c(d), Hr(d, d.return);
							break;
						case 12:
							Mr(c, d, a);
							break;
						case 31:
							Mr(c, d, a), y && h & 4 && Kc(c, d);
							break;
						case 13:
							Mr(c, d, a), y && h & 4 && mp(c, d);
							break;
						case 22:
							d.memoizedState === null && Mr(c, d, a), Hr(d, d.return);
							break;
						case 30:
							Mr(c, d, a), Hr(d, d.return);
							break;
						case 7: Hr(d, d.return);
						default: Mr(c, d, a);
					}
					r = r.sibling;
				}
			}
			function rd(t, r) {
				var a = null;
				t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (t = r.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Ns(a));
			}
			function mi(t, r) {
				t = null, r.alternate !== null && (t = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== t && (r.refCount++, t != null && Ns(t));
			}
			function Ct(t, r, a, l) {
				var c = (a & 335544064) === a;
				if (r.subtreeFlags & (c ? 10262 : 10256)) for (r = r.child; r !== null;) du(t, r, a, l), r = r.sibling;
				else c && su(r);
			}
			function du(t, r, a, l) {
				var c = (a & 335544064) === a;
				c && r.alternate === null && r.return !== null && r.return.alternate !== null && zl(r);
				var d = r.flags;
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						Ct(t, r, a, l), d & 2048 && $o(9, r);
						break;
					case 1:
						Ct(t, r, a, l);
						break;
					case 3:
						Ct(t, r, a, l), c && Ye && kh && $p(t.containerInfo), d & 2048 && (t = null, r.alternate !== null && (t = r.alternate.memoizedState.cache), r = r.memoizedState.cache, r !== t && (r.refCount++, t != null && Ns(t)));
						break;
					case 12:
						if (d & 2048) {
							Ct(t, r, a, l), t = r.stateNode;
							try {
								var h = r.memoizedProps, y = h.id, C = h.onPostCommit;
								typeof C == "function" && C(y, r.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0);
							} catch (R) {
								ke(r, r.return, R);
							}
						} else Ct(t, r, a, l);
						break;
					case 31:
						Ct(t, r, a, l);
						break;
					case 13:
						Ct(t, r, a, l);
						break;
					case 23: break;
					case 22:
						h = r.stateNode, y = r.alternate, r.memoizedState !== null ? (c && y !== null && y.memoizedState === null && zl(y), h._visibility & 2 ? Ct(t, r, a, l) : Nl(t, r)) : (c && y !== null && y.memoizedState !== null && zl(r), h._visibility & 2 ? Ct(t, r, a, l) : (h._visibility |= 2, gi(t, r, a, l, (r.subtreeFlags & 10256) !== 0 || !1))), d & 2048 && rd(y, r);
						break;
					case 24:
						Ct(t, r, a, l), d & 2048 && mi(r.alternate, r);
						break;
					case 30:
						c && (c = r.alternate, c !== null && (Mt(c.child, !0), Mt(r.child, !0))), Ct(t, r, a, l);
						break;
					default: Ct(t, r, a, l);
				}
			}
			function gi(t, r, a, l, c) {
				for (c = c && ((r.subtreeFlags & 10256) !== 0 || !1), r = r.child; r !== null;) {
					var d = t, h = r, y = a, C = l, R = h.flags;
					switch (h.tag) {
						case 0:
						case 11:
						case 15:
							gi(d, h, y, C, c), $o(8, h);
							break;
						case 23: break;
						case 22:
							var D = h.stateNode;
							h.memoizedState !== null ? D._visibility & 2 ? gi(d, h, y, C, c) : Nl(d, h) : (D._visibility |= 2, gi(d, h, y, C, c)), c && R & 2048 && rd(h.alternate, h);
							break;
						case 24:
							gi(d, h, y, C, c), c && R & 2048 && mi(h.alternate, h);
							break;
						default: gi(d, h, y, C, c);
					}
					r = r.sibling;
				}
			}
			function Nl(t, r) {
				if (r.subtreeFlags & 10256) for (r = r.child; r !== null;) {
					var a = t, l = r, c = l.flags;
					switch (l.tag) {
						case 22:
							Nl(a, l), c & 2048 && rd(l.alternate, l);
							break;
						case 24:
							Nl(a, l), c & 2048 && mi(l.alternate, l);
							break;
						default: Nl(a, l);
					}
					r = r.sibling;
				}
			}
			function ko(t, r, a) {
				if (t.subtreeFlags & Di) for (t = t.child; t !== null;) od(t, r, a), t = t.sibling;
			}
			function od(t, r, a) {
				switch (t.tag) {
					case 26:
						if (ko(t, r, a), t.flags & Di) if (t.memoizedState !== null) F0(a, Yr, t.memoizedState, t.memoizedProps);
						else {
							var l = t.stateNode, c = t.type;
							t = t.memoizedProps, ((r & 335544128) === r || wd(c, t)) && Xo(a, l, c, t);
						}
						break;
					case 5:
						ko(t, r, a), t.flags & Di && (l = t.stateNode, c = t.type, t = t.memoizedProps, ((r & 335544128) === r || wd(c, t)) && Xo(a, l, c, t));
						break;
					case 3:
					case 4:
						Nt ? (l = Yr, Yr = Hl(t.stateNode.containerInfo), ko(t, r, a), Yr = l) : ko(t, r, a);
						break;
					case 22:
						t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = Di, Di = 16777216, ko(t, r, a), Di = l) : ko(t, r, a));
						break;
					case 30:
						(t.flags & Di) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto" && (c = t.stateNode, c.paired = null, Rt === null && (Rt = /* @__PURE__ */ new Map()), Rt.set(l, c))), ko(t, r, a);
						break;
					default: ko(t, r, a);
				}
			}
			function bp(t) {
				var r = t.alternate;
				if (r !== null && (t = r.child, t !== null)) {
					r.child = null;
					do
						r = t.sibling, t.sibling = null, t = r;
					while (t !== null);
				}
			}
			function Tl(t) {
				var r = t.deletions;
				if ((t.flags & 16) !== 0) {
					if (r !== null) for (var a = 0; a < r.length; a++) {
						var l = r[a];
						An = l, yp(l, t);
					}
					bp(t);
				}
				if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Ca(t), t = t.sibling;
			}
			function Ca(t) {
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						Tl(t), t.flags & 2048 && So(9, t, t.return);
						break;
					case 3:
						Tl(t);
						break;
					case 12:
						Tl(t);
						break;
					case 22:
						var r = t.stateNode;
						t.memoizedState !== null && r._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (r._visibility &= -3, bi(t)) : Tl(t);
						break;
					default: Tl(t);
				}
			}
			function bi(t) {
				var r = t.deletions;
				if ((t.flags & 16) !== 0) {
					if (r !== null) for (var a = 0; a < r.length; a++) {
						var l = r[a];
						An = l, yp(l, t);
					}
					bp(t);
				}
				for (t = t.child; t !== null;) {
					switch (r = t, r.tag) {
						case 0:
						case 11:
						case 15:
							So(8, r, r.return), bi(r);
							break;
						case 22:
							a = r.stateNode, a._visibility & 2 && (a._visibility &= -3, bi(r));
							break;
						default: bi(r);
					}
					t = t.sibling;
				}
			}
			function yp(t, r) {
				for (; An !== null;) {
					var a = An;
					switch (a.tag) {
						case 0:
						case 11:
						case 15:
							So(8, a, r);
							break;
						case 23:
						case 22:
							if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
								var l = a.memoizedState.cachePool.pool;
								l != null && l.refCount++;
							}
							break;
						case 24: Ns(a.memoizedState.cache);
					}
					if (l = a.child, l !== null) l.return = a, An = l;
					else e: for (a = t; An !== null;) {
						l = An;
						var c = l.sibling, d = l.return;
						if (Xc(l), l === a) {
							An = null;
							break e;
						}
						if (c !== null) {
							c.return = d, An = c;
							break e;
						}
						An = d;
					}
				}
			}
			function fu(t) {
				var r = jm(t);
				if (r != null) {
					if (typeof r.memoizedProps["data-testname"] != "string") throw Error(F(364));
					return r;
				}
				if (t = _u(t), t === null) throw Error(F(362));
				return t.stateNode.current;
			}
			function pu(t, r) {
				var a = t.tag;
				switch (r.$$typeof) {
					case qd:
						if (t.type === r.value) return !0;
						break;
					case Gd:
						e: {
							for (r = r.value, t = [t, 0], a = 0; a < t.length;) {
								var l = t[a++], c = l.tag, d = t[a++], h = r[d];
								if (c !== 5 && c !== 26 && c !== 27 || !Wl(l)) {
									for (; h != null && pu(l, h);) d++, h = r[d];
									if (d === r.length) {
										r = !0;
										break e;
									} else for (l = l.child; l !== null;) t.push(l, d), l = l.sibling;
								}
							}
							r = !1;
						}
						return r;
					case Jd:
						if ((a === 5 || a === 26 || a === 27) && Nu(t.stateNode, r.value)) return !0;
						break;
					case Xd:
						if ((a === 5 || a === 6 || a === 26 || a === 27) && (t = Mm(t), t !== null && 0 <= t.indexOf(r.value))) return !0;
						break;
					case Zd:
						if ((a === 5 || a === 26 || a === 27) && (t = t.memoizedProps["data-testname"], typeof t == "string" && t.toLowerCase() === r.value.toLowerCase())) return !0;
						break;
					default: throw Error(F(365));
				}
				return !1;
			}
			function hu(t) {
				switch (t.$$typeof) {
					case qd: return "<" + (gc(t.value) || "Unknown") + ">";
					case Gd: return ":has(" + (hu(t) || "") + ")";
					case Jd: return "[role=\"" + t.value + "\"]";
					case Xd: return "\"" + t.value + "\"";
					case Zd: return "[data-testname=\"" + t.value + "\"]";
					default: throw Error(F(365));
				}
			}
			function vm(t, r) {
				var a = [];
				t = [t, 0];
				for (var l = 0; l < t.length;) {
					var c = t[l++], d = c.tag, h = t[l++], y = r[h];
					if (d !== 5 && d !== 26 && d !== 27 || !Wl(c)) {
						for (; y != null && pu(c, y);) h++, y = r[h];
						if (h === r.length) a.push(c);
						else for (c = c.child; c !== null;) t.push(c, h), c = c.sibling;
					}
				}
				return a;
			}
			function bn(t, r) {
				if (!Ul) throw Error(F(363));
				t = fu(t), t = vm(t, r), r = [], t = Array.from(t);
				for (var a = 0; a < t.length;) {
					var l = t[a++], c = l.tag;
					if (c === 5 || c === 26 || c === 27) Wl(l) || r.push(l.stateNode);
					else for (l = l.child; l !== null;) t.push(l), l = l.sibling;
				}
				return r;
			}
			function zt() {
				return (de & 2) !== 0 && ye !== 0 ? ye & -ye : Q.T !== null ? Sc() : Qn();
			}
			function vp() {
				if (Ft === 0) if ((ye & 536870912) === 0 || ne) {
					var t = Ei;
					Ei <<= 1, !(Ei & 3932160) && (Ei = 262144), Ft = t;
				} else Ft = 536870912;
				return t = Zn.current, t !== null && (t.flags |= 32), Ft;
			}
			function yi(t, r) {
				if (r != null) {
					var a = t.stateNode, l = a.ref;
					l === null && (l = a.ref = Iu(mt(t.memoizedProps, a))), Ui === null && (Ui = []), Ui.push(r.bind(null, l));
				}
			}
			function yt(t, r, a) {
				(t === Be && (Ie === 2 || Ie === 9) || t.cancelPendingCommit !== null) && (Ea(t, 0), Go(t, ye, Ft, !1)), Ki(t, a), (!(de & 2) || t !== Be) && (t === Be && (!(de & 2) && (Ma |= a), cn === 4 && Go(t, ye, Ft, !1)), xr(t));
			}
			function Il(t, r, a) {
				if ((de & 6) !== 0) throw Error(F(327));
				var l = !a && (r & 127) === 0 && (r & t.expiredLanes) === 0 || Yi(t, r), c = l ? xp(t, r) : mu(t, r, !0), d = l;
				do {
					if (c === 0) {
						Kl && !l && Go(t, r, 0, !1);
						break;
					} else {
						if (a = t.current.alternate, d && !ad(a)) {
							c = mu(t, r, !1), d = !1;
							continue;
						}
						if (c === 2) {
							if (d = r, t.errorRecoveryDisabledLanes & d) var h = 0;
							else h = t.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
							if (h !== 0) {
								r = h;
								e: {
									var y = t;
									c = Vu;
									var C = En && y.current.memoizedState.isDehydrated;
									if (C && (Ea(y, h).flags |= 256), h = mu(y, h, !1), h !== 2 && h !== 6) {
										if (wh && !C) {
											y.errorRecoveryDisabledLanes |= d, Ma |= d, c = 4;
											break e;
										}
										d = Ze, Ze = c, d !== null && (Ze === null ? Ze = d : Ze.push.apply(Ze, d));
									}
									c = h;
								}
								if (d = !1, c !== 2) continue;
							}
						}
						if (c === 1) {
							Ea(t, 0), Go(t, r, 0, !0);
							break;
						}
						e: {
							switch (l = t, d = c, d) {
								case 0:
								case 1: throw Error(F(345));
								case 4: if ((r & 4194048) !== r && (r & 62914560) !== r) break;
								case 6:
									Go(l, r, Ft, !Ha);
									break e;
								case 2:
									Ze = null;
									break;
								case 3:
								case 5: break;
								default: throw Error(F(329));
							}
							if ((r & 62914560) === r && (c = ji + 300 - Tt(), 10 < c)) {
								if (Go(l, r, Ft, !Ha), ao(l, 0, !0) !== 0) break e;
								zo = r, l.timeoutHandle = Dm(Sp.bind(null, l, a, Ze, $u, Kd, r, Ft, Ma, es, Ha, d, "Throttled", -0, 0), c);
								break e;
							}
							Sp(l, a, Ze, $u, Kd, r, Ft, Ma, es, Ha, d, null, -0, 0);
						}
					}
					break;
				} while (!0);
				xr(t);
			}
			function Sp(t, r, a, l, c, d, h, y, C, R, D, U, A, fe) {
				t.timeoutHandle = La;
				var Ne = r.subtreeFlags, Re = (d & 335544064) === d;
				if (U = null, (Re || Ne & 8192 || (Ne & 16785408) === 16785408) && (U = Om(), Rt = null, od(r, d, U), Re && Bm(U, t.containerInfo), Ne = (d & 62914560) === d ? ji - Tt() : (d & 4194048) === d ? Ph - Tt() : 0, Ne = cr(U, Ne), Ne !== null)) {
					zo = d, t.cancelPendingCommit = Ne(sd.bind(null, t, r, d, a, l, c, h, y, C, R, D, U, null, A, fe)), Go(t, d, h, !R);
					return;
				}
				sd(t, r, d, a, l, c, h, y, C, R, D, U);
			}
			function ad(t) {
				for (var r = t;;) {
					var a = r.tag;
					if ((a === 0 || a === 11 || a === 15) && r.flags & 16384 && (a = r.updateQueue, a !== null && (a = a.stores, a !== null))) for (var l = 0; l < a.length; l++) {
						var c = a[l], d = c.getSnapshot;
						c = c.value;
						try {
							if (!$t(d(), c)) return !1;
						} catch {
							return !1;
						}
					}
					if (a = r.child, r.subtreeFlags & 16384 && a !== null) a.return = r, r = a;
					else {
						if (r === t) break;
						for (; r.sibling === null;) {
							if (r.return === null || r.return === t) return !0;
							r = r.return;
						}
						r.sibling.return = r.return, r = r.sibling;
					}
				}
				return !0;
			}
			function Go(t, r, a, l) {
				r = _f(t, r), r &= ~Yd, r &= ~Ma, t.suspendedLanes |= r, t.pingedLanes &= ~r, l && (t.warmLanes |= r), l = t.expirationTimes;
				for (var c = r; 0 < c;) {
					var d = 31 - sn(c), h = 1 << d;
					l[d] = -1, c &= ~h;
				}
				a !== 0 && en(t, a, r);
			}
			function Sm() {
				return (de & 6) === 0 ? (tl(0, !1), !1) : !0;
			}
			function za() {
				if (he !== null) {
					if (Ie === 0) var t = he.return;
					else t = he, qr = Ni = null, dl(t), Zl = null, Au = 0, t = he;
					for (; t !== null;) Hc(t.alternate, t), t = t.return;
					he = null;
				}
			}
			function Ea(t, r) {
				var a = t.timeoutHandle;
				return a !== La && (t.timeoutHandle = La, Op(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), zo = 0, za(), Be = t, he = a = Zo(t.current, null), ye = r, Ie = 0, Qt = null, Ha = !1, Kl = Yi(t, r), wh = !1, es = Ft = Yd = Ma = aa = cn = 0, Ze = Vu = null, Kd = !1, oa = _f(t, r), Wo(), a;
			}
			function kp(t, r) {
				re = null, Q.H = Bu, r === Jl || r === Wd ? (r = ai(), Ie = 3) : r === gh ? (r = ai(), Ie = 4) : Ie = r === vh ? 8 : r !== null && typeof r == "object" && typeof r.then == "function" ? 6 : 1, Qt = r, he === null && (cn = 1, $s(t, Kt(r, t.current)));
			}
			function wp() {
				var t = Zn.current;
				return t === null ? !0 : (ye & 4194048) === ye ? lt === null : (ye & 62914560) === ye || (ye & 536870912) !== 0 ? t === lt : !1;
			}
			function Pp() {
				var t = Q.H;
				return Q.H = Bu, t === null ? Bu : t;
			}
			function id() {
				var t = Q.A;
				return Q.A = H0, t;
			}
			function Rl() {
				cn = 4, Ha || (ye & 4194048) !== ye && Zn.current !== null || (Kl = !0), !(aa & 0x7ffffff) && !(Ma & 0x7ffffff) || Be === null || Go(Be, ye, Ft, !1);
			}
			function mu(t, r, a) {
				var l = de;
				de |= 2;
				var c = Pp(), d = id();
				(Be !== t || ye !== r) && ($u = null, Ea(t, r)), r = !1;
				var h = cn;
				e: do
					try {
						if (Ie !== 0 && he !== null) {
							var y = he, C = Qt;
							switch (Ie) {
								case 8:
									za(), h = 6;
									break e;
								case 3:
								case 2:
								case 9:
								case 6:
									Zn.current === null && (r = !0);
									var R = Ie;
									if (Ie = 0, Qt = null, vi(t, y, C, R), a && Kl) {
										h = 0;
										break e;
									}
									break;
								default: R = Ie, Ie = 0, Qt = null, vi(t, y, C, R);
							}
						}
						km(), h = cn;
						break;
					} catch (D) {
						kp(t, D);
					}
				while (!0);
				return r && t.shellSuspendCounter++, qr = Ni = null, de = l, Q.H = c, Q.A = d, he === null && (Be = null, ye = 0, Wo()), h;
			}
			function km() {
				for (; he !== null;) gu(he);
			}
			function xp(t, r) {
				var a = de;
				de |= 2;
				var l = Pp(), c = id();
				Be !== t || ye !== r ? ($u = null, ns = Tt() + 500, Ea(t, r)) : Kl = Yi(t, r);
				e: do
					try {
						if (Ie !== 0 && he !== null) {
							r = he;
							var d = Qt;
							n: switch (Ie) {
								case 1:
									Ie = 0, Qt = null, vi(t, r, d, 1);
									break;
								case 2:
								case 9:
									if (jo(d)) {
										Ie = 0, Qt = null, wm(r);
										break;
									}
									r = function() {
										Ie !== 2 && Ie !== 9 || Be !== t || (Ie = 7), xr(t);
									}, d.then(r, r);
									break e;
								case 3:
									Ie = 7;
									break e;
								case 4:
									Ie = 5;
									break e;
								case 7:
									jo(d) ? (Ie = 0, Qt = null, wm(r)) : (Ie = 0, Qt = null, vi(t, r, d, 7));
									break;
								case 5:
									var h = null;
									switch (he.tag) {
										case 26: h = he.memoizedState;
										case 5:
										case 27:
											var y = he, C = y.type, R = y.pendingProps;
											if (h ? ce(h) : ur(y.stateNode, C, R)) {
												Ie = 0, Qt = null;
												var D = y.sibling;
												if (D !== null) he = D;
												else {
													var U = y.return;
													U !== null ? (he = U, bu(U)) : he = null;
												}
												break n;
											}
									}
									Ie = 0, Qt = null, vi(t, r, d, 5);
									break;
								case 6:
									Ie = 0, Qt = null, vi(t, r, d, 6);
									break;
								case 8:
									za(), cn = 6;
									break e;
								default: throw Error(F(462));
							}
						}
						ld();
						break;
					} catch (A) {
						kp(t, A);
					}
				while (!0);
				return qr = Ni = null, Q.H = l, Q.A = c, de = a, he !== null ? 0 : (Be = null, ye = 0, Wo(), cn);
			}
			function ld() {
				for (; he !== null && !j0();) gu(he);
			}
			function gu(t) {
				var r = ip(t.alternate, t, oa);
				t.memoizedProps = t.pendingProps, r === null ? bu(t) : he = r;
			}
			function wm(t) {
				var r = t, a = r.alternate;
				switch (r.tag) {
					case 15:
					case 0:
						r = rp(a, r, r.pendingProps, r.type, void 0, ye);
						break;
					case 11:
						r = rp(a, r, r.pendingProps, r.type.render, r.ref, ye);
						break;
					case 5:
						dl(r);
						var l = r;
						En && l === Nn && (ne ? (er(l), l.tag === 5 && l.stateNode != null && (Qe = l.stateNode)) : (er(l), ne = !0));
					default: Hc(a, r), r = he = Np(r, oa), r = ip(a, r, oa);
				}
				t.memoizedProps = t.pendingProps, r === null ? bu(t) : he = r;
			}
			function vi(t, r, a, l) {
				qr = Ni = null, dl(r), Zl = null, Au = 0;
				var c = r.return;
				try {
					if (tt(t, c, r, a, ye)) {
						cn = 1, $s(t, Kt(a, t.current)), he = null;
						return;
					}
				} catch (d) {
					if (c !== null) throw he = c, d;
					cn = 1, $s(t, Kt(a, t.current)), he = null;
					return;
				}
				r.flags & 32768 ? (ne || l === 1 ? t = !0 : Kl || (ye & 536870912) !== 0 ? t = !1 : (Ha = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Zn.current, l !== null && l.tag === 13 && (l.flags |= 16384))), yu(r, t)) : bu(r);
			}
			function bu(t) {
				var r = t;
				do {
					if ((r.flags & 32768) !== 0) {
						yu(r, Ha);
						return;
					}
					t = r.return;
					var a = lp(r.alternate, r, oa);
					if (a !== null) {
						he = a;
						return;
					}
					if (r = r.sibling, r !== null) {
						he = r;
						return;
					}
					he = r = t;
				} while (r !== null);
				cn === 0 && (cn = 5);
			}
			function yu(t, r) {
				do {
					var a = xl(t.alternate, t);
					if (a !== null) {
						a.flags &= 32767, he = a;
						return;
					}
					if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !r && (t = t.sibling, t !== null)) {
						he = t;
						return;
					}
					he = t = a;
				} while (t !== null);
				cn = 6, he = null;
			}
			function sd(t, r, a, l, c, d, h, y, C, R, D, U) {
				t.cancelPendingCommit = null;
				do
					_a();
				while (Xe !== 0);
				if ((de & 6) !== 0) throw Error(F(327));
				if (r !== null) {
					if (r === t.current) throw Error(F(177));
					t === Be && (he = Be = null, ye = 0), $a = r, qt = t, zo = a, ef = c, Tg = l, Cp(t, r, a, h, y, C, U);
				}
			}
			function Cp(t, r, a, l, c, d, h) {
				var y = r.lanes | r.childLanes;
				if (xh = y, y |= bh, ti(t, a, y, l, c, d), Ui = null, (a & 335544064) === a ? (ts = lm(t), l = 10262) : (ts = null, l = 10256), (r.subtreeFlags & l) !== 0 || (r.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ku(dh, function() {
					return ud(), null;
				})) : (t.callbackNode = null, t.callbackPriority = 0), $d = !1, l = (r.flags & 13878) !== 0, (r.subtreeFlags & 13878) !== 0 || l) {
					l = Q.T, Q.T = null, c = sr(), jn(2), d = de, de |= 4;
					try {
						hp(t, r, a);
					} finally {
						de = d, jn(c), Q.T = l;
					}
				}
				Xe = 1, $d ? je = Km(h, t.containerInfo, ts, vu, zp, Jo, Su, ud, Pm, null, null) : (vu(), zp(), Su());
			}
			function Pm(t) {
				if (Xe !== 0) (0, qt.onRecoverableError)(t, { componentStack: null });
			}
			function Jo() {
				Xe === 3 && (Xe = 0, td($a, qt), Xe = 4);
			}
			function vu() {
				if (Xe === 1) {
					Xe = 0;
					var t = qt, r = $a, a = zo, l = (r.flags & 13878) !== 0;
					if ((r.subtreeFlags & 13878) !== 0 || l) {
						l = Q.T, Q.T = null;
						var c = sr();
						jn(2);
						var d = de;
						de |= 4;
						try {
							Hu = Qd = !1, nd(r, t, a), Lm(t.containerInfo);
						} finally {
							de = d, jn(c), Q.T = l;
						}
					}
					t.current = r, Xe = 2;
				}
			}
			function zp() {
				if (Xe === 2) {
					Xe = 0;
					var t = qt, r = $a, a = (r.flags & 8772) !== 0;
					if ((r.subtreeFlags & 8772) !== 0 || a) {
						a = Q.T, Q.T = null;
						var l = sr();
						jn(2);
						var c = de;
						de |= 4;
						try {
							Jc(t, r.alternate, r);
						} finally {
							de = c, jn(l), Q.T = a;
						}
					}
					Xe = 3;
				}
			}
			function Su() {
				if (Xe === 4 || Xe === 3) {
					Xe = 0;
					var t = je;
					je = null, uh();
					var r = qt, a = $a, l = zo, c = Tg, d = (l & 335544064) === l ? 10262 : 10256;
					if ((a.subtreeFlags & d) !== 0 || (a.flags & d) !== 0 ? Xe = 5 : (Xe = 0, $a = qt = null, ir(r, r.pendingLanes)), d = r.pendingLanes, d === 0 && (Va = null), ze(l), a = a.stateNode, It && typeof It.onCommitFiberRoot == "function") try {
						It.onCommitFiberRoot(Lu, a, void 0, (a.current.flags & 128) === 128);
					} catch {}
					if (c !== null) {
						a = Q.T, d = sr(), jn(2), Q.T = null;
						try {
							for (var h = r.onRecoverableError, y = 0; y < c.length; y++) {
								var C = c[y];
								h(C.value, { componentStack: C.stack });
							}
						} finally {
							Q.T = a, jn(d);
						}
					}
					if (c = Ui, h = ts, ts = null, c !== null && (Ui = null, h === null && (h = []), t !== null)) for (C = 0; C < c.length; C++) a = (0, c[C])(h), a !== void 0 && zd(t, a);
					zo & 3 && _a(), xr(r), d = r.pendingLanes, (l & 261930) !== 0 && (d & 42) !== 0 ? r === Qu ? rs++ : (rs = 0, Qu = r) : (rs = 0, Qu = null), En && gg(), tl(0, !1);
				}
			}
			function ir(t, r) {
				(t.pooledCacheLanes &= r) === 0 && (r = t.pooledCache, r != null && (t.pooledCache = null, Ns(r)));
			}
			function _a() {
				return je !== null && (eg(je), je = null), vu(), zp(), Su(), ud();
			}
			function ud() {
				if (Xe !== 5) return !1;
				var t = qt, r = xh;
				xh = 0;
				var a = ze(zo), l = 32 > a ? 32 : a;
				a = Q.T;
				var c = sr();
				try {
					jn(l), Q.T = null, l = ef, ef = null;
					var d = qt, h = zo;
					if (Xe = 0, $a = qt = null, zo = 0, (de & 6) !== 0) throw Error(F(331));
					var y = de;
					if (de |= 4, Ca(d.current), du(d, d.current, h, l), de = y, tl(0, !1), It && typeof It.onPostCommitFiberRoot == "function") try {
						It.onPostCommitFiberRoot(Lu, d);
					} catch {}
					return !0;
				} finally {
					jn(c), Q.T = a, ir(t, r);
				}
			}
			function cd(t, r, a) {
				r = Kt(a, r), r = vl(t.stateNode, r, 2), t = ka(t, r, 2), t !== null && (Ki(t, 2), xr(t));
			}
			function ke(t, r, a) {
				if (t.tag === 3) cd(t, t, a);
				else for (; r !== null;) {
					if (r.tag === 3) {
						cd(r, t, a);
						break;
					} else if (r.tag === 1) {
						var l = r.stateNode;
						if (typeof r.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Va === null || !Va.has(l))) {
							t = Kt(a, t), a = Qs(2), l = ka(r, a, 2), l !== null && (Rc(a, l, r, t), Ki(l, 2), xr(l));
							break;
						}
					}
					r = r.return;
				}
			}
			function dd(t, r, a) {
				var l = t.pingCache;
				if (l === null) {
					l = t.pingCache = new M0();
					var c = /* @__PURE__ */ new Set();
					l.set(r, c);
				} else c = l.get(r), c === void 0 && (c = /* @__PURE__ */ new Set(), l.set(r, c));
				c.has(a) || (wh = !0, c.add(a), t = Ep.bind(null, t, r, a), r.then(t, t));
			}
			function Ep(t, r, a) {
				var l = t.pingCache;
				l !== null && l.delete(r), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Be === t && (ye & a) === a && ((cn === 4 || cn === 3 && (ye & 62914560) === ye && 300 > Tt() - ji) && (de & 2) === 0 ? Ea(t, 0) : Yd |= a, es === ye && (es = 0)), xr(t);
			}
			function fd(t, r) {
				r === 0 && (r = Nf()), t = Er(t, r), t !== null && (Ki(t, r), xr(t));
			}
			function xm(t) {
				var r = t.memoizedState, a = 0;
				r !== null && (a = r.retryLane), fd(t, a);
			}
			function pd(t, r) {
				var a = 0;
				switch (t.tag) {
					case 31:
					case 13:
						var l = t.stateNode, c = t.memoizedState;
						c !== null && (a = c.retryLane);
						break;
					case 19:
						l = t.stateNode;
						break;
					case 22:
						l = t.stateNode._retryCache;
						break;
					default: throw Error(F(314));
				}
				l !== null && l.delete(r), fd(t, a);
			}
			function ku(t, r) {
				return $l(t, r);
			}
			function Fe(t, r, a, l) {
				this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
			}
			function _p(t) {
				return t = t.prototype, !(!t || !t.isReactComponent);
			}
			function Zo(t, r) {
				var a = t.alternate;
				return a === null ? (a = et(t.tag, r, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = r, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 0x47f00000, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, r = t.dependencies, a.dependencies = r === null ? null : {
					lanes: r.lanes,
					firstContext: r.firstContext
				}, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
			}
			function Np(t, r) {
				t.flags &= 0x47f00002;
				var a = t.alternate;
				return a === null ? (t.childLanes = 0, t.lanes = r, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, r = a.dependencies, t.dependencies = r === null ? null : {
					lanes: r.lanes,
					firstContext: r.firstContext
				}), t;
			}
			function Vt(t, r, a, l, c, d) {
				var h = 0;
				if (l = t, typeof l == "function") _p(l) && (h = 1);
				else if (typeof l == "string") h = Nt && be ? th(t, a, Jn.current) ? 26 : Ua(t) ? 27 : 5 : Nt ? th(t, a, Jn.current) ? 26 : 5 : be && Ua(t) ? 27 : 5;
				else e: switch (l) {
					case zu: return t = et(31, a, r, c), t.elementType = zu, t.lanes = d, t;
					case wo: return Na(a.children, c, d, r);
					case md:
						h = 8, c |= 24;
						break;
					case Pu: return t = et(12, a, r, c | 2), t.elementType = Pu, t.lanes = d, t;
					case xu: return t = et(13, a, r, c), t.elementType = xu, t.lanes = d, t;
					case Cu: return t = et(19, a, r, c), t.elementType = Cu, t.lanes = d, t;
					case Nm:
					case yd: return t = c | 32, t = et(30, a, r, t), t.elementType = yd, t.lanes = d, t.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}, t;
					default:
						if (typeof l == "object" && l !== null) switch (l.$$typeof) {
							case Vr:
								h = 10;
								break e;
							case gd:
								h = 9;
								break e;
							case bd:
								h = 11;
								break e;
							case Fl:
								h = 14;
								break e;
							case Ra:
								h = 16, l = null;
								break e;
						}
						h = 29, a = Error(F(130, t === null ? "null" : typeof t, "")), l = null;
				}
				return r = et(h, a, r, c), r.elementType = t, r.type = l, r.lanes = d, r;
			}
			function Na(t, r, a, l) {
				return t = et(7, t, l, r), t.lanes = a, t;
			}
			function wu(t, r, a) {
				return t = et(6, t, null, r), t.lanes = a, t;
			}
			function Ll(t) {
				var r = et(18, null, null, 0);
				return r.stateNode = t, r;
			}
			function Ta(t, r, a) {
				return r = et(4, t.children !== null ? t.children : [], t.key, r), r.lanes = a, r.stateNode = {
					containerInfo: t.containerInfo,
					pendingChildren: null,
					implementation: t.implementation
				}, r;
			}
			function Cm(t, r, a, l, c, d, h, y, C) {
				this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = La, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = bc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bc(0), this.hiddenUpdates = bc(null), this.identifierPrefix = l, this.onUncaughtError = c, this.onCaughtError = d, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
			}
			function hd(t, r, a, l, c, d, h, y, C, R, D, U) {
				return t = new Cm(t, r, a, h, C, R, D, U, y), r = 1, d === !0 && (r |= 24), d = et(3, null, null, r), t.current = d, d.stateNode = t, r = _s(), r.refCount++, t.pooledCache = r, r.refCount++, d.memoizedState = {
					element: l,
					isDehydrated: a,
					cache: r
				}, ii(d), t;
			}
			function Tp(t) {
				return t ? (t = Aa, t) : Aa;
			}
			function zm(t) {
				var r = t._reactInternals;
				if (r === void 0) throw typeof t.render == "function" ? Error(F(188)) : (t = Object.keys(t).join(","), Error(F(268, t)));
				return t = hc(r), t = t !== null ? mc(t) : null, t === null ? null : Pi(t.stateNode);
			}
			function Em(t, r, a, l, c, d) {
				c = Tp(c), l.context === null ? l.context = c : l.pendingContext = c, l = po(r), l.payload = { element: a }, d = d === void 0 ? null : d, d !== null && (l.callback = d), a = ka(t, l, r), a !== null && (yt(a, t, r), Ls(a, t, r));
			}
			function Ip(t, r) {
				if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
					var a = t.retryLane;
					t.retryLane = a !== 0 && a < r ? a : r;
				}
			}
			function Rp(t, r) {
				Ip(t, r), (t = t.alternate) && Ip(t, r);
			}
			var Y = {}, $n = import_react.default, Et = import_scheduler.default, Lp = Object.assign, _m = Symbol.for("react.element"), Ia = Symbol.for("react.transitional.element"), Si = Symbol.for("react.portal"), wo = Symbol.for("react.fragment"), md = Symbol.for("react.strict_mode"), Pu = Symbol.for("react.profiler"), gd = Symbol.for("react.consumer"), Vr = Symbol.for("react.context"), bd = Symbol.for("react.forward_ref"), xu = Symbol.for("react.suspense"), Cu = Symbol.for("react.suspense_list"), Fl = Symbol.for("react.memo"), Ra = Symbol.for("react.lazy");
			var zu = Symbol.for("react.activity"), Nm = Symbol.for("react.legacy_hidden");
			var Tm = Symbol.for("react.memo_cache_sentinel"), yd = Symbol.for("react.view_transition"), Im = Symbol.for("react.recoverable"), ki = Symbol.iterator, Fp = Symbol.for("react.optimistic_key"), Po = Symbol.for("react.client.reference"), wi = Array.isArray, Q = $n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Dp = m.rendererVersion, jp = m.rendererPackageName, Up = m.extraDevToolsConfig, Pi = m.getPublicInstance, vd = m.getRootHostContext, Rm = m.getChildHostContext, Wp = m.prepareForCommit, Lm = m.resetAfterCommit, Fm = m.createInstance;
			m.cloneMutableInstance;
			var Sd = m.appendInitialChild, Ap = m.finalizeInitialChildren, kd = m.shouldSetTextContent, Eu = m.createTextInstance;
			m.cloneMutableTextInstance;
			var Dm = m.scheduleTimeout, Op = m.cancelTimeout, La = m.noTimeout, lr = m.isPrimaryRenderer;
			m.warnsIfNotActing;
			var Ye = m.supportsMutation, ln = m.supportsPersistence, En = m.supportsHydration, jm = m.getInstanceFromNode;
			m.beforeActiveInstanceBlur;
			var Um = m.preparePortalMount;
			m.prepareScopeUpdate, m.getInstanceFromScope;
			var jn = m.setCurrentUpdatePriority, sr = m.getCurrentUpdatePriority, Qn = m.resolveUpdatePriority;
			m.trackSchedulerEvent, m.resolveEventType, m.resolveEventTimeStamp;
			var Wm = m.shouldAttemptEagerTransition, it = m.detachDeletedInstance;
			m.requestPostPaintCallback;
			var Am = m.maySuspendCommit, Dl = m.maySuspendCommitOnUpdate, wd = m.maySuspendCommitInSyncRender, ur = m.preloadInstance, Om = m.startSuspendingCommit, Xo = m.suspendInstance, Bm = m.suspendOnActiveViewTransition, cr = m.waitForCommitToBeReady;
			m.getSuspendedCommitReason;
			var Fa = m.NotPendingTransition, $r = m.HostTransitionContext, dr = m.resetFormInstance;
			m.bindToConsole;
			var Hm = m.supportsMicrotasks, jl = m.scheduleMicrotask, Ul = m.supportsTestSelectors, _u = m.findFiberRoot, Da = m.getBoundingRect, Mm = m.getTextContent, Wl = m.isHiddenSubtree, Nu = m.matchAccessibilityRole, Vm = m.setFocusIfFocusable, Pd = m.setupIntersectionObserver, $m = m.appendChild, Qm = m.appendChildToContainer, Bp = m.commitTextUpdate, Hp = m.commitMount, Mp = m.commitUpdate, qm = m.insertBefore, xd = m.insertInContainerBefore, w0 = m.removeChild, Gm = m.removeChildFromContainer, _t = m.resetTextContent, Jm = m.hideInstance, Al = m.hideTextInstance, nn = m.unhideInstance, Zm = m.unhideTextInstance, Vp = m.applyViewTransitionName, P0 = m.restoreViewTransitionName, ja = m.cancelViewTransitionName, Cd = m.cancelRootViewTransitionName, $p = m.restoreRootViewTransitionName;
			m.cloneRootViewTransitionContainer, m.removeRootViewTransitionClone;
			var Tu = m.measureInstance, xi = m.measureClonedInstance, Yo = m.wasInstanceInViewport, Xm = m.hasInstanceChanged, Ym = m.hasInstanceAffectedParent, Km = m.startViewTransition;
			m.startGestureTransition;
			var eg = m.stopViewTransition, zd = m.addViewTransitionFinishedListener;
			m.getCurrentGestureOffset;
			var Iu = m.createViewTransitionInstance, Qp = m.clearContainer, ng = m.createFragmentInstance, x0 = m.updateFragmentInstanceFiber, tg = m.commitNewChildToFragmentInstance, rg = m.deleteChildFromFragmentInstance, og = m.cloneInstance, ag = m.createContainerChildSet, Ci = m.appendChildToContainerChildSet, Ed = m.finalizeContainerChildren, qp = m.replaceContainerChildren, _d = m.cloneHiddenInstance, ig = m.cloneHiddenTextInstance, Gp = m.isSuspenseInstancePending, Jp = m.isSuspenseInstanceFallback, C0 = m.getSuspenseInstanceFallbackErrorDetails, z0 = m.registerSuspenseInstanceRetry, Zp = m.canHydrateFormStateMarker, Xp = m.isFormStateMarkerMatching, Nd = m.getNextHydratableSibling, lg = m.getNextHydratableSiblingAfterSingleton, sg = m.getFirstHydratableChild, Ol = m.getFirstHydratableChildWithinContainer, Yp = m.getFirstHydratableChildWithinActivityInstance, ug = m.getFirstHydratableChildWithinSuspenseInstance, we = m.getFirstHydratableChildWithinSingleton, Kp = m.canHydrateInstance, E0 = m.canHydrateTextInstance, cg = m.canHydrateActivityInstance, _0 = m.canHydrateSuspenseInstance, N0 = m.hydrateInstance, eh = m.hydrateTextInstance, dg = m.hydrateActivityInstance, fg = m.hydrateSuspenseInstance, pg = m.getNextHydratableInstanceAfterActivityInstance, Ru = m.getNextHydratableInstanceAfterSuspenseInstance, T0 = m.commitHydratedInstance, I0 = m.commitHydratedContainer, Bl = m.commitHydratedActivityInstance, hg = m.commitHydratedSuspenseInstance, mg = m.finalizeHydratedChildren, gg = m.flushHydrationEvents;
			m.clearActivityBoundary;
			var R0 = m.clearSuspenseBoundary;
			m.clearActivityBoundaryFromContainer;
			var nh = m.clearSuspenseBoundaryFromContainer, Ko = m.hideDehydratedBoundary, bg = m.unhideDehydratedBoundary, Td = m.shouldDeleteUnhydratedTailInstances;
			m.diffHydratedPropsForDevWarnings, m.diffHydratedTextForDevWarnings, m.describeHydratableInstanceForDevWarnings;
			var Id = m.validateHydratableInstance, zi = m.validateHydratableTextInstance, Nt = m.supportsResources, th = m.isHostHoistableType, Hl = m.getHoistableRoot, yg = m.getResource, rh = m.acquireResource, oh = m.releaseResource, vg = m.hydrateHoistable, Rd = m.mountHoistable, Ld = m.unmountHoistable, ah = m.createHoistableInstance, ih = m.prepareToCommitHoistables, L0 = m.mayResourceSuspendCommit, ce = m.preloadResource, F0 = m.suspendResource, be = m.supportsSingletons, Un = m.resolveSingletonInstance, D0 = m.acquireSingletonInstance, xo = m.releaseSingletonInstance, Ua = m.isHostSingletonType, Qr = m.isSingletonScope, Ml = [], Wa = -1, Aa = {}, sn = Math.clz32 ? Math.clz32 : k0, Fd = Math.log, lh = Math.LN2, Vl = 256, Ei = 262144, qn = 4194304, $l = Et.unstable_scheduleCallback, sh = Et.unstable_cancelCallback, j0 = Et.unstable_shouldYield, uh = Et.unstable_requestPaint, Tt = Et.unstable_now, ch = Et.unstable_ImmediatePriority, Sg = Et.unstable_UserBlockingPriority, dh = Et.unstable_NormalPriority, Gn = Et.unstable_IdlePriority, N = Et.log, U0 = Et.unstable_setDisableYieldValue, Lu = null, It = null, Ql = 0, $t = typeof Object.is == "function" ? Object.is : im, kg = typeof reportError == "function" ? reportError : function(t) {
				if (typeof window == "object" && typeof window.ErrorEvent == "function") {
					var r = new window.ErrorEvent("error", {
						bubbles: !0,
						cancelable: !0,
						message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
						error: t
					});
					if (!window.dispatchEvent(r)) return;
				} else if (typeof process == "object" && typeof process.emit == "function") {
					process.emit("uncaughtException", t);
					return;
				}
				console.error(t);
			}, W0 = Object.prototype.hasOwnProperty, fh, wg, Fu = !1, ph = /* @__PURE__ */ new WeakMap(), ea = [], _i = 0, Dd = null, Du = 0, Wn = [], yn = 0, _e = null, _n = 1, $e = "", Jn = oo(null), ju = oo(null), Je = oo(null), fr = oo(null), Nn = null, Qe = null, ne = !1, pr = null, hr = !1, hh = Error(F(519)), jd = oo(null), Ni = null, qr = null, Pg = typeof AbortController < "u" ? AbortController : function() {
				var t = [], r = this.signal = {
					aborted: !1,
					addEventListener: function(a, l) {
						t.push(l);
					}
				};
				this.abort = function() {
					r.aborted = !0, t.forEach(function(a) {
						return a();
					});
				};
			}, A0 = Et.unstable_scheduleCallback, xg = Et.unstable_NormalPriority, tn = {
				$$typeof: Vr,
				Consumer: null,
				Provider: null,
				_currentValue: null,
				_currentValue2: null,
				_threadCount: 0
			}, Uu = null, ql = null, Gr = null, Jr = !1, Ud = !1, mh = !1, Ti = 0, Wu = null, Oa = 0, Ii = 0, Gl = null, Cg = Q.S;
			Q.S = function(t, r) {
				if (Ph = Tt(), typeof r == "object" && r !== null && typeof r.then == "function" && Ot(t, r), Uu !== null) for (var a = ql; a !== null;) jf(a, Uu), a = a.next;
				if (a = t.types, a != null) {
					for (var l = ql; l !== null;) jf(l, a), l = l.next;
					if (Ii !== 0) {
						l = Uu, l === null && (l = Uu = []);
						for (var c = 0; c < a.length; c++) {
							var d = a[c];
							l.indexOf(d) === -1 && l.push(d);
						}
					}
				}
				Cg !== null && Cg(t, r);
			};
			var Zr = oo(null), Jl = Error(F(460)), gh = Error(F(474)), Wd = Error(F(542)), Ad = { then: function() {} }, Ri = null, Zl = null, Au = 0, Li = wt(!0), zg = wt(!1), mr = [], Xl = 0, bh = 0, na = !1, yh = !1, Ba = oo(null), Od = oo(0), Zn = oo(null), lt = null, Xn = oo(0), ta = 0, re = null, De = null, un = null, Bd = !1, ra = !1, Fi = !1, Hd = 0, Ou = 0, Yl = null, O0 = 0, Bu = {
				readContext: Me,
				use: pl,
				useCallback: Ve,
				useContext: Ve,
				useEffect: Ve,
				useImperativeHandle: Ve,
				useLayoutEffect: Ve,
				useInsertionEffect: Ve,
				useMemo: Ve,
				useReducer: Ve,
				useRef: Ve,
				useState: Ve,
				useDebugValue: Ve,
				useDeferredValue: Ve,
				useTransition: Ve,
				useSyncExternalStore: Ve,
				useId: Ve,
				useHostTransitionStatus: Ve,
				useFormState: Ve,
				useActionState: Ve,
				useOptimistic: Ve,
				useMemoCache: Ve,
				useCacheRefresh: Ve,
				useEffectEvent: Ve
			}, Eg = {
				readContext: Me,
				use: pl,
				useCallback: function(t, r) {
					return gn().memoizedState = [t, r === void 0 ? null : r], t;
				},
				useContext: Me,
				useEffect: Mf,
				useImperativeHandle: function(t, r, a) {
					a = a != null ? a.concat([t]) : null, gl(4194308, 4, Qf.bind(null, r, t), a);
				},
				useLayoutEffect: function(t, r) {
					return gl(4194308, 4, t, r);
				},
				useInsertionEffect: function(t, r) {
					gl(4, 2, t, r);
				},
				useMemo: function(t, r) {
					var a = gn();
					r = r === void 0 ? null : r;
					var l = t();
					if (Fi) {
						ga(!0);
						try {
							t();
						} finally {
							ga(!1);
						}
					}
					return a.memoizedState = [l, r], l;
				},
				useReducer: function(t, r, a) {
					var l = gn();
					if (a !== void 0) {
						var c = a(r);
						if (Fi) {
							ga(!0);
							try {
								a(r);
							} finally {
								ga(!1);
							}
						}
					} else c = r;
					return l.memoizedState = l.baseState = c, t = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: t,
						lastRenderedState: c
					}, l.queue = t, t = t.dispatch = bt.bind(null, re, t), [l.memoizedState, t];
				},
				useRef: function(t) {
					var r = gn();
					return t = { current: t }, r.memoizedState = t;
				},
				useState: function(t) {
					t = gt(t);
					var r = t.queue, a = Tc.bind(null, re, r);
					return r.dispatch = a, [t.memoizedState, a];
				},
				useDebugValue: Bs,
				useDeferredValue: function(t, r) {
					return bl(gn(), t, r);
				},
				useTransition: function() {
					var t = gt(!1);
					return t = Jf.bind(null, re, t.queue, !0, !1), gn().memoizedState = t, [!1, t];
				},
				useSyncExternalStore: function(t, r, a) {
					var l = re, c = gn();
					if (ne) {
						if (a === void 0) throw Error(F(407));
						a = a();
					} else {
						if (a = r(), Be === null) throw Error(F(349));
						ye & 127 || mo(l, r, a);
					}
					c.memoizedState = a;
					var d = {
						value: a,
						getSnapshot: r
					};
					return c.queue = d, Mf(hl.bind(null, l, d, t), [t]), l.flags |= 2048, Ur(9, { destroy: void 0 }, Us.bind(null, l, d, a, r), null), a;
				},
				useId: function() {
					var t = gn(), r = Be.identifierPrefix;
					if (ne) {
						var a = $e, l = _n;
						a = (l & ~(1 << 32 - sn(l) - 1)).toString(32) + a, r = "_" + r + "R_" + a, a = Hd++, 0 < a && (r += "H" + a.toString(32)), r += "_";
					} else a = O0++, r = "_" + r + "r_" + a.toString(32) + "_";
					return t.memoizedState = r;
				},
				useHostTransitionStatus: bo,
				useFormState: Bf,
				useActionState: Bf,
				useOptimistic: function(t) {
					var r = gn();
					r.memoizedState = r.baseState = t;
					var a = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: null,
						lastRenderedState: null
					};
					return r.queue = a, r = yl.bind(null, re, !0, a), a.dispatch = r, [t, r];
				},
				useMemoCache: Mo,
				useCacheRefresh: function() {
					return gn().memoizedState = gm.bind(null, re);
				},
				useEffectEvent: function(t) {
					var r = gn(), a = { impl: t };
					return r.memoizedState = a, function() {
						if ((de & 2) !== 0) throw Error(F(440));
						return a.impl.apply(void 0, arguments);
					};
				}
			}, _g = {
				readContext: Me,
				use: pl,
				useCallback: Hs,
				useContext: Me,
				useEffect: _c,
				useImperativeHandle: mm,
				useInsertionEffect: Nc,
				useLayoutEffect: hm,
				useMemo: qf,
				useReducer: js,
				useRef: Hf,
				useState: function() {
					return js(Bt);
				},
				useDebugValue: Bs,
				useDeferredValue: function(t, r) {
					return Gf(K(), De.memoizedState, t, r);
				},
				useTransition: function() {
					var t = js(Bt)[0], r = K().memoizedState;
					return [typeof t == "boolean" ? t : fl(t), r];
				},
				useSyncExternalStore: pm,
				useId: Xf,
				useHostTransitionStatus: bo,
				useFormState: Dr,
				useActionState: Dr,
				useOptimistic: function(t, r) {
					return Ir(K(), De, t, r);
				},
				useMemoCache: Mo,
				useCacheRefresh: Yf,
				useEffectEvent: $f
			}, B0 = {
				readContext: Me,
				use: pl,
				useCallback: Hs,
				useContext: Me,
				useEffect: _c,
				useImperativeHandle: mm,
				useInsertionEffect: Nc,
				useLayoutEffect: hm,
				useMemo: qf,
				useReducer: tr,
				useRef: Hf,
				useState: function() {
					return tr(Bt);
				},
				useDebugValue: Bs,
				useDeferredValue: function(t, r) {
					var a = K();
					return De === null ? bl(a, t, r) : Gf(a, De.memoizedState, t, r);
				},
				useTransition: function() {
					var t = tr(Bt)[0], r = K().memoizedState;
					return [typeof t == "boolean" ? t : fl(t), r];
				},
				useSyncExternalStore: pm,
				useId: Xf,
				useHostTransitionStatus: bo,
				useFormState: jr,
				useActionState: jr,
				useOptimistic: function(t, r) {
					var a = K();
					return De !== null ? Ir(a, De, t, r) : (a.baseState = t, [t, a.queue.dispatch]);
				},
				useMemoCache: Mo,
				useCacheRefresh: Yf,
				useEffectEvent: $f
			}, Md = {
				enqueueSetState: function(t, r, a) {
					t = t._reactInternals;
					var l = zt(), c = po(l);
					c.payload = r, a != null && (c.callback = a), r = ka(t, c, l), r !== null && (yt(r, t, l), Ls(r, t, l));
				},
				enqueueReplaceState: function(t, r, a) {
					t = t._reactInternals;
					var l = zt(), c = po(l);
					c.tag = 1, c.payload = r, a != null && (c.callback = a), r = ka(t, c, l), r !== null && (yt(r, t, l), Ls(r, t, l));
				},
				enqueueForceUpdate: function(t, r) {
					t = t._reactInternals;
					var a = zt(), l = po(a);
					l.tag = 2, r != null && (l.callback = r), r = ka(t, l, a), r !== null && (yt(r, t, a), Ls(r, t, a));
				}
			}, vh = Error(F(461)), Pn = !1, Vd = {
				dehydrated: null,
				treeContext: null,
				retryLane: 0,
				hydrationErrors: null
			}, Yn = !1, $d = !1, Rt = null, Xr = null, vt = 0, xn = !1, Ce = !1, Co = !1, Sh = !1, Ng = typeof WeakSet == "function" ? WeakSet : Set, An = null, gr = !1, Hu = !1, Qd = !1, kh = !1, Cn = null, Lt = !1, Yr = null, Di = 8192, H0 = {
				getCacheForType: function(t) {
					var r = Me(tn), a = r.data.get(t);
					return a === void 0 && (a = t(), r.data.set(t, a)), a;
				},
				cacheSignal: function() {
					return Me(tn).controller.signal;
				}
			}, qd = 0, Gd = 1, Jd = 2, Zd = 3, Xd = 4;
			if (typeof Symbol == "function" && Symbol.for) {
				var Mu = Symbol.for;
				qd = Mu("selector.component"), Gd = Mu("selector.has_pseudo_class"), Jd = Mu("selector.role"), Zd = Mu("selector.test_id"), Xd = Mu("selector.text");
			}
			var M0 = typeof WeakMap == "function" ? WeakMap : Map, de = 0, Be = null, he = null, ye = 0, Ie = 0, Qt = null, Ha = !1, Kl = !1, wh = !1, oa = 0, cn = 0, aa = 0, Ma = 0, Yd = 0, Ft = 0, es = 0, Vu = null, Ze = null, Kd = !1, ji = 0, Ph = 0, ns = 1 / 0, $u = null, Va = null, Xe = 0, qt = null, $a = null, zo = 0, xh = 0, ef = null, Tg = null, je = null, Ui = null, ts = null, rs = 0, Qu = null;
			return Y.attemptContinuousHydration = function(t) {
				if (t.tag === 13 || t.tag === 31) {
					var r = Er(t, 67108864);
					r !== null && yt(r, t, 67108864), Rp(t, 67108864);
				}
			}, Y.attemptHydrationAtCurrentPriority = function(t) {
				if (t.tag === 13 || t.tag === 31) {
					var r = zt();
					r = mn(r);
					var a = Er(t, r);
					a !== null && yt(a, t, r), Rp(t, r);
				}
			}, Y.attemptSynchronousHydration = function(t) {
				switch (t.tag) {
					case 3:
						if (t = t.stateNode, t.current.memoizedState.isDehydrated) {
							var r = ma(t.pendingLanes);
							if (r !== 0) {
								for (t.pendingLanes |= 2, t.entangledLanes |= 2; r;) {
									var a = 1 << 31 - sn(r);
									t.entanglements[1] |= a, r &= ~a;
								}
								xr(t), !(de & 6) && (ns = Tt() + 500, tl(0, !1));
							}
						}
						break;
					case 31:
					case 13: r = Er(t, 2), r !== null && yt(r, t, 2), Sm(), Rp(t, 2);
				}
			}, Y.batchedUpdates = function(t, r) {
				return t(r);
			}, Y.createComponentSelector = function(t) {
				return {
					$$typeof: qd,
					value: t
				};
			}, Y.createContainer = function(t, r, a, l, c, d, h, y, C, R) {
				return hd(t, r, !1, null, a, l, d, null, h, y, C, R);
			}, Y.createHasPseudoClassSelector = function(t) {
				return {
					$$typeof: Gd,
					value: t
				};
			}, Y.createHydrationContainer = function(t, r, a, l, c, d, h, y, C, R, D, U, A, fe) {
				var _r3;
				return t = hd(a, l, !0, t, c, d, y, fe, C, R, D, U), t.context = Tp(null), a = t.current, l = zt(), l = mn(l), c = po(l), c.callback = (_r3 = r) != null ? _r3 : null, ka(a, c, l), r = l, t.current.lanes = r, Ki(t, r), xr(t), t;
			}, Y.createPortal = function(t, r, a) {
				var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
				return {
					$$typeof: Si,
					key: l == null ? null : l === Fp ? Fp : "" + l,
					children: t,
					containerInfo: r,
					implementation: a
				};
			}, Y.createRoleSelector = function(t) {
				return {
					$$typeof: Jd,
					value: t
				};
			}, Y.createTestNameSelector = function(t) {
				return {
					$$typeof: Zd,
					value: t
				};
			}, Y.createTextSelector = function(t) {
				return {
					$$typeof: Xd,
					value: t
				};
			}, Y.defaultOnCaughtError = function(t) {
				console.error(t);
			}, Y.defaultOnRecoverableError = function(t) {
				kg(t);
			}, Y.defaultOnUncaughtError = function(t) {
				kg(t);
			}, Y.deferredUpdates = function(t) {
				var r = Q.T, a = sr();
				try {
					return jn(32), Q.T = null, t();
				} finally {
					jn(a), Q.T = r;
				}
			}, Y.discreteUpdates = function(t, r, a, l, c) {
				var d = Q.T, h = sr();
				try {
					return jn(2), Q.T = null, t(r, a, l, c);
				} finally {
					jn(h), Q.T = d, de === 0 && (ns = Tt() + 500);
				}
			}, Y.findAllNodes = bn, Y.findBoundingRects = function(t, r) {
				if (!Ul) throw Error(F(363));
				r = bn(t, r), t = [];
				for (var a = 0; a < r.length; a++) t.push(Da(r[a]));
				for (r = t.length - 1; 0 < r; r--) {
					a = t[r];
					for (var l = a.x, c = l + a.width, d = a.y, h = d + a.height, y = r - 1; 0 <= y; y--) if (r !== y) {
						var C = t[y], R = C.x, D = R + C.width, U = C.y, A = U + C.height;
						if (l >= R && d >= U && c <= D && h <= A) {
							t.splice(r, 1);
							break;
						} else if (l !== R || a.width !== C.width || A < d || U > h) {
							if (!(d !== U || a.height !== C.height || D < l || R > c)) {
								R > l && (C.width += R - l, C.x = l), D < c && (C.width = c - R), t.splice(r, 1);
								break;
							}
						} else {
							U > d && (C.height += U - d, C.y = d), A < h && (C.height = h - U), t.splice(r, 1);
							break;
						}
					}
				}
				return t;
			}, Y.findHostInstance = zm, Y.findHostInstanceWithNoPortals = function(t) {
				return t = hc(t), t = t !== null ? ht(t) : null, t === null ? null : Pi(t.stateNode);
			}, Y.findHostInstanceWithWarning = function(t) {
				return zm(t);
			}, Y.flushPassiveEffects = _a, Y.flushSyncFromReconciler = function(t) {
				var r = de;
				de |= 1;
				var a = Q.T, l = sr();
				try {
					if (jn(2), Q.T = null, t) return t();
				} finally {
					jn(l), Q.T = a, de = r, !(de & 6) && tl(0, !1);
				}
			}, Y.flushSyncWork = Sm, Y.focusWithin = function(t, r) {
				if (!Ul) throw Error(F(363));
				for (t = fu(t), r = vm(t, r), r = Array.from(r), t = 0; t < r.length;) {
					var a = r[t++], l = a.tag;
					if (!Wl(a)) {
						if ((l === 5 || l === 26 || l === 27) && Vm(a.stateNode)) return !0;
						for (a = a.child; a !== null;) r.push(a), a = a.sibling;
					}
				}
				return !1;
			}, Y.getFindAllNodesFailureDescription = function(t, r) {
				if (!Ul) throw Error(F(363));
				var a = 0, l = [];
				t = [fu(t), 0];
				for (var c = 0; c < t.length;) {
					var d = t[c++], h = d.tag, y = t[c++], C = r[y];
					if ((h !== 5 && h !== 26 && h !== 27 || !Wl(d)) && (pu(d, C) && (l.push(hu(C)), y++, y > a && (a = y)), y < r.length)) for (d = d.child; d !== null;) t.push(d, y), d = d.sibling;
				}
				if (a < r.length) {
					for (t = []; a < r.length; a++) t.push(hu(r[a]));
					return `findAllNodes was able to match part of the selector:
  ` + (l.join(" > ") + `

No matching component was found for:
  `) + t.join(" > ");
				}
				return null;
			}, Y.getPublicRootInstance = function(t) {
				if (t = t.current, !t.child) return null;
				switch (t.child.tag) {
					case 27:
					case 5: return Pi(t.child.stateNode);
					default: return t.child.stateNode;
				}
			}, Y.injectIntoDevTools = function() {
				var t = {
					bundleType: 0,
					version: Dp,
					rendererPackageName: jp,
					currentDispatcherRef: Q,
					reconcilerVersion: "19.3.0"
				};
				if (Up !== null && (t.rendererConfig = Up), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") t = !1;
				else {
					var r = __REACT_DEVTOOLS_GLOBAL_HOOK__;
					if (r.isDisabled || !r.supportsFiber) t = !0;
					else {
						try {
							Lu = r.inject(t), It = r;
						} catch {}
						t = !!r.checkDCE;
					}
				}
				return t;
			}, Y.isAlreadyRendering = function() {
				return (de & 6) !== 0;
			}, Y.observeVisibleRects = function(t, r, a, l) {
				if (!Ul) throw Error(F(363));
				t = bn(t, r);
				var c = Pd(t, a, l).disconnect;
				return { disconnect: function() {
					c();
				} };
			}, Y.shouldError = function() {
				return null;
			}, Y.shouldSuspend = function() {
				return !1;
			}, Y.startHostTransition = function(t, r, a, l) {
				if (t.tag !== 5) throw Error(F(476));
				Jf(t, Zf(t).queue, r, Fa, a === null ? zf : function() {
					var d = Zf(t);
					return d.next === null && (d = t.alternate.memoizedState), wa(t, d.next.queue, {}, zt()), a(l);
				});
			}, Y.updateContainer = function(t, r, a, l) {
				var c = r.current, d = zt();
				return Em(c, d, t, r, a, l), d;
			}, Y.updateContainerSync = function(t, r, a, l) {
				return Em(r.current, 2, t, r, a, l), 2;
			}, Y;
		}, Ut.exports.default = Ut.exports, Object.defineProperty(Ut.exports, "__esModule", { value: !0 });
	}(Ob)), Ob.exports;
}
/**
* @license React
* react-reconciler.development.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
({ exports: {} }).exports;
var C1;
function G1() {
	return C1 || (C1 = 1, S0.exports = Q1()), S0.exports;
}
var Z1 = $1(G1());
/** Constructor registration and lookup for JSX elements. */
var catalogue = {};
var i = 0;
var toPascalCase = (type) => `${type[0].toUpperCase()}${type.slice(1)}`;
function hasConstructor(name) {
	return name in catalogue;
}
function resolveConstructor(name) {
	return catalogue[name];
}
function extend(objects) {
	if (typeof objects === "function") {
		const Component = `${i++}`;
		catalogue[Component] = objects;
		return Component;
	} else Object.assign(catalogue, objects);
}
function createReconciler(config) {
	const reconciler = Z1(config);
	reconciler.injectIntoDevTools();
	return reconciler;
}
var NoEventPriority = 0;
var PREFIX_REGEX = /^three(?=[A-Z])/;
function validateInstance(type, props) {
	const name = toPascalCase(type);
	const target = resolveConstructor(name);
	if (type !== "primitive" && !target) throw new Error(`R3F: ${name} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
	if (type === "primitive" && !props.object) throw new Error(`R3F: Primitives without 'object' are invalid!`);
	if (props.args !== void 0 && !Array.isArray(props.args)) throw new Error("R3F: The args prop must be an array!");
}
function createInstance(type, props, root) {
	var _props$object;
	type = hasConstructor(toPascalCase(type)) ? type : type.replace(PREFIX_REGEX, "");
	validateInstance(type, props);
	if (type === "primitive" && (_props$object = props.object) != null && _props$object.__r3f) delete props.object.__r3f;
	return prepare(props.object, root, type, props);
}
function hideInstance(instance) {
	if (!instance.isHidden) {
		var _instance$parent;
		if (instance.props.attach && (_instance$parent = instance.parent) != null && _instance$parent.object) detach(instance.parent, instance);
		else if (isObject3D(instance.object)) {
			instance.previousVisible = instance.object.visible;
			instance.object.visible = false;
		}
		instance.isHidden = true;
		invalidateInstance(instance);
	}
}
function unhideInstance(instance) {
	if (instance.isHidden) {
		var _instance$parent2;
		if (instance.props.attach && (_instance$parent2 = instance.parent) != null && _instance$parent2.object) attach(instance.parent, instance);
		else if (isObject3D(instance.object)) {
			var _instance$previousVis;
			instance.object.visible = (_instance$previousVis = instance.previousVisible) != null ? _instance$previousVis : true;
		}
		instance.previousVisible = void 0;
		instance.isHidden = false;
		invalidateInstance(instance);
	}
}
function handleContainerEffects(parent, child, beforeChild) {
	const state = child.root.getState();
	if (!parent.parent && parent.object !== state.scene) return;
	if (!child.object) {
		var _child$props$object, _child$props$args;
		const target = resolveConstructor(toPascalCase(child.type));
		child.object = (_child$props$object = child.props.object) != null ? _child$props$object : new target(...(_child$props$args = child.props.args) != null ? _child$props$args : []);
		child.object.__r3f = child;
	}
	applyProps(child.object, child.props);
	if (child.props.attach) attach(parent, child);
	else if (isObject3D(child.object) && isObject3D(parent.object)) {
		const childIndex = parent.object.children.indexOf(beforeChild == null ? void 0 : beforeChild.object);
		if (beforeChild && childIndex !== -1) {
			const existingIndex = parent.object.children.indexOf(child.object);
			if (existingIndex !== -1) {
				parent.object.children.splice(existingIndex, 1);
				const adjustedIndex = existingIndex < childIndex ? childIndex - 1 : childIndex;
				parent.object.children.splice(adjustedIndex, 0, child.object);
			} else {
				child.object.parent = parent.object;
				parent.object.children.splice(childIndex, 0, child.object);
				child.object.dispatchEvent({ type: "added" });
				parent.object.dispatchEvent({
					type: "childadded",
					child: child.object
				});
			}
		} else parent.object.add(child.object);
	}
	for (const childInstance of child.children) handleContainerEffects(child, childInstance);
	invalidateInstance(child);
}
function appendChild(parent, child) {
	if (!child) return;
	if (child.parent === parent) {
		const childIndex = parent.children.indexOf(child);
		if (childIndex !== -1) parent.children.splice(childIndex, 1);
	}
	child.parent = parent;
	parent.children.push(child);
	handleContainerEffects(parent, child);
}
function insertBefore(parent, child, beforeChild) {
	if (!child || !beforeChild) return;
	if (child.parent === parent) {
		const childIndex = parent.children.indexOf(child);
		if (childIndex !== -1) parent.children.splice(childIndex, 1);
	}
	child.parent = parent;
	const childIndex = parent.children.indexOf(beforeChild);
	if (childIndex !== -1) parent.children.splice(childIndex, 0, child);
	else parent.children.push(child);
	handleContainerEffects(parent, child, beforeChild);
}
function disposeOnIdle(object) {
	if (typeof object.dispose === "function") {
		const handleDispose = () => {
			try {
				object.dispose();
			} catch {}
		};
		if (typeof IS_REACT_ACT_ENVIRONMENT !== "undefined") handleDispose();
		else (0, import_scheduler.unstable_scheduleCallback)(import_scheduler.unstable_IdlePriority, handleDispose);
	}
}
function removeChild(parent, child, dispose) {
	if (!child) return;
	const wasLinked = !!child.parent;
	child.parent = null;
	const childIndex = parent.children.indexOf(child);
	if (childIndex !== -1) parent.children.splice(childIndex, 1);
	if (child.props.attach) detach(parent, child);
	else if (isObject3D(child.object) && isObject3D(parent.object)) {
		parent.object.remove(child.object);
		removeInteractivity(findInitialRoot(child), child.object);
	}
	const shouldDispose = child.props.dispose !== null && dispose !== false;
	for (let i = child.children.length - 1; i >= 0; i--) removeChild(child, child.children[i], shouldDispose);
	child.children.length = 0;
	delete child.object.__r3f;
	if (shouldDispose && child.type !== "primitive" && child.object.type !== "Scene") disposeOnIdle(child.object);
	if (dispose === void 0 && wasLinked) {
		var _child$root;
		const state = (_child$root = child.root) == null ? void 0 : _child$root.getState == null ? void 0 : _child$root.getState();
		if (state && state.internal.frames === 0) state.invalidate();
	}
}
function setFiberRef(fiber, publicInstance) {
	for (const _fiber of [fiber, fiber.alternate]) if (_fiber !== null) {
		if (typeof _fiber.ref === "function") {
			_fiber.refCleanup == null || _fiber.refCleanup();
			const cleanup = _fiber.ref(publicInstance);
			if (typeof cleanup === "function") _fiber.refCleanup = cleanup;
		} else if (_fiber.ref) _fiber.ref.current = publicInstance;
	}
}
var reconstructed = [];
function flushReconstructedInstances() {
	if (reconstructed.length === 0) return;
	try {
		swapReconstructedInstances();
	} finally {
		reconstructed.length = 0;
	}
}
function swapReconstructedInstances() {
	for (const [instance] of reconstructed) {
		const parent = instance.parent;
		if (parent) {
			if (instance.props.attach) detach(parent, instance);
			else if (isObject3D(instance.object) && isObject3D(parent.object)) parent.object.remove(instance.object);
			for (const child of instance.children) if (child.props.attach) detach(instance, child);
			else if (isObject3D(child.object) && isObject3D(instance.object)) instance.object.remove(child.object);
		}
		if (instance.isHidden) unhideInstance(instance);
		if (instance.object.__r3f) delete instance.object.__r3f;
		if (instance.type !== "primitive") disposeOnIdle(instance.object);
	}
	for (const [instance, props, fiber] of reconstructed) {
		instance.props = props;
		const parent = instance.parent;
		if (parent) {
			var _instance$props$objec, _instance$props$args;
			const target = resolveConstructor(toPascalCase(instance.type));
			const prevObject = instance.object;
			instance.object = (_instance$props$objec = instance.props.object) != null ? _instance$props$objec : new target(...(_instance$props$args = instance.props.args) != null ? _instance$props$args : []);
			instance.object.__r3f = instance;
			setFiberRef(fiber, instance.object);
			swapInteractivity(findInitialRoot(instance), prevObject, instance.object);
			applyProps(instance.object, instance.props);
			if (instance.props.attach) attach(parent, instance);
			else if (isObject3D(instance.object) && isObject3D(parent.object)) parent.object.add(instance.object);
			for (const child of instance.children) if (child.props.attach) attach(instance, child);
			else if (isObject3D(child.object) && isObject3D(instance.object)) instance.object.add(child.object);
			invalidateInstance(instance);
		}
	}
}
var handleTextInstance = () => {};
var NO_CONTEXT = {};
var currentUpdatePriority = NoEventPriority;
function getEventPriority(type) {
	switch (type) {
		case "beforetoggle":
		case "cancel":
		case "click":
		case "close":
		case "contextmenu":
		case "copy":
		case "cut":
		case "auxclick":
		case "dblclick":
		case "dragend":
		case "dragstart":
		case "drop":
		case "focusin":
		case "focusout":
		case "input":
		case "invalid":
		case "keydown":
		case "keypress":
		case "keyup":
		case "mousedown":
		case "mouseup":
		case "paste":
		case "pause":
		case "play":
		case "pointercancel":
		case "pointerdown":
		case "pointerup":
		case "ratechange":
		case "reset":
		case "resize":
		case "seeked":
		case "submit":
		case "touchcancel":
		case "touchend":
		case "touchstart":
		case "volumechange":
		case "change":
		case "selectionchange":
		case "compositionstart":
		case "compositionend":
		case "compositionupdate":
		case "beforeinput":
		case "blur":
		case "fullscreenchange":
		case "focus":
		case "hashchange":
		case "popstate":
		case "select":
		case "selectstart": return e;
		case "drag":
		case "dragenter":
		case "dragexit":
		case "dragleave":
		case "dragover":
		case "mousemove":
		case "mouseout":
		case "mouseover":
		case "pointermove":
		case "pointerout":
		case "pointerover":
		case "scroll":
		case "touchmove":
		case "wheel":
		case "mouseenter":
		case "mouseleave":
		case "pointerenter":
		case "pointerleave": return o;
		case "message": switch ((0, import_scheduler.unstable_getCurrentPriorityLevel)()) {
			case import_scheduler.unstable_ImmediatePriority: return e;
			case import_scheduler.unstable_UserBlockingPriority: return o;
			case import_scheduler.unstable_NormalPriority:
			case import_scheduler.unstable_LowPriority: return r;
			case import_scheduler.unstable_IdlePriority: return i$1$1;
			default: return r;
		}
		default: return r;
	}
}
function scheduleMicrotask(callback) {
	if (typeof queueMicrotask === "function") queueMicrotask(callback);
	else if (typeof Promise !== "undefined") Promise.resolve().then(callback).catch((error) => {
		setTimeout(() => {
			throw error;
		});
	});
	else setTimeout(callback);
}
var reconciler = /* @__PURE__ */ createReconciler({
	isPrimaryRenderer: false,
	warnsIfNotActing: false,
	supportsMutation: true,
	supportsPersistence: false,
	supportsHydration: false,
	createInstance,
	removeChild,
	appendChild,
	appendInitialChild: appendChild,
	insertBefore,
	appendChildToContainer(container, child) {
		const scene = container.getState().scene.__r3f;
		if (!child || !scene) return;
		appendChild(scene, child);
	},
	removeChildFromContainer(container, child) {
		const scene = container.getState().scene.__r3f;
		if (!child || !scene) return;
		removeChild(scene, child);
	},
	insertInContainerBefore(container, child, beforeChild) {
		const scene = container.getState().scene.__r3f;
		if (!child || !beforeChild || !scene) return;
		insertBefore(scene, child, beforeChild);
	},
	getRootHostContext: () => NO_CONTEXT,
	getChildHostContext: () => NO_CONTEXT,
	commitUpdate(instance, type, oldProps, newProps, fiber) {
		var _newProps$args, _oldProps$args, _newProps$args2;
		validateInstance(type, newProps);
		let reconstruct = false;
		if (instance.type === "primitive" && oldProps.object !== newProps.object) reconstruct = true;
		else if (((_newProps$args = newProps.args) == null ? void 0 : _newProps$args.length) !== ((_oldProps$args = oldProps.args) == null ? void 0 : _oldProps$args.length)) reconstruct = true;
		else if ((_newProps$args2 = newProps.args) != null && _newProps$args2.some((value, index) => {
			var _oldProps$args2;
			return value !== ((_oldProps$args2 = oldProps.args) == null ? void 0 : _oldProps$args2[index]);
		})) reconstruct = true;
		if (reconstruct) reconstructed.push([
			instance,
			getInstanceProps(newProps),
			fiber
		]);
		else {
			const changedProps = diffProps(instance, newProps);
			const attach = instance.props.attach;
			instance.props = getInstanceProps(newProps);
			if (attach !== void 0) instance.props.attach = attach;
			else delete instance.props.attach;
			if (Object.keys(changedProps).length) applyProps(instance.object, changedProps);
		}
	},
	finalizeInitialChildren: () => false,
	commitMount() {},
	getPublicInstance: (instance) => instance == null ? void 0 : instance.object,
	prepareForCommit: () => null,
	preparePortalMount: (container) => prepare(container.getState().scene, container, "", {}),
	resetAfterCommit: flushReconstructedInstances,
	shouldSetTextContent: () => false,
	clearContainer: () => false,
	hideInstance,
	unhideInstance,
	createTextInstance: handleTextInstance,
	hideTextInstance: handleTextInstance,
	unhideTextInstance: handleTextInstance,
	supportsMicrotasks: true,
	scheduleMicrotask,
	scheduleTimeout: typeof setTimeout === "function" ? setTimeout : void 0,
	cancelTimeout: typeof clearTimeout === "function" ? clearTimeout : void 0,
	noTimeout: -1,
	getInstanceFromNode: () => null,
	beforeActiveInstanceBlur() {},
	afterActiveInstanceBlur() {},
	detachDeletedInstance() {},
	prepareScopeUpdate() {},
	getInstanceFromScope: () => null,
	shouldAttemptEagerTransition: () => false,
	trackSchedulerEvent: () => {},
	resolveEventType: () => null,
	resolveEventTimeStamp: () => -1.1,
	requestPostPaintCallback() {},
	maySuspendCommit: () => false,
	preloadInstance: () => true,
	suspendInstance() {},
	waitForCommitToBeReady: () => null,
	NotPendingTransition: null,
	HostTransitionContext: /* @__PURE__ */ import_react.createContext(null),
	setCurrentUpdatePriority(newPriority) {
		currentUpdatePriority = newPriority;
	},
	getCurrentUpdatePriority() {
		return currentUpdatePriority;
	},
	resolveUpdatePriority() {
		var _window$event;
		if (currentUpdatePriority !== NoEventPriority) return currentUpdatePriority;
		const eventType = typeof window !== "undefined" ? (_window$event = window.event) == null ? void 0 : _window$event.type : void 0;
		if (eventType === void 0) return r;
		return getEventPriority(eventType);
	},
	resetFormInstance() {},
	rendererPackageName: "@react-three/fiber",
	rendererVersion: packageData.version,
	applyViewTransitionName(_instance, _name, _className) {},
	restoreViewTransitionName(_instance, _props) {},
	cancelViewTransitionName(_instance, _name, _props) {},
	cancelRootViewTransitionName(_rootContainer) {},
	restoreRootViewTransitionName(_rootContainer) {},
	InstanceMeasurement: null,
	measureInstance: (_instance) => null,
	wasInstanceInViewport: (_measurement) => true,
	hasInstanceChanged: (_oldMeasurement, _newMeasurement) => false,
	hasInstanceAffectedParent: (_oldMeasurement, _newMeasurement) => false,
	suspendOnActiveViewTransition(_state, _container) {},
	startViewTransition(_suspendedState, _rootContainer, _transitionTypes, mutationCallback, layoutCallback, _afterMutationCallback, spawnedWorkCallback, _passiveCallback, _errorCallback, _blockedCallback, finishedAnimation) {
		mutationCallback();
		layoutCallback();
		finishedAnimation?.();
		spawnedWorkCallback();
		return null;
	},
	startGestureTransition(_suspendedState, _rootContainer, _timeline, _rangeStart, _rangeEnd, _transitionTypes, mutationCallback, animateCallback, _errorCallback, finishedAnimation) {
		mutationCallback();
		animateCallback();
		finishedAnimation?.();
		return null;
	},
	stopViewTransition(_transition) {},
	addViewTransitionFinishedListener(_transition, callback) {
		callback();
	},
	createViewTransitionInstance: (_name) => null,
	getCurrentGestureOffset(_provider) {
		throw new Error("startGestureTransition is not yet supported in react-three-fiber.");
	},
	cloneMutableInstance(instance, _keepChildren) {
		return instance;
	},
	cloneMutableTextInstance(textInstance) {
		return textInstance;
	},
	cloneRootViewTransitionContainer(_rootContainer) {
		throw new Error("Not implemented.");
	},
	removeRootViewTransitionClone(_rootContainer, _clone) {
		throw new Error("Not implemented.");
	},
	createFragmentInstance: (_fiber) => null,
	updateFragmentInstanceFiber(_fiber, _instance) {},
	commitNewChildToFragmentInstance(_child, _fragmentInstance) {},
	deleteChildFromFragmentInstance(_child, _fragmentInstance) {},
	measureClonedInstance: (_instance) => null,
	maySuspendCommitOnUpdate: (_type, _oldProps, _newProps) => false,
	maySuspendCommitInSyncRender: (_type, _props) => false,
	startSuspendingCommit: () => null,
	getSuspendedCommitReason: (_state, _rootContainer) => null
});
var _roots = /* @__PURE__ */ new Map();
/**
* open -> closing -> disposed
*          | use
*          v
*         open
*
* Only closing can be cancelled. Each unmount carries a token, so only the latest one can dispose.
*/
function transitionRoot(root, event) {
	const state = root.state;
	switch (event.type) {
		case "use":
			if (state.status === "disposed") return false;
			root.state = { status: "open" };
			return true;
		case "unmount":
			if (state.status === "disposed") return false;
			root.state = {
				status: "closing",
				token: event.token
			};
			return true;
		case "dispose":
			if (state.status !== "closing" || state.token !== event.token) return false;
			root.state = { status: "disposed" };
			return true;
	}
}
function createRoot(canvas) {
	const prevRoot = _roots.get(canvas);
	const prevFiber = prevRoot == null ? void 0 : prevRoot.fiber;
	const prevStore = prevRoot == null ? void 0 : prevRoot.store;
	if (prevRoot) console.warn("R3F.createRoot should only be called once!");
	const logRecoverableError = typeof reportError === "function" ? reportError : console.error;
	const store = prevStore || createStore(invalidate, advance);
	const fiber = prevFiber || reconciler.createContainer(store, t, null, false, null, "", logRecoverableError, logRecoverableError, logRecoverableError, null);
	const root = prevRoot || {
		fiber,
		store,
		state: { status: "open" },
		ready: fulfilled(void 0),
		configuration: {},
		ownsRenderer: false
	};
	if (!prevRoot) _roots.set(canvas, root);
	let mounted = false;
	return {
		get ready() {
			return root.ready;
		},
		configure(props = {}) {
			if (!transitionRoot(root, { type: "use" })) return rejected(/* @__PURE__ */ new Error("R3F: Cannot configure a root after disposal has started."));
			const previous = root.ready;
			const { promise, resolve, reject } = deferred();
			root.ready = promise;
			const apply = (gl) => {
				const state = store.getState();
				if (!state.gl) {
					root.ownsRenderer = !isRenderer(props.gl);
					state.set({ gl });
				}
				applyRootConfiguration(root, canvas, props);
				if (!root.unwatchDpr && (props.dpr === void 0 || Array.isArray(props.dpr))) root.unwatchDpr = followDpr(root);
				resolve(this);
			};
			const run = () => {
				try {
					var _store$getState$gl;
					const gl = (_store$getState$gl = store.getState().gl) != null ? _store$getState$gl : createRenderer(canvas, props.gl);
					if (isPromiseLike(gl)) Promise.resolve(gl).then(apply).catch(reject);
					else apply(gl);
				} catch (error) {
					reject(error);
				}
			};
			if (previous.status === "pending") previous.then(run, reject);
			else run();
			return promise;
		},
		render(children) {
			if (!transitionRoot(root, { type: "use" })) return store;
			if (!store.getState().gl && root.ready.status === "fulfilled") this.configure();
			if (root.ready.status === "rejected") throw root.ready.reason;
			const commit = () => {
				var _root$configuration$p;
				if (root.state.status !== "open" || root.ready.status === "rejected") return;
				if (root.ready.status === "pending") {
					root.ready.then(commit, logRecoverableError);
					return;
				}
				const onCreated = (_root$configuration$p = root.configuration.previous) == null ? void 0 : _root$configuration$p.onCreated;
				const element = /*#__PURE__*/ import_jsx_runtime.jsx(Provider, {
					store,
					children,
					onCreated,
					rootElement: canvas
				});
				if (mounted) {
					reconciler.updateContainer(element, fiber, null, noop);
					return;
				}
				mounted = true;
				reconciler.updateContainerSync(element, fiber, null, noop);
				reconciler.flushSyncWork();
			};
			commit();
			return store;
		},
		unmount() {
			if (_roots.get(canvas) === root) unmountComponentAtNode(canvas);
		}
	};
}
function Provider({ store, children, onCreated, rootElement }) {
	useIsomorphicLayoutEffect(() => {
		const state = store.getState();
		state.set((state) => ({ internal: {
			...state.internal,
			active: true
		} }));
		if (onCreated) onCreated(state);
		if (!store.getState().events.connected) state.events.connect == null || state.events.connect(rootElement);
	}, []);
	return /*#__PURE__*/ import_jsx_runtime.jsx(context.Provider, {
		value: store,
		children
	});
}
function attempt(step) {
	try {
		return step();
	} catch (error) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", error);
	}
}
function unmountComponentAtNode(canvas, callback) {
	const root = _roots.get(canvas);
	const token = Symbol("unmount");
	if (!root || !transitionRoot(root, {
		type: "unmount",
		token
	})) return;
	const teardown = () => {
		var _state$gl;
		if (root.ready.status === "pending") {
			root.ready.then(teardown, teardown);
			return;
		}
		if (!transitionRoot(root, {
			type: "dispose",
			token
		})) return;
		_roots.delete(canvas);
		const state = root.store.getState();
		state.internal.active = false;
		attempt(() => root.unwatchDpr == null ? void 0 : root.unwatchDpr());
		attempt(() => state.events.disconnect == null ? void 0 : state.events.disconnect());
		if ((_state$gl = state.gl) != null && _state$gl.xr) attempt(() => state.xr.disconnect());
		if (state.scene) attempt(() => dispose(state.scene));
		const disposal = attempt(() => releaseRenderer(state.gl, root.ownsRenderer));
		if (isPromiseLike(disposal)) disposal.then(() => callback == null ? void 0 : callback(canvas));
		else callback?.(canvas);
	};
	reconciler.updateContainer(null, root.fiber, null, () => {
		if (root.state.status !== "closing" || root.state.token !== token) return;
		reconciler.updateContainer(null, root.fiber, null, teardown);
	});
}
var globalEffects = /* @__PURE__ */ new Set();
var globalAfterEffects = /* @__PURE__ */ new Set();
var globalTailEffects = /* @__PURE__ */ new Set();
function run(effects, timestamp) {
	if (!effects.size) return;
	for (const { callback } of effects.values()) callback(timestamp);
}
function flushGlobalEffects(type, timestamp) {
	switch (type) {
		case "before": return run(globalEffects, timestamp);
		case "after": return run(globalAfterEffects, timestamp);
		case "tail": return run(globalTailEffects, timestamp);
	}
}
var subscribers;
var subscription;
function update(timestamp, state, frame) {
	let delta = state.clock.getDelta();
	if (state.frameloop === "never" && typeof timestamp === "number") {
		delta = timestamp - state.clock.elapsedTime;
		state.clock.oldTime = state.clock.elapsedTime;
		state.clock.elapsedTime = timestamp;
	}
	subscribers = state.internal.subscribers;
	for (let i = 0; i < subscribers.length; i++) {
		subscription = subscribers[i];
		subscription.ref.current(subscription.store.getState(), delta, frame);
	}
	if (!state.internal.priority && state.gl.render) state.gl.render(state.scene, state.camera);
	state.internal.frames = Math.max(0, state.internal.frames - 1);
	return state.frameloop === "always" ? 1 : state.internal.frames;
}
var running = false;
var useFrameInProgress = false;
var repeat;
var frame;
var state;
function loop(timestamp) {
	frame = requestAnimationFrame(loop);
	running = true;
	repeat = 0;
	flushGlobalEffects("before", timestamp);
	useFrameInProgress = true;
	for (const root of _roots.values()) {
		var _state$gl$xr;
		state = root.store.getState();
		if (state.internal.active && (state.frameloop === "always" || state.internal.frames > 0) && !((_state$gl$xr = state.gl.xr) != null && _state$gl$xr.isPresenting)) repeat += update(timestamp, state);
	}
	useFrameInProgress = false;
	flushGlobalEffects("after", timestamp);
	if (repeat === 0) {
		flushGlobalEffects("tail", timestamp);
		running = false;
		return cancelAnimationFrame(frame);
	}
}
/**
* Invalidates the view, requesting a frame to be rendered. Will globally invalidate unless passed a root's state.
* @see https://docs.pmnd.rs/react-three-fiber/api/additional-exports#invalidate
*/
function invalidate(state, frames = 1) {
	var _state$gl$xr2;
	if (!state) return _roots.forEach((root) => invalidate(root.store.getState(), frames));
	if ((_state$gl$xr2 = state.gl.xr) != null && _state$gl$xr2.isPresenting || !state.internal.active || state.frameloop === "never") return;
	if (frames > 1) state.internal.frames = Math.min(60, state.internal.frames + frames);
	else if (useFrameInProgress) state.internal.frames = 2;
	else state.internal.frames = 1;
	if (!running) {
		running = true;
		requestAnimationFrame(loop);
	}
}
/**
* Advances the frameloop and runs render effects, useful for when manually rendering via `frameloop="never"`.
* @see https://docs.pmnd.rs/react-three-fiber/api/additional-exports#advance
*/
function advance(timestamp, runGlobalEffects = true, state, frame) {
	if (runGlobalEffects) flushGlobalEffects("before", timestamp);
	if (!state) for (const root of _roots.values()) update(timestamp, root.store.getState());
	else update(timestamp, state, frame);
	if (runGlobalEffects) flushGlobalEffects("after", timestamp);
}
function createPortal(children, container, state) {
	return /*#__PURE__*/ import_jsx_runtime.jsx(Portal, {
		children,
		container,
		state
	});
}
function initializePortal(options, initialState) {
	const { parentStore, container } = options;
	const portalStore = createWithEqualityFn((set, get) => ({
		...initialState,
		set,
		get,
		setEvents: (events) => set((state) => ({
			...state,
			events: {
				...state.events,
				...events
			}
		}))
	}));
	const parentStateRef = { current: parentStore.getState() };
	portalStore.setState((portalState) => inject(parentStateRef.current, portalState, options));
	return {
		parentStore,
		container,
		portalStore,
		parentStateRef
	};
}
function Portal({ state = {}, children, container }) {
	const parentStore = useStore();
	const { events, size, ...rest } = state;
	const [raycaster] = import_react.useState(() => new Raycaster());
	const [pointer] = import_react.useState(() => new Vector2());
	const options = {
		parentStore,
		container,
		raycaster,
		pointer,
		events,
		size
	};
	const injectRef = useMutableCallback((parentState, portalState) => inject(parentState, portalState, options));
	const [portal, setPortal] = import_react.useState(() => initializePortal(options, rest));
	if (portal.parentStore !== parentStore || portal.container !== container) setPortal(initializePortal(options, rest));
	const { portalStore, parentStateRef } = portal;
	useIsomorphicLayoutEffect(() => {
		const update = (parentState) => {
			parentStateRef.current = parentState;
			portalStore.setState((portalState) => injectRef.current(parentState, portalState));
		};
		const unsubscribe = parentStore.subscribe(update);
		const parentState = parentStore.getState();
		if (parentState !== parentStateRef.current) update(parentState);
		return unsubscribe;
	}, [
		parentStore,
		portalStore,
		parentStateRef
	]);
	return /*#__PURE__*/ import_jsx_runtime.jsx(import_jsx_runtime.Fragment, { children: reconciler.createPortal(/*#__PURE__*/ import_jsx_runtime.jsx(context.Provider, {
		value: portalStore,
		children
	}), portalStore, null) });
}
function inject(parentState, portalState, options) {
	const { parentStore, container, raycaster, pointer, events, size } = options;
	let viewport = void 0;
	if (portalState.camera && size) {
		const camera = portalState.camera;
		viewport = parentState.viewport.getCurrentViewport(camera, new Vector3(), size);
		if (camera !== parentState.camera) updateCamera(camera, size);
	}
	return {
		...parentState,
		...portalState,
		scene: container,
		raycaster,
		pointer,
		mouse: pointer,
		previousRoot: parentStore,
		events: {
			...parentState.events,
			...portalState.events,
			...events
		},
		size: {
			...parentState.size,
			...size
		},
		viewport: {
			...parentState.viewport,
			...viewport
		}
	};
}
var DOM_EVENTS = {
	onClick: ["click", false],
	onContextMenu: ["contextmenu", false],
	onDoubleClick: ["dblclick", false],
	onWheel: ["wheel", true],
	onPointerDown: ["pointerdown", true],
	onPointerUp: ["pointerup", true],
	onPointerLeave: ["pointerleave", true],
	onPointerMove: ["pointermove", true],
	onPointerCancel: ["pointercancel", true],
	onLostPointerCapture: ["lostpointercapture", true]
};
/** Default R3F event manager for web */
function createPointerEvents(store) {
	const { handlePointer } = createEvents(store);
	return {
		priority: 1,
		enabled: true,
		compute(event, state, previous) {
			state.pointer.set(event.offsetX / state.size.width * 2 - 1, -(event.offsetY / state.size.height) * 2 + 1);
			state.raycaster.setFromCamera(state.pointer, state.camera);
		},
		connected: void 0,
		handlers: Object.keys(DOM_EVENTS).reduce((acc, key) => ({
			...acc,
			[key]: handlePointer(key)
		}), {}),
		update: () => {
			var _internal$lastEvent;
			const { events, internal } = store.getState();
			if ((_internal$lastEvent = internal.lastEvent) != null && _internal$lastEvent.current && events.handlers) events.handlers.onPointerMove(internal.lastEvent.current);
		},
		connect: (target) => {
			const { set, events } = store.getState();
			events.disconnect == null || events.disconnect();
			set((state) => ({ events: {
				...state.events,
				connected: target
			} }));
			if (events.handlers) for (const name in events.handlers) {
				const event = events.handlers[name];
				const [eventName, passive] = DOM_EVENTS[name];
				target.addEventListener(eventName, event, { passive });
			}
		},
		disconnect: () => {
			const { set, events } = store.getState();
			if (events.connected) {
				if (events.handlers) for (const name in events.handlers) {
					const event = events.handlers[name];
					const [eventName] = DOM_EVENTS[name];
					events.connected.removeEventListener(eventName, event);
				}
				set((state) => ({ events: {
					...state.events,
					connected: void 0
				} }));
			}
		}
	};
}
// node_modules/react-use-measure/dist/index.js
function g(n, t) {
	let o;
	return (...i) => {
		window.clearTimeout(o), o = window.setTimeout(() => n(...i), t);
	};
}
function j({ debounce: n, scroll: t, polyfill: o, offsetSize: i } = {
	debounce: 0,
	scroll: !1,
	offsetSize: !1
}) {
	const a = o || (typeof window == "undefined" ? class {} : window.ResizeObserver);
	if (!a) throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
	const [c, h] = import_react$1.useState({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		bottom: 0,
		right: 0,
		x: 0,
		y: 0
	}), e = import_react$1.useRef({
		element: null,
		scrollContainers: null,
		resizeObserver: null,
		lastBounds: c,
		orientationHandler: null
	}), d = n ? typeof n == "number" ? n : n.scroll : null, f = n ? typeof n == "number" ? n : n.resize : null, w = import_react$1.useRef(!1);
	import_react$1.useEffect(() => (w.current = !0, () => void (w.current = !1)));
	const [z, m, s] = import_react$1.useMemo(() => {
		const r = () => {
			if (!e.current.element) return;
			const { left: y, top: C, width: H, height: O, bottom: S, right: x, x: B, y: R } = e.current.element.getBoundingClientRect(), l = {
				left: y,
				top: C,
				width: H,
				height: O,
				bottom: S,
				right: x,
				x: B,
				y: R
			};
			e.current.element instanceof HTMLElement && i && (l.height = e.current.element.offsetHeight, l.width = e.current.element.offsetWidth), Object.freeze(l), w.current && !D(e.current.lastBounds, l) && h(e.current.lastBounds = l);
		};
		return [
			r,
			f ? g(r, f) : r,
			d ? g(r, d) : r
		];
	}, [
		h,
		i,
		d,
		f
	]);
	function v() {
		e.current.scrollContainers && (e.current.scrollContainers.forEach((r) => r.removeEventListener("scroll", s, !0)), e.current.scrollContainers = null), e.current.resizeObserver && (e.current.resizeObserver.disconnect(), e.current.resizeObserver = null), e.current.orientationHandler && ("orientation" in screen && "removeEventListener" in screen.orientation ? screen.orientation.removeEventListener("change", e.current.orientationHandler) : "onorientationchange" in window && window.removeEventListener("orientationchange", e.current.orientationHandler));
	}
	function b() {
		e.current.element && (e.current.resizeObserver = new a(s), e.current.resizeObserver.observe(e.current.element), t && e.current.scrollContainers && e.current.scrollContainers.forEach((r) => r.addEventListener("scroll", s, {
			capture: !0,
			passive: !0
		})), e.current.orientationHandler = () => {
			s();
		}, "orientation" in screen && "addEventListener" in screen.orientation ? screen.orientation.addEventListener("change", e.current.orientationHandler) : "onorientationchange" in window && window.addEventListener("orientationchange", e.current.orientationHandler));
	}
	const L = (r) => {
		!r || r === e.current.element || (v(), e.current.element = r, e.current.scrollContainers = E(r), b());
	};
	return X(s, !!t), W(m), import_react$1.useEffect(() => {
		v(), b();
	}, [
		t,
		s,
		m
	]), import_react$1.useEffect(() => v, []), [
		L,
		c,
		z
	];
}
function W(n) {
	import_react$1.useEffect(() => {
		const t = n;
		return window.addEventListener("resize", t), () => void window.removeEventListener("resize", t);
	}, [n]);
}
function X(n, t) {
	import_react$1.useEffect(() => {
		if (t) {
			const o = n;
			return window.addEventListener("scroll", o, {
				capture: !0,
				passive: !0
			}), () => void window.removeEventListener("scroll", o, !0);
		}
	}, [n, t]);
}
function E(n) {
	const t = [];
	if (!n || n === document.body) return t;
	const { overflow: o, overflowX: i, overflowY: a } = window.getComputedStyle(n);
	return [
		o,
		i,
		a
	].some((c) => c === "auto" || c === "scroll") && t.push(n), [...t, ...E(n.parentElement)];
}
var k = [
	"x",
	"y",
	"top",
	"bottom",
	"left",
	"right",
	"width",
	"height"
];
var D = (n, t) => k.every((o) => n[o] === t[o]);
// node_modules/@react-three/fiber/dist/react-three-fiber.esm.js
function CanvasImpl({ ref, children, fallback, resize, style, gl, events = createPointerEvents, eventSource, eventPrefix, shadows, linear, flat, legacy, orthographic, frameloop, dpr, performance, raycaster, camera, scene, onPointerMissed, onCreated, ...props }) {
	import_react.useMemo(() => extend(three_module_exports), []);
	const Bridge = useBridge();
	const [containerRef, containerRect] = j({
		scroll: true,
		debounce: {
			scroll: 50,
			resize: 0
		},
		...resize
	});
	const canvasRef = import_react.useRef(null);
	const divRef = import_react.useRef(null);
	import_react.useImperativeHandle(ref, () => canvasRef.current);
	const handlePointerMissed = useMutableCallback(onPointerMissed);
	const pointerMissed = import_react.useCallback((event) => handlePointerMissed.current == null ? void 0 : handlePointerMissed.current(event), [handlePointerMissed]);
	const [block, setBlock] = import_react.useState(false);
	const [error, setError] = import_react.useState(false);
	if (block) throw block;
	if (error) throw error;
	const root = import_react.useRef(null);
	const [gate, waitFor] = useGate();
	const rootState = import_react.useRef(null);
	const eventTarget = () => eventSource ? isRef$1(eventSource) ? eventSource.current : eventSource : divRef.current;
	import_react.useInsertionEffect(() => {
		return () => {
			const current = root.current;
			root.current = null;
			current?.unmount();
		};
	}, []);
	useIsomorphicLayoutEffect(() => {
		const canvas = canvasRef.current;
		if (containerRect.width > 0 && containerRect.height > 0 && canvas) {
			if (!root.current) root.current = createRoot(canvas);
			root.current.configure({
				gl,
				scene,
				events,
				shadows,
				linear,
				flat,
				legacy,
				orthographic,
				frameloop,
				dpr,
				performance,
				raycaster,
				camera,
				size: containerRect,
				onPointerMissed: pointerMissed,
				onCreated: (state) => {
					var _eventTarget;
					rootState.current = state;
					state.events.connect == null || state.events.connect((_eventTarget = eventTarget()) != null ? _eventTarget : divRef.current);
					if (eventPrefix) state.setEvents({ compute: (event, state) => {
						const x = event[eventPrefix + "X"];
						const y = event[eventPrefix + "Y"];
						state.pointer.set(x / state.size.width * 2 - 1, -(y / state.size.height) * 2 + 1);
						state.raycaster.setFromCamera(state.pointer, state.camera);
					} });
					onCreated?.(state);
				}
			}).catch(setError);
			if (root.current.ready.status === "fulfilled") root.current.render(/*#__PURE__*/ import_jsx_runtime.jsx(Bridge, { children: /*#__PURE__*/ import_jsx_runtime.jsx(ErrorBoundary, {
				set: setError,
				children: /*#__PURE__*/ import_jsx_runtime.jsx(import_react.Suspense, {
					fallback: /*#__PURE__*/ import_jsx_runtime.jsx(Block, { set: setBlock }),
					children: children != null ? children : null
				})
			}) }));
			else if (root.current.ready.status === "pending") waitFor(root.current.ready);
		}
	});
	import_react.useEffect(() => {
		var _rootState$current;
		const state = (_rootState$current = rootState.current) == null ? void 0 : _rootState$current.get();
		const target = eventTarget();
		if (state && target && state.events.connected !== target) state.events.connect == null || state.events.connect(target);
	});
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		return () => {
			var _root$current;
			if (!canvas.isConnected) (_root$current = root.current) == null || _root$current.unmount();
		};
	}, []);
	return /*#__PURE__*/ import_jsx_runtime.jsxs("div", {
		ref: divRef,
		style: {
			position: "relative",
			width: "100%",
			height: "100%",
			overflow: "hidden",
			pointerEvents: eventSource ? "none" : "auto",
			...style
		},
		...props,
		children: [/*#__PURE__*/ import_jsx_runtime.jsx("div", {
			ref: containerRef,
			style: {
				width: "100%",
				height: "100%"
			},
			children: /*#__PURE__*/ import_jsx_runtime.jsx("canvas", {
				ref: canvasRef,
				style: { display: "block" },
				children: fallback
			})
		}), gate]
	});
}
/**
* A DOM canvas which accepts threejs elements as children.
* @see https://docs.pmnd.rs/react-three-fiber/api/canvas
*/
function Canvas(props) {
	return /*#__PURE__*/ import_jsx_runtime.jsx(h, { children: /*#__PURE__*/ import_jsx_runtime.jsx(CanvasImpl, { ...props }) });
}
// node_modules/@babel/runtime/helpers/esm/extends.js
function _extends() {
	return _extends = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends.apply(null, arguments);
}
// node_modules/maath/dist/objectSpread2-284232a6.esm.js
function _defineProperty(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
new Vector2();
new Vector2();
// node_modules/maath/dist/classCallCheck-9098b006.esm.js
function _classCallCheck(instance, Constructor) {
	if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
// node_modules/maath/dist/index-0332b2ed.esm.js
var Grad = function Grad(x, y, z) {
	var _this = this;
	_classCallCheck(this, Grad);
	_defineProperty(this, "dot2", function(x, y) {
		return _this.x * x + _this.y * y;
	});
	_defineProperty(this, "dot3", function(x, y, z) {
		return _this.x * x + _this.y * y + _this.z * z;
	});
	this.x = x;
	this.y = y;
	this.z = z;
};
var grad3 = [
	new Grad(1, 1, 0),
	new Grad(-1, 1, 0),
	new Grad(1, -1, 0),
	new Grad(-1, -1, 0),
	new Grad(1, 0, 1),
	new Grad(-1, 0, 1),
	new Grad(1, 0, -1),
	new Grad(-1, 0, -1),
	new Grad(0, 1, 1),
	new Grad(0, -1, 1),
	new Grad(0, 1, -1),
	new Grad(0, -1, -1)
];
var p = [
	151,
	160,
	137,
	91,
	90,
	15,
	131,
	13,
	201,
	95,
	96,
	53,
	194,
	233,
	7,
	225,
	140,
	36,
	103,
	30,
	69,
	142,
	8,
	99,
	37,
	240,
	21,
	10,
	23,
	190,
	6,
	148,
	247,
	120,
	234,
	75,
	0,
	26,
	197,
	62,
	94,
	252,
	219,
	203,
	117,
	35,
	11,
	32,
	57,
	177,
	33,
	88,
	237,
	149,
	56,
	87,
	174,
	20,
	125,
	136,
	171,
	168,
	68,
	175,
	74,
	165,
	71,
	134,
	139,
	48,
	27,
	166,
	77,
	146,
	158,
	231,
	83,
	111,
	229,
	122,
	60,
	211,
	133,
	230,
	220,
	105,
	92,
	41,
	55,
	46,
	245,
	40,
	244,
	102,
	143,
	54,
	65,
	25,
	63,
	161,
	1,
	216,
	80,
	73,
	209,
	76,
	132,
	187,
	208,
	89,
	18,
	169,
	200,
	196,
	135,
	130,
	116,
	188,
	159,
	86,
	164,
	100,
	109,
	198,
	173,
	186,
	3,
	64,
	52,
	217,
	226,
	250,
	124,
	123,
	5,
	202,
	38,
	147,
	118,
	126,
	255,
	82,
	85,
	212,
	207,
	206,
	59,
	227,
	47,
	16,
	58,
	17,
	182,
	189,
	28,
	42,
	223,
	183,
	170,
	213,
	119,
	248,
	152,
	2,
	44,
	154,
	163,
	70,
	221,
	153,
	101,
	155,
	167,
	43,
	172,
	9,
	129,
	22,
	39,
	253,
	19,
	98,
	108,
	110,
	79,
	113,
	224,
	232,
	178,
	185,
	112,
	104,
	218,
	246,
	97,
	228,
	251,
	34,
	242,
	193,
	238,
	210,
	144,
	12,
	191,
	179,
	162,
	241,
	81,
	51,
	145,
	235,
	249,
	14,
	239,
	107,
	49,
	192,
	214,
	31,
	181,
	199,
	106,
	157,
	184,
	84,
	204,
	176,
	115,
	121,
	50,
	45,
	127,
	4,
	150,
	254,
	138,
	236,
	205,
	93,
	222,
	114,
	67,
	29,
	24,
	72,
	243,
	141,
	128,
	195,
	78,
	66,
	215,
	61,
	156,
	180
];
var perm = new Array(512);
var gradP = new Array(512);
(function seed(_seed) {
	if (_seed > 0 && _seed < 1) _seed *= 65536;
	_seed = Math.floor(_seed);
	if (_seed < 256) _seed |= _seed << 8;
	for (var i = 0; i < 256; i++) {
		var v;
		if (i & 1) v = p[i] ^ _seed & 255;
		else v = p[i] ^ _seed >> 8 & 255;
		perm[i] = perm[i + 256] = v;
		gradP[i] = gradP[i + 256] = grad3[v % 12];
	}
})(0);
.5 * (Math.sqrt(3) - 1);
(3 - Math.sqrt(3)) / 6;
function normalizeSeed(seed) {
	if (typeof seed === "number") seed = Math.abs(seed);
	else if (typeof seed === "string") {
		var string = seed;
		seed = 0;
		for (var i = 0; i < string.length; i++) seed = (seed + (i + 1) * (string.charCodeAt(i) % 96)) % 0x7fffffff;
	}
	if (seed === 0) seed = 311;
	return seed;
}
function lcgRandom(seed) {
	var state = normalizeSeed(seed);
	return function() {
		var result = state * 48271 % 0x7fffffff;
		state = result;
		return result / 0x7fffffff;
	};
}
new function Generator(_seed) {
	var _this = this;
	_classCallCheck(this, Generator);
	_defineProperty(this, "seed", 0);
	_defineProperty(this, "init", function(seed) {
		_this.seed = seed;
		_this.value = lcgRandom(seed);
	});
	_defineProperty(this, "value", lcgRandom(this.seed));
	this.init(_seed);
}(Math.random());
// node_modules/@react-three/drei/core/OrbitControls.js
var OrbitControls = /* @__PURE__ */ import_react.forwardRef(({ makeDefault, camera, regress, domElement, enableDamping = true, keyEvents = false, onChange, onStart, onEnd, ...restProps }, ref) => {
	const invalidate = useThree((state) => state.invalidate);
	const defaultCamera = useThree((state) => state.camera);
	const gl = useThree((state) => state.gl);
	const events = useThree((state) => state.events);
	const setEvents = useThree((state) => state.setEvents);
	const set = useThree((state) => state.set);
	const get = useThree((state) => state.get);
	const performance = useThree((state) => state.performance);
	const explCamera = camera || defaultCamera;
	const explDomElement = domElement || events.connected || gl.domElement;
	const controls = import_react.useMemo(() => new OrbitControls$1(explCamera), [explCamera]);
	useFrame(() => {
		if (controls.enabled) controls.update();
	}, -1);
	import_react.useEffect(() => {
		if (keyEvents) controls.connect(keyEvents === true ? explDomElement : keyEvents);
		controls.connect(explDomElement);
		return () => void controls.dispose();
	}, [
		keyEvents,
		explDomElement,
		regress,
		controls,
		invalidate
	]);
	import_react.useEffect(() => {
		const callback = (e) => {
			invalidate();
			if (regress) performance.regress();
			if (onChange) onChange(e);
		};
		const onStartCb = (e) => {
			if (onStart) onStart(e);
		};
		const onEndCb = (e) => {
			if (onEnd) onEnd(e);
		};
		controls.addEventListener("change", callback);
		controls.addEventListener("start", onStartCb);
		controls.addEventListener("end", onEndCb);
		return () => {
			controls.removeEventListener("start", onStartCb);
			controls.removeEventListener("end", onEndCb);
			controls.removeEventListener("change", callback);
		};
	}, [
		onChange,
		onStart,
		onEnd,
		controls,
		invalidate,
		setEvents
	]);
	import_react.useEffect(() => {
		if (makeDefault) {
			const old = get().controls;
			set({ controls });
			return () => set({ controls: old });
		}
	}, [makeDefault, controls]);
	return /*#__PURE__*/ import_react.createElement("primitive", _extends({
		ref,
		object: controls,
		enableDamping
	}, restProps));
});
// node_modules/@monogrid/gainmap-js/dist/QuadRenderer-CqKvlIpX.js
/**
* @monogrid/gainmap-js v3.7.5
* With ❤️, by MONOGRID <gainmap@monogrid.com>
*/
var getBufferForType = (type, width, height) => {
	let out;
	switch (type) {
		case UnsignedByteType:
			out = new Uint8ClampedArray(width * height * 4);
			break;
		case HalfFloatType:
			out = new Uint16Array(width * height * 4);
			break;
		case UnsignedIntType:
			out = new Uint32Array(width * height * 4);
			break;
		case ByteType:
			out = new Int8Array(width * height * 4);
			break;
		case ShortType:
			out = new Int16Array(width * height * 4);
			break;
		case IntType:
			out = new Int32Array(width * height * 4);
			break;
		case FloatType:
			out = new Float32Array(width * height * 4);
			break;
		default: throw new Error("Unsupported data type");
	}
	return out;
};
var _canReadPixelsResult;
/**
* Test if this browser implementation can correctly read pixels from the specified
* Render target type.
*
* Runs only once
*
* @param type
* @param renderer
* @param camera
* @param renderTargetOptions
* @returns
*/
var canReadPixels = (type, renderer, camera, renderTargetOptions) => {
	if (_canReadPixelsResult !== void 0) return _canReadPixelsResult;
	const testRT = new WebGLRenderTarget(1, 1, renderTargetOptions);
	renderer.setRenderTarget(testRT);
	const mesh = new Mesh(new PlaneGeometry(), new MeshBasicMaterial({ color: 0xffffff }));
	renderer.render(mesh, camera);
	renderer.setRenderTarget(null);
	const out = getBufferForType(type, testRT.width, testRT.height);
	renderer.readRenderTargetPixels(testRT, 0, 0, testRT.width, testRT.height, out);
	testRT.dispose();
	mesh.geometry.dispose();
	mesh.material.dispose();
	_canReadPixelsResult = out[0] !== 0;
	return _canReadPixelsResult;
};
/**
* Utility class used for rendering a texture with a material
*
* @category Core
* @group Core
*/
var QuadRenderer = class QuadRenderer {
	_renderer;
	_rendererIsDisposable = false;
	_material;
	_scene;
	_camera;
	_quad;
	_renderTarget;
	_width;
	_height;
	_type;
	_colorSpace;
	_supportsReadPixels = true;
	/**
	* Constructs a new QuadRenderer
	*
	* @param options Parameters for this QuadRenderer
	*/
	constructor(options) {
		this._width = options.width;
		this._height = options.height;
		this._type = options.type;
		this._colorSpace = options.colorSpace;
		const rtOptions = {
			format: RGBAFormat,
			depthBuffer: false,
			stencilBuffer: false,
			type: this._type,
			colorSpace: this._colorSpace,
			anisotropy: options.renderTargetOptions?.anisotropy !== void 0 ? options.renderTargetOptions?.anisotropy : 1,
			generateMipmaps: options.renderTargetOptions?.generateMipmaps !== void 0 ? options.renderTargetOptions?.generateMipmaps : false,
			magFilter: options.renderTargetOptions?.magFilter !== void 0 ? options.renderTargetOptions?.magFilter : LinearFilter,
			minFilter: options.renderTargetOptions?.minFilter !== void 0 ? options.renderTargetOptions?.minFilter : LinearFilter,
			samples: options.renderTargetOptions?.samples !== void 0 ? options.renderTargetOptions?.samples : void 0,
			wrapS: options.renderTargetOptions?.wrapS !== void 0 ? options.renderTargetOptions?.wrapS : ClampToEdgeWrapping,
			wrapT: options.renderTargetOptions?.wrapT !== void 0 ? options.renderTargetOptions?.wrapT : ClampToEdgeWrapping
		};
		this._material = options.material;
		if (options.renderer) this._renderer = options.renderer;
		else {
			this._renderer = QuadRenderer.instantiateRenderer();
			this._rendererIsDisposable = true;
		}
		this._scene = new Scene();
		this._camera = new OrthographicCamera();
		this._camera.position.set(0, 0, 10);
		this._camera.left = -.5;
		this._camera.right = .5;
		this._camera.top = .5;
		this._camera.bottom = -.5;
		this._camera.updateProjectionMatrix();
		if (!canReadPixels(this._type, this._renderer, this._camera, rtOptions)) {
			let alternativeType;
			switch (this._type) {
				case HalfFloatType: alternativeType = this._renderer.extensions.has("EXT_color_buffer_float") ? FloatType : void 0;
			}
			if (alternativeType !== void 0) {
				console.warn(`This browser does not support reading pixels from ${this._type} RenderTargets, switching to ${FloatType}`);
				this._type = alternativeType;
			} else {
				this._supportsReadPixels = false;
				console.warn("This browser dos not support toArray or toDataTexture, calls to those methods will result in an error thrown");
			}
		}
		this._quad = new Mesh(new PlaneGeometry(), this._material);
		this._quad.geometry.computeBoundingBox();
		this._scene.add(this._quad);
		this._renderTarget = new WebGLRenderTarget(this.width, this.height, rtOptions);
		this._renderTarget.texture.mapping = options.renderTargetOptions?.mapping !== void 0 ? options.renderTargetOptions?.mapping : 300;
	}
	/**
	* Instantiates a temporary renderer
	*
	* @returns
	*/
	static instantiateRenderer() {
		const renderer = new WebGLRenderer();
		renderer.setSize(128, 128);
		return renderer;
	}
	/**
	* Renders the input texture using the specified material
	*/
	render = () => {
		this._renderer.setRenderTarget(this._renderTarget);
		try {
			this._renderer.render(this._scene, this._camera);
		} catch (e) {
			this._renderer.setRenderTarget(null);
			throw e;
		}
		this._renderer.setRenderTarget(null);
	};
	/**
	* Obtains a Buffer containing the rendered texture.
	*
	* @throws Error if the browser cannot read pixels from this RenderTarget type.
	* @returns a TypedArray containing RGBA values from this renderer
	*/
	toArray() {
		if (!this._supportsReadPixels) throw new Error("Can't read pixels in this browser");
		const out = getBufferForType(this._type, this._width, this._height);
		this._renderer.readRenderTargetPixels(this._renderTarget, 0, 0, this._width, this._height, out);
		return out;
	}
	/**
	* Performs a readPixel operation in the renderTarget
	* and returns a DataTexture containing the read data
	*
	* @param options options
	* @returns
	*/
	toDataTexture(options) {
		const returnValue = new DataTexture(this.toArray(), this.width, this.height, RGBAFormat, this._type, options?.mapping || 300, options?.wrapS || 1001, options?.wrapT || 1001, options?.magFilter || 1006, options?.minFilter || 1006, options?.anisotropy || 1, LinearSRGBColorSpace);
		returnValue.generateMipmaps = options?.generateMipmaps !== void 0 ? options?.generateMipmaps : false;
		return returnValue;
	}
	/**
	* If using a disposable renderer, it will dispose it.
	*/
	disposeOnDemandRenderer() {
		this._renderer.setRenderTarget(null);
		if (this._rendererIsDisposable) {
			this._renderer.dispose();
			this._renderer.forceContextLoss();
		}
	}
	/**
	* Will dispose of **all** assets used by this renderer.
	*
	*
	* @param disposeRenderTarget will dispose of the renderTarget which will not be usable later
	* set this to true if you passed the `renderTarget.texture` to a `PMREMGenerator`
	* or are otherwise done with it.
	*
	* @example
	* ```js
	* const loader = new HDRJPGLoader(renderer)
	* const result = await loader.loadAsync('gainmap.jpeg')
	* const mesh = new Mesh(geometry, new MeshBasicMaterial({ map: result.renderTarget.texture }) )
	* // DO NOT dispose the renderTarget here,
	* // it is used directly in the material
	* result.dispose()
	* ```
	*
	* @example
	* ```js
	* const loader = new HDRJPGLoader(renderer)
	* const pmremGenerator = new PMREMGenerator( renderer );
	* const result = await loader.loadAsync('gainmap.jpeg')
	* const envMap = pmremGenerator.fromEquirectangular(result.renderTarget.texture)
	* const mesh = new Mesh(geometry, new MeshStandardMaterial({ envMap }) )
	* // renderTarget can be disposed here
	* // because it was used to generate a PMREM texture
	* result.dispose(true)
	* ```
	*/
	dispose(disposeRenderTarget) {
		this.disposeOnDemandRenderer();
		if (disposeRenderTarget) this.renderTarget.dispose();
		if (this.material instanceof ShaderMaterial) Object.values(this.material.uniforms).forEach((v) => {
			if (v.value instanceof Texture) v.value.dispose();
		});
		Object.values(this.material).forEach((value) => {
			if (value instanceof Texture) value.dispose();
		});
		this.material.dispose();
		this._quad.geometry.dispose();
	}
	/**
	* Width of the texture
	*/
	get width() {
		return this._width;
	}
	set width(value) {
		this._width = value;
		this._renderTarget.setSize(this._width, this._height);
	}
	/**
	* Height of the texture
	*/
	get height() {
		return this._height;
	}
	set height(value) {
		this._height = value;
		this._renderTarget.setSize(this._width, this._height);
	}
	/**
	* The renderer used
	*/
	get renderer() {
		return this._renderer;
	}
	/**
	* The `WebGLRenderTarget` used.
	*/
	get renderTarget() {
		return this._renderTarget;
	}
	set renderTarget(value) {
		this._renderTarget = value;
		this._width = value.width;
		this._height = value.height;
	}
	/**
	* The `Material` used.
	*/
	get material() {
		return this._material;
	}
	/**
	*
	*/
	get type() {
		return this._type;
	}
	get colorSpace() {
		return this._colorSpace;
	}
};
// node_modules/@monogrid/gainmap-js/dist/iso-gainmap-metadata-Cvp-hCoT.js
/**
* @monogrid/gainmap-js v3.7.5
* With ❤️, by MONOGRID <gainmap@monogrid.com>
*/
/**
* ISO 21496-1 binary gain map metadata (de)serialization
* Based on libultrahdr gainmapmetadata.cpp implementation
*
* Layout (big endian):
* - u16 minimum_version, u16 writer_version
* - u8 flags (bit 7: multichannel, bit 6: use base colour space, bit 2: backward direction, bit 3: common denominator)
* - headroom: base_hdr_headroom, alternate_hdr_headroom (unsigned fractions)
* - per channel: gain_map_min (s), gain_map_max (s), gamma (u), base_offset (s), alternate_offset (s)
*
* Fractions are written as numerator + denominator, or numerator only when the common denominator flag is set.
*/
/**
* Namespace identifying an ISO 21496-1 APP2 segment (null terminated)
*/
var ISO_NAMESPACE = "urn:iso:std:iso:ts:21496:-1\0";
var IS_MULTICHANNEL_MASK = 128;
var USE_COMMON_DENOMINATOR_MASK = 8;
var BACKWARD_DIRECTION_MASK = 4;
/**
* Parses an ISO 21496-1 binary payload (without namespace)
*
* @param data
* @returns the parsed metadata
* @throws {Error} if the payload is unsupported (version, backward direction) or malformed
*/
var decodeISOGainMapMetadata = (data) => {
	const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
	let pos = 0;
	const readU16 = () => {
		const v = view.getUint16(pos);
		pos += 2;
		return v;
	};
	const readU32 = () => {
		const v = view.getUint32(pos);
		pos += 4;
		return v;
	};
	const readS32 = () => {
		const v = view.getInt32(pos);
		pos += 4;
		return v;
	};
	const minimumVersion = readU16();
	if (minimumVersion !== 0) throw new Error(`Unsupported ISO 21496-1 minimum_version ${minimumVersion}`);
	readU16();
	const flags = view.getUint8(pos++);
	if (flags & BACKWARD_DIRECTION_MASK) throw new Error("ISO 21496-1 metadata with HDR base image is not supported");
	const channelCount = flags & IS_MULTICHANNEL_MASK ? 3 : 1;
	const commonDenominator = flags & USE_COMMON_DENOMINATOR_MASK ? readU32() : void 0;
	const readFraction = (signed) => {
		const n = signed ? readS32() : readU32();
		const d = commonDenominator ?? readU32();
		if (d === 0) throw new Error("Invalid ISO 21496-1 fraction with zero denominator");
		return n / d;
	};
	const hdrCapacityMin = readFraction(false);
	const hdrCapacityMax = readFraction(false);
	if (hdrCapacityMin > hdrCapacityMax) throw new Error("ISO 21496-1 metadata with HDR base image is not supported");
	const gainMapMin = [];
	const gainMapMax = [];
	const gamma = [];
	const offsetSdr = [];
	const offsetHdr = [];
	for (let i = 0; i < channelCount; i++) {
		gainMapMin.push(readFraction(true));
		gainMapMax.push(readFraction(true));
		gamma.push(readFraction(false));
		offsetSdr.push(readFraction(true));
		offsetHdr.push(readFraction(true));
	}
	const toRGB = (v) => channelCount === 3 ? v : [
		v[0],
		v[0],
		v[0]
	];
	return {
		gainMapMin: toRGB(gainMapMin),
		gainMapMax: toRGB(gainMapMax),
		gamma: toRGB(gamma),
		offsetSdr: toRGB(offsetSdr),
		offsetHdr: toRGB(offsetHdr),
		hdrCapacityMin,
		hdrCapacityMax
	};
};
var GainMapNotFoundError = class extends Error {};
var XMPMetadataNotFoundError = class extends Error {};
var ISO_SIGNATURE = Array.from(ISO_NAMESPACE, (c) => c.charCodeAt(0));
/**
* Extracts ISO 21496-1 gain map metadata from a JPEG file
*
* Looks for APP2 segments carrying the ISO 21496-1 namespace, skipping
* the version-only segment stored in the primary image.
*
* `0xFF 0xE2` cannot appear inside entropy-coded data, so a byte scan is safe.
*
* @category Decoding Functions
* @group Decoding Functions
* @param input an `Uint8Array` containing an encoded JPEG file
* @returns the parsed metadata or `undefined` if no supported ISO 21496-1 metadata is found
*/
var extractISO = (input) => {
	const view = new DataView(input.buffer, input.byteOffset, input.byteLength);
	const payloadStart = 4 + ISO_SIGNATURE.length;
	for (let i = 0; i + payloadStart < input.length; i++) {
		if (input[i] !== 255 || input[i + 1] !== 226) continue;
		if (!ISO_SIGNATURE.every((c, j) => input[i + 4 + j] === c)) continue;
		const end = Math.min(input.length, i + 2 + view.getUint16(i + 2));
		if (end - (i + payloadStart) <= 4) continue;
		try {
			return decodeISOGainMapMetadata(input.subarray(i + payloadStart, end));
		} catch (e) {
			return;
		}
	}
};
var getXMLValue = (xml, tag, defaultValue) => {
	const attributeMatch = new RegExp(`${tag}="([^"]*)"`, "i").exec(xml);
	if (attributeMatch) return attributeMatch[1];
	const tagMatch = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i").exec(xml);
	if (tagMatch) {
		const liValues = tagMatch[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);
		if (liValues && liValues.length === 3) return liValues.map((v) => v.replace(/<\/?rdf:li>/g, ""));
		return tagMatch[1].trim();
	}
	if (defaultValue !== void 0) return defaultValue;
	throw new Error(`Can't find ${tag} in gainmap metadata`);
};
var extractXMP = (input) => {
	let str;
	if (typeof TextDecoder !== "undefined") str = new TextDecoder().decode(input);
	else str = input.toString();
	let start = str.indexOf("<x:xmpmeta");
	while (start !== -1) {
		const end = str.indexOf("x:xmpmeta>", start);
		if (end === -1) break;
		const xmpBlock = str.slice(start, end + 10);
		try {
			const gainMapMin = getXMLValue(xmpBlock, "hdrgm:GainMapMin", "0");
			const gainMapMax = getXMLValue(xmpBlock, "hdrgm:GainMapMax");
			const gamma = getXMLValue(xmpBlock, "hdrgm:Gamma", "1");
			const offsetSDR = getXMLValue(xmpBlock, "hdrgm:OffsetSDR", "0.015625");
			const offsetHDR = getXMLValue(xmpBlock, "hdrgm:OffsetHDR", "0.015625");
			const hdrCapacityMinMatch = /hdrgm:HDRCapacityMin="([^"]*)"/.exec(xmpBlock);
			const hdrCapacityMin = hdrCapacityMinMatch ? hdrCapacityMinMatch[1] : "0";
			const hdrCapacityMaxMatch = /hdrgm:HDRCapacityMax="([^"]*)"/.exec(xmpBlock);
			if (!hdrCapacityMaxMatch) throw new Error("Incomplete gainmap metadata");
			const hdrCapacityMax = hdrCapacityMaxMatch[1];
			return {
				gainMapMin: Array.isArray(gainMapMin) ? gainMapMin.map((v) => parseFloat(v)) : [
					parseFloat(gainMapMin),
					parseFloat(gainMapMin),
					parseFloat(gainMapMin)
				],
				gainMapMax: Array.isArray(gainMapMax) ? gainMapMax.map((v) => parseFloat(v)) : [
					parseFloat(gainMapMax),
					parseFloat(gainMapMax),
					parseFloat(gainMapMax)
				],
				gamma: Array.isArray(gamma) ? gamma.map((v) => parseFloat(v)) : [
					parseFloat(gamma),
					parseFloat(gamma),
					parseFloat(gamma)
				],
				offsetSdr: Array.isArray(offsetSDR) ? offsetSDR.map((v) => parseFloat(v)) : [
					parseFloat(offsetSDR),
					parseFloat(offsetSDR),
					parseFloat(offsetSDR)
				],
				offsetHdr: Array.isArray(offsetHDR) ? offsetHDR.map((v) => parseFloat(v)) : [
					parseFloat(offsetHDR),
					parseFloat(offsetHDR),
					parseFloat(offsetHDR)
				],
				hdrCapacityMin: parseFloat(hdrCapacityMin),
				hdrCapacityMax: parseFloat(hdrCapacityMax)
			};
		} catch (e) {}
		start = str.indexOf("<x:xmpmeta", end);
	}
};
/**
* MPF Extractor (Multi Picture Format Extractor)
* By Henrik S Nilsson 2019
*
* Extracts images stored in images based on the MPF format (found here: https://www.cipa.jp/e/std/std-sec.html
* under "CIPA DC-007-Translation-2021 Multi-Picture Format"
*
* Overly commented, and without intention of being complete or production ready.
* Created to extract depth maps from iPhone images, and to learn about image metadata.
* Kudos to: Phil Harvey (exiftool), Jaume Sanchez (android-lens-blur-depth-extractor)
*/
var MPFExtractor = class {
	options;
	constructor(options) {
		this.options = {
			debug: options && options.debug !== void 0 ? options.debug : false,
			extractFII: options && options.extractFII !== void 0 ? options.extractFII : true,
			extractNonFII: options && options.extractNonFII !== void 0 ? options.extractNonFII : true
		};
	}
	extract(imageArrayBuffer) {
		return new Promise((resolve, reject) => {
			const debug = this.options.debug;
			const dataView = new DataView(imageArrayBuffer.buffer);
			if (dataView.getUint16(0) !== 65496) {
				reject(/* @__PURE__ */ new Error("Not a valid jpeg"));
				return;
			}
			const length = dataView.byteLength;
			let offset = 2;
			let loops = 0;
			let marker;
			while (offset < length) {
				if (++loops > 250) {
					reject(/* @__PURE__ */ new Error(`Found no marker after ${loops} loops 😵`));
					return;
				}
				if (dataView.getUint8(offset) !== 255) {
					reject(/* @__PURE__ */ new Error(`Not a valid marker at offset 0x${offset.toString(16)}, found: 0x${dataView.getUint8(offset).toString(16)}`));
					return;
				}
				marker = dataView.getUint8(offset + 1);
				if (debug) console.log(`Marker: ${marker.toString(16)}`);
				if (marker === 226) {
					if (debug) console.log("Found APP2 marker (0xffe2)");
					const formatPt = offset + 4;
					if (dataView.getUint32(formatPt) === 0x4d504600) {
						const tiffOffset = formatPt + 4;
						let bigEnd;
						if (dataView.getUint16(tiffOffset) === 18761) bigEnd = false;
						else if (dataView.getUint16(tiffOffset) === 19789) bigEnd = true;
						else {
							reject(/* @__PURE__ */ new Error("No valid endianness marker found in TIFF header"));
							return;
						}
						if (dataView.getUint16(tiffOffset + 2, !bigEnd) !== 42) {
							reject(/* @__PURE__ */ new Error("Not valid TIFF data! (no 0x002A marker)"));
							return;
						}
						const firstIFDOffset = dataView.getUint32(tiffOffset + 4, !bigEnd);
						if (firstIFDOffset < 8) {
							reject(/* @__PURE__ */ new Error("Not valid TIFF data! (First offset less than 8)"));
							return;
						}
						const dirStart = tiffOffset + firstIFDOffset;
						const count = dataView.getUint16(dirStart, !bigEnd);
						const entriesStart = dirStart + 2;
						let numberOfImages = 0;
						for (let i = entriesStart; i < entriesStart + 12 * count; i += 12) if (dataView.getUint16(i, !bigEnd) === 45057) numberOfImages = dataView.getUint32(i + 8, !bigEnd);
						const MPImageListValPt = dirStart + 2 + count * 12 + 4;
						const images = [];
						for (let i = MPImageListValPt; i < MPImageListValPt + numberOfImages * 16; i += 16) {
							const image = {
								MPType: dataView.getUint32(i, !bigEnd),
								size: dataView.getUint32(i + 4, !bigEnd),
								dataOffset: dataView.getUint32(i + 8, !bigEnd),
								dependantImages: dataView.getUint32(i + 12, !bigEnd),
								start: -1,
								end: -1,
								isFII: false
							};
							if (!image.dataOffset) {
								image.start = 0;
								image.isFII = true;
							} else {
								image.start = tiffOffset + image.dataOffset;
								image.isFII = false;
							}
							image.end = image.start + image.size;
							images.push(image);
						}
						if (this.options.extractNonFII && images.length) {
							const bufferBlob = new Blob([dataView]);
							const imgs = [];
							for (const image of images) {
								if (image.isFII && !this.options.extractFII) continue;
								const imageBlob = bufferBlob.slice(image.start, image.end + 1, "image/jpeg");
								imgs.push(imageBlob);
							}
							resolve(imgs);
						}
					}
				}
				offset += 2 + dataView.getUint16(offset + 2);
			}
		});
	}
};
/**
* Extracts gain map metadata and the gain map recovery image
* from a single JPEG file.
*
* ISO 21496-1 metadata is preferred when present, XMP (Ultra HDR / Adobe hdrgm) is used as fallback.
*
* @category Decoding Functions
* @group Decoding Functions
* @param jpegFile an `Uint8Array` containing and encoded JPEG file
* @returns an sdr `Uint8Array` compressed in JPEG, a gainMap `Uint8Array` compressed in JPEG and the parsed metadata
* @throws Error if neither ISO 21496-1 nor XMP Metadata is found
* @throws Error if Gain map image is not found
* @example
* import { FileLoader } from 'three'
* import { extractGainmapFromJPEG } from '@monogrid/gainmap-js'
*
* const jpegFile = await new FileLoader()
*  .setResponseType('arraybuffer')
*  .loadAsync('image.jpg')
*
* const { sdr, gainMap, metadata } = extractGainmapFromJPEG(jpegFile)
*/
var extractGainmapFromJPEG = async (jpegFile) => {
	const metadata = extractISO(jpegFile) ?? extractXMP(jpegFile);
	if (!metadata) throw new XMPMetadataNotFoundError("Gain map XMP metadata not found");
	const images = await new MPFExtractor({
		extractFII: true,
		extractNonFII: true
	}).extract(jpegFile);
	if (images.length !== 2) throw new GainMapNotFoundError("Gain map recovery image not found");
	return {
		sdr: new Uint8Array(await images[0].arrayBuffer()),
		gainMap: new Uint8Array(await images[1].arrayBuffer()),
		metadata
	};
};
/**
* private function, async get image from blob
*
* @param blob
* @returns
*/
var getHTMLImageFromBlob = (blob) => {
	return new Promise((resolve, reject) => {
		const img = document.createElement("img");
		img.onload = () => {
			resolve(img);
		};
		img.onerror = (e) => {
			reject(e);
		};
		img.src = URL.createObjectURL(blob);
	});
};
/**
* Decodes the SDR and (optional) gain map JPEG buffers into images
*
* @param sdrBuffer
* @param gainMapBuffer
* @param imageOrientation
* @returns
*/
var processImages = async (sdrBuffer, gainMapBuffer, imageOrientation) => {
	const gainMapBlob = gainMapBuffer ? new Blob([gainMapBuffer], { type: "image/jpeg" }) : void 0;
	const sdrBlob = new Blob([sdrBuffer], { type: "image/jpeg" });
	let sdrImage;
	let gainMapImage;
	let needsFlip = false;
	if (typeof createImageBitmap === "undefined") {
		const res = await Promise.all([gainMapBlob ? getHTMLImageFromBlob(gainMapBlob) : Promise.resolve(void 0), getHTMLImageFromBlob(sdrBlob)]);
		gainMapImage = res[0];
		sdrImage = res[1];
		needsFlip = imageOrientation === "flipY";
	} else {
		const res = await Promise.all([gainMapBlob ? createImageBitmap(gainMapBlob, { imageOrientation: imageOrientation || "flipY" }) : Promise.resolve(void 0), createImageBitmap(sdrBlob, { imageOrientation: imageOrientation || "flipY" })]);
		gainMapImage = res[0];
		sdrImage = res[1];
	}
	return {
		sdrImage,
		gainMapImage,
		needsFlip
	};
};
/**
* Creates the SDR (sRGB) and gain map (linear) textures from decoded images
*
* @param sdrImage
* @param gainMapImage
* @param needsFlip
* @returns
*/
var createTextures = (sdrImage, gainMapImage, needsFlip) => {
	const gainMap = new Texture(gainMapImage || new ImageData(2, 2), 300, ClampToEdgeWrapping, ClampToEdgeWrapping, LinearFilter, LinearMipMapLinearFilter, RGBAFormat, UnsignedByteType, 1, LinearSRGBColorSpace);
	gainMap.flipY = needsFlip;
	gainMap.needsUpdate = true;
	const sdr = new Texture(sdrImage, 300, ClampToEdgeWrapping, ClampToEdgeWrapping, LinearFilter, LinearMipMapLinearFilter, RGBAFormat, UnsignedByteType, 1, SRGBColorSpace);
	sdr.flipY = needsFlip;
	sdr.needsUpdate = true;
	return {
		gainMap,
		sdr
	};
};
/**
* Shared base class for loaders that extracts common logic
*/
var LoaderBaseShared = class extends Loader {
	_renderer;
	_renderTargetOptions;
	_internalLoadingManager;
	_config;
	constructor(config, manager) {
		super(manager);
		this._config = config;
		if (config.renderer) this._renderer = config.renderer;
		this._internalLoadingManager = new LoadingManager();
	}
	setRenderer(renderer) {
		this._renderer = renderer;
		return this;
	}
	setRenderTargetOptions(options) {
		this._renderTargetOptions = options;
		return this;
	}
	prepareQuadRenderer() {
		if (!this._renderer) console.warn("WARNING: A Renderer was not passed to this Loader constructor or in setRenderer, the result of this Loader will need to be converted to a Data Texture with toDataTexture() before you can use it in your renderer.");
		const material = this._config.createMaterial({
			gainMapMax: [
				1,
				1,
				1
			],
			gainMapMin: [
				0,
				0,
				0
			],
			gamma: [
				1,
				1,
				1
			],
			offsetHdr: [
				1,
				1,
				1
			],
			offsetSdr: [
				1,
				1,
				1
			],
			hdrCapacityMax: 1,
			hdrCapacityMin: 0,
			maxDisplayBoost: 1,
			gainMap: new Texture(),
			sdr: new Texture()
		});
		return this._config.createQuadRenderer({
			width: 16,
			height: 16,
			type: HalfFloatType,
			colorSpace: LinearSRGBColorSpace,
			material,
			renderer: this._renderer,
			renderTargetOptions: this._renderTargetOptions
		});
	}
	processImages(sdrBuffer, gainMapBuffer, imageOrientation) {
		return processImages(sdrBuffer, gainMapBuffer, imageOrientation);
	}
	createTextures(sdrImage, gainMapImage, needsFlip) {
		return createTextures(sdrImage, gainMapImage, needsFlip);
	}
	updateQuadRenderer(quadRenderer, sdrImage, gainMap, sdr, metadata) {
		quadRenderer.width = sdrImage.width;
		quadRenderer.height = sdrImage.height;
		quadRenderer.material.gainMap = gainMap;
		quadRenderer.material.sdr = sdr;
		quadRenderer.material.gainMapMin = metadata.gainMapMin;
		quadRenderer.material.gainMapMax = metadata.gainMapMax;
		quadRenderer.material.offsetHdr = metadata.offsetHdr;
		quadRenderer.material.offsetSdr = metadata.offsetSdr;
		quadRenderer.material.gamma = metadata.gamma;
		quadRenderer.material.hdrCapacityMin = metadata.hdrCapacityMin;
		quadRenderer.material.hdrCapacityMax = metadata.hdrCapacityMax;
		quadRenderer.material.maxDisplayBoost = Math.pow(2, metadata.hdrCapacityMax);
		quadRenderer.material.needsUpdate = true;
	}
};
// node_modules/@monogrid/gainmap-js/dist/decode.js
/**
* @monogrid/gainmap-js v3.7.5
* With ❤️, by MONOGRID <gainmap@monogrid.com>
*/
var vertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
var fragmentShader = `
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`;
/**
* A Material which is able to decode the Gainmap into a full HDR Representation
*
* @category Materials
* @group Materials
*/
var GainMapDecoderMaterial = class extends ShaderMaterial {
	_maxDisplayBoost;
	_hdrCapacityMin;
	_hdrCapacityMax;
	/**
	*
	* @param params
	*/
	constructor({ gamma, offsetHdr, offsetSdr, gainMapMin, gainMapMax, maxDisplayBoost, hdrCapacityMin, hdrCapacityMax, sdr, gainMap }) {
		super({
			name: "GainMapDecoderMaterial",
			vertexShader,
			fragmentShader,
			uniforms: {
				sdr: { value: sdr },
				gainMap: { value: gainMap },
				gamma: { value: new Vector3(1 / gamma[0], 1 / gamma[1], 1 / gamma[2]) },
				offsetHdr: { value: new Vector3().fromArray(offsetHdr) },
				offsetSdr: { value: new Vector3().fromArray(offsetSdr) },
				gainMapMin: { value: new Vector3().fromArray(gainMapMin) },
				gainMapMax: { value: new Vector3().fromArray(gainMapMax) },
				weightFactor: { value: (Math.log2(maxDisplayBoost) - hdrCapacityMin) / (hdrCapacityMax - hdrCapacityMin) }
			},
			blending: 0,
			depthTest: false,
			depthWrite: false
		});
		this._maxDisplayBoost = maxDisplayBoost;
		this._hdrCapacityMin = hdrCapacityMin;
		this._hdrCapacityMax = hdrCapacityMax;
		this.needsUpdate = true;
		this.uniformsNeedUpdate = true;
	}
	get sdr() {
		return this.uniforms.sdr.value;
	}
	set sdr(value) {
		this.uniforms.sdr.value = value;
	}
	get gainMap() {
		return this.uniforms.gainMap.value;
	}
	set gainMap(value) {
		this.uniforms.gainMap.value = value;
	}
	/**
	* @see {@link GainMapMetadata.offsetHdr}
	*/
	get offsetHdr() {
		return this.uniforms.offsetHdr.value.toArray();
	}
	set offsetHdr(value) {
		this.uniforms.offsetHdr.value.fromArray(value);
	}
	/**
	* @see {@link GainMapMetadata.offsetSdr}
	*/
	get offsetSdr() {
		return this.uniforms.offsetSdr.value.toArray();
	}
	set offsetSdr(value) {
		this.uniforms.offsetSdr.value.fromArray(value);
	}
	/**
	* @see {@link GainMapMetadata.gainMapMin}
	*/
	get gainMapMin() {
		return this.uniforms.gainMapMin.value.toArray();
	}
	set gainMapMin(value) {
		this.uniforms.gainMapMin.value.fromArray(value);
	}
	/**
	* @see {@link GainMapMetadata.gainMapMax}
	*/
	get gainMapMax() {
		return this.uniforms.gainMapMax.value.toArray();
	}
	set gainMapMax(value) {
		this.uniforms.gainMapMax.value.fromArray(value);
	}
	/**
	* @see {@link GainMapMetadata.gamma}
	*/
	get gamma() {
		const g = this.uniforms.gamma.value;
		return [
			1 / g.x,
			1 / g.y,
			1 / g.z
		];
	}
	set gamma(value) {
		const g = this.uniforms.gamma.value;
		g.x = 1 / value[0];
		g.y = 1 / value[1];
		g.z = 1 / value[2];
	}
	/**
	* @see {@link GainMapMetadata.hdrCapacityMin}
	* @remarks Logarithmic space
	*/
	get hdrCapacityMin() {
		return this._hdrCapacityMin;
	}
	set hdrCapacityMin(value) {
		this._hdrCapacityMin = value;
		this.calculateWeight();
	}
	/**
	* @see {@link GainMapMetadata.hdrCapacityMin}
	* @remarks Logarithmic space
	*/
	get hdrCapacityMax() {
		return this._hdrCapacityMax;
	}
	set hdrCapacityMax(value) {
		this._hdrCapacityMax = value;
		this.calculateWeight();
	}
	/**
	* @see {@link GainmapDecodingParameters.maxDisplayBoost}
	* @remarks Non Logarithmic space
	*/
	get maxDisplayBoost() {
		return this._maxDisplayBoost;
	}
	set maxDisplayBoost(value) {
		this._maxDisplayBoost = Math.max(1, Math.min(65504, value));
		this.calculateWeight();
	}
	calculateWeight() {
		const val = (Math.log2(this._maxDisplayBoost) - this._hdrCapacityMin) / (this._hdrCapacityMax - this._hdrCapacityMin);
		this.uniforms.weightFactor.value = Math.max(0, Math.min(1, val));
	}
};
/**
* Base class for WebGL loaders
* @template TUrl - The type of URL used to load resources
*/
var LoaderBaseWebGL = class extends LoaderBaseShared {
	constructor(renderer, manager) {
		super({
			renderer,
			createMaterial: (params) => new GainMapDecoderMaterial(params),
			createQuadRenderer: (params) => new QuadRenderer(params)
		}, manager);
	}
	/**
	* @private
	* @param quadRenderer
	* @param metadata
	* @param sdrBuffer
	* @param gainMapBuffer
	*/
	async render(quadRenderer, metadata, sdrBuffer, gainMapBuffer) {
		const { sdrImage, gainMapImage, needsFlip } = await this.processImages(sdrBuffer, gainMapBuffer, "flipY");
		const { gainMap, sdr } = this.createTextures(sdrImage, gainMapImage, needsFlip);
		this.updateQuadRenderer(quadRenderer, sdrImage, gainMap, sdr, metadata);
		quadRenderer.render();
	}
};
/**
* A Three.js Loader for the gain map format.
*
* @category Loaders
* @group Loaders
*
* @example
* import { GainMapLoader } from '@monogrid/gainmap-js'
* import {
*   EquirectangularReflectionMapping,
*   Mesh,
*   MeshBasicMaterial,
*   PerspectiveCamera,
*   PlaneGeometry,
*   Scene,
*   WebGLRenderer
* } from 'three'
*
* const renderer = new WebGLRenderer()
*
* const loader = new GainMapLoader(renderer)
*   .setRenderTargetOptions({ mapping: EquirectangularReflectionMapping })
*
* const result = await loader.loadAsync(['sdr.jpeg', 'gainmap.jpeg', 'metadata.json'])
* // `result` can be used to populate a Texture
*
* const scene = new Scene()
* const mesh = new Mesh(
*   new PlaneGeometry(),
*   new MeshBasicMaterial({ map: result.renderTarget.texture })
* )
* scene.add(mesh)
* renderer.render(scene, new PerspectiveCamera())
*
* // Starting from three.js r159
* // `result.renderTarget.texture` can
* // also be used as Equirectangular scene background
* //
* // it was previously needed to convert it
* // to a DataTexture with `result.toDataTexture()`
* scene.background = result.renderTarget.texture
*
* // result must be manually disposed
* // when you are done using it
* result.dispose()
*
*/
var GainMapLoader = class extends LoaderBaseWebGL {
	/**
	* Loads a gainmap using separate data
	* * sdr image
	* * gain map image
	* * metadata json
	*
	* useful for webp gain maps
	*
	* @param urls An array in the form of [sdr.jpg, gainmap.jpg, metadata.json]
	* @param onLoad Load complete callback, will receive the result
	* @param onProgress Progress callback, will receive a `ProgressEvent`
	* @param onError Error callback
	* @returns
	*/
	load([sdrUrl, gainMapUrl, metadataUrl], onLoad, onProgress, onError) {
		const quadRenderer = this.prepareQuadRenderer();
		let sdr;
		let gainMap;
		let metadata;
		const loadCheck = async () => {
			if (sdr && gainMap && metadata) {
				try {
					await this.render(quadRenderer, metadata, sdr, gainMap);
				} catch (error) {
					this.manager.itemError(sdrUrl);
					this.manager.itemError(gainMapUrl);
					this.manager.itemError(metadataUrl);
					if (typeof onError === "function") onError(error);
					quadRenderer.disposeOnDemandRenderer();
					return;
				}
				if (typeof onLoad === "function") onLoad(quadRenderer);
				this.manager.itemEnd(sdrUrl);
				this.manager.itemEnd(gainMapUrl);
				this.manager.itemEnd(metadataUrl);
				quadRenderer.disposeOnDemandRenderer();
			}
		};
		let sdrLengthComputable = true;
		let sdrTotal = 0;
		let sdrLoaded = 0;
		let gainMapLengthComputable = true;
		let gainMapTotal = 0;
		let gainMapLoaded = 0;
		let metadataLengthComputable = true;
		let metadataTotal = 0;
		let metadataLoaded = 0;
		const progressHandler = () => {
			if (typeof onProgress === "function") {
				const total = sdrTotal + gainMapTotal + metadataTotal;
				const loaded = sdrLoaded + gainMapLoaded + metadataLoaded;
				onProgress(new ProgressEvent("progress", {
					lengthComputable: sdrLengthComputable && gainMapLengthComputable && metadataLengthComputable,
					loaded,
					total
				}));
			}
		};
		this.manager.itemStart(sdrUrl);
		this.manager.itemStart(gainMapUrl);
		this.manager.itemStart(metadataUrl);
		const sdrLoader = new FileLoader(this._internalLoadingManager);
		sdrLoader.setResponseType("arraybuffer");
		sdrLoader.setRequestHeader(this.requestHeader);
		sdrLoader.setPath(this.path);
		sdrLoader.setWithCredentials(this.withCredentials);
		sdrLoader.load(sdrUrl, async (buffer) => {
			/* istanbul ignore if
			this condition exists only because of three.js types + strict mode
			*/
			if (typeof buffer === "string") throw new Error("Invalid sdr buffer");
			sdr = buffer;
			await loadCheck();
		}, (e) => {
			sdrLengthComputable = e.lengthComputable;
			sdrLoaded = e.loaded;
			sdrTotal = e.total;
			progressHandler();
		}, (error) => {
			this.manager.itemError(sdrUrl);
			if (typeof onError === "function") onError(error);
		});
		const gainMapLoader = new FileLoader(this._internalLoadingManager);
		gainMapLoader.setResponseType("arraybuffer");
		gainMapLoader.setRequestHeader(this.requestHeader);
		gainMapLoader.setPath(this.path);
		gainMapLoader.setWithCredentials(this.withCredentials);
		gainMapLoader.load(gainMapUrl, async (buffer) => {
			/* istanbul ignore if
			this condition exists only because of three.js types + strict mode
			*/
			if (typeof buffer === "string") throw new Error("Invalid gainmap buffer");
			gainMap = buffer;
			await loadCheck();
		}, (e) => {
			gainMapLengthComputable = e.lengthComputable;
			gainMapLoaded = e.loaded;
			gainMapTotal = e.total;
			progressHandler();
		}, (error) => {
			this.manager.itemError(gainMapUrl);
			if (typeof onError === "function") onError(error);
		});
		const metadataLoader = new FileLoader(this._internalLoadingManager);
		metadataLoader.setRequestHeader(this.requestHeader);
		metadataLoader.setPath(this.path);
		metadataLoader.setWithCredentials(this.withCredentials);
		metadataLoader.load(metadataUrl, async (json) => {
			/* istanbul ignore if
			this condition exists only because of three.js types + strict mode
			*/
			if (typeof json !== "string") throw new Error("Invalid metadata string");
			metadata = JSON.parse(json);
			await loadCheck();
		}, (e) => {
			metadataLengthComputable = e.lengthComputable;
			metadataLoaded = e.loaded;
			metadataTotal = e.total;
			progressHandler();
		}, (error) => {
			this.manager.itemError(metadataUrl);
			if (typeof onError === "function") onError(error);
		});
		return quadRenderer;
	}
};
/**
* A Three.js Loader for a JPEG with embedded gainmap metadata.
*
* @category Loaders
* @group Loaders
*
* @example
* import { HDRJPGLoader } from '@monogrid/gainmap-js'
* import {
*   EquirectangularReflectionMapping,
*   Mesh,
*   MeshBasicMaterial,
*   PerspectiveCamera,
*   PlaneGeometry,
*   Scene,
*   WebGLRenderer
* } from 'three'
*
* const renderer = new WebGLRenderer()
*
* const loader = new HDRJPGLoader(renderer)
*   .setRenderTargetOptions({ mapping: EquirectangularReflectionMapping })
*
* const result = await loader.loadAsync('gainmap.jpeg')
* // `result` can be used to populate a Texture
*
* const scene = new Scene()
* const mesh = new Mesh(
*   new PlaneGeometry(),
*   new MeshBasicMaterial({ map: result.renderTarget.texture })
* )
* scene.add(mesh)
* renderer.render(scene, new PerspectiveCamera())
*
* // Starting from three.js r159
* // `result.renderTarget.texture` can
* // also be used as Equirectangular scene background
* //
* // it was previously needed to convert it
* // to a DataTexture with `result.toDataTexture()`
* scene.background = result.renderTarget.texture
*
* // result must be manually disposed
* // when you are done using it
* result.dispose()
*
*/
var HDRJPGLoader = class extends LoaderBaseWebGL {
	/**
	* Loads a JPEG containing gain map metadata
	* Renders a normal SDR image if gainmap data is not found
	*
	* @param url Path to a JPEG file containing embedded gain map metadata
	* @param onLoad Load complete callback, will receive the result
	* @param onProgress Progress callback, will receive a `ProgressEvent`
	* @param onError Error callback
	* @returns
	*/
	load(url, onLoad, onProgress, onError) {
		const quadRenderer = this.prepareQuadRenderer();
		const loader = new FileLoader(this._internalLoadingManager);
		loader.setResponseType("arraybuffer");
		loader.setRequestHeader(this.requestHeader);
		loader.setPath(this.path);
		loader.setWithCredentials(this.withCredentials);
		this.manager.itemStart(url);
		loader.load(url, async (jpeg) => {
			/* istanbul ignore if
			this condition exists only because of three.js types + strict mode
			*/
			if (typeof jpeg === "string") throw new Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");
			const jpegBuffer = new Uint8Array(jpeg);
			let sdrJPEG;
			let gainMapJPEG;
			let metadata;
			try {
				const extractionResult = await extractGainmapFromJPEG(jpegBuffer);
				sdrJPEG = extractionResult.sdr;
				gainMapJPEG = extractionResult.gainMap;
				metadata = extractionResult.metadata;
			} catch (e) {
				if (e instanceof XMPMetadataNotFoundError || e instanceof GainMapNotFoundError) {
					console.warn(`Failure to reconstruct an HDR image from ${url}: Gain map metadata not found in the file, HDRJPGLoader will render the SDR jpeg`);
					metadata = {
						gainMapMin: [
							0,
							0,
							0
						],
						gainMapMax: [
							1,
							1,
							1
						],
						gamma: [
							1,
							1,
							1
						],
						hdrCapacityMin: 0,
						hdrCapacityMax: 1,
						offsetHdr: [
							0,
							0,
							0
						],
						offsetSdr: [
							0,
							0,
							0
						]
					};
					sdrJPEG = jpegBuffer;
				} else throw e;
			}
			try {
				await this.render(quadRenderer, metadata, sdrJPEG.buffer, gainMapJPEG?.buffer);
			} catch (error) {
				this.manager.itemError(url);
				if (typeof onError === "function") onError(error);
				quadRenderer.disposeOnDemandRenderer();
				return;
			}
			if (typeof onLoad === "function") onLoad(quadRenderer);
			this.manager.itemEnd(url);
			quadRenderer.disposeOnDemandRenderer();
		}, onProgress, (error) => {
			this.manager.itemError(url);
			if (typeof onError === "function") onError(error);
		});
		return quadRenderer;
	}
};
// node_modules/@react-three/drei/helpers/environment-assets.js
var presetsObj = {
	apartment: "lebombo_1k.hdr",
	city: "potsdamer_platz_1k.hdr",
	dawn: "kiara_1_dawn_1k.hdr",
	forest: "forest_slope_1k.hdr",
	lobby: "st_fagans_interior_1k.hdr",
	night: "dikhololo_night_1k.hdr",
	park: "rooitou_park_1k.hdr",
	studio: "studio_small_03_1k.hdr",
	sunset: "venice_sunset_1k.hdr",
	warehouse: "empty_warehouse_01_1k.hdr"
};
// node_modules/@react-three/drei/core/useEnvironment.js
var CUBEMAP_ROOT = "https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/";
var isArray = (arr) => Array.isArray(arr);
var defaultFiles = [
	"/px.png",
	"/nx.png",
	"/py.png",
	"/ny.png",
	"/pz.png",
	"/nz.png"
];
function useEnvironment({ files = defaultFiles, path = "", preset = void 0, colorSpace = void 0, extensions } = {}) {
	if (preset) {
		validatePreset(preset);
		files = presetsObj[preset];
		path = CUBEMAP_ROOT;
	}
	const multiFile = isArray(files);
	const { extension, isCubemap } = getExtension(files);
	const loader = getLoader(extension);
	if (!loader) throw new Error("useEnvironment: Unrecognized file extension: " + files);
	const gl = useThree((state) => state.gl);
	import_react.useLayoutEffect(() => {
		if (extension !== "webp" && extension !== "jpg" && extension !== "jpeg") return;
		function clearGainmapTexture() {
			useLoader.clear(loader, multiFile ? [files] : files);
		}
		gl.domElement.addEventListener("webglcontextlost", clearGainmapTexture, { once: true });
	}, [files, gl.domElement]);
	const loaderResult = useLoader(loader, multiFile ? [files] : files, (loader) => {
		if (extension === "webp" || extension === "jpg" || extension === "jpeg") loader.setRenderer(gl);
		loader.setPath == null || loader.setPath(path);
		if (extensions) extensions(loader);
	});
	let texture = multiFile ? loaderResult[0] : loaderResult;
	if (extension === "jpg" || extension === "jpeg" || extension === "webp") {
		var _renderTarget;
		texture = (_renderTarget = texture.renderTarget) == null ? void 0 : _renderTarget.texture;
	}
	texture.mapping = isCubemap ? 301 : 303;
	texture.colorSpace = colorSpace !== null && colorSpace !== void 0 ? colorSpace : isCubemap ? "srgb" : "srgb-linear";
	return texture;
}
var preloadDefaultOptions = {
	files: defaultFiles,
	path: "",
	preset: void 0,
	extensions: void 0
};
useEnvironment.preload = (preloadOptions) => {
	const options = {
		...preloadDefaultOptions,
		...preloadOptions
	};
	let { files, path = "" } = options;
	const { preset, extensions } = options;
	if (preset) {
		validatePreset(preset);
		files = presetsObj[preset];
		path = CUBEMAP_ROOT;
	}
	const { extension } = getExtension(files);
	if (extension === "webp" || extension === "jpg" || extension === "jpeg") throw new Error("useEnvironment: Preloading gainmaps is not supported");
	const loader = getLoader(extension);
	if (!loader) throw new Error("useEnvironment: Unrecognized file extension: " + files);
	useLoader.preload(loader, isArray(files) ? [files] : files, (loader) => {
		loader.setPath == null || loader.setPath(path);
		if (extensions) extensions(loader);
	});
};
var clearDefaultOptins = {
	files: defaultFiles,
	preset: void 0
};
useEnvironment.clear = (clearOptions) => {
	const options = {
		...clearDefaultOptins,
		...clearOptions
	};
	let { files } = options;
	const { preset } = options;
	if (preset) {
		validatePreset(preset);
		files = presetsObj[preset];
	}
	const { extension } = getExtension(files);
	const loader = getLoader(extension);
	if (!loader) throw new Error("useEnvironment: Unrecognized file extension: " + files);
	useLoader.clear(loader, isArray(files) ? [files] : files);
};
function validatePreset(preset) {
	if (!(preset in presetsObj)) throw new Error("Preset must be one of: " + Object.keys(presetsObj).join(", "));
}
function getExtension(files) {
	var _firstEntry$split$pop;
	const isCubemap = isArray(files) && files.length === 6;
	const isGainmap = isArray(files) && files.length === 3 && files.some((file) => file.endsWith("json"));
	const firstEntry = isArray(files) ? files[0] : files;
	return {
		extension: isCubemap ? "cube" : isGainmap ? "webp" : firstEntry.startsWith("data:application/exr") ? "exr" : firstEntry.startsWith("data:application/hdr") ? "hdr" : firstEntry.startsWith("data:image/jpeg") ? "jpg" : (_firstEntry$split$pop = firstEntry.split(".").pop()) == null || (_firstEntry$split$pop = _firstEntry$split$pop.split("?")) == null || (_firstEntry$split$pop = _firstEntry$split$pop.shift()) == null ? void 0 : _firstEntry$split$pop.toLowerCase(),
		isCubemap,
		isGainmap
	};
}
function getLoader(extension) {
	return extension === "cube" ? CubeTextureLoader : extension === "hdr" ? RGBELoader : extension === "exr" ? EXRLoader : extension === "jpg" || extension === "jpeg" ? HDRJPGLoader : extension === "webp" ? GainMapLoader : null;
}
// node_modules/@react-three/drei/core/Environment.js
var isRef = (obj) => obj.current && obj.current.isScene;
var resolveScene = (scene) => isRef(scene) ? scene.current : scene;
function setEnvProps(background, scene, defaultScene, texture, sceneProps = {}) {
	var _target$backgroundRot, _target$backgroundRot2, _target$environmentRo, _target$environmentRo2;
	sceneProps = {
		backgroundBlurriness: 0,
		backgroundIntensity: 1,
		backgroundRotation: [
			0,
			0,
			0
		],
		environmentIntensity: 1,
		environmentRotation: [
			0,
			0,
			0
		],
		...sceneProps
	};
	const target = resolveScene(scene || defaultScene);
	const oldbg = target.background;
	const oldenv = target.environment;
	const oldSceneProps = {
		backgroundBlurriness: target.backgroundBlurriness,
		backgroundIntensity: target.backgroundIntensity,
		backgroundRotation: (_target$backgroundRot = (_target$backgroundRot2 = target.backgroundRotation) == null || _target$backgroundRot2.clone == null ? void 0 : _target$backgroundRot2.clone()) !== null && _target$backgroundRot !== void 0 ? _target$backgroundRot : [
			0,
			0,
			0
		],
		environmentIntensity: target.environmentIntensity,
		environmentRotation: (_target$environmentRo = (_target$environmentRo2 = target.environmentRotation) == null || _target$environmentRo2.clone == null ? void 0 : _target$environmentRo2.clone()) !== null && _target$environmentRo !== void 0 ? _target$environmentRo : [
			0,
			0,
			0
		]
	};
	if (background !== "only") target.environment = texture;
	if (background) target.background = texture;
	applyProps(target, sceneProps);
	return () => {
		if (background !== "only") target.environment = oldenv;
		if (background) target.background = oldbg;
		applyProps(target, oldSceneProps);
	};
}
function EnvironmentMap({ scene, background = false, map, ...config }) {
	const defaultScene = useThree((state) => state.scene);
	import_react.useLayoutEffect(() => {
		if (map) return setEnvProps(background, scene, defaultScene, map, config);
	});
	return null;
}
function EnvironmentCube({ background = false, scene, blur, backgroundBlurriness, backgroundIntensity, backgroundRotation, environmentIntensity, environmentRotation, ...rest }) {
	const texture = useEnvironment(rest);
	const defaultScene = useThree((state) => state.scene);
	import_react.useLayoutEffect(() => {
		return setEnvProps(background, scene, defaultScene, texture, {
			backgroundBlurriness: blur !== null && blur !== void 0 ? blur : backgroundBlurriness,
			backgroundIntensity,
			backgroundRotation,
			environmentIntensity,
			environmentRotation
		});
	});
	import_react.useEffect(() => {
		return () => {
			texture.dispose();
		};
	}, [texture]);
	return null;
}
function EnvironmentPortal({ children, near = .1, far = 1e3, resolution = 256, frames = 1, map, background = false, blur, backgroundBlurriness, backgroundIntensity, backgroundRotation, environmentIntensity, environmentRotation, scene, files, path, preset = void 0, extensions }) {
	const gl = useThree((state) => state.gl);
	const defaultScene = useThree((state) => state.scene);
	const camera = import_react.useRef(null);
	const [virtualScene] = import_react.useState(() => new Scene());
	const fbo = import_react.useMemo(() => {
		const fbo = new WebGLCubeRenderTarget(resolution);
		fbo.texture.type = HalfFloatType;
		return fbo;
	}, [resolution]);
	import_react.useEffect(() => {
		return () => {
			fbo.dispose();
		};
	}, [fbo]);
	import_react.useLayoutEffect(() => {
		if (frames === 1) {
			const autoClear = gl.autoClear;
			gl.autoClear = true;
			camera.current.update(gl, virtualScene);
			gl.autoClear = autoClear;
		}
		return setEnvProps(background, scene, defaultScene, fbo.texture, {
			backgroundBlurriness: blur !== null && blur !== void 0 ? blur : backgroundBlurriness,
			backgroundIntensity,
			backgroundRotation,
			environmentIntensity,
			environmentRotation
		});
	}, [
		children,
		virtualScene,
		fbo.texture,
		scene,
		defaultScene,
		background,
		frames,
		gl
	]);
	let count = 1;
	useFrame(() => {
		if (frames === 1e400 || count < frames) {
			const autoClear = gl.autoClear;
			gl.autoClear = true;
			camera.current.update(gl, virtualScene);
			gl.autoClear = autoClear;
			count++;
		}
	});
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, createPortal(/*#__PURE__*/ import_react.createElement(import_react.Fragment, null, children, /*#__PURE__*/ import_react.createElement("cubeCamera", {
		ref: camera,
		args: [
			near,
			far,
			fbo
		]
	}), files || preset ? /*#__PURE__*/ import_react.createElement(EnvironmentCube, {
		background: true,
		files,
		preset,
		path,
		extensions
	}) : map ? /*#__PURE__*/ import_react.createElement(EnvironmentMap, {
		background: true,
		map,
		extensions
	}) : null), virtualScene));
}
function EnvironmentGround(props) {
	var _props$ground, _props$ground2, _scale, _props$ground3;
	const textureDefault = useEnvironment(props);
	const texture = props.map || textureDefault;
	import_react.useMemo(() => extend({ GroundProjectedEnvImpl: GroundProjectedEnv }), []);
	import_react.useEffect(() => {
		return () => {
			textureDefault.dispose();
		};
	}, [textureDefault]);
	const args = import_react.useMemo(() => [texture], [texture]);
	const height = (_props$ground = props.ground) == null ? void 0 : _props$ground.height;
	const radius = (_props$ground2 = props.ground) == null ? void 0 : _props$ground2.radius;
	const scale = (_scale = (_props$ground3 = props.ground) == null ? void 0 : _props$ground3.scale) !== null && _scale !== void 0 ? _scale : 1e3;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement(EnvironmentMap, _extends({}, props, { map: texture })), /*#__PURE__*/ import_react.createElement("groundProjectedEnvImpl", {
		args,
		scale,
		height,
		radius
	}));
}
function Environment(props) {
	return props.ground ? /*#__PURE__*/ import_react.createElement(EnvironmentGround, props) : props.map ? /*#__PURE__*/ import_react.createElement(EnvironmentMap, props) : props.children ? /*#__PURE__*/ import_react.createElement(EnvironmentPortal, props) : /*#__PURE__*/ import_react.createElement(EnvironmentCube, props);
}
// node_modules/@react-three/drei/core/Lightformer.js
var Lightformer = /* @__PURE__ */ import_react.forwardRef(({ light, args, map, toneMapped = false, color = "white", form: Form = "rect", intensity = 1, scale = 1, target = [
	0,
	0,
	0
], children, ...props }, forwardRef) => {
	const ref = import_react.useRef(null);
	import_react.useImperativeHandle(forwardRef, () => ref.current, []);
	import_react.useLayoutEffect(() => {
		if (!children && !props.material) {
			applyProps(ref.current.material, { color });
			ref.current.material.color.multiplyScalar(intensity);
		}
	}, [
		color,
		intensity,
		children,
		props.material
	]);
	import_react.useLayoutEffect(() => {
		if (!props.rotation) ref.current.quaternion.identity();
		if (target && !props.rotation) "boolean" === typeof target ? ref.current.lookAt(0, 0, 0) : ref.current.lookAt(Array.isArray(target) ? new Vector3(...target) : target);
	}, [target, props.rotation]);
	scale = Array.isArray(scale) && scale.length === 2 ? [
		scale[0],
		scale[1],
		1
	] : scale;
	return /*#__PURE__*/ import_react.createElement("mesh", _extends({
		ref,
		scale
	}, props), Form === "circle" ? /*#__PURE__*/ import_react.createElement("ringGeometry", { args: args ? args : [
		0,
		.5,
		64
	] }) : Form === "ring" ? /*#__PURE__*/ import_react.createElement("ringGeometry", { args: args ? args : [
		.25,
		.5,
		64
	] }) : Form === "rect" || Form === "plane" ? /*#__PURE__*/ import_react.createElement("planeGeometry", { args: args ? args : [1, 1] }) : Form === "box" ? /*#__PURE__*/ import_react.createElement("boxGeometry", { args: args ? args : [
		1,
		1,
		1
	] }) : /*#__PURE__*/ import_react.createElement(Form, { args }), children ? children : /*#__PURE__*/ import_react.createElement("meshBasicMaterial", {
		toneMapped,
		map,
		side: 2
	}), light && /*#__PURE__*/ import_react.createElement("pointLight", _extends({ castShadow: true }, light)));
});
// node_modules/postprocessing/build/index.js
/**
* postprocessing v6.39.6 build Sun Nov 01 2026
* https://github.com/pmndrs/postprocessing
* Copyright 2015-2026 Raoul van Rüschen
* @license Zlib
*/
var fullscreenGeometry = /* @__PURE__ */ (() => {
	const vertices = new Float32Array([
		-1,
		-1,
		0,
		3,
		-1,
		0,
		-1,
		3,
		0
	]);
	const uvs = new Float32Array([
		0,
		0,
		2,
		0,
		0,
		2
	]);
	const geometry = new BufferGeometry();
	geometry.setAttribute("position", new BufferAttribute(vertices, 3));
	geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
	return geometry;
})();
var Pass = class _Pass {
	/**
	* A shared fullscreen triangle.
	*
	* The screen size is 2x2 units (NDC). A triangle needs to be 4x4 units to fill the screen.
	* @see https://michaldrobot.com/2014/04/01/gcn-execution-patterns-in-full-screen-passes/
	* @type {BufferGeometry}
	* @internal
	*/
	static get fullscreenGeometry() {
		return fullscreenGeometry;
	}
	/**
	* Constructs a new pass.
	*
	* @param {String} [name] - The name of this pass. Does not have to be unique.
	* @param {Scene} [scene] - The scene to render. The default scene contains a single mesh that fills the screen.
	* @param {Camera} [camera] - A camera. Fullscreen effect passes don't require a camera.
	*/
	constructor(name = "Pass", scene = new Scene(), camera = new OrthographicCamera()) {
		this.name = name;
		this.renderer = null;
		this.scene = scene;
		this.camera = camera;
		this.screen = null;
		this.rtt = true;
		this.needsSwap = true;
		this.needsDepthBlit = false;
		this.needsDepthTexture = false;
		this.enabled = true;
	}
	/**
	* Sets the render to screen flag.
	*
	* If this flag is changed, the fullscreen material will be updated as well.
	*
	* @type {Boolean}
	*/
	get renderToScreen() {
		return !this.rtt;
	}
	set renderToScreen(value) {
		if (this.rtt === value) {
			const material = this.fullscreenMaterial;
			if (material !== null) material.needsUpdate = true;
			this.rtt = !value;
		}
	}
	/**
	* Sets the main scene.
	*
	* @type {Scene}
	*/
	set mainScene(value) {}
	/**
	* Sets the main camera.
	*
	* @type {Camera}
	*/
	set mainCamera(value) {}
	/**
	* Sets the renderer
	*
	* @deprecated
	* @param {WebGLRenderer} renderer - The renderer.
	*/
	setRenderer(renderer) {
		this.renderer = renderer;
	}
	/**
	* Indicates whether this pass is enabled.
	*
	* @deprecated Use enabled instead.
	* @return {Boolean} Whether this pass is enabled.
	*/
	isEnabled() {
		return this.enabled;
	}
	/**
	* Enables or disables this pass.
	*
	* @deprecated Use enabled instead.
	* @param {Boolean} value - Whether the pass should be enabled.
	*/
	setEnabled(value) {
		this.enabled = value;
	}
	/**
	* The fullscreen material.
	*
	* @type {Material}
	*/
	get fullscreenMaterial() {
		return this.screen !== null ? this.screen.material : null;
	}
	set fullscreenMaterial(value) {
		let screen = this.screen;
		if (screen !== null) screen.material = value;
		else {
			screen = new Mesh(_Pass.fullscreenGeometry, value);
			screen.frustumCulled = false;
			if (this.scene === null) this.scene = new Scene();
			this.scene.add(screen);
			this.screen = screen;
		}
	}
	/**
	* Returns the current fullscreen material.
	*
	* @deprecated Use fullscreenMaterial instead.
	* @return {Material} The current fullscreen material, or null if there is none.
	*/
	getFullscreenMaterial() {
		return this.fullscreenMaterial;
	}
	/**
	* Sets the fullscreen material.
	*
	* @deprecated Use fullscreenMaterial instead.
	* @protected
	* @param {Material} value - A fullscreen material.
	*/
	setFullscreenMaterial(value) {
		this.fullscreenMaterial = value;
	}
	/**
	* Returns the current depth texture.
	*
	* @return {Texture} The current depth texture, or null if there is none.
	*/
	getDepthTexture() {
		return null;
	}
	/**
	* Sets the depth texture.
	*
	* This method will be called automatically by the {@link EffectComposer}.
	* You may override this method if your pass relies on the depth information of a preceding {@link RenderPass}.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategy} [depthPacking=BasicDepthPacking] - The depth packing.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {}
	/**
	* Renders this pass.
	*
	* This is an abstract method that must be overridden.
	*
	* @abstract
	* @throws {Error} An error is thrown if the method is not overridden.
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		throw new Error("Render method not implemented!");
	}
	/**
	* Sets the size.
	*
	* You may override this method if you want to be informed about the size of the backbuffer/canvas.
	* This method is called before {@link initialize} and every time the size of the {@link EffectComposer} changes.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {}
	/**
	* Performs initialization tasks.
	*
	* This method is called when this pass is added to an {@link EffectComposer}.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {}
	/**
	* Performs a shallow search for disposable properties and deletes them.
	*
	* The {@link EffectComposer} calls this method when it is being destroyed. You can use it independently to free
	* memory when you're certain that you don't need this pass anymore.
	*/
	dispose() {
		for (const key of Object.keys(this)) {
			const property = this[key];
			if (property instanceof WebGLRenderTarget || property instanceof Material || property instanceof Texture || property instanceof _Pass) this[key].dispose();
		}
		if (this.fullscreenMaterial !== null) this.fullscreenMaterial.dispose();
	}
};
var ClearMaskPass = class extends Pass {
	/**
	* Constructs a new clear mask pass.
	*/
	constructor() {
		super("ClearMaskPass", null, null);
		this.needsSwap = false;
	}
	/**
	* Disables the global stencil test.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const stencil = renderer.state.buffers.stencil;
		stencil.setLocked(false);
		stencil.setTest(false);
	}
};
var copy_default = `#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`;
var common_default = `varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}`;
var CopyMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new copy material.
	*/
	constructor() {
		super({
			name: "CopyMaterial",
			defines: {
				COLOR_SPACE_CONVERSION: "1",
				DEPTH_PACKING: "0",
				COLOR_WRITE: "1"
			},
			uniforms: {
				inputBuffer: new Uniform(null),
				depthBuffer: new Uniform(null),
				channelWeights: new Uniform(null),
				opacity: new Uniform(1)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: copy_default,
			vertexShader: common_default
		});
		this.depthFunc = 1;
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	get inputBuffer() {
		return this.uniforms.inputBuffer.value;
	}
	set inputBuffer(value) {
		const colorWrite = value !== null;
		if (this.colorWrite !== colorWrite) {
			if (colorWrite) this.defines.COLOR_WRITE = true;
			else delete this.defines.COLOR_WRITE;
			this.colorWrite = colorWrite;
			this.needsUpdate = true;
		}
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* A depth buffer.
	*
	* @type {Texture}
	*/
	get depthBuffer() {
		return this.uniforms.depthBuffer.value;
	}
	set depthBuffer(value) {
		const depthWrite = value !== null;
		if (this.depthWrite !== depthWrite) {
			if (depthWrite) this.defines.DEPTH_WRITE = true;
			else delete this.defines.DEPTH_WRITE;
			this.depthTest = depthWrite;
			this.depthWrite = depthWrite;
			this.needsUpdate = true;
		}
		this.uniforms.depthBuffer.value = value;
	}
	/**
	* The depth packing strategy of the depth buffer.
	*
	* @type {DepthPackingStrategies}
	*/
	set depthPacking(value) {
		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;
	}
	/**
	* Indicates whether output color space conversion is enabled.
	*
	* @type {Boolean}
	*/
	get colorSpaceConversion() {
		return this.defines.COLOR_SPACE_CONVERSION !== void 0;
	}
	set colorSpaceConversion(value) {
		if (this.colorSpaceConversion !== value) {
			if (value) this.defines.COLOR_SPACE_CONVERSION = true;
			else delete this.defines.COLOR_SPACE_CONVERSION;
			this.needsUpdate = true;
		}
	}
	/**
	* Color channel weights that modulate texels from the input buffer.
	*
	* Set to `null` to disable.
	*
	* @type {Vector4 | null}
	*/
	get channelWeights() {
		return this.uniforms.channelWeights.value;
	}
	set channelWeights(value) {
		if (value !== null) {
			this.defines.USE_WEIGHTS = "1";
			this.uniforms.channelWeights.value = value;
		} else delete this.defines.USE_WEIGHTS;
		this.needsUpdate = true;
	}
	/**
	* Sets the input buffer.
	*
	* @deprecated Use inputBuffer instead.
	* @param {Number} value - The buffer.
	*/
	setInputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Returns the opacity.
	*
	* @deprecated Use opacity instead.
	* @return {Number} The opacity.
	*/
	getOpacity(value) {
		return this.uniforms.opacity.value;
	}
	/**
	* Sets the opacity.
	*
	* @deprecated Use opacity instead.
	* @param {Number} value - The opacity.
	*/
	setOpacity(value) {
		this.uniforms.opacity.value = value;
	}
};
var CopyPass = class extends Pass {
	/**
	* Constructs a new save pass.
	*
	* @param {WebGLRenderTarget} [renderTarget] - A render target.
	* @param {Boolean} [autoResize=true] - Whether the render target size should be updated automatically.
	*/
	constructor(renderTarget, autoResize = true) {
		super("CopyPass");
		this.fullscreenMaterial = new CopyMaterial();
		this.needsSwap = false;
		this.renderTarget = renderTarget;
		if (renderTarget === void 0) {
			this.renderTarget = new WebGLRenderTarget(1, 1, {
				minFilter: LinearFilter,
				magFilter: LinearFilter,
				stencilBuffer: false,
				depthBuffer: false
			});
			this.renderTarget.texture.name = "CopyPass.Target";
		}
		this.autoResize = autoResize;
	}
	/**
	* Enables or disables auto resizing of the render target.
	*
	* @deprecated Use autoResize instead.
	* @type {Boolean}
	*/
	get resize() {
		return this.autoResize;
	}
	set resize(value) {
		this.autoResize = value;
	}
	/**
	* The output texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the output texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Enables or disables auto resizing of the render target.
	*
	* @deprecated Use autoResize instead.
	* @param {Boolean} value - Whether the render target size should be updated automatically.
	*/
	setAutoResizeEnabled(value) {
		this.autoResize = value;
	}
	/**
	* Saves the input buffer.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		this.fullscreenMaterial.inputBuffer = inputBuffer.texture;
		renderer.setRenderTarget(this.renderToScreen ? null : this.renderTarget);
		renderer.render(this.scene, this.camera);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		if (this.autoResize) this.renderTarget.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - A renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		if (frameBufferType !== void 0) {
			this.renderTarget.texture.type = frameBufferType;
			if (frameBufferType !== 1009) this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
			else if (renderer !== null && renderer.outputColorSpace === "srgb") this.renderTarget.texture.colorSpace = SRGBColorSpace;
		}
	}
};
var color = /* @__PURE__ */ new Color();
var ClearPass = class extends Pass {
	/**
	* Constructs a new clear pass.
	*
	* @param {Boolean} [color=true] - Determines whether the color buffer should be cleared.
	* @param {Boolean} [depth=true] - Determines whether the depth buffer should be cleared.
	* @param {Boolean} [stencil=false] - Determines whether the stencil buffer should be cleared.
	*/
	constructor(color2 = true, depth = true, stencil = false) {
		super("ClearPass", null, null);
		this.needsSwap = false;
		this.color = color2;
		this.depth = depth;
		this.stencil = stencil;
		this.overrideClearColor = null;
		this.overrideClearAlpha = -1;
	}
	/**
	* Sets the clear flags.
	*
	* @param {Boolean} color - Whether the color buffer should be cleared.
	* @param {Boolean} depth - Whether the depth buffer should be cleared.
	* @param {Boolean} stencil - Whether the stencil buffer should be cleared.
	*/
	setClearFlags(color2, depth, stencil) {
		this.color = color2;
		this.depth = depth;
		this.stencil = stencil;
	}
	/**
	* Returns the override clear color. Default is null.
	*
	* @deprecated Use overrideClearColor instead.
	* @return {Color} The clear color.
	*/
	getOverrideClearColor() {
		return this.overrideClearColor;
	}
	/**
	* Sets the override clear color.
	*
	* @deprecated Use overrideClearColor instead.
	* @param {Color} value - The clear color.
	*/
	setOverrideClearColor(value) {
		this.overrideClearColor = value;
	}
	/**
	* Returns the override clear alpha. Default is -1.
	*
	* @deprecated Use overrideClearAlpha instead.
	* @return {Number} The clear alpha.
	*/
	getOverrideClearAlpha() {
		return this.overrideClearAlpha;
	}
	/**
	* Sets the override clear alpha.
	*
	* @deprecated Use overrideClearAlpha instead.
	* @param {Number} value - The clear alpha.
	*/
	setOverrideClearAlpha(value) {
		this.overrideClearAlpha = value;
	}
	/**
	* Clears the input buffer or the screen.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const overrideClearColor = this.overrideClearColor;
		const overrideClearAlpha = this.overrideClearAlpha;
		const clearAlpha = renderer.getClearAlpha();
		const hasOverrideClearColor = overrideClearColor !== null;
		const hasOverrideClearAlpha = overrideClearAlpha >= 0;
		if (hasOverrideClearColor) {
			renderer.getClearColor(color);
			renderer.setClearColor(overrideClearColor, hasOverrideClearAlpha ? overrideClearAlpha : clearAlpha);
		} else if (hasOverrideClearAlpha) renderer.setClearAlpha(overrideClearAlpha);
		renderer.setRenderTarget(this.renderToScreen ? null : inputBuffer);
		renderer.clear(this.color, this.depth, this.stencil);
		if (hasOverrideClearColor) renderer.setClearColor(color, clearAlpha);
		else if (hasOverrideClearAlpha) renderer.setClearAlpha(clearAlpha);
	}
};
var MaskPass = class extends Pass {
	/**
	* Constructs a new mask pass.
	*
	* @param {Scene} scene - The scene to render.
	* @param {Camera} camera - The camera to use.
	*/
	constructor(scene, camera) {
		super("MaskPass", scene, camera);
		this.needsSwap = false;
		this.clearPass = new ClearPass(false, false, true);
		this.inverse = false;
	}
	set mainScene(value) {
		this.scene = value;
	}
	set mainCamera(value) {
		this.camera = value;
	}
	/**
	* Indicates whether the mask should be inverted.
	*
	* @type {Boolean}
	*/
	get inverted() {
		return this.inverse;
	}
	set inverted(value) {
		this.inverse = value;
	}
	/**
	* Indicates whether this pass should clear the stencil buffer.
	*
	* @type {Boolean}
	* @deprecated Use clearPass.enabled instead.
	*/
	get clear() {
		return this.clearPass.enabled;
	}
	set clear(value) {
		this.clearPass.enabled = value;
	}
	/**
	* Returns the internal clear pass.
	*
	* @deprecated Use clearPass.enabled instead.
	* @return {ClearPass} The clear pass.
	*/
	getClearPass() {
		return this.clearPass;
	}
	/**
	* Indicates whether the mask is inverted.
	*
	* @deprecated Use inverted instead.
	* @return {Boolean} Whether the mask is inverted.
	*/
	isInverted() {
		return this.inverted;
	}
	/**
	* Enables or disable mask inversion.
	*
	* @deprecated Use inverted instead.
	* @param {Boolean} value - Whether the mask should be inverted.
	*/
	setInverted(value) {
		this.inverted = value;
	}
	/**
	* Renders the effect.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const context = renderer.getContext();
		const buffers = renderer.state.buffers;
		const scene = this.scene;
		const camera = this.camera;
		const clearPass = this.clearPass;
		const writeValue = this.inverted ? 0 : 1;
		const clearValue = 1 - writeValue;
		buffers.color.setMask(false);
		buffers.depth.setMask(false);
		buffers.color.setLocked(true);
		buffers.depth.setLocked(true);
		buffers.stencil.setTest(true);
		buffers.stencil.setOp(context.REPLACE, context.REPLACE, context.REPLACE);
		buffers.stencil.setFunc(context.ALWAYS, writeValue, 0xffffffff);
		buffers.stencil.setClear(clearValue);
		buffers.stencil.setLocked(true);
		if (this.clearPass.enabled) {
			if (this.renderToScreen) clearPass.render(renderer, null);
			else {
				clearPass.render(renderer, inputBuffer);
				clearPass.render(renderer, outputBuffer);
			}
		}
		if (this.renderToScreen) {
			renderer.setRenderTarget(null);
			renderer.render(scene, camera);
		} else {
			renderer.setRenderTarget(inputBuffer);
			renderer.render(scene, camera);
			renderer.setRenderTarget(outputBuffer);
			renderer.render(scene, camera);
		}
		buffers.color.setLocked(false);
		buffers.depth.setLocked(false);
		buffers.stencil.setLocked(false);
		buffers.stencil.setFunc(context.EQUAL, 1, 0xffffffff);
		buffers.stencil.setOp(context.KEEP, context.KEEP, context.KEEP);
		buffers.stencil.setLocked(true);
	}
};
function getSafeSamples(renderer, samples) {
	const gl = renderer.getContext();
	if (samples <= 0 || typeof gl.renderbufferStorageMultisample !== "function") return 0;
	const maxSamples = gl.getParameter(gl.MAX_SAMPLES);
	const safeSamples = Math.min(samples, maxSamples);
	if (safeSamples <= 0) return 0;
	const previousRenderbuffer = gl.getParameter(gl.RENDERBUFFER_BINDING);
	const renderbuffer = gl.createRenderbuffer();
	try {
		gl.bindRenderbuffer(gl.RENDERBUFFER, renderbuffer);
		gl.renderbufferStorageMultisample(gl.RENDERBUFFER, safeSamples, gl.RGBA8, 1, 1);
		return safeSamples;
	} catch (e) {
		return 0;
	} finally {
		gl.bindRenderbuffer(gl.RENDERBUFFER, previousRenderbuffer);
		gl.deleteRenderbuffer(renderbuffer);
	}
}
var MILLISECONDS_TO_SECONDS = .001;
var SECONDS_TO_MILLISECONDS = 1e3;
var Timer = class {
	/**
	* Constructs a new timer.
	*/
	constructor() {
		this.startTime = performance.now();
		this.previousTime = 0;
		this.currentTime = 0;
		this._delta = 0;
		this._elapsed = 0;
		this._fixedDelta = 1e3 / 60;
		this.timescale = 1;
		this.useFixedDelta = false;
		this._autoReset = false;
	}
	/**
	* Enables or disables auto reset based on page visibility.
	*
	* If enabled, the timer will be reset when the page becomes visible. This effectively pauses the timer when the page
	* is hidden. Has no effect if the API is not supported.
	*
	* @type {Boolean}
	* @see https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
	*/
	get autoReset() {
		return this._autoReset;
	}
	set autoReset(value) {
		if (typeof document !== "undefined" && document.hidden !== void 0) {
			if (value) document.addEventListener("visibilitychange", this);
			else document.removeEventListener("visibilitychange", this);
			this._autoReset = value;
		}
	}
	get delta() {
		return this._delta * MILLISECONDS_TO_SECONDS;
	}
	get fixedDelta() {
		return this._fixedDelta * MILLISECONDS_TO_SECONDS;
	}
	set fixedDelta(value) {
		this._fixedDelta = value * SECONDS_TO_MILLISECONDS;
	}
	get elapsed() {
		return this._elapsed * MILLISECONDS_TO_SECONDS;
	}
	/**
	* Updates this timer.
	*
	* @param {Boolean} [timestamp] - The current time in milliseconds.
	*/
	update(timestamp) {
		if (this.useFixedDelta) this._delta = this.fixedDelta;
		else {
			this.previousTime = this.currentTime;
			this.currentTime = (timestamp !== void 0 ? timestamp : performance.now()) - this.startTime;
			this._delta = this.currentTime - this.previousTime;
		}
		this._delta *= this.timescale;
		this._elapsed += this._delta;
	}
	/**
	* Resets this timer.
	*/
	reset() {
		this._delta = 0;
		this._elapsed = 0;
		this.currentTime = performance.now() - this.startTime;
	}
	getDelta() {
		return this.delta;
	}
	getElapsed() {
		return this.elapsed;
	}
	handleEvent(e) {
		if (!document.hidden) this.currentTime = performance.now() - this.startTime;
	}
	dispose() {
		this.autoReset = false;
	}
};
var EffectComposer$1 = class {
	/**
	* Constructs a new effect composer.
	*
	* @param {WebGLRenderer} renderer - The renderer that should be used.
	* @param {Object} [options] - The options.
	* @param {Boolean} [options.depthBuffer=true] - Whether the main render targets should have a depth buffer.
	* @param {Boolean} [options.stencilBuffer=false] - Whether the main render targets should have a stencil buffer.
	* @param {Number} [options.multisampling=0] - The number of samples used for multisample antialiasing. Requires WebGL 2.
	* @param {TextureDataType} [options.frameBufferType=UnsignedByteType] - The type of the internal frame buffers. It's recommended to use HalfFloatType if possible.
	*/
	constructor(renderer = null, { depthBuffer = true, stencilBuffer = false, multisampling = 0, frameBufferType = UnsignedByteType } = {}) {
		this.renderer = null;
		this.inputBuffer = this.createBuffer(depthBuffer, stencilBuffer, frameBufferType, multisampling);
		this.outputBuffer = this.inputBuffer.clone();
		this.copyPass = new CopyPass();
		this.depthRenderTarget = null;
		this.passes = [];
		this.timer = new Timer();
		this.autoRenderToScreen = true;
		this.setRenderer(renderer);
	}
	/**
	* A stable depth texture to be used by depth-aware passes.
	*
	* @type {DepthTexture}
	* @private
	*/
	get stableDepthTexture() {
		return this.depthRenderTarget === null ? null : this.depthRenderTarget.depthTexture;
	}
	/**
	* The current amount of samples used for multisample anti-aliasing.
	*
	* @type {Number}
	*/
	get multisampling() {
		return this.inputBuffer.samples;
	}
	/**
	* Sets the amount of MSAA samples.
	*
	* Requires WebGL 2. Set to zero to disable multisampling.
	*
	* @type {Number}
	*/
	set multisampling(value) {
		const samples = this.renderer === null ? value : getSafeSamples(this.renderer, value);
		if (this.multisampling === samples) return;
		this.inputBuffer.samples = samples;
		this.outputBuffer.samples = samples;
		this.inputBuffer.dispose();
		this.outputBuffer.dispose();
	}
	/**
	* Returns the internal timer.
	*
	* @return {Timer} The timer.
	*/
	getTimer() {
		return this.timer;
	}
	/**
	* Returns the renderer.
	*
	* @return {WebGLRenderer} The renderer.
	*/
	getRenderer() {
		return this.renderer;
	}
	/**
	* Sets the renderer.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	*/
	setRenderer(renderer) {
		this.renderer = renderer;
		if (renderer !== null) {
			const size = renderer.getSize(new Vector2());
			const alpha = renderer.getContext().getContextAttributes().alpha;
			const frameBufferType = this.inputBuffer.texture.type;
			if (frameBufferType === 1009 && renderer.outputColorSpace === "srgb") {
				this.inputBuffer.texture.colorSpace = SRGBColorSpace;
				this.outputBuffer.texture.colorSpace = SRGBColorSpace;
				this.inputBuffer.dispose();
				this.outputBuffer.dispose();
			}
			const samples = this.multisampling;
			this.multisampling = samples;
			renderer.autoClear = false;
			this.setSize(size.width, size.height);
			for (const pass of this.passes) pass.initialize(renderer, alpha, frameBufferType);
		}
	}
	/**
	* Replaces the current renderer with the given one.
	*
	* The auto clear mechanism of the provided renderer will be disabled. If the new render size differs from the
	* previous one, all passes will be updated.
	*
	* By default, the DOM element of the current renderer will automatically be removed from its parent node and the DOM
	* element of the new renderer will take its place.
	*
	* @deprecated Use setRenderer instead.
	* @param {WebGLRenderer} renderer - The new renderer.
	* @param {Boolean} updateDOM - Indicates whether the old canvas should be replaced by the new one in the DOM.
	* @return {WebGLRenderer} The old renderer.
	*/
	replaceRenderer(renderer, updateDOM = true) {
		const oldRenderer = this.renderer;
		const parent = oldRenderer.domElement.parentNode;
		this.setRenderer(renderer);
		if (updateDOM && parent !== null) {
			parent.removeChild(oldRenderer.domElement);
			parent.appendChild(renderer.domElement);
		}
		return oldRenderer;
	}
	/**
	* Creates a depth texture attachment that will be provided to all passes.
	*
	* To prevent errors or incorrect behavior when the same depth buffer is attached to the input and output buffers,
	* a separate stable depth target is created alongside the ping-pong buffers. All passes receive the stable target's
	* depth texture, which is never used as a render output and therefore cannot create a feedback loop.  The stable
	* texture is populated each frame via blitFramebuffer immediately before the first buffer swap.
	*
	* @private
	*/
	createDepthTexture() {
		const inputDepthTexture = new DepthTexture();
		inputDepthTexture.name = "EffectComposer.InputDepth";
		if (this.inputBuffer.stencilBuffer) {
			inputDepthTexture.format = DepthStencilFormat;
			inputDepthTexture.type = UnsignedInt248Type;
		} else inputDepthTexture.type = FloatType;
		const outputDepthTexture = new DepthTexture();
		outputDepthTexture.format = inputDepthTexture.format;
		outputDepthTexture.type = inputDepthTexture.type;
		outputDepthTexture.name = "EffectComposer.OutputDepth";
		const stableDepthTexture = new DepthTexture();
		stableDepthTexture.format = inputDepthTexture.format;
		stableDepthTexture.type = inputDepthTexture.type;
		stableDepthTexture.name = "EffectComposer.StableDepth";
		this.inputBuffer.depthTexture = inputDepthTexture;
		this.outputBuffer.depthTexture = outputDepthTexture;
		this.inputBuffer.dispose();
		this.outputBuffer.dispose();
		const { width, height } = this.inputBuffer;
		this.depthRenderTarget = new WebGLRenderTarget(width, height, {
			depthBuffer: true,
			stencilBuffer: this.inputBuffer.stencilBuffer,
			depthTexture: stableDepthTexture
		});
	}
	/**
	* Copies the depth buffer from the src render target into the stable depth target.
	*
	* @private
	* @param {WebGLRenderTarget} renderTarget - The render target whose depth buffer should be copied.
	*/
	blitDepthBuffer(renderTarget) {
		const renderer = this.renderer;
		const depthRenderTarget = this.depthRenderTarget;
		const props = renderer.properties;
		const gl = renderer.getContext();
		renderer.setRenderTarget(depthRenderTarget);
		const srcFBO = props.get(renderTarget).__webglFramebuffer;
		const dstFBO = props.get(depthRenderTarget).__webglFramebuffer;
		const blitMask = renderTarget.stencilBuffer ? gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT : gl.DEPTH_BUFFER_BIT;
		gl.bindFramebuffer(gl.READ_FRAMEBUFFER, srcFBO);
		gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, dstFBO);
		gl.blitFramebuffer(0, 0, renderTarget.width, renderTarget.height, 0, 0, depthRenderTarget.width, depthRenderTarget.height, blitMask, gl.NEAREST);
		gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
		gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
		renderer.setRenderTarget(null);
	}
	/**
	* Deletes the current depth texture.
	*
	* @private
	*/
	deleteDepthTexture() {
		const stableDepthTexture = this.stableDepthTexture;
		for (const pass of this.passes) if (pass.getDepthTexture() === stableDepthTexture) pass.setDepthTexture(null);
		if (this.depthRenderTarget !== null) {
			this.depthRenderTarget.dispose();
			this.depthRenderTarget = null;
		}
		if (this.inputBuffer.depthTexture !== null) {
			this.inputBuffer.depthTexture.dispose();
			this.inputBuffer.depthTexture = null;
		}
		if (this.outputBuffer.depthTexture !== null) {
			this.outputBuffer.depthTexture.dispose();
			this.outputBuffer.depthTexture = null;
		}
	}
	/**
	* Creates a new render target.
	*
	* @private
	* @param {Boolean} depthBuffer - Whether the render target should have a depth buffer.
	* @param {Boolean} stencilBuffer - Whether the render target should have a stencil buffer.
	* @param {Number} type - The frame buffer type.
	* @param {Number} multisampling - The number of samples to use for antialiasing.
	* @return {WebGLRenderTarget} A new render target that equals the renderer's canvas.
	*/
	createBuffer(depthBuffer, stencilBuffer, type, multisampling) {
		const renderer = this.renderer;
		const size = renderer === null ? new Vector2() : renderer.getDrawingBufferSize(new Vector2());
		const renderTarget = new WebGLRenderTarget(size.width, size.height, {
			minFilter: LinearFilter,
			magFilter: LinearFilter,
			samples: multisampling,
			stencilBuffer,
			depthBuffer,
			type
		});
		if (type === 1009 && renderer !== null && renderer.outputColorSpace === "srgb") renderTarget.texture.colorSpace = SRGBColorSpace;
		renderTarget.texture.name = "EffectComposer.Buffer";
		renderTarget.texture.generateMipmaps = false;
		return renderTarget;
	}
	/**
	* Can be used to change the main scene for all registered passes and effects.
	*
	* @param {Scene} scene - The scene.
	*/
	setMainScene(scene) {
		for (const pass of this.passes) pass.mainScene = scene;
	}
	/**
	* Can be used to change the main camera for all registered passes and effects.
	*
	* @param {Camera} camera - The camera.
	*/
	setMainCamera(camera) {
		for (const pass of this.passes) pass.mainCamera = camera;
	}
	/**
	* Adds a pass, optionally at a specific index.
	*
	* @param {Pass} pass - A new pass.
	* @param {Number} [index] - An index at which the pass should be inserted.
	*/
	addPass(pass, index) {
		const passes = this.passes;
		const renderer = this.renderer;
		const drawingBufferSize = renderer.getDrawingBufferSize(new Vector2());
		const alpha = renderer.getContext().getContextAttributes().alpha;
		const frameBufferType = this.inputBuffer.texture.type;
		pass.renderer = renderer;
		pass.setSize(drawingBufferSize.width, drawingBufferSize.height);
		pass.initialize(renderer, alpha, frameBufferType);
		if (this.autoRenderToScreen) {
			if (passes.length > 0) passes[passes.length - 1].renderToScreen = false;
			if (pass.renderToScreen) this.autoRenderToScreen = false;
		}
		if (index !== void 0) passes.splice(index, 0, pass);
		else passes.push(pass);
		if (this.autoRenderToScreen) passes[passes.length - 1].renderToScreen = true;
		if (pass.needsDepthTexture || this.depthRenderTarget !== null) {
			if (this.depthRenderTarget === null) {
				this.createDepthTexture();
				for (const existingPass of passes) existingPass.setDepthTexture(this.stableDepthTexture);
			} else pass.setDepthTexture(this.stableDepthTexture);
		}
	}
	/**
	* Removes a pass.
	*
	* @param {Pass} pass - The pass.
	*/
	removePass(pass) {
		const passes = this.passes;
		const index = passes.indexOf(pass);
		if (index !== -1 && passes.splice(index, 1).length > 0) {
			const stableDepthTexture = this.stableDepthTexture;
			if (stableDepthTexture !== null) {
				const reducer = (a, b) => a || b.needsDepthTexture;
				if (!passes.reduce(reducer, false)) {
					if (pass.getDepthTexture() === stableDepthTexture) pass.setDepthTexture(null);
					this.deleteDepthTexture();
				}
			}
			if (this.autoRenderToScreen) {
				if (index === passes.length) {
					pass.renderToScreen = false;
					if (passes.length > 0) passes[passes.length - 1].renderToScreen = true;
				}
			}
		}
	}
	/**
	* Removes all passes.
	*/
	removeAllPasses() {
		const passes = this.passes;
		this.deleteDepthTexture();
		if (passes.length > 0) {
			if (this.autoRenderToScreen) passes[passes.length - 1].renderToScreen = false;
			this.passes = [];
		}
	}
	/**
	* Renders all enabled passes in the order in which they were added.
	*
	* @param {Number} [deltaTime] - The time since the last frame in seconds.
	*/
	render(deltaTime) {
		const renderer = this.renderer;
		const copyPass = this.copyPass;
		let inputBuffer = this.inputBuffer;
		let outputBuffer = this.outputBuffer;
		let buffer;
		let stencilTest = false;
		if (deltaTime === void 0) {
			this.timer.update();
			deltaTime = this.timer.getDelta();
		}
		for (const pass of this.passes) {
			if (!pass.enabled) continue;
			pass.render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest);
			if (pass.needsDepthBlit) {
				if (this.depthRenderTarget !== null) this.blitDepthBuffer(inputBuffer);
			}
			if (pass.needsSwap) {
				if (stencilTest) {
					copyPass.renderToScreen = pass.renderToScreen;
					const context = renderer.getContext();
					const stencil = renderer.state.buffers.stencil;
					stencil.setFunc(context.NOTEQUAL, 1, 0xffffffff);
					copyPass.render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest);
					stencil.setFunc(context.EQUAL, 1, 0xffffffff);
				}
				buffer = inputBuffer;
				inputBuffer = outputBuffer;
				outputBuffer = buffer;
			}
			if (pass instanceof MaskPass) stencilTest = true;
			else if (pass instanceof ClearMaskPass) stencilTest = false;
		}
	}
	/**
	* Sets the size of the buffers, passes and the renderer.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	* @param {Boolean} [updateStyle] - Determines whether the style of the canvas should be updated.
	*/
	setSize(width, height, updateStyle) {
		const renderer = this.renderer;
		const currentSize = renderer.getSize(new Vector2());
		if (width === void 0 || height === void 0) {
			width = currentSize.width;
			height = currentSize.height;
		}
		if (currentSize.width !== width || currentSize.height !== height) renderer.setSize(width, height, updateStyle);
		const drawingBufferSize = renderer.getDrawingBufferSize(new Vector2());
		this.inputBuffer.setSize(drawingBufferSize.width, drawingBufferSize.height);
		this.outputBuffer.setSize(drawingBufferSize.width, drawingBufferSize.height);
		if (this.depthRenderTarget !== null) this.depthRenderTarget.setSize(drawingBufferSize.width, drawingBufferSize.height);
		for (const pass of this.passes) pass.setSize(drawingBufferSize.width, drawingBufferSize.height);
	}
	/**
	* Resets this composer by deleting all passes and creating new buffers.
	*/
	reset() {
		this.dispose();
		this.autoRenderToScreen = true;
	}
	/**
	* Disposes this composer and all passes.
	*/
	dispose() {
		for (const pass of this.passes) pass.dispose();
		this.deleteDepthTexture();
		this.inputBuffer.dispose();
		this.outputBuffer.dispose();
		this.copyPass.dispose();
		this.timer.dispose();
		this.passes = [];
		Pass.fullscreenGeometry.dispose();
	}
};
var EffectAttribute = {
	NONE: 0,
	DEPTH: 1,
	CONVOLUTION: 2
};
var EffectShaderSection = {
	FRAGMENT_HEAD: "FRAGMENT_HEAD",
	FRAGMENT_MAIN_UV: "FRAGMENT_MAIN_UV",
	FRAGMENT_MAIN_IMAGE: "FRAGMENT_MAIN_IMAGE",
	VERTEX_HEAD: "VERTEX_HEAD",
	VERTEX_MAIN_SUPPORT: "VERTEX_MAIN_SUPPORT"
};
var EffectShaderData = class {
	/**
	* Constructs new shader data.
	*/
	constructor() {
		this.shaderParts = /* @__PURE__ */ new Map([
			[EffectShaderSection.FRAGMENT_HEAD, null],
			[EffectShaderSection.FRAGMENT_MAIN_UV, null],
			[EffectShaderSection.FRAGMENT_MAIN_IMAGE, null],
			[EffectShaderSection.VERTEX_HEAD, null],
			[EffectShaderSection.VERTEX_MAIN_SUPPORT, null]
		]);
		this.defines = /* @__PURE__ */ new Map();
		this.uniforms = /* @__PURE__ */ new Map();
		this.blendModes = /* @__PURE__ */ new Map();
		this.extensions = /* @__PURE__ */ new Set();
		this.attributes = EffectAttribute.NONE;
		this.varyings = /* @__PURE__ */ new Set();
		this.uvTransformation = false;
		this.readDepth = false;
		this.colorSpace = LinearSRGBColorSpace;
	}
};
var workaroundEnabled = false;
var OverrideMaterialManager = class {
	/**
	* Constructs a new override material manager.
	*
	* @param {Material} [material=null] - An override material.
	*/
	constructor(material = null) {
		this.originalMaterials = /* @__PURE__ */ new Map();
		this.material = null;
		this.materials = null;
		this.materialsBackSide = null;
		this.materialsDoubleSide = null;
		this.materialsFlatShaded = null;
		this.materialsFlatShadedBackSide = null;
		this.materialsFlatShadedDoubleSide = null;
		this.setMaterial(material);
		this.meshCount = 0;
		this.replaceMaterial = (node) => {
			if (node.isMesh) {
				let materials;
				if (node.material.flatShading) switch (node.material.side) {
					case 2:
						materials = this.materialsFlatShadedDoubleSide;
						break;
					case 1:
						materials = this.materialsFlatShadedBackSide;
						break;
					default: materials = this.materialsFlatShaded;
				}
				else switch (node.material.side) {
					case 2:
						materials = this.materialsDoubleSide;
						break;
					case 1:
						materials = this.materialsBackSide;
						break;
					default: materials = this.materials;
				}
				this.originalMaterials.set(node, node.material);
				if (node.isSkinnedMesh) node.material = materials[2];
				else if (node.isInstancedMesh) node.material = materials[1];
				else node.material = materials[0];
				++this.meshCount;
			}
		};
	}
	/**
	* Clones the given material.
	*
	* @private
	* @param {Material} material - The material.
	* @return {Material} The cloned material.
	*/
	cloneMaterial(material) {
		if (!(material instanceof ShaderMaterial)) return material.clone();
		const uniforms = material.uniforms;
		const textureUniforms = /* @__PURE__ */ new Map();
		for (const key in uniforms) {
			const value = uniforms[key].value;
			if (value.isRenderTargetTexture) {
				uniforms[key].value = null;
				textureUniforms.set(key, value);
			}
		}
		const clone = material.clone();
		for (const entry of textureUniforms) {
			uniforms[entry[0]].value = entry[1];
			clone.uniforms[entry[0]].value = entry[1];
		}
		return clone;
	}
	/**
	* Sets the override material.
	*
	* @param {Material} material - The material.
	*/
	setMaterial(material) {
		this.disposeMaterials();
		this.material = material;
		if (material !== null) {
			const materials = this.materials = [
				this.cloneMaterial(material),
				this.cloneMaterial(material),
				this.cloneMaterial(material)
			];
			for (const m2 of materials) {
				m2.uniforms = Object.assign({}, material.uniforms);
				m2.side = 0;
			}
			materials[2].skinning = true;
			this.materialsBackSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.side = 1;
				return c2;
			});
			this.materialsDoubleSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.side = 2;
				return c2;
			});
			this.materialsFlatShaded = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.flatShading = true;
				return c2;
			});
			this.materialsFlatShadedBackSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.flatShading = true;
				c2.side = 1;
				return c2;
			});
			this.materialsFlatShadedDoubleSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.flatShading = true;
				c2.side = 2;
				return c2;
			});
		}
	}
	/**
	* Renders the scene with the override material.
	*
	* @private
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Scene} scene - A scene.
	* @param {Camera} camera - A camera.
	*/
	render(renderer, scene, camera) {
		const shadowMapEnabled = renderer.shadowMap.enabled;
		renderer.shadowMap.enabled = false;
		if (workaroundEnabled) {
			const originalMaterials = this.originalMaterials;
			this.meshCount = 0;
			scene.traverse(this.replaceMaterial);
			renderer.render(scene, camera);
			for (const entry of originalMaterials) entry[0].material = entry[1];
			if (this.meshCount !== originalMaterials.size) originalMaterials.clear();
		} else {
			const overrideMaterial = scene.overrideMaterial;
			scene.overrideMaterial = this.material;
			renderer.render(scene, camera);
			scene.overrideMaterial = overrideMaterial;
		}
		renderer.shadowMap.enabled = shadowMapEnabled;
	}
	/**
	* Deletes cloned override materials.
	*
	* @private
	*/
	disposeMaterials() {
		if (this.material !== null) {
			const materials = this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);
			for (const m2 of materials) m2.dispose();
		}
	}
	/**
	* Performs cleanup tasks.
	*/
	dispose() {
		this.originalMaterials.clear();
		this.disposeMaterials();
	}
	/**
	* Indicates whether the override material workaround is enabled.
	*
	* @type {Boolean}
	*/
	static get workaroundEnabled() {
		return workaroundEnabled;
	}
	/**
	* Enables or disables the override material workaround globally.
	*
	* This only affects post processing passes and effects.
	*
	* @type {Boolean}
	*/
	static set workaroundEnabled(value) {
		workaroundEnabled = value;
	}
};
var AUTO_SIZE = -1;
var Resolution = class extends EventDispatcher {
	/**
	* Constructs a new resolution.
	*
	* @param {Resizable} [resizable=null] - Deprecated. Use `addEventListener("change", listener)` instead.
	* @param {Number} [width=Resolution.AUTO_SIZE] - The preferred width.
	* @param {Number} [height=Resolution.AUTO_SIZE] - The preferred height.
	* @param {Number} [scale=1.0] - A resolution scale.
	*/
	constructor(resizable = null, width = AUTO_SIZE, height = AUTO_SIZE, scale = 1) {
		super();
		if (resizable !== null) this.addEventListener("change", () => resizable.setSize(this.baseSize.width, this.baseSize.height));
		this.baseSize = new Vector2(1, 1);
		this.preferredSize = new Vector2(width, height);
		this.target = this.preferredSize;
		this.s = scale;
		this.effectiveSize = new Vector2();
		this.addEventListener("change", () => this.updateEffectiveSize());
		this.updateEffectiveSize();
	}
	/**
	* Calculates the effective size.
	*
	* @private
	*/
	updateEffectiveSize() {
		const base = this.baseSize;
		const preferred = this.preferredSize;
		const effective = this.effectiveSize;
		const scale = this.scale;
		if (preferred.width !== AUTO_SIZE) effective.width = preferred.width;
		else if (preferred.height !== AUTO_SIZE) effective.width = Math.round(preferred.height * (base.width / Math.max(base.height, 1)));
		else effective.width = Math.round(base.width * scale);
		if (preferred.height !== AUTO_SIZE) effective.height = preferred.height;
		else if (preferred.width !== AUTO_SIZE) effective.height = Math.round(preferred.width / Math.max(base.width / Math.max(base.height, 1), 1));
		else effective.height = Math.round(base.height * scale);
	}
	/**
	* The effective width.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base width will be returned.
	*
	* @type {Number}
	*/
	get width() {
		return this.effectiveSize.width;
	}
	set width(value) {
		this.preferredWidth = value;
	}
	/**
	* The effective height.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base height will be returned.
	*
	* @type {Number}
	*/
	get height() {
		return this.effectiveSize.height;
	}
	set height(value) {
		this.preferredHeight = value;
	}
	/**
	* Returns the effective width.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base width will be returned.
	*
	* @deprecated Use width instead.
	* @return {Number} The effective width.
	*/
	getWidth() {
		return this.width;
	}
	/**
	* Returns the effective height.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base height will be returned.
	*
	* @deprecated Use height instead.
	* @return {Number} The effective height.
	*/
	getHeight() {
		return this.height;
	}
	/**
	* The resolution scale.
	*
	* @type {Number}
	*/
	get scale() {
		return this.s;
	}
	set scale(value) {
		if (this.s !== value) {
			this.s = value;
			this.preferredSize.setScalar(AUTO_SIZE);
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the current resolution scale.
	*
	* @deprecated Use scale instead.
	* @return {Number} The scale.
	*/
	getScale() {
		return this.scale;
	}
	/**
	* Sets the resolution scale.
	*
	* Also sets the preferred resolution to {@link Resizer.AUTO_SIZE}.
	*
	* @deprecated Use scale instead.
	* @param {Number} value - The scale.
	*/
	setScale(value) {
		this.scale = value;
	}
	/**
	* The base width.
	*
	* @type {Number}
	*/
	get baseWidth() {
		return this.baseSize.width;
	}
	set baseWidth(value) {
		if (this.baseSize.width !== value) {
			this.baseSize.width = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the base width.
	*
	* @deprecated Use baseWidth instead.
	* @return {Number} The base width.
	*/
	getBaseWidth() {
		return this.baseWidth;
	}
	/**
	* Sets the base width.
	*
	* @deprecated Use baseWidth instead.
	* @param {Number} value - The width.
	*/
	setBaseWidth(value) {
		this.baseWidth = value;
	}
	/**
	* The base height.
	*
	* @type {Number}
	*/
	get baseHeight() {
		return this.baseSize.height;
	}
	set baseHeight(value) {
		if (this.baseSize.height !== value) {
			this.baseSize.height = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the base height.
	*
	* @deprecated Use baseHeight instead.
	* @return {Number} The base height.
	*/
	getBaseHeight() {
		return this.baseHeight;
	}
	/**
	* Sets the base height.
	*
	* @deprecated Use baseHeight instead.
	* @param {Number} value - The height.
	*/
	setBaseHeight(value) {
		this.baseHeight = value;
	}
	/**
	* Sets the base size.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setBaseSize(width, height) {
		if (this.baseSize.width !== width || this.baseSize.height !== height) {
			this.baseSize.set(width, height);
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* The preferred width.
	*
	* @type {Number}
	*/
	get preferredWidth() {
		return this.preferredSize.width;
	}
	set preferredWidth(value) {
		if (this.preferredSize.width !== value) {
			this.preferredSize.width = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the preferred width.
	*
	* @deprecated Use preferredWidth instead.
	* @return {Number} The preferred width.
	*/
	getPreferredWidth() {
		return this.preferredWidth;
	}
	/**
	* Sets the preferred width.
	*
	* Use {@link Resizer.AUTO_SIZE} to automatically calculate the width based on the height and aspect ratio.
	*
	* @deprecated Use preferredWidth instead.
	* @param {Number} value - The width.
	*/
	setPreferredWidth(value) {
		this.preferredWidth = value;
	}
	/**
	* The preferred height.
	*
	* @type {Number}
	*/
	get preferredHeight() {
		return this.preferredSize.height;
	}
	set preferredHeight(value) {
		if (this.preferredSize.height !== value) {
			this.preferredSize.height = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the preferred height.
	*
	* @deprecated Use preferredHeight instead.
	* @return {Number} The preferred height.
	*/
	getPreferredHeight() {
		return this.preferredHeight;
	}
	/**
	* Sets the preferred height.
	*
	* Use {@link Resizer.AUTO_SIZE} to automatically calculate the height based on the width and aspect ratio.
	*
	* @deprecated Use preferredHeight instead.
	* @param {Number} value - The height.
	*/
	setPreferredHeight(value) {
		this.preferredHeight = value;
	}
	/**
	* Sets the preferred size.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setPreferredSize(width, height) {
		if (this.preferredSize.width !== width || this.preferredSize.height !== height) {
			this.preferredSize.set(width, height);
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Copies the given resolution.
	*
	* @param {Resolution} resolution - The resolution.
	*/
	copy(resolution) {
		this.s = resolution.scale;
		this.baseSize.set(resolution.baseWidth, resolution.baseHeight);
		this.preferredSize.set(resolution.preferredWidth, resolution.preferredHeight);
		this.dispatchEvent({ type: "change" });
	}
	/**
	* An auto sizing constant.
	*
	* Can be used to automatically calculate the width or height based on the original aspect ratio.
	*
	* @type {Number}
	*/
	static get AUTO_SIZE() {
		return AUTO_SIZE;
	}
};
var BlendFunction = {
	SKIP: 9,
	SET: 30,
	ADD: 0,
	ALPHA: 1,
	AVERAGE: 2,
	COLOR: 3,
	COLOR_BURN: 4,
	COLOR_DODGE: 5,
	DARKEN: 6,
	DIFFERENCE: 7,
	DIVIDE: 8,
	DST: 9,
	EXCLUSION: 10,
	HARD_LIGHT: 11,
	HARD_MIX: 12,
	HUE: 13,
	INVERT: 14,
	INVERT_RGB: 15,
	LIGHTEN: 16,
	LINEAR_BURN: 17,
	LINEAR_DODGE: 18,
	LINEAR_LIGHT: 19,
	LUMINOSITY: 20,
	MULTIPLY: 21,
	NEGATION: 22,
	NORMAL: 23,
	OVERLAY: 24,
	PIN_LIGHT: 25,
	REFLECT: 26,
	SATURATION: 27,
	SCREEN: 28,
	SOFT_LIGHT: 29,
	SRC: 30,
	SUBTRACT: 31,
	VIVID_LIGHT: 32
};
var blendFunctions = /* @__PURE__ */ new Map([
	[BlendFunction.ADD, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.ALPHA, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`],
	[BlendFunction.AVERAGE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.COLOR, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.COLOR_BURN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.COLOR_DODGE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DARKEN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DIFFERENCE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DIVIDE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DST, null],
	[BlendFunction.EXCLUSION, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.HARD_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.HARD_MIX, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.HUE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.INVERT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.INVERT_RGB, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LIGHTEN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LINEAR_BURN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LINEAR_DODGE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LINEAR_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LUMINOSITY, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.MULTIPLY, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.NEGATION, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.NORMAL, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`],
	[BlendFunction.OVERLAY, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.PIN_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.REFLECT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SATURATION, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SCREEN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SOFT_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SRC, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`],
	[BlendFunction.SUBTRACT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.VIVID_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`]
]);
var BlendMode = class extends EventDispatcher {
	/**
	* Constructs a new blend mode.
	*
	* @param {BlendFunction} blendFunction - The blend function.
	* @param {Number} opacity - The opacity of the color that will be blended with the base color.
	*/
	constructor(blendFunction, opacity = 1) {
		super();
		this._blendFunction = blendFunction;
		this.opacity = new Uniform(opacity);
	}
	/**
	* Returns the opacity.
	*
	* @return {Number} The opacity.
	*/
	getOpacity() {
		return this.opacity.value;
	}
	/**
	* Sets the opacity.
	*
	* @param {Number} value - The opacity.
	*/
	setOpacity(value) {
		this.opacity.value = value;
	}
	/**
	* The blend function.
	*
	* @type {BlendFunction}
	*/
	get blendFunction() {
		return this._blendFunction;
	}
	set blendFunction(value) {
		this._blendFunction = value;
		this.dispatchEvent({ type: "change" });
	}
	/**
	* Returns the blend function.
	*
	* @deprecated Use blendFunction instead.
	* @return {BlendFunction} The blend function.
	*/
	getBlendFunction() {
		return this.blendFunction;
	}
	/**
	* Sets the blend function.
	*
	* @deprecated Use blendFunction instead.
	* @param {BlendFunction} value - The blend function.
	*/
	setBlendFunction(value) {
		this.blendFunction = value;
	}
	/**
	* Returns the blend function shader code.
	*
	* @return {String} The blend function shader code.
	*/
	getShaderCode() {
		return blendFunctions.get(this.blendFunction);
	}
};
var Effect = class extends EventDispatcher {
	/**
	* Constructs a new effect.
	*
	* @param {String} name - The name of this effect. Doesn't have to be unique.
	* @param {String} fragmentShader - The fragment shader. This shader is required.
	* @param {Object} [options] - Additional options.
	* @param {EffectAttribute} [options.attributes=EffectAttribute.NONE] - The effect attributes that determine the execution priority and resource requirements.
	* @param {BlendFunction} [options.blendFunction=BlendFunction.NORMAL] - The blend function of this effect.
	* @param {Map<String, String>} [options.defines] - Custom preprocessor macro definitions. Keys are names and values are code.
	* @param {Map<String, Uniform>} [options.uniforms] - Custom shader uniforms. Keys are names and values are uniforms.
	* @param {Set<WebGLExtension>} [options.extensions] - WebGL extensions.
	* @param {String} [options.vertexShader=null] - The vertex shader. Most effects don't need one.
	*/
	constructor(name, fragmentShader, { attributes = EffectAttribute.NONE, blendFunction = BlendFunction.NORMAL, defines = /* @__PURE__ */ new Map(), uniforms = /* @__PURE__ */ new Map(), extensions = null, vertexShader = null } = {}) {
		super();
		this.name = name;
		this.renderer = null;
		this.attributes = attributes;
		this.fragmentShader = fragmentShader;
		this.vertexShader = vertexShader;
		this.defines = defines;
		this.uniforms = uniforms;
		this.extensions = extensions;
		this.blendMode = new BlendMode(blendFunction);
		this.blendMode.addEventListener("change", (event) => this.setChanged());
		this._inputColorSpace = LinearSRGBColorSpace;
		this._outputColorSpace = "";
	}
	/**
	* The input color space.
	*
	* @type {ColorSpace}
	* @experimental
	*/
	get inputColorSpace() {
		return this._inputColorSpace;
	}
	/**
	* @type {ColorSpace}
	* @protected
	* @experimental
	*/
	set inputColorSpace(value) {
		this._inputColorSpace = value;
		this.setChanged();
	}
	/**
	* The output color space.
	*
	* Should only be changed if this effect converts the input colors to a different color space.
	*
	* @type {ColorSpace}
	* @experimental
	*/
	get outputColorSpace() {
		return this._outputColorSpace;
	}
	/**
	* @type {ColorSpace}
	* @protected
	* @experimental
	*/
	set outputColorSpace(value) {
		this._outputColorSpace = value;
		this.setChanged();
	}
	/**
	* Sets the main scene.
	*
	* @type {Scene}
	*/
	set mainScene(value) {}
	/**
	* Sets the main camera.
	*
	* @type {Camera}
	*/
	set mainCamera(value) {}
	/**
	* Returns the name of this effect.
	*
	* @deprecated Use name instead.
	* @return {String} The name.
	*/
	getName() {
		return this.name;
	}
	/**
	* Sets the renderer.
	*
	* @deprecated
	* @param {WebGLRenderer} renderer - The renderer.
	*/
	setRenderer(renderer) {
		this.renderer = renderer;
	}
	/**
	* Returns the preprocessor macro definitions.
	*
	* @deprecated Use defines instead.
	* @return {Map<String, String>} The extensions.
	*/
	getDefines() {
		return this.defines;
	}
	/**
	* Returns the uniforms of this effect.
	*
	* @deprecated Use uniforms instead.
	* @return {Map<String, Uniform>} The extensions.
	*/
	getUniforms() {
		return this.uniforms;
	}
	/**
	* Returns the WebGL extensions that are required by this effect.
	*
	* @deprecated Use extensions instead.
	* @return {Set<WebGLExtension>} The extensions.
	*/
	getExtensions() {
		return this.extensions;
	}
	/**
	* Returns the blend mode.
	*
	* The result of this effect will be blended with the result of the previous effect using this blend mode.
	*
	* @deprecated Use blendMode instead.
	* @return {BlendMode} The blend mode.
	*/
	getBlendMode() {
		return this.blendMode;
	}
	/**
	* Returns the effect attributes.
	*
	* @return {EffectAttribute} The attributes.
	*/
	getAttributes() {
		return this.attributes;
	}
	/**
	* Sets the effect attributes.
	*
	* Effects that have the same attributes will be executed in the order in which they were registered. Some attributes
	* imply a higher priority.
	*
	* @protected
	* @param {EffectAttribute} attributes - The attributes.
	*/
	setAttributes(attributes) {
		this.attributes = attributes;
		this.setChanged();
	}
	/**
	* Returns the fragment shader.
	*
	* @return {String} The fragment shader.
	*/
	getFragmentShader() {
		return this.fragmentShader;
	}
	/**
	* Sets the fragment shader.
	*
	* @protected
	* @param {String} fragmentShader - The fragment shader.
	*/
	setFragmentShader(fragmentShader) {
		this.fragmentShader = fragmentShader;
		this.setChanged();
	}
	/**
	* Returns the vertex shader.
	*
	* @return {String} The vertex shader.
	*/
	getVertexShader() {
		return this.vertexShader;
	}
	/**
	* Sets the vertex shader.
	*
	* @protected
	* @param {String} vertexShader - The vertex shader.
	*/
	setVertexShader(vertexShader) {
		this.vertexShader = vertexShader;
		this.setChanged();
	}
	/**
	* Informs the associated {@link EffectPass} that this effect requires a shader recompilation.
	*
	* Should be called after changing macros or extensions and after adding/removing uniforms.
	*
	* @protected
	*/
	setChanged() {
		this.dispatchEvent({ type: "change" });
	}
	/**
	* Sets the depth texture.
	*
	* You may override this method if your effect requires direct access to the depth texture that is bound to the
	* associated {@link EffectPass}.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {}
	/**
	* Updates this effect by performing supporting operations.
	*
	* This method is called by the {@link EffectPass} right before the main fullscreen render operation, even if the
	* blend function is set to `SKIP`.
	*
	* You may override this method if you need to update custom uniforms or render additional off-screen textures.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	*/
	update(renderer, inputBuffer, deltaTime) {}
	/**
	* Updates the size of this effect.
	*
	* You may override this method if you want to be informed about the size of the backbuffer/canvas.
	* This method is called before {@link initialize} and every time the size of the {@link EffectComposer} changes.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {}
	/**
	* Performs initialization tasks.
	*
	* This method is called when the associated {@link EffectPass} is added to an {@link EffectComposer}.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	* @example if(!alpha && frameBufferType === UnsignedByteType) { this.myRenderTarget.texture.format = RGBFormat; }
	*/
	initialize(renderer, alpha, frameBufferType) {}
	/**
	* Performs a shallow search for properties that define a dispose method and deletes them.
	*
	* The {@link EffectComposer} calls this method when it is being destroyed.
	*/
	dispose() {
		for (const key of Object.keys(this)) {
			const property = this[key];
			if (property instanceof WebGLRenderTarget || property instanceof Material || property instanceof Texture || property instanceof Pass) this[key].dispose();
		}
	}
};
var KernelSize = {
	VERY_SMALL: 0,
	SMALL: 1,
	MEDIUM: 2,
	LARGE: 3,
	VERY_LARGE: 4,
	HUGE: 5
};
var convolution_kawase_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`;
var convolution_kawase_default2 = `uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}`;
var kernelPresets = [
	new Float32Array([0, 0]),
	new Float32Array([
		0,
		1,
		1
	]),
	new Float32Array([
		0,
		1,
		1,
		2
	]),
	new Float32Array([
		0,
		1,
		2,
		2,
		3
	]),
	new Float32Array([
		0,
		1,
		2,
		3,
		4,
		4,
		5
	]),
	new Float32Array([
		0,
		1,
		2,
		3,
		4,
		5,
		7,
		8,
		9,
		10
	])
];
var KawaseBlurMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new convolution material.
	*
	* TODO Remove texelSize param.
	* @param {Vector4} [texelSize] - Deprecated.
	*/
	constructor(texelSize = new Vector4()) {
		super({
			name: "KawaseBlurMaterial",
			uniforms: {
				inputBuffer: new Uniform(null),
				texelSize: new Uniform(new Vector4()),
				scale: new Uniform(1),
				kernel: new Uniform(0)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: convolution_kawase_default,
			vertexShader: convolution_kawase_default2
		});
		this.setTexelSize(texelSize.x, texelSize.y);
		this.kernelSize = KernelSize.MEDIUM;
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	set inputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Sets the input buffer.
	*
	* @deprecated Use inputBuffer instead.
	* @param {Texture} value - The input buffer.
	*/
	setInputBuffer(value) {
		this.inputBuffer = value;
	}
	/**
	* The kernel sequence for the current kernel size.
	*
	* @type {Float32Array}
	*/
	get kernelSequence() {
		return kernelPresets[this.kernelSize];
	}
	/**
	* The blur scale.
	*
	* @type {Number}
	*/
	get scale() {
		return this.uniforms.scale.value;
	}
	set scale(value) {
		this.uniforms.scale.value = value;
	}
	/**
	* Returns the blur scale.
	*
	* @deprecated Use scale instead.
	* @return {Number} The scale.
	*/
	getScale() {
		return this.uniforms.scale.value;
	}
	/**
	* Sets the blur scale.
	*
	* @deprecated Use scale instead.
	* @return {Number} value - The scale.
	*/
	setScale(value) {
		this.uniforms.scale.value = value;
	}
	/**
	* Returns the kernel.
	*
	* @return {Float32Array} The kernel.
	* @deprecated Implementation detail, removed with no replacement.
	*/
	getKernel() {
		return null;
	}
	/**
	* The current kernel.
	*
	* @type {Number}
	*/
	get kernel() {
		return this.uniforms.kernel.value;
	}
	set kernel(value) {
		this.uniforms.kernel.value = value;
	}
	/**
	* Sets the current kernel.
	*
	* @deprecated Use kernel instead.
	* @param {Number} value - The kernel.
	*/
	setKernel(value) {
		this.kernel = value;
	}
	/**
	* Sets the texel size.
	*
	* @deprecated Use setSize() instead.
	* @param {Number} x - The texel width.
	* @param {Number} y - The texel height.
	*/
	setTexelSize(x, y) {
		this.uniforms.texelSize.value.set(x, y, x * .5, y * .5);
	}
	/**
	* Sets the size of this object.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const x = 1 / width, y = 1 / height;
		this.uniforms.texelSize.value.set(x, y, x * .5, y * .5);
	}
};
var KawaseBlurPass = class extends Pass {
	/**
	* Constructs a new Kawase blur pass.
	*
	* @param {Object} [options] - The options.
	* @param {KernelSize} [options.kernelSize=KernelSize.MEDIUM] - The blur kernel size.
	* @param {Number} [options.resolutionScale=0.5] - The resolution scale.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - The horizontal resolution.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - The vertical resolution.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use resolutionX instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use resolutionY instead.
	*/
	constructor({ kernelSize = KernelSize.MEDIUM, resolutionScale = .5, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("KawaseBlurPass");
		this.renderTargetA = new WebGLRenderTarget(1, 1, { depthBuffer: false });
		this.renderTargetA.texture.name = "Blur.Target.A";
		this.renderTargetB = this.renderTargetA.clone();
		this.renderTargetB.texture.name = "Blur.Target.B";
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
		this._blurMaterial = new KawaseBlurMaterial();
		this._blurMaterial.kernelSize = kernelSize;
		this.copyMaterial = new CopyMaterial();
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* The blur material.
	*
	* @type {KawaseBlurMaterial}
	*/
	get blurMaterial() {
		return this._blurMaterial;
	}
	/**
	* The blur material.
	*
	* @type {KawaseBlurMaterial}
	* @protected
	*/
	set blurMaterial(value) {
		this._blurMaterial = value;
	}
	/**
	* Indicates whether dithering is enabled.
	*
	* @type {Boolean}
	* @deprecated Use copyMaterial.dithering instead.
	*/
	get dithering() {
		return this.copyMaterial.dithering;
	}
	set dithering(value) {
		this.copyMaterial.dithering = value;
	}
	/**
	* The kernel size.
	*
	* @type {KernelSize}
	* @deprecated Use blurMaterial.kernelSize instead.
	*/
	get kernelSize() {
		return this.blurMaterial.kernelSize;
	}
	set kernelSize(value) {
		this.blurMaterial.kernelSize = value;
	}
	/**
	* The current width of the internal render targets.
	*
	* @type {Number}
	* @deprecated Use resolution.width instead.
	*/
	get width() {
		return this.resolution.width;
	}
	/**
	* Sets the render width.
	*
	* @type {Number}
	* @deprecated Use resolution.preferredWidth instead.
	*/
	set width(value) {
		this.resolution.preferredWidth = value;
	}
	/**
	* The current height of the internal render targets.
	*
	* @type {Number}
	* @deprecated Use resolution.height instead.
	*/
	get height() {
		return this.resolution.height;
	}
	/**
	* Sets the render height.
	*
	* @type {Number}
	* @deprecated Use resolution.preferredHeight instead.
	*/
	set height(value) {
		this.resolution.preferredHeight = value;
	}
	/**
	* The current blur scale.
	*
	* @type {Number}
	* @deprecated Use blurMaterial.scale instead.
	*/
	get scale() {
		return this.blurMaterial.scale;
	}
	set scale(value) {
		this.blurMaterial.scale = value;
	}
	/**
	* Returns the current blur scale.
	*
	* @deprecated Use blurMaterial.scale instead.
	* @return {Number} The scale.
	*/
	getScale() {
		return this.blurMaterial.scale;
	}
	/**
	* Sets the blur scale.
	*
	* @deprecated Use blurMaterial.scale instead.
	* @param {Number} value - The scale.
	*/
	setScale(value) {
		this.blurMaterial.scale = value;
	}
	/**
	* Returns the kernel size.
	*
	* @deprecated Use blurMaterial.kernelSize instead.
	* @return {KernelSize} The kernel size.
	*/
	getKernelSize() {
		return this.kernelSize;
	}
	/**
	* Sets the kernel size.
	*
	* Larger kernels require more processing power but scale well with larger render resolutions.
	*
	* @deprecated Use blurMaterial.kernelSize instead.
	* @param {KernelSize} value - The kernel size.
	*/
	setKernelSize(value) {
		this.kernelSize = value;
	}
	/**
	* Returns the current resolution scale.
	*
	* @return {Number} The resolution scale.
	* @deprecated Use resolution instead.
	*/
	getResolutionScale() {
		return this.resolution.scale;
	}
	/**
	* Sets the resolution scale.
	*
	* @param {Number} scale - The new resolution scale.
	* @deprecated Use resolution instead.
	*/
	setResolutionScale(scale) {
		this.resolution.scale = scale;
	}
	/**
	* Renders the blur.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const scene = this.scene;
		const camera = this.camera;
		const renderTargetA = this.renderTargetA;
		const renderTargetB = this.renderTargetB;
		const material = this.blurMaterial;
		const kernelSequence = material.kernelSequence;
		let previousBuffer = inputBuffer;
		this.fullscreenMaterial = material;
		for (let i = 0, l = kernelSequence.length; i < l; ++i) {
			const buffer = (i & 1) === 0 ? renderTargetA : renderTargetB;
			material.kernel = kernelSequence[i];
			material.inputBuffer = previousBuffer.texture;
			renderer.setRenderTarget(buffer);
			renderer.render(scene, camera);
			previousBuffer = buffer;
		}
		this.fullscreenMaterial = this.copyMaterial;
		this.copyMaterial.inputBuffer = previousBuffer.texture;
		renderer.setRenderTarget(this.renderToScreen ? null : outputBuffer);
		renderer.render(scene, camera);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		const w = resolution.width, h = resolution.height;
		this.renderTargetA.setSize(w, h);
		this.renderTargetB.setSize(w, h);
		this.blurMaterial.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		if (frameBufferType !== void 0) {
			this.renderTargetA.texture.type = frameBufferType;
			this.renderTargetB.texture.type = frameBufferType;
			if (frameBufferType !== 1009) {
				this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
				this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
			} else if (renderer !== null && renderer.outputColorSpace === "srgb") {
				this.renderTargetA.texture.colorSpace = SRGBColorSpace;
				this.renderTargetB.texture.colorSpace = SRGBColorSpace;
			}
		}
	}
	/**
	* An auto sizing flag.
	*
	* @type {Number}
	* @deprecated Use {@link Resolution.AUTO_SIZE} instead.
	*/
	static get AUTO_SIZE() {
		return Resolution.AUTO_SIZE;
	}
};
var luminance_default = `#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`;
var LuminanceMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new luminance material.
	*
	* @param {Boolean} [colorOutput=false] - Defines whether the shader should output colors scaled with their luminance value.
	* @param {Vector2} [luminanceRange] - If provided, the shader will mask out texels that aren't in the specified luminance range.
	*/
	constructor(colorOutput = false, luminanceRange = null) {
		super({
			name: "LuminanceMaterial",
			defines: { THREE_REVISION: "174".replace(/\D+/g, "") },
			uniforms: {
				inputBuffer: new Uniform(null),
				threshold: new Uniform(0),
				smoothing: new Uniform(1),
				range: new Uniform(null)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: luminance_default,
			vertexShader: common_default
		});
		this.colorOutput = colorOutput;
		this.luminanceRange = luminanceRange;
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	set inputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Sets the input buffer.
	*
	* @deprecated Use inputBuffer instead.
	* @param {Texture} value - The input buffer.
	*/
	setInputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* The luminance threshold.
	*
	* @type {Number}
	*/
	get threshold() {
		return this.uniforms.threshold.value;
	}
	set threshold(value) {
		if (this.smoothing > 0 || value > 0) this.defines.THRESHOLD = "1";
		else delete this.defines.THRESHOLD;
		this.uniforms.threshold.value = value;
	}
	/**
	* Returns the luminance threshold.
	*
	* @deprecated Use threshold instead.
	* @return {Number} The threshold.
	*/
	getThreshold() {
		return this.threshold;
	}
	/**
	* Sets the luminance threshold.
	*
	* @deprecated Use threshold instead.
	* @param {Number} value - The threshold.
	*/
	setThreshold(value) {
		this.threshold = value;
	}
	/**
	* The luminance threshold smoothing.
	*
	* @type {Number}
	*/
	get smoothing() {
		return this.uniforms.smoothing.value;
	}
	set smoothing(value) {
		if (this.threshold > 0 || value > 0) this.defines.THRESHOLD = "1";
		else delete this.defines.THRESHOLD;
		this.uniforms.smoothing.value = value;
	}
	/**
	* Returns the luminance threshold smoothing factor.
	*
	* @deprecated Use smoothing instead.
	* @return {Number} The smoothing factor.
	*/
	getSmoothingFactor() {
		return this.smoothing;
	}
	/**
	* Sets the luminance threshold smoothing factor.
	*
	* @deprecated Use smoothing instead.
	* @param {Number} value - The smoothing factor.
	*/
	setSmoothingFactor(value) {
		this.smoothing = value;
	}
	/**
	* Indicates whether the luminance threshold is enabled.
	*
	* @type {Boolean}
	* @deprecated Adjust the threshold or smoothing factor instead.
	*/
	get useThreshold() {
		return this.threshold > 0 || this.smoothing > 0;
	}
	set useThreshold(value) {}
	/**
	* Indicates whether color output is enabled.
	*
	* @type {Boolean}
	*/
	get colorOutput() {
		return this.defines.COLOR !== void 0;
	}
	set colorOutput(value) {
		if (value) this.defines.COLOR = "1";
		else delete this.defines.COLOR;
		this.needsUpdate = true;
	}
	/**
	* Indicates whether color output is enabled.
	*
	* @deprecated Use colorOutput instead.
	* @return {Boolean} Whether color output is enabled.
	*/
	isColorOutputEnabled(value) {
		return this.colorOutput;
	}
	/**
	* Enables or disables color output.
	*
	* @deprecated Use colorOutput instead.
	* @param {Boolean} value - Whether color output should be enabled.
	*/
	setColorOutputEnabled(value) {
		this.colorOutput = value;
	}
	/**
	* Indicates whether luminance masking is enabled.
	*
	* @type {Boolean}
	* @deprecated
	*/
	get useRange() {
		return this.luminanceRange !== null;
	}
	set useRange(value) {
		this.luminanceRange = null;
	}
	/**
	* The luminance range. Set to null to disable.
	*
	* @type {Boolean}
	*/
	get luminanceRange() {
		return this.uniforms.range.value;
	}
	set luminanceRange(value) {
		if (value !== null) this.defines.RANGE = "1";
		else delete this.defines.RANGE;
		this.uniforms.range.value = value;
		this.needsUpdate = true;
	}
	/**
	* Returns the current luminance range.
	*
	* @deprecated Use luminanceRange instead.
	* @return {Vector2} The luminance range.
	*/
	getLuminanceRange() {
		return this.luminanceRange;
	}
	/**
	* Sets a luminance range. Set to null to disable.
	*
	* @deprecated Use luminanceRange instead.
	* @param {Vector2} value - The luminance range.
	*/
	setLuminanceRange(value) {
		this.luminanceRange = value;
	}
};
var LuminancePass = class extends Pass {
	/**
	* Constructs a new luminance pass.
	*
	* @param {Object} [options] - The options. See {@link LuminanceMaterial} for additional options.
	* @param {WebGLRenderTarget} [options.renderTarget] - A custom render target.
	* @param {Number} [options.resolutionScale=1.0] - The resolution scale.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - The horizontal resolution.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - The vertical resolution.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use resolutionX instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use resolutionY instead.
	*/
	constructor({ renderTarget, luminanceRange, colorOutput, resolutionScale = 1, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("LuminancePass");
		this.fullscreenMaterial = new LuminanceMaterial(colorOutput, luminanceRange);
		this.needsSwap = false;
		this.renderTarget = renderTarget;
		if (this.renderTarget === void 0) {
			this.renderTarget = new WebGLRenderTarget(1, 1, { depthBuffer: false });
			this.renderTarget.texture.name = "LuminancePass.Target";
		}
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
	}
	/**
	* The luminance texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the luminance texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* Renders the luminance.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const material = this.fullscreenMaterial;
		material.inputBuffer = inputBuffer.texture;
		renderer.setRenderTarget(this.renderToScreen ? null : this.renderTarget);
		renderer.render(this.scene, this.camera);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		this.renderTarget.setSize(resolution.width, resolution.height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - A renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		if (frameBufferType !== void 0 && frameBufferType !== 1009) {
			this.renderTarget.texture.type = frameBufferType;
			this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
		}
	}
};
var convolution_downsampling_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`;
var convolution_downsampling_default2 = `uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}`;
var DownsamplingMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new downsampling material.
	*/
	constructor() {
		super({
			name: "DownsamplingMaterial",
			uniforms: {
				inputBuffer: new Uniform(null),
				texelSize: new Uniform(new Vector2())
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: convolution_downsampling_default,
			vertexShader: convolution_downsampling_default2
		});
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	set inputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Sets the size of this object.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		this.uniforms.texelSize.value.set(1 / width, 1 / height);
	}
};
var convolution_upsampling_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`;
var convolution_upsampling_default2 = `uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}`;
var UpsamplingMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new upsampling material.
	*/
	constructor() {
		super({
			name: "UpsamplingMaterial",
			uniforms: {
				inputBuffer: new Uniform(null),
				supportBuffer: new Uniform(null),
				texelSize: new Uniform(new Vector2()),
				radius: new Uniform(.85)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: convolution_upsampling_default,
			vertexShader: convolution_upsampling_default2
		});
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	set inputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* A support buffer.
	*
	* @type {Texture}
	*/
	set supportBuffer(value) {
		this.uniforms.supportBuffer.value = value;
	}
	/**
	* The blur radius.
	*
	* @type {Number}
	*/
	get radius() {
		return this.uniforms.radius.value;
	}
	set radius(value) {
		this.uniforms.radius.value = value;
	}
	/**
	* Sets the size of this object.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		this.uniforms.texelSize.value.set(1 / width, 1 / height);
	}
};
var MipmapBlurPass = class extends Pass {
	/**
	* Constructs a new mipmap blur pass.
	*
	* @param {Object} [options] - The options.
	*/
	constructor() {
		super("MipmapBlurPass");
		this.needsSwap = false;
		this.renderTarget = new WebGLRenderTarget(1, 1, { depthBuffer: false });
		this.renderTarget.texture.name = "Upsampling.Mipmap0";
		this.downsamplingMipmaps = [];
		this.upsamplingMipmaps = [];
		this.downsamplingMaterial = new DownsamplingMaterial();
		this.upsamplingMaterial = new UpsamplingMaterial();
		this.resolution = new Vector2();
	}
	/**
	* A texture that contains the blurred result.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* The MIP levels. Default is 8.
	*
	* @type {Number}
	*/
	get levels() {
		return this.downsamplingMipmaps.length;
	}
	set levels(value) {
		if (this.levels !== value) {
			const renderTarget = this.renderTarget;
			this.dispose();
			this.downsamplingMipmaps = [];
			this.upsamplingMipmaps = [];
			for (let i = 0; i < value; ++i) {
				const mipmap = renderTarget.clone();
				mipmap.texture.name = "Downsampling.Mipmap" + i;
				this.downsamplingMipmaps.push(mipmap);
			}
			this.upsamplingMipmaps.push(renderTarget);
			for (let i = 1, l = value - 1; i < l; ++i) {
				const mipmap = renderTarget.clone();
				mipmap.texture.name = "Upsampling.Mipmap" + i;
				this.upsamplingMipmaps.push(mipmap);
			}
			this.setSize(this.resolution.x, this.resolution.y);
		}
	}
	/**
	* The blur radius.
	*
	* @type {Number}
	*/
	get radius() {
		return this.upsamplingMaterial.radius;
	}
	set radius(value) {
		this.upsamplingMaterial.radius = value;
	}
	/**
	* Renders the blur.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const { scene, camera } = this;
		const { downsamplingMaterial, upsamplingMaterial } = this;
		const { downsamplingMipmaps, upsamplingMipmaps } = this;
		let previousBuffer = inputBuffer;
		this.fullscreenMaterial = downsamplingMaterial;
		for (let i = 0, l = downsamplingMipmaps.length; i < l; ++i) {
			const mipmap = downsamplingMipmaps[i];
			downsamplingMaterial.setSize(previousBuffer.width, previousBuffer.height);
			downsamplingMaterial.inputBuffer = previousBuffer.texture;
			renderer.setRenderTarget(mipmap);
			renderer.render(scene, camera);
			previousBuffer = mipmap;
		}
		this.fullscreenMaterial = upsamplingMaterial;
		for (let i = upsamplingMipmaps.length - 1; i >= 0; --i) {
			const mipmap = upsamplingMipmaps[i];
			upsamplingMaterial.setSize(previousBuffer.width, previousBuffer.height);
			upsamplingMaterial.inputBuffer = previousBuffer.texture;
			upsamplingMaterial.supportBuffer = downsamplingMipmaps[i].texture;
			renderer.setRenderTarget(mipmap);
			renderer.render(scene, camera);
			previousBuffer = mipmap;
		}
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.set(width, height);
		let w = resolution.width, h = resolution.height;
		for (let i = 0, l = this.downsamplingMipmaps.length; i < l; ++i) {
			w = Math.round(w * .5);
			h = Math.round(h * .5);
			this.downsamplingMipmaps[i].setSize(w, h);
			if (i < this.upsamplingMipmaps.length) this.upsamplingMipmaps[i].setSize(w, h);
		}
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		if (frameBufferType !== void 0) {
			const mipmaps = this.downsamplingMipmaps.concat(this.upsamplingMipmaps);
			for (const mipmap of mipmaps) mipmap.texture.type = frameBufferType;
			if (frameBufferType !== 1009) {
				this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
				this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
			} else if (renderer !== null && renderer.outputColorSpace === "srgb") for (const mipmap of mipmaps) mipmap.texture.colorSpace = SRGBColorSpace;
		}
	}
	/**
	* Deletes internal render targets and textures.
	*/
	dispose() {
		super.dispose();
		for (const mipmap of this.downsamplingMipmaps.concat(this.upsamplingMipmaps)) mipmap.dispose();
	}
};
var bloom_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`;
var BloomEffect = class extends Effect {
	/**
	* Constructs a new bloom effect.
	*
	* @param {Object} [options] - The options.
	* @param {BlendFunction} [options.blendFunction=BlendFunction.SCREEN] - The blend function of this effect.
	* @param {Number} [options.luminanceThreshold=1.0] - The luminance threshold. Raise this value to mask out darker elements in the scene.
	* @param {Number} [options.luminanceSmoothing=0.03] - Controls the smoothness of the luminance threshold.
	* @param {Boolean} [options.mipmapBlur=true] - Enables or disables mipmap blur.
	* @param {Number} [options.intensity=1.0] - The bloom intensity.
	* @param {Number} [options.radius=0.85] - The blur radius. Only applies to mipmap blur.
	* @param {Number} [options.levels=8] - The amount of MIP levels. Only applies to mipmap blur.
	* @param {KernelSize} [options.kernelSize=KernelSize.LARGE] - Deprecated. Use mipmapBlur instead.
	* @param {Number} [options.resolutionScale=0.5] - Deprecated. Use mipmapBlur instead.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - Deprecated. Use mipmapBlur instead.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - Deprecated. Use mipmapBlur instead.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use mipmapBlur instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use mipmapBlur instead.
	*/
	constructor({ blendFunction = BlendFunction.SCREEN, luminanceThreshold = 1, luminanceSmoothing = .03, mipmapBlur = true, intensity = 1, radius = .85, levels = 8, kernelSize = KernelSize.LARGE, resolutionScale = .5, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("BloomEffect", bloom_default, {
			blendFunction,
			uniforms: /* @__PURE__ */ new Map([["map", new Uniform(null)], ["intensity", new Uniform(intensity)]])
		});
		this.renderTarget = new WebGLRenderTarget(1, 1, { depthBuffer: false });
		this.renderTarget.texture.name = "Bloom.Target";
		this.blurPass = new KawaseBlurPass({ kernelSize });
		this.luminancePass = new LuminancePass({ colorOutput: true });
		this.luminanceMaterial.threshold = luminanceThreshold;
		this.luminanceMaterial.smoothing = luminanceSmoothing;
		this.mipmapBlurPass = new MipmapBlurPass();
		this.mipmapBlurPass.enabled = mipmapBlur;
		this.mipmapBlurPass.radius = radius;
		this.mipmapBlurPass.levels = levels;
		this.uniforms.get("map").value = mipmapBlur ? this.mipmapBlurPass.texture : this.renderTarget.texture;
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
	}
	/**
	* A texture that contains the intermediate result of this effect.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.mipmapBlurPass.enabled ? this.mipmapBlurPass.texture : this.renderTarget.texture;
	}
	/**
	* Returns the generated bloom texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.texture;
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* Returns the blur pass.
	*
	* @deprecated
	* @return {KawaseBlurPass} The blur pass.
	*/
	getBlurPass() {
		return this.blurPass;
	}
	/**
	* Returns the luminance pass.
	*
	* @deprecated Use luminancePass instead.
	* @return {LuminancePass} The luminance pass.
	*/
	getLuminancePass() {
		return this.luminancePass;
	}
	/**
	* The luminance material.
	*
	* @type {LuminanceMaterial}
	*/
	get luminanceMaterial() {
		return this.luminancePass.fullscreenMaterial;
	}
	/**
	* Returns the luminance material.
	*
	* @deprecated Use luminanceMaterial instead.
	* @return {LuminanceMaterial} The material.
	*/
	getLuminanceMaterial() {
		return this.luminancePass.fullscreenMaterial;
	}
	/**
	* The current width of the internal render targets.
	*
	* @type {Number}
	* @deprecated
	*/
	get width() {
		return this.resolution.width;
	}
	set width(value) {
		this.resolution.preferredWidth = value;
	}
	/**
	* The current height of the internal render targets.
	*
	* @type {Number}
	* @deprecated
	*/
	get height() {
		return this.resolution.height;
	}
	set height(value) {
		this.resolution.preferredHeight = value;
	}
	/**
	* Indicates whether dithering is enabled.
	*
	* @type {Boolean}
	* @deprecated Use EffectPass.dithering instead.
	*/
	get dithering() {
		return this.blurPass.dithering;
	}
	set dithering(value) {
		this.blurPass.dithering = value;
	}
	/**
	* The blur kernel size.
	*
	* @type {KernelSize}
	* @deprecated
	*/
	get kernelSize() {
		return this.blurPass.kernelSize;
	}
	set kernelSize(value) {
		this.blurPass.kernelSize = value;
	}
	/**
	* @type {Number}
	* @deprecated
	*/
	get distinction() {
		console.warn(this.name, "distinction was removed");
		return 1;
	}
	set distinction(value) {
		console.warn(this.name, "distinction was removed");
	}
	/**
	* The bloom intensity.
	*
	* @type {Number}
	*/
	get intensity() {
		return this.uniforms.get("intensity").value;
	}
	set intensity(value) {
		this.uniforms.get("intensity").value = value;
	}
	/**
	* The bloom intensity.
	*
	* @deprecated Use intensity instead.
	* @return {Number} The intensity.
	*/
	getIntensity() {
		return this.intensity;
	}
	/**
	* Sets the bloom intensity.
	*
	* @deprecated Use intensity instead.
	* @param {Number} value - The intensity.
	*/
	setIntensity(value) {
		this.intensity = value;
	}
	/**
	* Returns the current resolution scale.
	*
	* @return {Number} The resolution scale.
	* @deprecated
	*/
	getResolutionScale() {
		return this.resolution.scale;
	}
	/**
	* Sets the resolution scale.
	*
	* @param {Number} scale - The new resolution scale.
	* @deprecated
	*/
	setResolutionScale(scale) {
		this.resolution.scale = scale;
	}
	/**
	* Updates this effect.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	*/
	update(renderer, inputBuffer, deltaTime) {
		const renderTarget = this.renderTarget;
		const luminancePass = this.luminancePass;
		if (luminancePass.enabled) {
			luminancePass.render(renderer, inputBuffer);
			if (this.mipmapBlurPass.enabled) this.mipmapBlurPass.render(renderer, luminancePass.renderTarget);
			else this.blurPass.render(renderer, luminancePass.renderTarget, renderTarget);
		} else if (this.mipmapBlurPass.enabled) this.mipmapBlurPass.render(renderer, inputBuffer);
		else this.blurPass.render(renderer, inputBuffer, renderTarget);
	}
	/**
	* Updates the size of internal render targets.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		this.renderTarget.setSize(resolution.width, resolution.height);
		this.blurPass.resolution.copy(resolution);
		this.luminancePass.setSize(width, height);
		this.mipmapBlurPass.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		this.blurPass.initialize(renderer, alpha, frameBufferType);
		this.luminancePass.initialize(renderer, alpha, frameBufferType);
		this.mipmapBlurPass.initialize(renderer, alpha, frameBufferType);
		if (frameBufferType !== void 0) {
			this.renderTarget.texture.type = frameBufferType;
			if (renderer !== null && renderer.outputColorSpace === "srgb") this.renderTarget.texture.colorSpace = SRGBColorSpace;
		}
	}
};
var RenderPass = class extends Pass {
	/**
	* Constructs a new render pass.
	*
	* @param {Scene} scene - The scene to render.
	* @param {Camera} camera - The camera to use to render the scene.
	* @param {Material} [overrideMaterial=null] - An override material.
	*/
	constructor(scene, camera, overrideMaterial = null) {
		super("RenderPass", scene, camera);
		this.needsSwap = false;
		this.needsDepthBlit = true;
		this.clearPass = new ClearPass();
		this.overrideMaterialManager = overrideMaterial === null ? null : new OverrideMaterialManager(overrideMaterial);
		this.ignoreBackground = false;
		this.skipShadowMapUpdate = false;
		this.selection = null;
	}
	set mainScene(value) {
		this.scene = value;
	}
	set mainCamera(value) {
		this.camera = value;
	}
	get renderToScreen() {
		return super.renderToScreen;
	}
	set renderToScreen(value) {
		super.renderToScreen = value;
		this.clearPass.renderToScreen = value;
	}
	/**
	* The current override material.
	*
	* @type {Material}
	*/
	get overrideMaterial() {
		const manager = this.overrideMaterialManager;
		return manager !== null ? manager.material : null;
	}
	set overrideMaterial(value) {
		const manager = this.overrideMaterialManager;
		if (value !== null) {
			if (manager !== null) manager.setMaterial(value);
			else this.overrideMaterialManager = new OverrideMaterialManager(value);
		} else if (manager !== null) {
			manager.dispose();
			this.overrideMaterialManager = null;
		}
	}
	/**
	* Returns the current override material.
	*
	* @deprecated Use overrideMaterial instead.
	* @return {Material} The material.
	*/
	getOverrideMaterial() {
		return this.overrideMaterial;
	}
	/**
	* Sets the override material.
	*
	* @deprecated Use overrideMaterial instead.
	* @return {Material} value - The material.
	*/
	setOverrideMaterial(value) {
		this.overrideMaterial = value;
	}
	/**
	* Indicates whether the target buffer should be cleared before rendering.
	*
	* @type {Boolean}
	* @deprecated Use clearPass.enabled instead.
	*/
	get clear() {
		return this.clearPass.enabled;
	}
	set clear(value) {
		this.clearPass.enabled = value;
	}
	/**
	* Returns the selection. Default is `null` (no restriction).
	*
	* @deprecated Use selection instead.
	* @return {Selection} The selection.
	*/
	getSelection() {
		return this.selection;
	}
	/**
	* Sets the selection. Set to `null` to disable.
	*
	* @deprecated Use selection instead.
	* @param {Selection} value - The selection.
	*/
	setSelection(value) {
		this.selection = value;
	}
	/**
	* Indicates whether the scene background is disabled.
	*
	* @deprecated Use ignoreBackground instead.
	* @return {Boolean} Whether the scene background is disabled.
	*/
	isBackgroundDisabled() {
		return this.ignoreBackground;
	}
	/**
	* Enables or disables the scene background.
	*
	* @deprecated Use ignoreBackground instead.
	* @param {Boolean} value - Whether the scene background should be disabled.
	*/
	setBackgroundDisabled(value) {
		this.ignoreBackground = value;
	}
	/**
	* Indicates whether the shadow map auto update is disabled.
	*
	* @deprecated Use skipShadowMapUpdate instead.
	* @return {Boolean} Whether the shadow map update is disabled.
	*/
	isShadowMapDisabled() {
		return this.skipShadowMapUpdate;
	}
	/**
	* Enables or disables the shadow map auto update.
	*
	* @deprecated Use skipShadowMapUpdate instead.
	* @param {Boolean} value - Whether the shadow map auto update should be disabled.
	*/
	setShadowMapDisabled(value) {
		this.skipShadowMapUpdate = value;
	}
	/**
	* Returns the clear pass.
	*
	* @deprecated Use clearPass.enabled instead.
	* @return {ClearPass} The clear pass.
	*/
	getClearPass() {
		return this.clearPass;
	}
	/**
	* Renders the scene.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const scene = this.scene;
		const camera = this.camera;
		const selection = this.selection;
		const mask = camera.layers.mask;
		const background = scene.background;
		const shadowMapAutoUpdate = renderer.shadowMap.autoUpdate;
		const renderTarget = this.renderToScreen ? null : inputBuffer;
		if (selection !== null) camera.layers.set(selection.getLayer());
		if (this.skipShadowMapUpdate) renderer.shadowMap.autoUpdate = false;
		if (this.ignoreBackground || this.clearPass.overrideClearColor !== null) scene.background = null;
		if (this.clearPass.enabled) this.clearPass.render(renderer, inputBuffer);
		renderer.setRenderTarget(renderTarget);
		if (this.overrideMaterialManager !== null) this.overrideMaterialManager.render(renderer, scene, camera);
		else renderer.render(scene, camera);
		camera.layers.mask = mask;
		scene.background = background;
		renderer.shadowMap.autoUpdate = shadowMapAutoUpdate;
	}
};
var VignetteTechnique = {
	DEFAULT: 0,
	ESKIL: 1
};
var depth_downsampling_default = `#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`;
var depth_downsampling_default2 = `uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}`;
var DepthDownsamplingMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new depth downsampling material.
	*/
	constructor() {
		super({
			name: "DepthDownsamplingMaterial",
			defines: { DEPTH_PACKING: "0" },
			uniforms: {
				depthBuffer: new Uniform(null),
				normalBuffer: new Uniform(null),
				texelSize: new Uniform(new Vector2())
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: depth_downsampling_default,
			vertexShader: depth_downsampling_default2
		});
	}
	/**
	* The depth buffer.
	*
	* @type {Texture}
	*/
	set depthBuffer(value) {
		this.uniforms.depthBuffer.value = value;
	}
	/**
	* The depth packing strategy.
	*
	* @type {DepthPackingStrategies}
	*/
	set depthPacking(value) {
		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;
	}
	/**
	* Sets the depth buffer.
	*
	* @deprecated Use depthBuffer and depthPacking instead.
	* @param {Texture} buffer - The depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing strategy.
	*/
	setDepthBuffer(buffer, depthPacking = BasicDepthPacking) {
		this.depthBuffer = buffer;
		this.depthPacking = depthPacking;
	}
	/**
	* The normal buffer.
	*
	* @type {Texture}
	*/
	set normalBuffer(value) {
		this.uniforms.normalBuffer.value = value;
		if (value !== null) this.defines.DOWNSAMPLE_NORMALS = "1";
		else delete this.defines.DOWNSAMPLE_NORMALS;
		this.needsUpdate = true;
	}
	/**
	* Sets the normal buffer.
	*
	* @deprecated Use normalBuffer instead.
	* @param {Texture} value - The normal buffer.
	*/
	setNormalBuffer(value) {
		this.normalBuffer = value;
	}
	/**
	* Sets the texel size.
	*
	* @deprecated Use setSize() instead.
	* @param {Number} x - The texel width.
	* @param {Number} y - The texel height.
	*/
	setTexelSize(x, y) {
		this.uniforms.texelSize.value.set(x, y);
	}
	/**
	* Sets the size of this object.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		this.uniforms.texelSize.value.set(1 / width, 1 / height);
	}
};
var DepthDownsamplingPass = class extends Pass {
	/**
	* Constructs a new depth downsampling pass.
	*
	* @param {Object} [options] - The options.
	* @param {Texture} [options.normalBuffer=null] - A texture that contains view space normals. See {@link NormalPass}.
	* @param {Number} [options.resolutionScale=0.5] - The resolution scale.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - The horizontal resolution.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - The vertical resolution.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use resolutionX instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use resolutionY instead.
	*/
	constructor({ normalBuffer = null, resolutionScale = .5, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("DepthDownsamplingPass");
		const material = new DepthDownsamplingMaterial();
		material.normalBuffer = normalBuffer;
		this.fullscreenMaterial = material;
		this.needsDepthTexture = true;
		this.needsSwap = false;
		this.renderTarget = new WebGLRenderTarget(1, 1, {
			minFilter: NearestFilter,
			magFilter: NearestFilter,
			depthBuffer: false,
			type: FloatType
		});
		this.renderTarget.texture.name = "DepthDownsamplingPass.Target";
		this.renderTarget.texture.generateMipmaps = false;
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
	}
	/**
	* The normal(RGB) + depth(A) texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the normal(RGB) + depth(A) texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* Sets the depth texture.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing strategy.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {
		this.fullscreenMaterial.depthBuffer = depthTexture;
		this.fullscreenMaterial.depthPacking = depthPacking;
	}
	/**
	* Downsamples depth and scene normals.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		renderer.setRenderTarget(this.renderToScreen ? null : this.renderTarget);
		renderer.render(this.scene, this.camera);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		this.renderTarget.setSize(resolution.width, resolution.height);
		this.fullscreenMaterial.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		const gl = renderer.getContext();
		if (!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) throw new Error("Rendering to float texture is not supported.");
	}
};
var vignette_default = `uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`;
var VignetteEffect = class extends Effect {
	/**
	* Constructs a new Vignette effect.
	*
	* @param {Object} [options] - The options.
	* @param {BlendFunction} [options.blendFunction] - The blend function of this effect.
	* @param {VignetteTechnique} [options.technique=VignetteTechnique.DEFAULT] - The Vignette technique.
	* @param {Boolean} [options.eskil=false] - Deprecated. Use technique instead.
	* @param {Number} [options.offset=0.5] - The Vignette offset.
	* @param {Number} [options.darkness=0.5] - The Vignette darkness.
	*/
	constructor({ blendFunction, eskil = false, technique = eskil ? VignetteTechnique.ESKIL : VignetteTechnique.DEFAULT, offset = .5, darkness = .5 } = {}) {
		super("VignetteEffect", vignette_default, {
			blendFunction,
			defines: /* @__PURE__ */ new Map([["VIGNETTE_TECHNIQUE", technique.toFixed(0)]]),
			uniforms: /* @__PURE__ */ new Map([["offset", new Uniform(offset)], ["darkness", new Uniform(darkness)]])
		});
	}
	/**
	* The Vignette technique.
	*
	* @type {VignetteTechnique}
	*/
	get technique() {
		return Number(this.defines.get("VIGNETTE_TECHNIQUE"));
	}
	set technique(value) {
		if (this.technique !== value) {
			this.defines.set("VIGNETTE_TECHNIQUE", value.toFixed(0));
			this.setChanged();
		}
	}
	/**
	* Indicates whether Eskil's Vignette technique is enabled.
	*
	* @type {Boolean}
	* @deprecated Use technique instead.
	*/
	get eskil() {
		return this.technique === VignetteTechnique.ESKIL;
	}
	/**
	* Indicates whether Eskil's Vignette technique is enabled.
	*
	* @type {Boolean}
	* @deprecated Use technique instead.
	*/
	set eskil(value) {
		this.technique = value ? VignetteTechnique.ESKIL : VignetteTechnique.DEFAULT;
	}
	/**
	* Returns the Vignette technique.
	*
	* @deprecated Use technique instead.
	* @return {VignetteTechnique} The technique.
	*/
	getTechnique() {
		return this.technique;
	}
	/**
	* Sets the Vignette technique.
	*
	* @deprecated Use technique instead.
	* @param {VignetteTechnique} value - The technique.
	*/
	setTechnique(value) {
		this.technique = value;
	}
	/**
	* The Vignette offset.
	*
	* @type {Number}
	*/
	get offset() {
		return this.uniforms.get("offset").value;
	}
	set offset(value) {
		this.uniforms.get("offset").value = value;
	}
	/**
	* Returns the Vignette offset.
	*
	* @deprecated Use offset instead.
	* @return {Number} The offset.
	*/
	getOffset() {
		return this.offset;
	}
	/**
	* Sets the Vignette offset.
	*
	* @deprecated Use offset instead.
	* @param {Number} value - The offset.
	*/
	setOffset(value) {
		this.offset = value;
	}
	/**
	* The Vignette darkness.
	*
	* @type {Number}
	*/
	get darkness() {
		return this.uniforms.get("darkness").value;
	}
	set darkness(value) {
		this.uniforms.get("darkness").value = value;
	}
	/**
	* Returns the Vignette darkness.
	*
	* @deprecated Use darkness instead.
	* @return {Number} The darkness.
	*/
	getDarkness() {
		return this.darkness;
	}
	/**
	* Sets the Vignette darkness.
	*
	* @deprecated Use darkness instead.
	* @param {Number} value - The darkness.
	*/
	setDarkness(value) {
		this.darkness = value;
	}
};
var effect_default = `#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`;
var effect_default2 = `uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}`;
var EffectMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new effect material.
	*
	* @param {Map<String, String>} [shaderParts] - Deprecated. Use setShaderData instead.
	* @param {Map<String, String>} [defines] - Deprecated. Use setShaderData instead.
	* @param {Map<String, Uniform>} [uniforms] - Deprecated. Use setShaderData instead.
	* @param {Camera} [camera] - A camera.
	* @param {Boolean} [dithering=false] - Deprecated.
	*/
	constructor(shaderParts, defines, uniforms, camera, dithering = false) {
		super({
			name: "EffectMaterial",
			defines: {
				THREE_REVISION: "174".replace(/\D+/g, ""),
				DEPTH_PACKING: "0",
				ENCODE_OUTPUT: "1"
			},
			uniforms: {
				inputBuffer: new Uniform(null),
				depthBuffer: new Uniform(null),
				resolution: new Uniform(new Vector2()),
				texelSize: new Uniform(new Vector2()),
				cameraNear: new Uniform(.3),
				cameraFar: new Uniform(1e3),
				aspect: new Uniform(1),
				time: new Uniform(0)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			dithering
		});
		if (shaderParts) this.setShaderParts(shaderParts);
		if (defines) this.setDefines(defines);
		if (uniforms) this.setUniforms(uniforms);
		this.copyCameraSettings(camera);
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	set inputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Sets the input buffer.
	*
	* @deprecated Use inputBuffer instead.
	* @param {Texture} value - The input buffer.
	*/
	setInputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* The depth buffer.
	*
	* @type {Texture}
	*/
	get depthBuffer() {
		return this.uniforms.depthBuffer.value;
	}
	set depthBuffer(value) {
		this.uniforms.depthBuffer.value = value;
	}
	/**
	* The depth packing strategy.
	*
	* @type {DepthPackingStrategies}
	*/
	get depthPacking() {
		return Number(this.defines.DEPTH_PACKING);
	}
	set depthPacking(value) {
		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;
	}
	/**
	* Sets the depth buffer.
	*
	* @deprecated Use depthBuffer and depthPacking instead.
	* @param {Texture} buffer - The depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing strategy.
	*/
	setDepthBuffer(buffer, depthPacking = BasicDepthPacking) {
		this.depthBuffer = buffer;
		this.depthPacking = depthPacking;
	}
	/**
	* Sets the shader data.
	*
	* @param {EffectShaderData} data - The shader data.
	* @return {EffectMaterial} This material.
	*/
	setShaderData(data) {
		this.setShaderParts(data.shaderParts);
		this.setDefines(data.defines);
		this.setUniforms(data.uniforms);
		this.setExtensions(data.extensions);
	}
	/**
	* Sets the shader parts.
	*
	* @deprecated Use setShaderData instead.
	* @param {Map<String, String>} shaderParts - A collection of shader snippets. See {@link EffectShaderSection}.
	* @return {EffectMaterial} This material.
	*/
	setShaderParts(shaderParts) {
		this.fragmentShader = effect_default.replace(EffectShaderSection.FRAGMENT_HEAD, shaderParts.get(EffectShaderSection.FRAGMENT_HEAD) || "").replace(EffectShaderSection.FRAGMENT_MAIN_UV, shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV) || "").replace(EffectShaderSection.FRAGMENT_MAIN_IMAGE, shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE) || "");
		this.vertexShader = effect_default2.replace(EffectShaderSection.VERTEX_HEAD, shaderParts.get(EffectShaderSection.VERTEX_HEAD) || "").replace(EffectShaderSection.VERTEX_MAIN_SUPPORT, shaderParts.get(EffectShaderSection.VERTEX_MAIN_SUPPORT) || "");
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets the shader macros.
	*
	* @deprecated Use setShaderData instead.
	* @param {Map<String, String>} defines - A collection of preprocessor macro definitions.
	* @return {EffectMaterial} This material.
	*/
	setDefines(defines) {
		for (const entry of defines.entries()) this.defines[entry[0]] = entry[1];
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets the shader uniforms.
	*
	* @deprecated Use setShaderData instead.
	* @param {Map<String, Uniform>} uniforms - A collection of uniforms.
	* @return {EffectMaterial} This material.
	*/
	setUniforms(uniforms) {
		for (const entry of uniforms.entries()) this.uniforms[entry[0]] = entry[1];
		return this;
	}
	/**
	* Sets the required shader extensions.
	*
	* @deprecated Use setShaderData instead.
	* @param {Set<WebGLExtension>} extensions - A collection of extensions.
	* @return {EffectMaterial} This material.
	*/
	setExtensions(extensions) {
		this.extensions = {};
		for (const extension of extensions) this.extensions[extension] = true;
		return this;
	}
	/**
	* Indicates whether output encoding is enabled.
	*
	* @type {Boolean}
	*/
	get encodeOutput() {
		return this.defines.ENCODE_OUTPUT !== void 0;
	}
	set encodeOutput(value) {
		if (this.encodeOutput !== value) {
			if (value) this.defines.ENCODE_OUTPUT = "1";
			else delete this.defines.ENCODE_OUTPUT;
			this.needsUpdate = true;
		}
	}
	/**
	* Indicates whether output encoding is enabled.
	*
	* @deprecated Use encodeOutput instead.
	* @return {Boolean} Whether output encoding is enabled.
	*/
	isOutputEncodingEnabled(value) {
		return this.encodeOutput;
	}
	/**
	* Enables or disables output encoding.
	*
	* @deprecated Use encodeOutput instead.
	* @param {Boolean} value - Whether output encoding should be enabled.
	*/
	setOutputEncodingEnabled(value) {
		this.encodeOutput = value;
	}
	/**
	* The time in seconds.
	*
	* @type {Number}
	*/
	get time() {
		return this.uniforms.time.value;
	}
	set time(value) {
		this.uniforms.time.value = value;
	}
	/**
	* Sets the delta time.
	*
	* @deprecated Use time instead.
	* @param {Number} value - The delta time in seconds.
	*/
	setDeltaTime(value) {
		this.uniforms.time.value += value;
	}
	/**
	* Copies the settings of the given camera.
	*
	* @deprecated Use copyCameraSettings instead.
	* @param {Camera} camera - A camera.
	*/
	adoptCameraSettings(camera) {
		this.copyCameraSettings(camera);
	}
	/**
	* Copies the settings of the given camera.
	*
	* @param {Camera} camera - A camera.
	*/
	copyCameraSettings(camera) {
		if (camera) {
			this.uniforms.cameraNear.value = camera.near;
			this.uniforms.cameraFar.value = camera.far;
			if (camera instanceof PerspectiveCamera) this.defines.PERSPECTIVE_CAMERA = "1";
			else delete this.defines.PERSPECTIVE_CAMERA;
			this.needsUpdate = true;
		}
	}
	/**
	* Sets the resolution.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const uniforms = this.uniforms;
		uniforms.resolution.value.set(width, height);
		uniforms.texelSize.value.set(1 / width, 1 / height);
		uniforms.aspect.value = width / height;
	}
	/**
	* An enumeration of shader code placeholders.
	*
	* @deprecated Use EffectShaderSection instead.
	* @type {Object}
	*/
	static get Section() {
		return EffectShaderSection;
	}
};
Number("174".replace(/\D+/g, ""));
var unpackDownscale = 255 / 256;
new Float32Array([
	unpackDownscale / 256 ** 3,
	unpackDownscale / 256 ** 2,
	unpackDownscale / 256,
	unpackDownscale
]);
new Float32Array([
	unpackDownscale,
	unpackDownscale / 256,
	unpackDownscale / 256 ** 2,
	1 / 256 ** 3
]);
function prefixSubstrings(prefix, substrings, strings) {
	for (const substring of substrings) {
		const prefixed = "$1" + prefix + substring.charAt(0).toUpperCase() + substring.slice(1);
		const regExp = new RegExp("([^\\.])(\\b" + substring + "\\b)", "g");
		for (const entry of strings.entries()) if (entry[1] !== null) strings.set(entry[0], entry[1].replace(regExp, prefixed));
	}
}
function integrateEffect(prefix, effect, data) {
	let fragmentShader = effect.getFragmentShader();
	let vertexShader = effect.getVertexShader();
	const mainImageExists = fragmentShader !== void 0 && /mainImage/.test(fragmentShader);
	const mainUvExists = fragmentShader !== void 0 && /mainUv/.test(fragmentShader);
	data.attributes |= effect.getAttributes();
	if (fragmentShader === void 0) throw new Error(`Missing fragment shader (${effect.name})`);
	else if (mainUvExists && (data.attributes & EffectAttribute.CONVOLUTION) !== 0) throw new Error(`Effects that transform UVs are incompatible with convolution effects (${effect.name})`);
	else if (!mainImageExists && !mainUvExists) throw new Error(`Could not find mainImage or mainUv function (${effect.name})`);
	else {
		const functionRegExp = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g;
		const shaderParts = data.shaderParts;
		let fragmentHead = shaderParts.get(EffectShaderSection.FRAGMENT_HEAD) || "";
		let fragmentMainUv = shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV) || "";
		let fragmentMainImage = shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE) || "";
		let vertexHead = shaderParts.get(EffectShaderSection.VERTEX_HEAD) || "";
		let vertexMainSupport = shaderParts.get(EffectShaderSection.VERTEX_MAIN_SUPPORT) || "";
		const varyings = /* @__PURE__ */ new Set();
		const names = /* @__PURE__ */ new Set();
		if (mainUvExists) {
			fragmentMainUv += `	${prefix}MainUv(UV);
`;
			data.uvTransformation = true;
		}
		if (vertexShader !== null && /mainSupport/.test(vertexShader)) {
			const needsUv = /mainSupport *\([\w\s]*?uv\s*?\)/.test(vertexShader);
			vertexMainSupport += `	${prefix}MainSupport(`;
			vertexMainSupport += needsUv ? "vUv);\n" : ");\n";
			for (const m2 of vertexShader.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g)) for (const n of m2[1].split(/\s*,\s*/)) {
				data.varyings.add(n);
				varyings.add(n);
				names.add(n);
			}
			for (const m2 of vertexShader.matchAll(functionRegExp)) names.add(m2[1]);
		}
		for (const m2 of fragmentShader.matchAll(functionRegExp)) names.add(m2[1]);
		for (const d of effect.defines.keys()) names.add(d.replace(/\([\w\s,]*\)/g, ""));
		for (const u of effect.uniforms.keys()) names.add(u);
		names.delete("while");
		names.delete("for");
		names.delete("if");
		effect.uniforms.forEach((val, key) => data.uniforms.set(prefix + key.charAt(0).toUpperCase() + key.slice(1), val));
		effect.defines.forEach((val, key) => data.defines.set(prefix + key.charAt(0).toUpperCase() + key.slice(1), val));
		const shaders = /* @__PURE__ */ new Map([["fragment", fragmentShader], ["vertex", vertexShader]]);
		prefixSubstrings(prefix, names, data.defines);
		prefixSubstrings(prefix, names, shaders);
		fragmentShader = shaders.get("fragment");
		vertexShader = shaders.get("vertex");
		const blendMode = effect.blendMode;
		data.blendModes.set(blendMode.blendFunction, blendMode);
		if (mainImageExists) {
			if (effect.inputColorSpace !== null && effect.inputColorSpace !== data.colorSpace) fragmentMainImage += effect.inputColorSpace === "srgb" ? "color0 = sRGBTransferOETF(color0);\n	" : "color0 = sRGBToLinear(color0);\n	";
			if (effect.outputColorSpace !== "") data.colorSpace = effect.outputColorSpace;
			else if (effect.inputColorSpace !== null) data.colorSpace = effect.inputColorSpace;
			const depthParamRegExp = /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;
			fragmentMainImage += `${prefix}MainImage(color0, UV, `;
			if ((data.attributes & EffectAttribute.DEPTH) !== 0 && depthParamRegExp.test(fragmentShader)) {
				fragmentMainImage += "depth, ";
				data.readDepth = true;
			}
			fragmentMainImage += "color1);\n	";
			const blendOpacity = prefix + "BlendOpacity";
			data.uniforms.set(blendOpacity, blendMode.opacity);
			fragmentMainImage += `color0 = blend${blendMode.blendFunction}(color0, color1, ${blendOpacity});

	`;
			fragmentHead += `uniform float ${blendOpacity};

`;
		}
		fragmentHead += fragmentShader + "\n";
		if (vertexShader !== null) vertexHead += vertexShader + "\n";
		shaderParts.set(EffectShaderSection.FRAGMENT_HEAD, fragmentHead);
		shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_UV, fragmentMainUv);
		shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_IMAGE, fragmentMainImage);
		shaderParts.set(EffectShaderSection.VERTEX_HEAD, vertexHead);
		shaderParts.set(EffectShaderSection.VERTEX_MAIN_SUPPORT, vertexMainSupport);
		if (effect.extensions !== null) for (const extension of effect.extensions) data.extensions.add(extension);
	}
}
var EffectPass = class extends Pass {
	/**
	* Constructs a new effect pass.
	*
	* @param {Camera} camera - The main camera.
	* @param {...Effect} effects - The effects that will be rendered by this pass.
	*/
	constructor(camera, ...effects) {
		super("EffectPass");
		this.fullscreenMaterial = new EffectMaterial(null, null, null, camera);
		this.listener = (event) => this.handleEvent(event);
		this.effects = [];
		this.setEffects(effects);
		this.skipRendering = false;
		this.minTime = 1;
		this.maxTime = Number.POSITIVE_INFINITY;
		this.timeScale = 1;
	}
	set mainScene(value) {
		for (const effect of this.effects) effect.mainScene = value;
	}
	set mainCamera(value) {
		this.fullscreenMaterial.copyCameraSettings(value);
		for (const effect of this.effects) effect.mainCamera = value;
	}
	/**
	* Indicates whether this pass encodes its output when rendering to screen.
	*
	* @type {Boolean}
	* @deprecated Use fullscreenMaterial.encodeOutput instead.
	*/
	get encodeOutput() {
		return this.fullscreenMaterial.encodeOutput;
	}
	set encodeOutput(value) {
		this.fullscreenMaterial.encodeOutput = value;
	}
	/**
	* Indicates whether dithering is enabled.
	*
	* @type {Boolean}
	*/
	get dithering() {
		return this.fullscreenMaterial.dithering;
	}
	set dithering(value) {
		const material = this.fullscreenMaterial;
		material.dithering = value;
		material.needsUpdate = true;
	}
	/**
	* Sets the effects.
	*
	* @param {Effect[]} effects - The effects.
	* @protected
	*/
	setEffects(effects) {
		for (const effect of this.effects) effect.removeEventListener("change", this.listener);
		this.effects = effects.sort((a, b) => b.attributes - a.attributes);
		for (const effect of this.effects) effect.addEventListener("change", this.listener);
	}
	/**
	* Updates the compound shader material.
	*
	* @protected
	*/
	updateMaterial() {
		const data = new EffectShaderData();
		let id = 0;
		for (const effect of this.effects) if (effect.blendMode.blendFunction === BlendFunction.DST) data.attributes |= effect.getAttributes() & EffectAttribute.DEPTH;
		else if ((data.attributes & effect.getAttributes() & EffectAttribute.CONVOLUTION) !== 0) throw new Error(`Convolution effects cannot be merged (${effect.name})`);
		else integrateEffect("e" + id++, effect, data);
		let fragmentHead = data.shaderParts.get(EffectShaderSection.FRAGMENT_HEAD);
		let fragmentMainImage = data.shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE);
		let fragmentMainUv = data.shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV);
		const blendRegExp = /\bblend\b/g;
		for (const blendMode of data.blendModes.values()) fragmentHead += blendMode.getShaderCode().replace(blendRegExp, `blend${blendMode.blendFunction}`) + "\n";
		if ((data.attributes & EffectAttribute.DEPTH) !== 0) {
			if (data.readDepth) fragmentMainImage = "float depth = readDepth(UV);\n\n	" + fragmentMainImage;
			this.needsDepthTexture = this.getDepthTexture() === null;
		} else this.needsDepthTexture = false;
		if (data.colorSpace === "srgb") fragmentMainImage += "color0 = sRGBToLinear(color0);\n	";
		if (data.uvTransformation) {
			fragmentMainUv = "vec2 transformedUv = vUv;\n" + fragmentMainUv;
			data.defines.set("UV", "transformedUv");
		} else data.defines.set("UV", "vUv");
		data.shaderParts.set(EffectShaderSection.FRAGMENT_HEAD, fragmentHead);
		data.shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_IMAGE, fragmentMainImage);
		data.shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_UV, fragmentMainUv);
		for (const [key, value] of data.shaderParts) if (value !== null) data.shaderParts.set(key, value.trim().replace(/^#/, "\n#"));
		this.skipRendering = id === 0;
		this.needsSwap = !this.skipRendering;
		this.fullscreenMaterial.setShaderData(data);
	}
	/**
	* Rebuilds the shader material.
	*/
	recompile() {
		this.updateMaterial();
	}
	/**
	* Returns the current depth texture.
	*
	* @return {Texture} The current depth texture, or null if there is none.
	*/
	getDepthTexture() {
		return this.fullscreenMaterial.depthBuffer;
	}
	/**
	* Sets the depth texture.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {
		this.fullscreenMaterial.depthBuffer = depthTexture;
		this.fullscreenMaterial.depthPacking = depthPacking;
		for (const effect of this.effects) effect.setDepthTexture(depthTexture, depthPacking);
	}
	/**
	* Renders the effect.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		for (const effect of this.effects) effect.update(renderer, inputBuffer, deltaTime);
		if (!this.skipRendering || this.renderToScreen) {
			const material = this.fullscreenMaterial;
			material.inputBuffer = inputBuffer.texture;
			material.time += deltaTime * this.timeScale;
			renderer.setRenderTarget(this.renderToScreen ? null : outputBuffer);
			renderer.render(this.scene, this.camera);
		}
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		this.fullscreenMaterial.setSize(width, height);
		for (const effect of this.effects) effect.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		this.renderer = renderer;
		for (const effect of this.effects) effect.initialize(renderer, alpha, frameBufferType);
		this.updateMaterial();
		if (frameBufferType !== void 0 && frameBufferType !== 1009) this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
	}
	/**
	* Deletes disposable objects.
	*/
	dispose() {
		super.dispose();
		for (const effect of this.effects) {
			effect.removeEventListener("change", this.listener);
			effect.dispose();
		}
	}
	/**
	* Handles events.
	*
	* @param {Event} event - An event.
	*/
	handleEvent(event) {
		switch (event.type) {
			case "change": this.recompile();
		}
	}
};
var NormalPass = class extends Pass {
	/**
	* Constructs a new normal pass.
	*
	* @param {Scene} scene - The scene to render.
	* @param {Camera} camera - The camera to use to render the scene.
	* @param {Object} [options] - The options.
	* @param {WebGLRenderTarget} [options.renderTarget] - A custom render target.
	* @param {Number} [options.resolutionScale=1.0] - The resolution scale.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - The horizontal resolution.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - The vertical resolution.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use resolutionX instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use resolutionY instead.
	*/
	constructor(scene, camera, { renderTarget, resolutionScale = 1, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("NormalPass");
		this.needsSwap = false;
		this.renderPass = new RenderPass(scene, camera, new MeshNormalMaterial());
		const renderPass = this.renderPass;
		renderPass.ignoreBackground = true;
		renderPass.skipShadowMapUpdate = true;
		const clearPass = renderPass.getClearPass();
		clearPass.overrideClearColor = new Color(7829503);
		clearPass.overrideClearAlpha = 1;
		this.renderTarget = renderTarget;
		if (this.renderTarget === void 0) {
			this.renderTarget = new WebGLRenderTarget(1, 1, {
				minFilter: NearestFilter,
				magFilter: NearestFilter
			});
			this.renderTarget.texture.name = "NormalPass.Target";
		}
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
	}
	set mainScene(value) {
		this.renderPass.mainScene = value;
	}
	set mainCamera(value) {
		this.renderPass.mainCamera = value;
	}
	/**
	* The normal texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* The normal texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* Returns the current resolution scale.
	*
	* @return {Number} The resolution scale.
	* @deprecated Use resolution.preferredWidth or resolution.preferredHeight instead.
	*/
	getResolutionScale() {
		return this.resolution.scale;
	}
	/**
	* Sets the resolution scale.
	*
	* @param {Number} scale - The new resolution scale.
	* @deprecated Use resolution.preferredWidth or resolution.preferredHeight instead.
	*/
	setResolutionScale(scale) {
		this.resolution.scale = scale;
	}
	/**
	* Renders the scene normals.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const renderTarget = this.renderToScreen ? null : this.renderTarget;
		this.renderPass.render(renderer, renderTarget, renderTarget);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		this.renderTarget.setSize(resolution.width, resolution.height);
	}
};
new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	1,
	0,
	0
]), new Float32Array([
	1,
	1,
	0
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	1,
	0,
	0
]), new Float32Array([
	1,
	0,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	0,
	1
]), new Float32Array([
	1,
	0,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	1,
	0
]), new Float32Array([
	1,
	1,
	0
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	1,
	0
]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	0,
	1
]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	1,
	1,
	1
]);
new Float32Array([
	0,
	-.25,
	.25,
	-.125,
	.125,
	-.375,
	.375
]);
new Float32Array([0, 0]), new Float32Array([.25, -.25]), new Float32Array([-.25, .25]), new Float32Array([.125, -.125]), new Float32Array([-.125, .125]);
new Uint8Array([0, 0]), new Uint8Array([3, 0]), new Uint8Array([0, 3]), new Uint8Array([3, 3]), new Uint8Array([1, 0]), new Uint8Array([4, 0]), new Uint8Array([1, 3]), new Uint8Array([4, 3]), new Uint8Array([0, 1]), new Uint8Array([3, 1]), new Uint8Array([0, 4]), new Uint8Array([3, 4]), new Uint8Array([1, 1]), new Uint8Array([4, 1]), new Uint8Array([1, 4]), new Uint8Array([4, 4]);
new Uint8Array([0, 0]), new Uint8Array([1, 0]), new Uint8Array([0, 2]), new Uint8Array([1, 2]), new Uint8Array([2, 0]), new Uint8Array([3, 0]), new Uint8Array([2, 2]), new Uint8Array([3, 2]), new Uint8Array([0, 1]), new Uint8Array([1, 1]), new Uint8Array([0, 3]), new Uint8Array([1, 3]), new Uint8Array([2, 1]), new Uint8Array([3, 1]), new Uint8Array([2, 3]), new Uint8Array([3, 3]);
bilinear(0, 0, 0, 0), new Float32Array([
	0,
	0,
	0,
	0
]), bilinear(0, 0, 0, 1), new Float32Array([
	0,
	0,
	0,
	1
]), bilinear(0, 0, 1, 0), new Float32Array([
	0,
	0,
	1,
	0
]), bilinear(0, 0, 1, 1), new Float32Array([
	0,
	0,
	1,
	1
]), bilinear(0, 1, 0, 0), new Float32Array([
	0,
	1,
	0,
	0
]), bilinear(0, 1, 0, 1), new Float32Array([
	0,
	1,
	0,
	1
]), bilinear(0, 1, 1, 0), new Float32Array([
	0,
	1,
	1,
	0
]), bilinear(0, 1, 1, 1), new Float32Array([
	0,
	1,
	1,
	1
]), bilinear(1, 0, 0, 0), new Float32Array([
	1,
	0,
	0,
	0
]), bilinear(1, 0, 0, 1), new Float32Array([
	1,
	0,
	0,
	1
]), bilinear(1, 0, 1, 0), new Float32Array([
	1,
	0,
	1,
	0
]), bilinear(1, 0, 1, 1), new Float32Array([
	1,
	0,
	1,
	1
]), bilinear(1, 1, 0, 0), new Float32Array([
	1,
	1,
	0,
	0
]), bilinear(1, 1, 0, 1), new Float32Array([
	1,
	1,
	0,
	1
]), bilinear(1, 1, 1, 0), new Float32Array([
	1,
	1,
	1,
	0
]), bilinear(1, 1, 1, 1), new Float32Array([
	1,
	1,
	1,
	1
]);
function lerp2(a, b, p) {
	return a + (b - a) * p;
}
function bilinear(e0, e1, e2, e3) {
	return lerp2(lerp2(e0, e1, .75), lerp2(e2, e3, .75), .875);
}
// node_modules/n8ao/dist/N8AO.js
function $parcel$interopDefault(a) {
	return a && a.__esModule ? a.default : a;
}
var $62561e92e160ec9a$exports = {};
$62561e92e160ec9a$exports = JSON.parse("{\"architecture\":\"attention-v3-pilot\",\"attention\":\"softmax\",\"dynamicQueries\":true,\"formatVersion\":5,\"globalBias\":[0.43783164,0.390473098,-0.366750836,0.457545847,1.24783957,0.00699784793],\"globalFeatureInverseStandardDeviation\":[10.7762499,1.88629949,1.64968634,3.29934478,3.21772695,4.03633451],\"globalFeatureMean\":[0.919787943,-0.511195958,0.0420053862,-0.00501916651,0.605369925,0.619415224],\"globalWeights\":[-0.498237908,0.00670673652,0.00152060343,0.00128561188,0.00402788538,0.00678816251,-0.0771772712,-0.0279826578,0.0977897272,0.00205942709,-0.0353725255,-0.182206243,0.190576792,-0.0336237699,-0.00070780341,0.0742666349,0.173491925,0.145801112,-0.329374939,-0.0119222291,-0.0662056282,0.0013825919,0.00677041663,0.0263287611,0.0992663652,0.0201859679,0.0383115783,-0.000026359543,-0.00154593715,-0.0176638458,0.0704428256,0.0043666712,0.0124633005,-0.0001957161,0.0172951035,0.0125593673],\"headBias\":[-0.18811132,0.0948965773,-0.150786236,-0.428572297,-0.00361282472,-0.0960760415],\"headWeights\":[-0.349779695,-0.677614272,-3.78093934,1.48417652,1.78316295,0.60994488,-0.288706988,0.444337457,-3.04828668,0.999919236,0.297454536,2.67425728,1.08167505,-0.211544037,1.94777036,-2.04720473,-1.61533034,-1.81531906,-0.268871456,-1.20682883,0.586696744,0.227941558,1.23713028,-0.84190625,0.180674821,0.381884187,0.599859357,0.418890119,-0.745973527,0.140275851,0.912337899,-0.469980091,-1.29117024,-0.33387661,-0.44176051,-0.569980681,-0.0321310423,-0.940412164,1.12141001,0.311931401,-0.0938786566,-0.372619629,-0.846192956,1.06840897,0.411292642,-0.28959462,0.549422562,0.665704966,-1.43473649,-0.926213086,-3.85320234,2.13647246,4.16946936,2.28430319,0.588012576,0.62458235,0.94133085,-0.169601411,0.492336214,-0.474020123,1.69022059,-0.638055801,-1.68348992,-1.15128028,-2.47793055,-1.34734607,0.529119134,-1.73358035,0.523224115,-0.403759301,3.13058639,0.303418279,-0.56067276,-1.78167748,-2.9246037,1.78488731,2.90296459,0.368824869,0.331644475,0.83219707,-0.573884368,-0.00551610626,-0.354529232,1.12002647,0.302889019,0.321854949,-2.37430382,-0.667644799,-1.48869014,-0.385823399,0.0377837978,-1.04985082,1.54539227,0.000523873721,2.00845528,-0.349108458,-0.870733619,-0.272413194,-1.36521316,1.2990303,1.95638001,-0.188038722,2.37597728,-0.85083878,4.10536909,-2.24729896,-2.61444163,-2.2991221,0.985709906,-0.822150469,1.76610732,0.471102774,-0.672168076,2.13004088,-2.19398046,1.77379632,-2.80547023,0.770871639,0.179960966,0.744262457,-0.174077839,-2.23472333,-0.768576086,1.2851423,0.0923231766,3.01212621,-3.76283717,0.036338076,-1.36663747,1.42400813,-0.524636805,1.24904919,3.52172256,0.470047891,4.02753925,-2.8899672,-0.43113178,-1.76285839,1.62054408,0.93694371,-0.310192972,-0.37270534,-0.217828333,-1.79468119],\"headWidth\":6,\"keyProjectionWeights\":[-3.33902812,-0.536267698,2.01714158,1.52569818,0.234675318,-0.0199190751,-0.522996366,0.777009666,-2.96427703,-1.68269777,-1.74668443,-1.21742725,-0.149665803,-0.253768742,-0.130375057,-2.44589424,2.78267646,0.564957738,-0.106041111,1.34391129,2.39121079,-1.09815037,-0.0162310768,-0.94102025,0.592346966,-0.877611339,0.822100461,-0.396209598,1.37087905,0.662701786,-0.33238855,1.07927334,1.17617404,2.15566349,0.447210789,-1.01478684],\"name\":\"frame-invariant-w6-10m\",\"outputBias\":-0.000645435241,\"outputWeights\":[-0.372818261,-0.117125496,-0.0229131225,0.205260545,0.0575807579,0.0352538787],\"queryCount\":4,\"queryFromFirstPassAO\":true,\"queryProjectionWeights\":[0.975692391,-0.855476856,-2.6112597,-1.33616245,0.3828471,3.75650811,-3.08311939,-0.183637097,0.799926639,5.05472469,-0.380684286,1.42757761,-0.550761044,-0.420882851,-2.77289224,0.530017316,0.332260936,6.08533239,-0.96134764,-0.0830586925,-3.43319321,1.98897922,0.527699769,10.3556395,3.0345726,-3.55960488,-1.13525546,-3.76720428,1.21770573,12.4426403,-2.60355425,-2.64093018,0.656545401,4.99599934,1.86864853,-6.22469091,-1.83889711,-0.437748134,0.187218606,4.74110746,2.51226878,8.91660213,-3.11046505,-0.588799357,-0.207253695,2.83699632,0.271253496,18.6212864,1.72839391,-1.38337183,1.96843684,-2.33901262,2.90269828,-1.4839524,-1.8591361,2.04251933,1.77161074,5.4193306,-1.36599183,-3.14757466,-0.182765603,1.29674315,-1.05521429,2.25401402,-0.206811205,-0.963144422,5.71507502,-5.14344263,-0.273849398,-4.3076787,6.69000673,3.99203897,0.315123528,-1.32465971,-3.10114861,-0.0378758125,1.19637573,4.44451952,-3.18032098,1.86546385,-2.12358069,4.2800293,-0.502741039,2.31843925,-6.06618166,2.66684651,4.63418913,9.45241642,-1.13186729,-1.45928359,4.54390574,-3.34962153,4.75198603,-6.77375507,2.47302985,12.7788935,3.34261918,-0.862356305,-1.74229538,-4.1722517,1.20036793,11.4210844,-0.552534938,0.389627963,3.99119306,2.24200583,-0.331534415,-5.28202963,0.189935967,0.173227698,2.12633395,0.24529539,-0.0643746853,3.959975,2.03217721,-1.84745824,0.705346525,-1.83792317,0.959801376,-2.78693771,1.99272621,-1.12983501,1.57759488,-5.68606377,0.390426129,1.56775129,-4.77044725,1.86877048,-1.27339029,8.22656536,-2.00721741,4.65022182,-0.240057006,-1.57647789,0.402640164,1.49630237,1.89653265,-2.45852304,1.37989998,-3.74320769,2.44625449,-2.83335567,6.08127356,-1.23896909],\"summaryQueries\":[0.105387516,0.454028875,-0.430081159,-0.00702179037,0.264354616,-0.228132203,-0.205108106,-0.776229739,-0.466881812,-0.23857826,0.0964843929,-0.13933751,-0.360518366,-0.146551028,0.245282218,0.021966394,0.156582892,-0.213874325,-0.596480668,-0.122390099,0.559692681,-0.455402851,-0.391503394,0.411942124],\"supportedAOSamples\":[4,64],\"supportedDenoiseSamples\":[2,16],\"tapCountFeature\":false,\"tapEncoder\":\"linear-relu\",\"tapFeatureInverseStandardDeviation\":[0.804488063,0.790003598,2.48642254,10.2363062,0.122284018],\"tapFeatureMean\":[0.467297286,0.156966567,0.804100096,0.919606507,1.74726188],\"tapFeatureVersion\":5,\"tapInputBias\":[0.0971546993,-0.196101248,-0.284570098,-0.523338139,0.00586045114,0.0224223025],\"tapInputWeights\":[0.00661610765,-0.472614795,-0.0546437837,-0.533988655,-1.52223134,-3.41688681,10.5672903,-0.0541227944,0.0142248608,-3.16285706,-0.262887836,-0.757909834,0.036780443,-0.0345010608,-2.91157413,-0.578761101,0.264023542,0.585413754,-0.157820433,-1.02857625,0.0244998131,0.0972569212,0.384179115,0.0317516029,-1.87528634,-2.34754252,11.6873474,-0.0754929557,-0.0365382731,-3.03491616],\"tokenWidth\":6,\"valueProjectionWeights\":[1.72991586,0.549711049,-3.3594563,-2.85523748,0.253419191,-1.82095242,1.27579415,0.107942834,-2.52012038,-1.24624097,-0.0739918947,1.59550142,0.0109700505,-0.268934995,0.866448998,0.158989862,0.0336840302,1.64906037,0.925075948,0.61349386,-3.0673039,-2.29413342,0.776243091,-0.186843738,0.648555934,-0.561347127,0.0298922714,-0.641319573,0.356067508,1.07836664,-0.447507739,-0.293157369,0.91070205,0.472602487,-1.01833785,0.504232585],\"viewFeatures\":true}");
var $104732b38c190886$exports = {};
$104732b38c190886$exports = JSON.parse("{\"aoCountFeature\":true,\"architecture\":\"attention-v3-pilot\",\"attention\":\"softmax\",\"dynamicQueries\":true,\"formatVersion\":5,\"globalBias\":[-0.23487520217895508,0.48950883746147156,-0.30546849966049194,0.3173615634441376,0.40140286087989807,0.13670527935028076],\"globalFeatureInverseStandardDeviation\":[10.773446083068848,1.9641679525375366,1.6521402597427368,3.2980902194976807,3.2336764335632324,4.083446502685547,2.738823413848877],\"globalFeatureMean\":[0.9217362403869629,-0.4923144578933716,0.025043003261089325,-0.005237828008830547,0.6033159494400024,0.6232529282569885,2.4497241973876953],\"globalWeights\":[0.0254850871860981,-0.005317260976880789,-0.007180850952863693,-0.011134599335491657,0.16255147755146027,0.09508438408374786,-0.03838718682527542,-0.3525480031967163,-0.0013057778123766184,-0.16403229534626007,-0.0007288795313797891,0.037009816616773605,-0.009373570792376995,-0.01332339271903038,0.014168626628816128,-0.017612656578421593,-0.03153218328952789,-0.06766011565923691,0.0719003677368164,0.15814851224422455,0.0037323313299566507,-0.07866669446229935,0.06905446946620941,0.19048629701137543,0.02467098832130432,0.16497652232646942,-0.14165738224983215,0.09195740520954132,-0.35943859815597534,0.008146993815898895,0.0015961445169523358,0.0015487642958760262,0.01159310806542635,0.06655143946409225,0.005057391710579395,0.018260549753904343,0.033460550010204315,0.02979891747236252,0.0037130878772586584,0.04297925531864166,0.17526447772979736,0.009302761405706406],\"headBias\":[-0.49185827374458313,0.01934732310473919,0.0871024876832962,-0.21218806505203247,-0.602699875831604,-0.12136935442686081],\"headWeights\":[1.1111266613006592,-0.22586572170257568,0.7198730707168579,-1.0440499782562256,0.6581113338470459,-0.5818682909011841,-0.6787620186805725,-0.23400487005710602,1.6469072103500366,0.49851536750793457,-0.30568569898605347,-0.9663941264152527,0.5640100836753845,0.6568309664726257,-1.4944493770599365,-0.6121277809143066,0.026223815977573395,1.0962004661560059,-0.2954123020172119,-0.7416629195213318,-1.0015654563903809,0.1011672243475914,-0.2750880718231201,0.18900208175182343,1.8824331760406494,-0.26637592911720276,1.5055253505706787,-1.4948325157165527,0.7318506240844727,0.6958283185958862,-2.680665969848633,0.649141788482666,-0.4300307631492615,2.736664295196533,-2.1459434032440186,-0.18622294068336487,-0.15705765783786774,0.1756553202867508,-0.8836584687232971,-1.3167157173156738,0.48064854741096497,0.24636563658714294,0.8171942830085754,-0.96866375207901,-0.12311527878046036,0.08907859772443771,1.195731520652771,-0.6010469794273376,-0.31442177295684814,0.06256319582462311,-1.1403552293777466,1.0083950757980347,-0.576816201210022,-0.25378674268722534,0.6654301285743713,0.16491831839084625,-0.6477665305137634,-0.08394690603017807,-1.187951922416687,2.8633618354797363,-1.0537290573120117,-0.6821820735931396,-0.27677592635154724,-0.4933861494064331,0.21415925025939941,-0.6251292824745178,1.0035784244537354,0.8126304745674133,1.3597149848937988,-0.7649092674255371,1.516508936882019,-1.4109125137329102,-0.7758139967918396,-0.0921848714351654,-0.44705119729042053,0.5487695932388306,-0.3681693375110626,-0.3481566309928894,-3.7185323238372803,1.2142832279205322,-0.9279266595840454,2.0219886302948,0.7140060663223267,2.4866034984588623,2.372790575027466,-0.6958968639373779,0.3724961578845978,-0.9226368069648743,-1.1621181964874268,-1.0456132888793945,-0.3726767897605896,-0.6010353565216064,-0.5882084369659424,0.04617524892091751,-1.1128591299057007,-0.7252252697944641,0.13949793577194214,0.21132798492908478,-0.0711992084980011,-0.9696488380432129,0.810234785079956,-0.2613503932952881,-1.744551420211792,-1.3586777448654175,0.23254269361495972,2.1415467262268066,-1.0351390838623047,1.022532343864441,1.313363790512085,0.4526016414165497,-0.748141348361969,-1.034693956375122,0.25396692752838135,-0.07268429547548294,0.5651341676712036,0.349802166223526,0.82906174659729,-0.6540957689285278,1.0928452014923096,-0.6196309924125671,-2.2302732467651367,0.3302135467529297,-2.3436026573181152,2.132598876953125,-0.9235839247703552,-0.6759827136993408,2.1004369258880615,-1.3787437677383423,1.6141383647918701,-3.3350090980529785,3.1086294651031494,0.2884121239185333,0.6482406854629517,-0.13405828177928925,0.6876323819160461,1.7825440168380737,-0.6432068943977356,-0.7366701364517212,0.15928620100021362,1.4169843196868896,0.14321061968803406,-0.9000707268714905,-1.8254214525222778,0.9403988122940063],\"headWidth\":6,\"keyProjectionWeights\":[1.968758225440979,0.06029555946588516,1.6496589183807373,0.1969003528356552,0.5812652707099915,-0.49263983964920044,-1.4162286520004272,0.6467267870903015,0.9389017820358276,-0.5666568279266357,0.09210626035928726,0.0154453469440341,1.9790271520614624,-0.6524197459220886,0.3852829337120056,-1.0139862298965454,1.4543485641479492,-1.4742259979248047,0.8402373790740967,-1.6299901008605957,0.5867784023284912,0.180627703666687,0.055871233344078064,-0.4523128867149353,-0.5280774235725403,1.2441636323928833,-1.3873804807662964,0.446940541267395,-1.6125956773757935,0.6829583644866943,-0.19958287477493286,0.5077139139175415,1.8004628419876099,-1.0888164043426514,-2.082960844039917,1.764892339706421],\"name\":\"low-end-ao4-8-taps2-8-w6-10m\",\"outputBias\":-0.00394976744428277,\"outputWeights\":[0.09832457453012466,-0.1482764333486557,-0.08873635530471802,-0.403469443321228,-0.07190576940774918,0.09040576219558716],\"queryCount\":4,\"queryFromFirstPassAO\":true,\"queryProjectionWeights\":[-0.7426049709320068,-0.5719303488731384,-3.193450927734375,-0.9577654600143433,0.40415704250335693,-6.56830358505249,-1.1922619342803955,2.4809250831604004,1.2940878868103027,3.264608383178711,-3.5458452701568604,1.3190993070602417,0.7067117691040039,0.32265281677246094,3.1459200382232666,-2.2284884452819824,1.82660710811615,-2.1711184978485107,-2.0983083248138428,-1.545684814453125,-0.24569042026996613,0.03336392343044281,-0.7557753324508667,-4.336874008178711,0.7772427201271057,1.1340705156326294,0.39808061718940735,-0.6557901501655579,-0.717821478843689,0.36376991868019104,-4.532812595367432,2.2300631999969482,-2.299959421157837,-0.1159333810210228,-1.139514684677124,2.038274049758911,-2.1567769050598145,-1.2255606651306152,-2.2613525390625,-0.06955213844776154,0.686713695526123,-2.4105632305145264,1.5480830669403076,0.08907312154769897,2.8444554805755615,0.7416970729827881,-0.2882023751735687,-0.07773427665233612,1.5392664670944214,1.045050024986267,1.26668119430542,-0.4849325120449066,0.35273799300193787,-0.03617783635854721,-0.13010932505130768,-1.1637448072433472,0.429253488779068,0.06385817378759384,0.2689800560474396,-1.339846134185791,-0.4639604985713959,1.805208683013916,0.8485044836997986,0.4042709171772003,-2.134558916091919,0.14060381054878235,0.7928856015205383,-0.014814537018537521,-0.7591497898101807,-0.09340336173772812,0.33959105610847473,0.3742930293083191,-1.9727059602737427,-0.8598183393478394,-1.752785086631775,0.2700415551662445,1.018426537513733,-2.5465080738067627,0.39994364976882935,-0.2866238057613373,1.853872537612915,-0.18617753684520721,0.3271365165710449,-0.4264972507953644,0.15499892830848694,0.7698414325714111,-2.9017550945281982,-0.3716241717338562,-0.46667245030403137,0.051073987036943436,0.25917312502861023,-0.4696865975856781,-1.3365131616592407,0.13455919921398163,0.09333230555057526,-0.7994267344474792,-1.4478063583374023,1.7429078817367554,0.47980016469955444,0.34636157751083374,-1.822554588317871,-1.5870182514190674,-0.9792371988296509,-0.2771056294441223,-3.4887828826904297,0.16184262931346893,0.11151053011417389,0.016441740095615387,0.4298795163631439,-0.012944431975483894,-2.3875114917755127,0.1880328208208084,-0.6474562883377075,-2.384657621383667,0.10586823523044586,0.09706966578960419,2.174907922744751,0.2628093659877777,-0.39121437072753906,0.8147315382957458,-0.21277876198291779,-0.3848346173763275,2.1808743476867676,-0.6166099309921265,1.595718502998352,0.0595792680978775,-0.6556687951087952,-1.1998558044433594,-1.393308401107788,0.17007943987846375,0.4996064305305481,0.14873987436294556,0.3305904269218445,0.3763549327850342,2.4247405529022217,-0.1099848523736,-0.4249989688396454,-1.2989078760147095,-0.6244494318962097,-0.6966514587402344,-3.378746509552002,-0.09526723623275757,0.9617002606391907,0.18756191432476044],\"summaryQueries\":[-1.3059139251708984,0.4513107240200043,-2.322615385055542,-0.4083015024662018,0.5291218757629395,-0.4556257128715515,-1.1942349672317505,0.32890892028808594,-0.21246710419654846,0.02615520730614662,0.20038092136383057,-0.6428561210632324,-0.34424054622650146,-0.26338937878608704,-0.0962071642279625,-0.018075427040457726,1.3589818477630615,-0.06518024206161499,-0.22449712455272675,0.1584227979183197,-0.4284190237522125,-0.6464412808418274,-0.17804966866970062,-0.6673154830932617],\"supportedAOSamples\":[4,8],\"supportedDenoiseSamples\":[2,8],\"tapCountFeature\":false,\"tapEncoder\":\"linear-relu\",\"tapFeatureInverseStandardDeviation\":[0.8376936316490173,0.8167747855186462,2.484034538269043,10.07677173614502,0.11785588413476944],\"tapFeatureMean\":[0.46911320090293884,0.15568889677524567,0.8032788038253784,0.9206308126449585,1.809395432472229],\"tapFeatureVersion\":5,\"tapInputBias\":[0.5654292702674866,0.7262413501739502,-1.026995301246643,-0.14545153081417084,0.08620049804449081,-0.32537832856178284],\"tapInputWeights\":[0.017292853444814682,0.769314169883728,-0.2591651678085327,-0.15575125813484192,0.7818280458450317,-0.8210893869400024,0.4458440840244293,-0.06454126536846161,0.030049528926610947,-0.8847028017044067,-0.10588371008634567,-7.126821517944336,0.036367520689964294,0.034571573138237,-1.8666346073150635,-2.680792808532715,2.527808666229248,0.06735005229711533,-0.004615016747266054,1.3495070934295654,-0.0020523848943412304,-2.1540005207061768,-0.04858970269560814,-0.7296149730682373,-1.3557016849517822,-1.03042733669281,-0.8479847311973572,-0.07003267109394073,-0.9329867959022522,-2.451733350753784],\"tokenWidth\":6,\"valueProjectionWeights\":[0.8635621070861816,-0.3634067177772522,1.4282466173171997,-0.16784507036209106,0.8722880482673645,-0.7474117279052734,-1.572554349899292,0.011807848699390888,0.14296934008598328,0.8244637250900269,-0.1024855449795723,0.3010793924331665,0.21295760571956635,-0.36780381202697754,1.778749942779541,0.27103766798973083,-0.1235288754105568,0.37399497628211975,1.1257693767547607,-0.9169410467147827,3.380439043045044,0.12439541518688202,-0.1989397555589676,-0.15462400019168854,1.5927190780639648,0.41355714201927185,-0.569654643535614,0.8420050144195557,-0.8163355588912964,0.333870530128479,1.0588184595108032,-1.1987265348434448,0.4775378108024597,-0.05230499058961868,1.1195310354232788,-0.7227171063423157],\"viewFeatures\":true}");
var $475f4e1ec0a881da$exports = {};
$475f4e1ec0a881da$exports = JSON.parse("{\"aoCountFeature\":false,\"architecture\":\"attention-v3-pilot\",\"attention\":\"softmax\",\"dynamicQueries\":true,\"formatVersion\":5,\"globalBias\":[0.3415367603302002,0.4082188010215759,-0.16684558987617493,-0.09623096138238907,0.40162110328674316,0.6870759725570679],\"globalFeatureInverseStandardDeviation\":[14.32778263092041,1.884121298789978,1.652080774307251,3.365184783935547,3.1075286865234375,4.699100494384766],\"globalFeatureMean\":[0.9555400013923645,-0.5114423036575317,0.04568067193031311,0.001569038606248796,0.5547776818275452,0.6745914220809937],\"globalWeights\":[-0.22830034792423248,-0.051094744354486465,-0.344512015581131,0.007089327555149794,-0.043348051607608795,-0.09276396036148071,-0.05486375093460083,0.18106424808502197,0.1694583147764206,-0.023197153583168983,0.09547806531190872,0.05922706425189972,-0.15566955506801605,0.0845736637711525,0.11941134184598923,-0.01296475250273943,-0.09078185260295868,-0.4673057794570923,-0.07078322023153305,0.03164277970790863,0.02300436422228813,0.007936311885714531,0.031124748289585114,0.6225715279579163,0.1750756949186325,0.10866374522447586,0.08524356782436371,0.00658439751714468,-0.0668456107378006,-0.13015305995941162,0.3342185914516449,0.1907544583082199,0.20439626276493073,-0.018428325653076172,0.18159537017345428,0.22900885343551636],\"halfResolution\":true,\"headBias\":[-0.11416810005903244,0.07964055985212326,-0.06806863099336624,0.0038501343224197626,0.040354009717702866,0.06674038618803024],\"headWeights\":[-0.4640994369983673,0.018926702439785004,-0.13533449172973633,-0.22938643395900726,0.009525771252810955,-0.3001689016819,0.02202548086643219,0.2453767955303192,0.2933403551578522,0.24952922761440277,-0.7516289949417114,-0.01392917800694704,0.9657450914382935,1.0238590240478516,-0.36432692408561707,-0.06545613706111908,-0.16991490125656128,-0.4894498586654663,-0.3495199680328369,-0.6644460558891296,0.053451452404260635,-0.14739912748336792,0.14740459620952606,1.1581701040267944,-0.9495205879211426,0.30856919288635254,-0.8731852769851685,-0.5671781897544861,0.13287201523780823,-0.2512269616127014,1.2776426076889038,-0.07583127170801163,0.8658038973808289,0.6850570440292358,-0.47873616218566895,0.5940101146697998,-0.3332737684249878,0.5447549819946289,-0.559345543384552,-0.4433456063270569,-0.08191245049238205,-0.4857386350631714,0.235487699508667,-0.7909494042396545,0.661185622215271,-0.09463835507631302,0.4860266149044037,0.06314943730831146,-0.9830819964408875,0.06097106263041496,-0.3883771300315857,-1.0524128675460815,-0.0041238171979784966,-0.5205481052398682,-0.12415190041065216,0.1452372521162033,0.023789944127202034,1.2265452146530151,-0.43104827404022217,-0.2516288161277771,0.15755632519721985,0.11786606907844543,0.20667603611946106,-1.383582353591919,-0.1548992246389389,-0.26000967621803284,0.9690282940864563,-0.5563746094703674,0.43293341994285583,0.9071518778800964,0.69586580991745,0.49070027470588684,0.7428987622261047,-0.08652815222740173,0.7734517455101013,0.4622238278388977,-0.40358197689056396,-0.156002014875412,-0.7825685739517212,-0.23884020745754242,-0.5168832540512085,-0.5263991355895996,0.47761040925979614,0.6888848543167114,1.8525972366333008,0.40238267183303833,-0.10582409799098969,-1.480552315711975,1.047361135482788,-0.19110719859600067,-1.2935211658477783,0.14398373663425446,-0.24178177118301392,0.9450215101242065,-1.0469677448272705,-0.36496612429618835,0.15291893482208252,-0.23055820167064667,0.32076141238212585,-0.0033461370039731264,0.08584912866353989,-0.028479479253292084,-0.7471737265586853,-0.05064994469285011,0.3379823863506317,-0.25828948616981506,-0.6537284851074219,-0.694736123085022,0.4832485318183899,0.840389609336853,-0.45775526762008667,0.10633621364831924,-0.06729532778263092,-0.48524561524391174,0.08653950691223145,-0.44572219252586365,-0.10908707976341248,-0.03414439037442207,0.4199244976043701,1.0342738628387451,0.7314791679382324,-0.13269861042499542,0.4169081747531891,0.5329394340515137,0.0542592778801918,0.1498338282108307,-1.1465983390808105,0.09329517930746078,-0.9296138286590576,-1.5018470287322998,0.35964053869247437,-0.13306088745594025,0.21683169901371002,0.001978742890059948,-0.003005517413839698,0.08595708012580872,0.10927268117666245,0.14567796885967255,0.4596860706806183,-0.017128631472587585,0.4522404074668884,0.40431687235832214,-0.2267376035451889,-0.15480786561965942],\"headWidth\":6,\"keyProjectionWeights\":[1.0743968486785889,-0.31522753834724426,-0.13789422810077667,-0.6588653326034546,-0.07561295479536057,-0.9335454702377319,-0.01487213745713234,-1.3802809715270996,0.8195410370826721,1.102952241897583,-0.8498378396034241,0.706190288066864,-1.966288447380066,1.1210136413574219,-0.5516120791435242,-1.0897433757781982,1.0223802328109741,-1.3140889406204224,0.20167534053325653,0.9976780414581299,0.4491519331932068,-0.40820834040641785,0.8151915669441223,-0.7031775116920471,-0.23721280694007874,0.008917578496038914,-1.076572060585022,0.03306635841727257,-0.2085762768983841,-0.43795111775398254,0.09096845239400864,0.8193746209144592,0.09645097702741623,-0.5284878015518188,-0.6070249676704407,0.952181339263916],\"name\":\"halfres-r24-w6-10m\",\"outputBias\":-0.001141887973062694,\"outputWeights\":[-0.08033348619937897,-0.11312445253133774,0.05444560572504997,0.05276890844106674,-0.06606808304786682,0.07891061902046204],\"queryCount\":4,\"queryFromFirstPassAO\":true,\"queryProjectionWeights\":[-0.8364990949630737,-3.0233566761016846,-0.3442854583263397,-1.083615779876709,1.6908210515975952,-0.9886903166770935,1.1950870752334595,0.6742460131645203,-0.6858260035514832,1.6143404245376587,3.0980851650238037,4.898868560791016,0.5032519102096558,-2.0328736305236816,0.0007768122013658285,-0.1973840743303299,2.993817090988159,-0.18793244659900665,-0.6154602766036987,-1.5944818258285522,0.3907843828201294,2.5655364990234375,-1.063948631286621,1.5036771297454834,-1.1844741106033325,-1.8838146924972534,0.6615119576454163,0.5850620269775391,-3.0083751678466797,0.9452061057090759,1.6498812437057495,-0.04793442785739899,-0.6147639155387878,-4.572556018829346,5.464226722717285,1.0062377452850342,0.6215742826461792,-0.7856212854385376,0.41761279106140137,0.1742991805076599,-1.1416757106781006,0.5232507586479187,1.8533458709716797,-0.46134254336357117,-0.436107337474823,0.508152186870575,2.248513698577881,1.1985458135604858,0.44868004322052,-0.4089008867740631,0.447164386510849,0.03767639771103859,0.8541422486305237,0.5278031826019287,0.561639130115509,-1.3058439493179321,0.24192160367965698,0.24033910036087036,0.5725159645080566,1.3959643840789795,-1.3122018575668335,0.684934675693512,0.3693007230758667,-0.02337006852030754,-0.002009764313697815,0.2245292216539383,1.8006508350372314,-0.9181729555130005,0.7256668210029602,-0.5521589517593384,-0.770067572593689,0.5162780284881592,-0.0628119558095932,-0.3567149341106415,0.4567009210586548,-0.09375373274087906,-1.1909592151641846,0.2829681932926178,0.3646962642669678,-0.35244184732437134,-0.7048134803771973,0.274361789226532,1.7396624088287354,0.9223706126213074,-0.07499420642852783,-0.06437613070011139,0.07612618058919907,-0.35587361454963684,-0.9122102856636047,0.38134026527404785,0.00507856672629714,-0.47192129492759705,-0.17764882743358612,-0.5668477416038513,1.3999978303909302,0.4975797235965729,-0.2864972651004791,0.28085026144981384,0.1488514244556427,-0.5350532531738281,-0.4610328674316406,0.3033447265625,1.2363266944885254,-0.5562520027160645,-0.666741132736206,-0.12524576485157013,0.530405580997467,0.3076270520687103,-0.25928106904029846,0.20386068522930145,0.11411076039075851,0.356564998626709,-1.474789023399353,-0.0022542462684214115,0.769967794418335,-0.21853111684322357,-0.16907602548599243,1.2655582427978516,2.348046064376831,0.9514631628990173,-0.002333088079467416,0.2552780508995056,0.07524729520082474,0.3060106039047241,-1.007356882095337,0.39073076844215393,-0.3431692123413086,-0.7208309769630432,-0.07652191072702408,0.8514524698257446,1.5842790603637695,0.7932853102684021,-0.49217814207077026,0.11068519949913025,0.4871797263622284,0.05158176273107529,1.0105245113372803,0.7907965779304504,-0.16744866967201233,0.20696884393692017,-1.7004191875457764,0.5724795460700989,-0.28956687450408936,-0.38299575448036194],\"summaryQueries\":[-0.6831215620040894,0.6311867833137512,-0.8240194320678711,-0.21020881831645966,0.37452322244644165,0.7811359763145447,-0.8128119111061096,-0.037001919001340866,0.6393308043479919,-0.30988550186157227,-0.293872594833374,-0.6090259552001953,-0.42756932973861694,0.12270799279212952,0.09413067996501923,0.13644303381443024,0.6673937439918518,-0.06420466303825378,-0.04550953954458237,0.7849200963973999,0.11615078151226044,-0.8335475325584412,-0.18970483541488647,-0.8479589223861694],\"supportedAOSamples\":[4,64],\"supportedDenoiseSamples\":[2,16],\"tapCountFeature\":false,\"tapEncoder\":\"linear-relu\",\"tapFeatureInverseStandardDeviation\":[1.129726529121399,1.0906636714935303,3.25871205329895,13.365403175354004,0.169048473238945],\"tapFeatureMean\":[0.393989235162735,0.02706373855471611,0.8846182823181152,0.9539855718612671,0.9779379367828369],\"tapFeatureVersion\":5,\"tapInputBias\":[-0.05968135967850685,0.40128645300865173,0.3676106631755829,0.43632081151008606,0.2667112648487091,-0.28360697627067566],\"tapInputWeights\":[0.1367875188589096,-0.11661709100008011,-0.3707384467124939,-0.08733858168125153,1.951775312423706,-2.295248031616211,3.7642486095428467,-0.14622488617897034,0.2124585211277008,-1.09938383102417,0.27411553263664246,-0.9121370315551758,0.2122669517993927,0.15696923434734344,-4.478344917297363,-3.043544054031372,1.72374427318573,-0.17449459433555603,0.22755563259124756,-1.3451639413833618,0.16430269181728363,-0.37391841411590576,-0.014916449785232544,-0.625052809715271,-1.0245423316955566,-0.9597188234329224,1.5213099718093872,0.1632615476846695,-0.42775213718414307,-0.5722843408584595],\"tokenWidth\":6,\"valueProjectionWeights\":[-0.5791106224060059,-0.5383517742156982,-0.42644476890563965,0.8547752499580383,0.13658058643341064,-0.6452930569648743,-0.34030798077583313,0.16021066904067993,-1.0805267095565796,0.5308062434196472,0.2891160547733307,-0.295070081949234,-0.30386441946029663,0.5528252124786377,0.3455732464790344,-0.6142981648445129,-0.011208402924239635,-0.3313365876674652,1.2750017642974854,-0.15464529395103455,0.45798465609550476,0.015851326286792755,-1.2394341230392456,1.51675283908844,0.7760326862335205,-1.568787693977356,0.698053240776062,0.8221307992935181,-0.3420703709125519,0.5127549171447754,-0.6207800507545471,0.027017507702112198,0.4534338414669037,-0.22769692540168762,-0.43250134587287903,0.6465526223182678],\"viewFeatures\":true}");
var $216237dfe34660ff$exports = {};
$216237dfe34660ff$exports = JSON.parse("{\"aoCountFeature\":true,\"architecture\":\"attention-v3-pilot\",\"attention\":\"softmax\",\"dynamicQueries\":true,\"formatVersion\":5,\"globalBias\":[-0.3198130428791046,0.4621964693069458,0.11979507654905319,-0.3362836241722107,-0.03246693313121796,0.36117494106292725],\"globalFeatureInverseStandardDeviation\":[13.75318431854248,1.9015464782714844,1.5972281694412231,3.3482253551483154,3.1128716468811035,4.714102745056152,2.82527494430542],\"globalFeatureMean\":[0.9555054903030396,-0.5014526844024658,0.02391631156206131,0.002844449831172824,0.5547052025794983,0.6744586825370789,2.4688093662261963],\"globalWeights\":[-0.011659174226224422,0.03575826436281204,0.0659068375825882,-0.005945529788732529,0.09485199302434921,0.7067717909812927,-0.013656503520905972,0.10924661159515381,-0.0021182671189308167,0.0011400303337723017,-0.0005970761412754655,-0.014494558796286583,-0.05558965355157852,-0.009519142098724842,0.13093283772468567,-0.0008799858624115586,-0.06892896443605423,0.006082552019506693,-0.021069327369332314,-0.008815400302410126,-0.031907256692647934,1.0449752807617188,-0.06077992171049118,0.018840966746211052,-0.0030590512324124575,-0.02545272558927536,-0.06604462116956711,-0.01738095097243786,-0.3082149922847748,-0.12470187246799469,-0.3938072621822357,-0.006867499090731144,-0.0894615650177002,-0.1576204150915146,-0.06304008513689041,-0.02727997489273548,-0.09531105309724808,0.16344937682151794,-0.0011814470635727048,-0.11285676062107086,-0.20248013734817505,0.007925343699753284],\"halfResolution\":true,\"headBias\":[-0.005491150077432394,0.09067370742559433,0.38472336530685425,0.3219999670982361,-0.3463800251483917,0.1648607850074768],\"headWeights\":[0.12697002291679382,1.486151933670044,-0.6321180462837219,1.0358647108078003,0.19681382179260254,1.0987634658813477,-2.400468349456787,2.185788869857788,0.3948235809803009,-0.07627931237220764,1.1911675930023193,2.200221300125122,0.6626771092414856,-0.37286797165870667,-1.6102510690689087,0.040450505912303925,-0.7545972466468811,-2.2289867401123047,1.1527806520462036,-0.26928940415382385,0.6136049032211304,-1.1754579544067383,-0.4376399517059326,-0.5459316372871399,0.0010903991060331464,0.6588382124900818,-0.34718120098114014,-0.37239518761634827,0.024124285206198692,0.6609070301055908,-0.710561990737915,0.21747325360774994,0.6900713443756104,0.4795707166194916,0.3859097361564636,0.06570284813642502,0.3022500276565552,0.011044642888009548,-0.07519306242465973,-0.217575803399086,-0.7890531420707703,-0.7999507188796997,0.5893385410308838,-0.840714693069458,-0.12399818748235703,0.07027088850736618,0.12362434715032578,0.1724563091993332,-0.16638433933258057,0.479497492313385,-0.1266680806875229,0.07807710021734238,0.19778770208358765,0.9826390147209167,0.0045632487162947655,-0.9945358037948608,0.4166831076145172,-0.6617562174797058,0.435362845659256,-0.4251214265823364,0.042026881128549576,1.0004266500473022,-0.42482319474220276,0.10521756112575531,-0.6241959929466248,-0.08027149736881256,-0.029701415449380875,-0.001538985874503851,-0.032443657517433167,0.20462368428707123,0.01400839164853096,-0.07756165415048599,-0.35733434557914734,-0.07182656973600388,-0.03510478883981705,-0.03367917984724045,-0.6418298482894897,-0.16706225275993347,0.009849101305007935,0.7374500632286072,-1.7371770143508911,-0.9573900103569031,-1.595025897026062,-0.32510197162628174,0.21796202659606934,-0.061913639307022095,-0.04327717050909996,0.4143458902835846,1.2904736995697021,0.38356146216392517,-0.568250834941864,0.1093679741024971,0.6875637173652649,-0.020610814914107323,0.5238576531410217,0.7289501428604126,-0.09038779139518738,0.7243658900260925,-0.5790347456932068,-0.05818081647157669,-0.21121671795845032,0.2240002304315567,-0.5271614193916321,-0.6503554582595825,0.13784991204738617,0.083452507853508,0.20016145706176758,0.17993955314159393,0.08826418966054916,0.4003436863422394,-0.104472815990448,-0.17553770542144775,-0.38760995864868164,0.03262068331241608,0.8973648548126221,-0.4956895112991333,0.23113630712032318,0.2059357762336731,0.16896586120128632,-0.4677483141422272,0.21322685480117798,-0.19283628463745117,0.4886004626750946,0.2877121567726135,0.229716956615448,-0.4374759793281555,0.43165263533592224,-0.14368227124214172,-0.8074246048927307,0.03832073509693146,0.8028852343559265,-0.4065983295440674,-0.9018722772598267,0.5889996290206909,1.1141420602798462,-0.8406279683113098,-0.581637442111969,1.268032431602478,0.21262231469154358,-0.0448884479701519,-0.5887182354927063,0.20177946984767914,-0.4357456862926483,-0.7045614123344421],\"headWidth\":6,\"keyProjectionWeights\":[0.3196025788784027,0.41115787625312805,0.5520728826522827,1.5160213708877563,-0.1650206744670868,-0.6802523136138916,-0.6249227523803711,-0.8044249415397644,0.8723970651626587,-0.1537444293498993,0.978257954120636,0.5356707572937012,0.38293805718421936,-0.7429642081260681,-0.14657729864120483,-0.8046625256538391,0.5713147521018982,-1.272758960723877,-0.8102282881736755,0.2579136788845062,1.8006619215011597,-3.361179828643799,-0.12005804479122162,-0.5009894967079163,-1.1810256242752075,-0.3583584427833557,-0.0739733874797821,0.15955999493598938,0.40309274196624756,-0.37445375323295593,0.3187107741832733,0.6644556522369385,-0.07355386018753052,-1.1062809228897095,0.08947483450174332,0.08639319241046906],\"name\":\"halfres-lowend-ao4-8-taps2-8-r24-w6-10m\",\"outputBias\":-0.008064254187047482,\"outputWeights\":[0.05921441689133644,-0.11912118643522263,0.12144560366868973,0.07663485407829285,-0.15401549637317657,0.08530080318450928],\"queryCount\":4,\"queryFromFirstPassAO\":true,\"queryProjectionWeights\":[0.9439855813980103,0.2634672522544861,-2.798868179321289,1.28986394405365,0.015298767015337944,-1.0957112312316895,0.22253455221652985,-0.9855132102966309,-0.11677511036396027,-0.7050121426582336,-0.5463969111442566,0.36258527636528015,0.404987096786499,0.8095003366470337,-0.3161497712135315,1.5516482591629028,0.3189839720726013,-0.519627571105957,-0.43169212341308594,-2.062901020050049,2.0220491886138916,-2.6193349361419678,-0.5738628506660461,-0.007839156314730644,0.20730368793010712,0.3266517221927643,1.0123913288116455,1.2757887840270996,0.7285013794898987,-1.5216072797775269,-0.18242749571800232,-0.1601787954568863,-0.3352344334125519,1.1276977062225342,0.22801077365875244,-0.19539566338062286,-0.14803293347358704,-2.357962131500244,-2.9891157150268555,0.5116599202156067,-0.505539059638977,-0.28880056738853455,0.14494404196739197,-0.9457935690879822,-2.6363792419433594,-0.03499924764037132,-0.20277877151966095,-0.40832045674324036,0.7324828505516052,0.5909420251846313,0.05086839199066162,0.7301332354545593,0.4303695857524872,0.016722282394766808,-0.8610791563987732,-1.8339946269989014,1.310667634010315,-1.5207628011703491,-0.009985758922994137,0.4485096335411072,-0.04359700158238411,-0.6340705156326294,2.8351168632507324,-0.012090243399143219,0.48313698172569275,-0.5672005414962769,0.2623421251773834,-1.9412641525268555,-4.415369033813477,1.308350920677185,0.34898725152015686,-1.304937720298767,-0.7426295876502991,0.9071046113967896,1.6402188539505005,-0.8991245031356812,-0.5255399346351624,0.2967768609523773,0.17994362115859985,1.6290701627731323,-1.4749226570129395,-0.3682224154472351,0.053420890122652054,-0.5845384001731873,0.8563029170036316,-1.2358616590499878,-0.5046566724777222,0.7880385518074036,0.25138530135154724,0.05738065391778946,-0.46602511405944824,-0.43377381563186646,0.24630382657051086,-0.9830443859100342,0.1665915995836258,0.6318179965019226,-0.5698667168617249,-1.0392647981643677,1.8079851865768433,0.24400252103805542,0.3969854414463043,0.0694936141371727,-0.2979617416858673,-0.1347111314535141,0.014600541442632675,0.20383712649345398,0.4279293417930603,-0.056503064930438995,-0.12996114790439606,-1.782130241394043,-0.10443630814552307,1.2110345363616943,-0.0820847675204277,-0.36476296186447144,0.39254459738731384,0.09328363090753555,-2.6527786254882812,0.05625227466225624,0.027634616941213608,-1.1020320653915405,0.29280638694763184,0.6204910278320312,-1.8372011184692383,0.5345343947410583,0.11145419627428055,0.40972527861595154,0.26381367444992065,0.40174195170402527,0.5196073651313782,-1.3149847984313965,0.133244127035141,-0.14544466137886047,0.18221737444400787,-0.2907179594039917,2.59808611869812,1.2028559446334839,0.16173136234283447,-0.04112636297941208,-0.577499508857727,-0.349185585975647,0.9895521998405457,0.07286140322685242,0.13262540102005005,0.728203296661377],\"summaryQueries\":[-0.6004841923713684,0.4441118538379669,-0.5248870849609375,-0.4831331670284271,0.3529265820980072,0.4784294664859772,-0.26624274253845215,0.47364991903305054,0.20335544645786285,-0.34292635321617126,0.2609531283378601,-0.9677605628967285,-0.5737055540084839,0.28534114360809326,0.161922886967659,0.3595702052116394,0.8298744559288025,-0.25901392102241516,-0.26474785804748535,0.6882280111312866,0.2539561688899994,-0.7672181725502014,-0.335147887468338,-0.7452542185783386],\"supportedAOSamples\":[4,8],\"supportedDenoiseSamples\":[2,8],\"tapCountFeature\":false,\"tapEncoder\":\"linear-relu\",\"tapFeatureInverseStandardDeviation\":[1.1515717506408691,1.0871944427490234,3.143930435180664,12.819302558898926,0.16889989376068115],\"tapFeatureMean\":[0.4169483482837677,0.027962181717157364,0.8749999403953552,0.9536586403846741,1.0255751609802246],\"tapFeatureVersion\":5,\"tapInputBias\":[0.19159507751464844,0.6269030570983887,0.6338620781898499,0.5564900636672974,0.35316258668899536,-0.2602163851261139],\"tapInputWeights\":[0.896274209022522,-6.723811626434326,-0.5586385726928711,0.18324045836925507,1.0927767753601074,0.07140769809484482,5.00568151473999,-0.27998945116996765,-0.13933396339416504,1.2269103527069092,0.6970008611679077,-5.501674175262451,0.18685966730117798,0.044365085661411285,-1.9498289823532104,0.12290377169847488,-0.9575690627098083,0.41391539573669434,0.32891175150871277,-1.7544350624084473,-3.2326886653900146,5.646435737609863,-0.16970933973789215,-0.040028393268585205,-1.3030297756195068,-5.924145221710205,-0.22688867151737213,-0.05720207467675209,0.27684393525123596,-2.4887847900390625],\"tokenWidth\":6,\"valueProjectionWeights\":[-0.17890113592147827,0.035887137055397034,-0.6631529331207275,0.7090420126914978,0.5978066325187683,-0.21369442343711853,-0.248879536986351,-0.4442882537841797,-0.3240104913711548,-0.08670275658369064,0.12696222960948944,0.08949488401412964,-0.6833963990211487,0.1935519278049469,1.2395929098129272,-0.8060399889945984,-0.37402594089508057,-0.0259151142090559,-0.17773492634296417,0.5507774949073792,-0.18875859677791595,0.38419610261917114,-0.5286281704902649,0.39932018518447876,0.47954198718070984,-0.21882106363773346,-0.3402658998966217,0.9642471075057983,-0.10009662806987762,-0.1036665216088295,-0.06740610301494598,0.10254493355751038,-0.5368606448173523,0.5164257884025574,-0.0014515522634610534,-0.30093300342559814],\"viewFeatures\":true}");
var $1193f60a44983e43$export$baaf2c3f0847a921 = [
	/*@__PURE__*/ $parcel$interopDefault($104732b38c190886$exports),
	/*@__PURE__*/ $parcel$interopDefault($62561e92e160ec9a$exports),
	/*@__PURE__*/ $parcel$interopDefault($216237dfe34660ff$exports),
	/*@__PURE__*/ $parcel$interopDefault($475f4e1ec0a881da$exports)
];
var $1193f60a44983e43$var$TAP_FEATURES = 5;
var $1193f60a44983e43$var$CENTER_FEATURES = 6;
var $1193f60a44983e43$var$layouts = (model) => {
	const tokenWidth = model.tokenWidth;
	const queryWidth = model.queryCount * tokenWidth;
	const centerInputs = $1193f60a44983e43$var$CENTER_FEATURES + (model.aoCountFeature ? 1 : 0);
	return [
		["tapInputWeights", tokenWidth * $1193f60a44983e43$var$TAP_FEATURES],
		["tapInputBias", tokenWidth],
		["tapFeatureMean", $1193f60a44983e43$var$TAP_FEATURES],
		["tapFeatureInverseStandardDeviation", $1193f60a44983e43$var$TAP_FEATURES],
		["globalWeights", tokenWidth * centerInputs],
		["globalBias", tokenWidth],
		["globalFeatureMean", centerInputs],
		["globalFeatureInverseStandardDeviation", centerInputs],
		["summaryQueries", queryWidth],
		["queryProjectionWeights", queryWidth * tokenWidth],
		["keyProjectionWeights", tokenWidth * tokenWidth],
		["valueProjectionWeights", tokenWidth * tokenWidth],
		["headWeights", model.headWidth * queryWidth],
		["headBias", model.headWidth],
		["outputWeights", model.headWidth]
	];
};
var $1193f60a44983e43$var$isRange = (value) => value?.length === 2 && value.every(Number.isInteger) && value[0] >= 1 && value[0] <= value[1];
for (const model of $1193f60a44983e43$export$baaf2c3f0847a921) if (model.architecture !== "attention-v3-pilot" || model.formatVersion !== 5 || model.halfResolution !== void 0 && typeof model.halfResolution !== "boolean" || !$1193f60a44983e43$var$isRange(model.supportedAOSamples) || !$1193f60a44983e43$var$isRange(model.supportedDenoiseSamples) || model.supportedDenoiseSamples[1] > 16 || !model.dynamicQueries || !model.queryFromFirstPassAO || !model.viewFeatures || model.tapCountFeature || model.tapFeatureVersion !== 5 || model.tapEncoder !== "linear-relu" || model.attention !== "softmax" || ![
	model.tokenWidth,
	model.queryCount,
	model.headWidth
].every((value) => Number.isInteger(value) && value > 0) || !Number.isFinite(model.outputBias) || $1193f60a44983e43$var$layouts(model).some(([field, length]) => model[field]?.length !== length || model[field].some((value) => !Number.isFinite(value)))) throw new Error(`The bundled N8AO neural denoise model ${model.name} has an unsupported layout.`);
Math.min(...$1193f60a44983e43$export$baaf2c3f0847a921.map((model) => model.supportedAOSamples[0])), Math.max(...$1193f60a44983e43$export$baaf2c3f0847a921.map((model) => model.supportedAOSamples[1]));
Math.min(...$1193f60a44983e43$export$baaf2c3f0847a921.map((model) => model.supportedDenoiseSamples[0])), Math.max(...$1193f60a44983e43$export$baaf2c3f0847a921.map((model) => model.supportedDenoiseSamples[1]));
var $56b76cb998b211db$exports = {};
$56b76cb998b211db$exports = JSON.parse("{\"architecture\":\"upsample-attention\",\"featureInverseStandardDeviation\":[2.15287184715271,2.1782360076904297,1.764146089553833,2.1500561237335205,1.5223102569580078,1.5223102569580078],\"featureMean\":[0.2157563716173172,-0.009060523472726345,0.4620492160320282,0.2185668796300888,-0.00004641203850042075,-0.00017390046559739858],\"features\":[\"neighbour AO\",\"signed log1p height / half-res pixel\",\"log1p in-plane distance / half-res pixel\",\"normal agreement (neighbour z rebuilt from x, y)\",\"screen offset x (half-res pixels)\",\"screen offset y (half-res pixels, image-down)\"],\"formatVersion\":1,\"headBias\":[-0.49836212396621704,-0.43638864159584045,-0.3448403477668762,0.0033751260489225388],\"headWeights\":[-0.23859690129756927,-0.2528063654899597,0.22717684507369995,0.08138161152601242,-0.062013860791921616,-0.01890455186367035,0.2710539996623993,-0.27808088064193726,0.3076658844947815,-1.5691200494766235,0.026774078607559204,0.38608577847480774,-0.5885924100875854,-0.40551555156707764,-0.17834876477718353,-0.5946246981620789],\"headWidth\":4,\"logitBias\":0.08565108478069305,\"logitWeights\":[-3.3090972900390625,-1.2691282033920288,-1.1384304761886597,-1.8641293048858643],\"name\":\"upsample-attn-4-4-rebuilt-z-9.6m\",\"outputBias\":0.0016174089396372437,\"outputWeights\":[0.04738158732652664,-0.06951392441987991,-0.3849789500236511,-0.11321425437927246],\"tokenBias\":[2.5444843769073486,1.410379409790039,0.4129602015018463,-0.38071635365486145],\"tokenWeights\":[0.3278087079524994,0.14286136627197266,0.2755000591278076,-1.5989429950714111,-0.02162809856235981,0.01151680201292038,-0.4501010775566101,-0.6712762117385864,0.30405083298683167,-0.4180987775325775,0.05493999272584915,-0.054325446486473083,0.28790152072906494,0.27217385172843933,-0.9258096814155579,-0.31214186549186707,0.06527978926897049,0.08434554189443588,0.8333116769790649,-0.9605820178985596,-0.5541027188301086,-0.638063371181488,-0.0674639567732811,0.020165318623185158],\"tokenWidth\":4,\"trainedOn\":\"600 scenes at half resolution, 4-64 AO samples, 2-16 denoise samples, shipped neural denoisers\"}");
var $aa15e1bac241784c$var$FEATURES = 6;
var $aa15e1bac241784c$var$TOKEN_WIDTH = (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).tokenWidth;
var $aa15e1bac241784c$var$HEAD_WIDTH = (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).headWidth;
var $aa15e1bac241784c$var$LAYOUTS = [
	["featureMean", $aa15e1bac241784c$var$FEATURES],
	["featureInverseStandardDeviation", $aa15e1bac241784c$var$FEATURES],
	["tokenWeights", $aa15e1bac241784c$var$TOKEN_WIDTH * $aa15e1bac241784c$var$FEATURES],
	["tokenBias", $aa15e1bac241784c$var$TOKEN_WIDTH],
	["logitWeights", $aa15e1bac241784c$var$TOKEN_WIDTH],
	["headWeights", $aa15e1bac241784c$var$HEAD_WIDTH * $aa15e1bac241784c$var$TOKEN_WIDTH],
	["headBias", $aa15e1bac241784c$var$HEAD_WIDTH],
	["outputWeights", $aa15e1bac241784c$var$HEAD_WIDTH]
];
if ((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).architecture !== "upsample-attention" || (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).formatVersion !== 1 || ![$aa15e1bac241784c$var$TOKEN_WIDTH, $aa15e1bac241784c$var$HEAD_WIDTH].every((value) => Number.isInteger(value) && value > 0) || !Number.isFinite((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).logitBias) || !Number.isFinite((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).outputBias) || $aa15e1bac241784c$var$LAYOUTS.some(([field, length]) => (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports))[field]?.length !== length || (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports))[field].some((value) => !Number.isFinite(value)))) throw new Error("The bundled N8AO neural upsample model has an unsupported layout.");
var $aa15e1bac241784c$var$glslFloat = (value) => {
	if (value === 0) return "0.0";
	const text = Math.fround(value).toPrecision(9).replace(/\.?0+(e|$)/, "$1");
	return /[.eE]/.test(text) ? text : `${text}.0`;
};
var $aa15e1bac241784c$var$weightedTerm = (coefficient, input) => coefficient === 0 ? null : `${$aa15e1bac241784c$var$glslFloat(coefficient)} * ${input}`;
var $aa15e1bac241784c$var$sumTerms = (terms) => terms.filter(Boolean).join(" + ") || "0.0";
var $aa15e1bac241784c$var$range = (length) => Array.from({ length }, (_, index) => index);
var $aa15e1bac241784c$var$tokenLayer = $aa15e1bac241784c$var$range($aa15e1bac241784c$var$TOKEN_WIDTH).map((row) => {
	let offset = (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).tokenBias[row];
	const coefficients = $aa15e1bac241784c$var$range($aa15e1bac241784c$var$FEATURES).map((column) => {
		const weight = (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).tokenWeights[row * $aa15e1bac241784c$var$FEATURES + column] * (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).featureInverseStandardDeviation[column];
		offset -= weight * (/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).featureMean[column];
		return weight;
	});
	return {
		offset,
		coefficients
	};
});
var $aa15e1bac241784c$var$zeros = (length) => `float[${length}](${new Array(length).fill("0.0").join(", ")})`;
`${$aa15e1bac241784c$var$TOKEN_WIDTH}${$aa15e1bac241784c$var$zeros($aa15e1bac241784c$var$TOKEN_WIDTH)}${$aa15e1bac241784c$var$FEATURES}${$aa15e1bac241784c$var$FEATURES}${$aa15e1bac241784c$var$tokenLayer.map(({ offset, coefficients }, row) => `                float token${row} = max(${$aa15e1bac241784c$var$sumTerms([$aa15e1bac241784c$var$glslFloat(offset), ...coefficients.map((coefficient, column) => $aa15e1bac241784c$var$weightedTerm(coefficient, `f[${column}]`))])}, 0.0);`).join("\n")}${$aa15e1bac241784c$var$sumTerms([$aa15e1bac241784c$var$glslFloat((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).logitBias), ...$aa15e1bac241784c$var$range($aa15e1bac241784c$var$TOKEN_WIDTH).map((column) => $aa15e1bac241784c$var$weightedTerm((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).logitWeights[column], `token${column}`))])}${$aa15e1bac241784c$var$range($aa15e1bac241784c$var$TOKEN_WIDTH).map((column) => `                summary[${column}] += weight * token${column};`).join("\n")}${$aa15e1bac241784c$var$range($aa15e1bac241784c$var$HEAD_WIDTH).map((row) => `        float head${row} = max(${$aa15e1bac241784c$var$sumTerms([$aa15e1bac241784c$var$glslFloat((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).headBias[row]), ...$aa15e1bac241784c$var$range($aa15e1bac241784c$var$TOKEN_WIDTH).map((column) => $aa15e1bac241784c$var$weightedTerm((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).headWeights[row * $aa15e1bac241784c$var$TOKEN_WIDTH + column], `summary[${column}] * inverseTotal`))])}, 0.0);`).join("\n")}${$aa15e1bac241784c$var$sumTerms([$aa15e1bac241784c$var$glslFloat((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).outputBias), ...$aa15e1bac241784c$var$range($aa15e1bac241784c$var$HEAD_WIDTH).map((row) => $aa15e1bac241784c$var$weightedTerm((/*@__PURE__*/ $parcel$interopDefault($56b76cb998b211db$exports)).outputWeights[row], `head${row}`))])}`;
// node_modules/@react-three/postprocessing/dist/index.js
var resolveRef = (ref) => typeof ref === "object" && ref != null && "current" in ref ? ref.current : ref;
function useMergeRefs(localRef, outerRef) {
	return import_react$1.useCallback((instance) => {
		localRef.current = instance;
		if (typeof outerRef !== "function") {
			if (outerRef) outerRef.current = instance;
			return;
		}
		const cleanup = outerRef(instance);
		if (typeof cleanup !== "function") return;
		return () => {
			localRef.current = null;
			cleanup();
		};
	}, [localRef, outerRef]);
}
function readGroupChildren(group, filter) {
	const groupInstance = group.__r3f;
	return groupInstance ? groupInstance.children.map((child) => child.object).filter(filter) : [];
}
function updateIfChanged(ref, next) {
	const previous = ref.current;
	if (next.length === previous.length && next.every((item, i) => item === previous[i])) return false;
	ref.current = next;
	return true;
}
function readPierced(instance, key) {
	let target = instance;
	for (const part of key.split("-")) {
		if (target == null) return void 0;
		target = target[part];
	}
	return target;
}
function applyPierced(instance, key, value) {
	const parts = key.split("-");
	let target = instance;
	for (let idx = 0; idx < parts.length - 1; idx++) {
		if (target == null) return;
		target = target[parts[idx]];
	}
	if (target == null) return;
	target[parts[parts.length - 1]] = value;
}
function useLiveDefaults(instance, values, keys, get = readPierced, set = applyPierced) {
	const snapshotRef = import_react$1.useRef(null);
	const invalidate = useThree((state) => state.invalidate);
	import_react$1.useLayoutEffect(() => {
		const resolved = resolveRef(instance);
		if (!resolved) return;
		if (snapshotRef.current?.instance !== resolved) snapshotRef.current = {
			instance: resolved,
			defaults: /* @__PURE__ */ new Map(),
			applied: /* @__PURE__ */ new Map()
		};
		const { defaults, applied } = snapshotRef.current;
		let changed = false;
		for (const key of keys) {
			if (!defaults.has(key)) {
				const current = get(resolved, key);
				defaults.set(key, current);
				applied.set(key, current);
			}
			const next = values[key] !== void 0 ? values[key] : defaults.get(key);
			if (Object.is(applied.get(key), next)) continue;
			set(resolved, key, next);
			applied.set(key, next);
			changed = true;
		}
		if (changed) invalidate();
	});
}
var components$1 = /* @__PURE__ */ new WeakMap();
var i$1 = 0;
var BLEND_KEYS = ["blendMode-blendFunction", "blendMode-opacity-value"];
/**
* Registers `effect` as a JSX intrinsic once per class and returns a
* component that renders it. Everything else - construction from `args`,
* live prop application (with the same Color/Vector coercion and reset-
* to-default on removal any r3f element gets), disposal - is r3f's own
* reconciler, same rules as `<mesh>`/`<meshStandardMaterial>`. Only fits
* effects whose constructor works with zero arguments (`new Effect()`) -
* r3f's own reset-on-removal falls back to `0` otherwise, which is wrong
* for anything non-numeric. Effects that require e.g. scene/camera stay
* hand-rolled (see Outline.tsx, SelectiveBloom.tsx, ShockWave.tsx).
*
* `blendFunction`/`opacity` are pierced through to `blendMode-*` - every
* `Effect` has them on a nested `blendMode`, not on the effect itself, so a
* plain top-level prop would silently land on a stray, unread property.
* Applied via useLiveDefaults, not as plain JSX props: BlendMode's own
* constructor requires `blendFunction` (no default), so its constructor
* length isn't 0 either, and r3f's native reset-on-removal falls back to
* `changedProps[prop] = 0` - which is 9, not a merely
* "wrong" blend function but one that hides the effect entirely.
*/
function createEffectComponent(effect) {
	return function EffectComponent({ blendFunction, opacity, ref, ...props }) {
		let Component = components$1.get(effect);
		if (!Component) {
			const key = `@react-three/postprocessing/${effect.name}-${i$1++}`;
			extend({ [key]: effect });
			components$1.set(effect, Component = key);
		}
		const camera = useThree((state) => state.camera);
		const localRef = import_react$1.useRef(null);
		const setRef = useMergeRefs(localRef, ref);
		useLiveDefaults(localRef, {
			"blendMode-blendFunction": blendFunction,
			"blendMode-opacity-value": opacity
		}, BLEND_KEYS);
		return /* @__PURE__ */ import_jsx_runtime.jsx(Component, {
			ref: setRef,
			camera,
			...props
		});
	};
}
var EffectComposerContext = /* @__PURE__ */ import_react$1.createContext(null);
var isConvolution = (effect) => (effect.getAttributes() & 2) === 2;
var hasMainUv = (effect) => /mainUv/.test(effect.getFragmentShader() ?? "");
function createRendererPropertyGuard(property) {
	const refs = /* @__PURE__ */ new WeakMap();
	return {
		acquire(gl, forcedValue) {
			const existing = refs.get(gl);
			if (existing) {
				existing.count++;
				existing.forcedValue = forcedValue;
			} else refs.set(gl, {
				count: 1,
				original: gl[property],
				forcedValue
			});
		},
		release(gl) {
			const entry = refs.get(gl);
			if (!entry) return;
			if (--entry.count <= 0) {
				if (gl[property] === entry.forcedValue) gl[property] = entry.original;
				refs.delete(gl);
			}
		}
	};
}
var autoClearGuard = /* @__PURE__ */ createRendererPropertyGuard("autoClear");
var toneMappingGuard = /* @__PURE__ */ createRendererPropertyGuard("toneMapping");
var glSize = /* @__PURE__ */ new Vector2();
var defaultRenderPass = (scene, camera) => new RenderPass(scene, camera);
var generatedPasses = /* @__PURE__ */ new WeakSet();
var groupPasses = /* @__PURE__ */ new WeakSet();
function disposePassWithoutEffects(pass) {
	if (pass instanceof EffectPass) pass.setEffects([]);
	Pass.prototype.dispose.call(pass);
}
function disposeGeneratedPass(pass) {
	if (!generatedPasses.has(pass)) return;
	disposePassWithoutEffects(pass);
}
function buildPasses(nodes, camera, mergeMode) {
	const passes = [];
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		if (node instanceof Effect) {
			const effects = [node];
			let hasConvolution = isConvolution(node);
			let hasMainUvEffect = hasMainUv(node);
			if (mergeMode !== "none") {
				let next;
				while ((next = nodes[i + 1]) instanceof Effect) {
					const nextIsConvolution = isConvolution(next);
					const nextHasMainUv = hasMainUv(next);
					if (mergeMode === "auto" && (hasConvolution && nextIsConvolution || hasConvolution && nextHasMainUv || hasMainUvEffect && nextIsConvolution)) break;
					effects.push(next);
					hasConvolution ||= nextIsConvolution;
					hasMainUvEffect ||= nextHasMainUv;
					i++;
				}
			}
			const pass = new EffectPass(camera, ...effects);
			generatedPasses.add(pass);
			passes.push(pass);
		} else if (node instanceof Pass) passes.push(node);
	}
	return passes;
}
var EffectComposer = /* @__PURE__ */ import_react$1.memo(function EffectComposer({ children, camera: _camera, scene: _scene, resolutionScale, enabled = true, renderPriority = 1, autoClear = true, autoRenderToScreen = true, depthBuffer, enableNormalPass, stencilBuffer, multisampling = 4, frameBufferType = HalfFloatType, renderPass = defaultRenderPass, mergeMode = "auto", ref }) {
	const { gl, scene: defaultScene, camera: defaultCamera } = useThree();
	const scene = _scene || defaultScene;
	const camera = _camera || defaultCamera;
	gl.getSize(glSize);
	const [composerState, setComposerState] = import_react$1.useState(null);
	const [, requestRebuild] = import_react$1.useReducer((c) => c + 1, 0);
	import_react$1.useEffect(() => {
		autoClearGuard.acquire(gl, false);
		const effectComposer = new EffectComposer$1(gl, {
			depthBuffer,
			stencilBuffer,
			multisampling,
			frameBufferType
		});
		effectComposer.autoRenderToScreen = autoRenderToScreen;
		effectComposer.addPass(renderPass(scene, camera));
		let normalPass = null;
		let downSamplingPass = null;
		if (enableNormalPass) {
			normalPass = new NormalPass(scene, camera);
			normalPass.enabled = false;
			effectComposer.addPass(normalPass);
			if (resolutionScale !== void 0) {
				downSamplingPass = new DepthDownsamplingPass({
					normalBuffer: normalPass.texture,
					resolutionScale
				});
				downSamplingPass.enabled = false;
				effectComposer.addPass(downSamplingPass);
			}
		}
		effectComposer.setSize(glSize.width, glSize.height);
		const ownPasses = new Set(effectComposer.passes);
		setComposerState({
			composer: effectComposer,
			normalPass,
			downSamplingPass
		});
		return () => {
			for (const pass of [...effectComposer.passes]) {
				if (ownPasses.has(pass)) continue;
				effectComposer.removePass(pass);
				disposeGeneratedPass(pass);
			}
			effectComposer.dispose();
			autoClearGuard.release(gl);
		};
	}, [
		camera,
		gl,
		depthBuffer,
		stencilBuffer,
		multisampling,
		frameBufferType,
		autoRenderToScreen,
		renderPass,
		scene,
		enableNormalPass,
		resolutionScale
	]);
	const appliedSizeRef = import_react$1.useRef({
		width: -1,
		height: -1,
		pixelRatio: -1
	});
	useFrame((_, delta) => {
		if (!enabled || !composerState) return;
		const { composer } = composerState;
		gl.getSize(glSize);
		const pixelRatio = gl.getPixelRatio();
		const applied = appliedSizeRef.current;
		if (glSize.width !== applied.width || glSize.height !== applied.height || pixelRatio !== applied.pixelRatio) {
			composer.setSize(glSize.width, glSize.height);
			applied.width = glSize.width;
			applied.height = glSize.height;
			applied.pixelRatio = pixelRatio;
		}
		const currentAutoClear = gl.autoClear;
		gl.autoClear = autoClear;
		if (stencilBuffer && !autoClear) gl.clearStencil();
		composer.render(delta);
		gl.autoClear = currentAutoClear;
	}, enabled ? renderPriority : 0);
	const group = import_react$1.useRef(null);
	const nodesRef = import_react$1.useRef([]);
	const [nodesVersion, setNodesVersion] = import_react$1.useState(0);
	import_react$1.useLayoutEffect(() => {
		if (!composerState) return;
		const nodes = readGroupChildren(group.current, (object) => object instanceof Effect || object instanceof Pass);
		if (updateIfChanged(nodesRef, nodes)) setNodesVersion((v) => v + 1);
	});
	import_react$1.useLayoutEffect(() => {
		if (!composerState) return;
		const { composer, normalPass, downSamplingPass } = composerState;
		const passes = buildPasses(nodesRef.current, camera, mergeMode);
		if (passes.some((pass) => groupPasses.has(pass))) {
			const trailingCopyPass = new CopyPass();
			generatedPasses.add(trailingCopyPass);
			passes.push(trailingCopyPass);
		}
		for (const pass of passes) composer.addPass(pass);
		if (passes.length) {
			if (normalPass) normalPass.enabled = true;
			if (downSamplingPass) downSamplingPass.enabled = true;
		}
		return () => {
			for (const pass of passes) {
				composer.removePass(pass);
				disposeGeneratedPass(pass);
			}
			if (normalPass) normalPass.enabled = false;
			if (downSamplingPass) downSamplingPass.enabled = false;
		};
	}, [
		composerState,
		nodesVersion,
		camera,
		mergeMode
	]);
	import_react$1.useEffect(() => {
		toneMappingGuard.acquire(gl, 0);
		gl.toneMapping = 0;
		return () => {
			toneMappingGuard.release(gl);
		};
	}, [gl]);
	const state = import_react$1.useMemo(() => composerState ? {
		composer: composerState.composer,
		normalPass: composerState.normalPass,
		downSamplingPass: composerState.downSamplingPass,
		resolutionScale,
		camera,
		scene,
		requestRebuild,
		autoClear
	} : null, [
		composerState,
		resolutionScale,
		camera,
		scene,
		requestRebuild,
		autoClear
	]);
	import_react$1.useImperativeHandle(ref, () => composerState?.composer, [composerState]);
	if (!state) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx(EffectComposerContext.Provider, {
		value: state,
		children: /* @__PURE__ */ import_jsx_runtime.jsx("group", {
			ref: group,
			children
		})
	});
});
var BloomImpl = /* @__PURE__ */ createEffectComponent(BloomEffect);
function Bloom({ blendFunction = 0, luminanceThreshold, luminanceSmoothing, mipmapBlur, radius, levels, resolutionScale, resolutionX, resolutionY, ...liveProps }) {
	const args = import_react$1.useMemo(() => [{
		luminanceThreshold,
		luminanceSmoothing,
		mipmapBlur,
		radius,
		levels,
		resolutionScale,
		resolutionX,
		resolutionY
	}], [
		luminanceThreshold,
		luminanceSmoothing,
		mipmapBlur,
		radius,
		levels,
		resolutionScale,
		resolutionX,
		resolutionY
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsx(BloomImpl, {
		blendFunction,
		args,
		...liveProps
	});
}
var Vignette = /* @__PURE__ */ createEffectComponent(VignetteEffect);
export { Environment as a, useFrame as c, require_react as d, require_scheduler as f, Lightformer as i, useThree as l, EffectComposer as n, OrbitControls as o, Vignette as r, Canvas as s, Bloom as t, require_jsx_runtime as u };
