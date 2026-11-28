import jQuery from "jquery";

// index.js reads the global `jQuery`; this module is imported first so it exists by then.
window.$ = window.jQuery = jQuery;
