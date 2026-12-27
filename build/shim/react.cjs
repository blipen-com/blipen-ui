// window.React lido na hora do uso, não na carga: o script pode chegar antes do React.
var NAMES = ["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];
NAMES.forEach(function (n) {
  Object.defineProperty(exports, n, { enumerable: true, get: function () { return window.React[n]; } });
});
