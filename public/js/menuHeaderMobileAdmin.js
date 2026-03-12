/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/menuHeaderMobileAdmin.js":
/*!*****************************************!*\
  !*** ./src/js/menuHeaderMobileAdmin.js ***!
  \*****************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\ndocument.addEventListener(\"DOMContentLoaded\", () => {\r\n\r\n  const btnAdmin = document.getElementById(\"menu-admin-btn\");\r\n  const menuAdmin = document.getElementById(\"menu-admin-nav\");\r\n\r\n  if (btnAdmin && menuAdmin) {\r\n    btnAdmin.addEventListener(\"click\", () => {\r\n      menuAdmin.classList.toggle(\"scale-y-0\");\r\n      menuAdmin.classList.toggle(\"scale-y-100\");\r\n    });\r\n  }\r\n\r\n});\r\n\n\n//# sourceURL=webpack://p00_bienes-raices-mvc/./src/js/menuHeaderMobileAdmin.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/js/menuHeaderMobileAdmin.js"](0, __webpack_exports__, __webpack_require__);
/******/ 	
/******/ })()
;