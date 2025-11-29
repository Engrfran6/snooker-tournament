(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/snooker-tournament-app/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/circle-dot.js [app-client] (ecmascript) <export default as CircleDot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
;
;
;
;
function Header() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container flex h-16 items-center justify-between",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: "flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__["CircleDot"], {
                                className: "h-5 w-5 text-primary-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                                lineNumber: 11,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                            lineNumber: 10,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-bold text-lg hidden sm:inline-block",
                            children: "SnookerPro"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                    lineNumber: 9,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "flex items-center gap-2",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/lookup",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "ghost",
                            size: "sm",
                            className: "gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                                    lineNumber: 19,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden sm:inline",
                                    children: "My Match"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                                    lineNumber: 20,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                            lineNumber: 18,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/header.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dialog",
    ()=>Dialog,
    "DialogClose",
    ()=>DialogClose,
    "DialogContent",
    ()=>DialogContent,
    "DialogDescription",
    ()=>DialogDescription,
    "DialogFooter",
    ()=>DialogFooter,
    "DialogHeader",
    ()=>DialogHeader,
    "DialogOverlay",
    ()=>DialogOverlay,
    "DialogPortal",
    ()=>DialogPortal,
    "DialogTitle",
    ()=>DialogTitle,
    "DialogTrigger",
    ()=>DialogTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as XIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
function Dialog({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dialog",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = Dialog;
function DialogTrigger({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dialog-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
_c1 = DialogTrigger;
function DialogPortal({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dialog-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
_c2 = DialogPortal;
function DialogClose({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        "data-slot": "dialog-close",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 30,
        columnNumber: 10
    }, this);
}
_c3 = DialogClose;
function DialogOverlay({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"], {
        "data-slot": "dialog-overlay",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_c4 = DialogOverlay;
function DialogContent({ className, children, showCloseButton = true, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogPortal, {
        "data-slot": "dialog-portal",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogOverlay, {}, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
                "data-slot": "dialog-content",
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg', className),
                ...props,
                children: [
                    children,
                    showCloseButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
                        "data-slot": "dialog-close",
                        className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__["XIcon"], {}, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c5 = DialogContent;
function DialogHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "dialog-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex flex-col gap-2 text-center sm:text-left', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
_c6 = DialogHeader;
function DialogFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "dialog-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_c7 = DialogFooter;
function DialogTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        "data-slot": "dialog-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-lg leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 111,
        columnNumber: 5
    }, this);
}
_c8 = DialogTitle;
function DialogDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        "data-slot": "dialog-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx",
        lineNumber: 124,
        columnNumber: 5
    }, this);
}
_c9 = DialogDescription;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Dialog");
__turbopack_context__.k.register(_c1, "DialogTrigger");
__turbopack_context__.k.register(_c2, "DialogPortal");
__turbopack_context__.k.register(_c3, "DialogClose");
__turbopack_context__.k.register(_c4, "DialogOverlay");
__turbopack_context__.k.register(_c5, "DialogContent");
__turbopack_context__.k.register(_c6, "DialogHeader");
__turbopack_context__.k.register(_c7, "DialogFooter");
__turbopack_context__.k.register(_c8, "DialogTitle");
__turbopack_context__.k.register(_c9, "DialogDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MatchFoundModal",
    ()=>MatchFoundModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
"use client";
;
;
;
;
function MatchFoundModal({ isOpen, assignedNumber, opponent, onContinue }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-md",
            showCloseButton: false,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-3xl font-bold text-primary",
                                children: assignedNumber
                            }, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                            className: "text-2xl",
                            children: opponent ? "Match Found!" : "Number Selected!"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogDescription"], {
                            className: "text-base",
                            children: opponent ? `You've been matched with ${opponent.nickname}!` : `You got number ${assignedNumber}. Waiting for your opponent to join.`
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                opponent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-center gap-6 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-2 mx-auto",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                        className: "h-6 w-6 text-muted-foreground"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                        lineNumber: 42,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                    lineNumber: 41,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-medium text-sm",
                                    children: "You"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                    lineNumber: 44,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                            lineNumber: 40,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-2xl font-bold text-primary",
                            children: "VS"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                            lineNumber: 46,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-2 mx-auto",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                        className: "h-6 w-6 text-muted-foreground"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                        lineNumber: 49,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                    lineNumber: 48,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-medium text-sm",
                                    children: opponent.nickname
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                                    lineNumber: 51,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                            lineNumber: 47,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                    lineNumber: 39,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogFooter"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: onContinue,
                        className: "w-full",
                        children: opponent ? "Schedule Match" : "View Status"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = MatchFoundModal;
var _c;
__turbopack_context__.k.register(_c, "MatchFoundModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/number-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NumberCard",
    ()=>NumberCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function NumberCard({ slot, isSelectable, onSelect, revealedNumber, isRevealing }) {
    _s();
    const [isHovered, setIsHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isSelected = slot.is_selected;
    const showNumber = isSelected || revealedNumber !== undefined && slot.position === revealedNumber;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onSelect,
        disabled: !isSelectable || isSelected,
        onMouseEnter: ()=>setIsHovered(true),
        onMouseLeave: ()=>setIsHovered(false),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative aspect-square rounded-xl transition-all duration-300 transform", "flex items-center justify-center text-2xl sm:text-3xl font-bold", "border-2 overflow-hidden", isSelectable && !isSelected && "cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-primary/20", isSelected && "cursor-default", !isSelectable && !isSelected && "cursor-not-allowed opacity-50", // Card face styles
        showNumber ? "bg-primary/20 border-primary text-primary" : isHovered && isSelectable ? "bg-muted/80 border-primary/50" : "bg-muted/50 border-border/50", // Reveal animation
        isRevealing && "animate-pulse"),
        children: [
            !showNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-border/50 flex items-center justify-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-muted-foreground text-lg",
                        children: "?"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                        lineNumber: 58,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                    lineNumber: 57,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this),
            showNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("transition-all duration-500", isRevealing ? "scale-150 opacity-0" : "scale-100 opacity-100"),
                children: slot.number
            }, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                lineNumber: 65,
                columnNumber: 9
            }, this),
            isSelected && slot.selected_by && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-1 left-1 right-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-primary/30 rounded-md px-1.5 py-0.5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10px] text-primary truncate block",
                        children: "Selected"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                        lineNumber: 79,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                    lineNumber: 78,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
                lineNumber: 77,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/number-card.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_s(NumberCard, "FPQn8a98tPjpohC7NUYORQR8GJE=");
_c = NumberCard;
var _c;
__turbopack_context__.k.register(_c, "NumberCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/number-grid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NumberGrid",
    ()=>NumberGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$number$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/number-card.tsx [app-client] (ecmascript)");
"use client";
;
;
function NumberGrid({ slots, onSelectSlot, playerHasSelected, revealingPosition }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3 sm:gap-4",
        children: slots.map((slot)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$number$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NumberCard"], {
                slot: slot,
                isSelectable: !playerHasSelected && !slot.is_selected,
                onSelect: ()=>onSelectSlot(slot.position),
                revealedNumber: revealingPosition,
                isRevealing: revealingPosition === slot.position
            }, slot.position, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/components/number-grid.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/number-grid.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = NumberGrid;
var _c;
__turbopack_context__.k.register(_c, "NumberGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SelectionModal",
    ()=>SelectionModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/dialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
"use client";
;
;
;
;
function SelectionModal({ isOpen, onClose, onConfirm, selectedPosition, isConfirming }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: isOpen,
        onOpenChange: (open)=>!open && onClose(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-md",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                            children: "Confirm Your Selection"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogDescription"], {
                            children: [
                                "You are about to reveal card #",
                                selectedPosition !== null ? selectedPosition + 1 : "?",
                                ". This action cannot be undone. Your opponent will be determined by this number."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-center py-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-24 h-24 rounded-xl bg-primary/10 border-2 border-primary flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-4xl font-bold text-primary",
                            children: "?"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                            lineNumber: 36,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogFooter"], {
                    className: "flex-col sm:flex-row gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            onClick: onClose,
                            disabled: isConfirming,
                            className: "w-full sm:w-auto bg-transparent",
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: onConfirm,
                            disabled: isConfirming,
                            className: "w-full sm:w-auto",
                            children: isConfirming ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "mr-2 h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                                        lineNumber: 52,
                                        columnNumber: 17
                                    }, this),
                                    "Revealing..."
                                ]
                            }, void 0, true) : "Reveal My Number"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = SelectionModal;
var _c;
__turbopack_context__.k.register(_c, "SelectionModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/ui/alert.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alert",
    ()=>Alert,
    "AlertDescription",
    ()=>AlertDescription,
    "AlertTitle",
    ()=>AlertTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const alertVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])('relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current', {
    variants: {
        variant: {
            default: 'bg-card text-card-foreground',
            destructive: 'text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
function Alert({ className, variant, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert",
        role: "alert",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(alertVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/alert.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = Alert;
function AlertTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/alert.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_c1 = AlertTitle;
function AlertDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/alert.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_c2 = AlertDescription;
;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Alert");
__turbopack_context__.k.register(_c1, "AlertTitle");
__turbopack_context__.k.register(_c2, "AlertDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/components/ui/card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/utils.ts [app-client] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Card;
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c1 = CardHeader;
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c2 = CardTitle;
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c3 = CardDescription;
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c4 = CardAction;
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('px-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_c5 = CardContent;
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center px-6 [.border-t]:pt-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/snooker-tournament-app/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
_c6 = CardFooter;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "CardHeader");
__turbopack_context__.k.register(_c2, "CardTitle");
__turbopack_context__.k.register(_c3, "CardDescription");
__turbopack_context__.k.register(_c4, "CardAction");
__turbopack_context__.k.register(_c5, "CardContent");
__turbopack_context__.k.register(_c6, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:54e8ee [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40b16c27a4d6ffc3c560071ab315fa4411fa82d51b":"createMatch"},"Downloads/snooker-tournament-app/lib/actions/matches.ts",""] */ __turbopack_context__.s([
    "createMatch",
    ()=>createMatch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var createMatch = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40b16c27a4d6ffc3c560071ab315fa4411fa82d51b", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "createMatch"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vbWF0Y2hlcy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIlxuXG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQC9saWIvc3VwYWJhc2Uvc2VydmVyXCJcbmltcG9ydCB0eXBlIHsgTWF0Y2ggfSBmcm9tIFwiQC9saWIvdHlwZXNcIlxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0TWF0Y2hCeVBsYXllcklkKHBsYXllcklkOiBzdHJpbmcpOiBQcm9taXNlPE1hdGNoIHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcIm1hdGNoZXNcIilcbiAgICAuc2VsZWN0KFwiKlwiKVxuICAgIC5vcihgcGxheWVyMV9pZC5lcS4ke3BsYXllcklkfSxwbGF5ZXIyX2lkLmVxLiR7cGxheWVySWR9YClcbiAgICAubGltaXQoMSlcbiAgICAuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICAvLyBObyBtYXRjaCBmb3VuZFxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY3JlYXRlTWF0Y2gobWF0Y2g6IE9taXQ8TWF0Y2gsIFwiaWRcIiB8IFwiY3JlYXRlZF9hdFwiPik6IFByb21pc2U8TWF0Y2ggfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwibWF0Y2hlc1wiKVxuICAgIC5pbnNlcnQoe1xuICAgICAgdG91cm5hbWVudF9pZDogbWF0Y2gudG91cm5hbWVudF9pZCxcbiAgICAgIHBsYXllcjFfaWQ6IG1hdGNoLnBsYXllcjFfaWQsXG4gICAgICBwbGF5ZXIyX2lkOiBtYXRjaC5wbGF5ZXIyX2lkLFxuICAgICAgc3RhdHVzOiBtYXRjaC5zdGF0dXMsXG4gICAgfSlcbiAgICAuc2VsZWN0KClcbiAgICAuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgY3JlYXRpbmcgbWF0Y2g6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlTWF0Y2goaWQ6IHN0cmluZywgdXBkYXRlczogUGFydGlhbDxNYXRjaD4pOiBQcm9taXNlPE1hdGNoIHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UuZnJvbShcIm1hdGNoZXNcIikudXBkYXRlKHVwZGF0ZXMpLmVxKFwiaWRcIiwgaWQpLnNlbGVjdCgpLnNpbmdsZSgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIHVwZGF0aW5nIG1hdGNoOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiNFRBdUJzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:58ee70 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40a8e486626dabd4603687df581159004d69ccaa04":"getMatchByPlayerId"},"Downloads/snooker-tournament-app/lib/actions/matches.ts",""] */ __turbopack_context__.s([
    "getMatchByPlayerId",
    ()=>getMatchByPlayerId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getMatchByPlayerId = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40a8e486626dabd4603687df581159004d69ccaa04", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getMatchByPlayerId"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vbWF0Y2hlcy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIlxuXG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQC9saWIvc3VwYWJhc2Uvc2VydmVyXCJcbmltcG9ydCB0eXBlIHsgTWF0Y2ggfSBmcm9tIFwiQC9saWIvdHlwZXNcIlxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0TWF0Y2hCeVBsYXllcklkKHBsYXllcklkOiBzdHJpbmcpOiBQcm9taXNlPE1hdGNoIHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcIm1hdGNoZXNcIilcbiAgICAuc2VsZWN0KFwiKlwiKVxuICAgIC5vcihgcGxheWVyMV9pZC5lcS4ke3BsYXllcklkfSxwbGF5ZXIyX2lkLmVxLiR7cGxheWVySWR9YClcbiAgICAubGltaXQoMSlcbiAgICAuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICAvLyBObyBtYXRjaCBmb3VuZFxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY3JlYXRlTWF0Y2gobWF0Y2g6IE9taXQ8TWF0Y2gsIFwiaWRcIiB8IFwiY3JlYXRlZF9hdFwiPik6IFByb21pc2U8TWF0Y2ggfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwibWF0Y2hlc1wiKVxuICAgIC5pbnNlcnQoe1xuICAgICAgdG91cm5hbWVudF9pZDogbWF0Y2gudG91cm5hbWVudF9pZCxcbiAgICAgIHBsYXllcjFfaWQ6IG1hdGNoLnBsYXllcjFfaWQsXG4gICAgICBwbGF5ZXIyX2lkOiBtYXRjaC5wbGF5ZXIyX2lkLFxuICAgICAgc3RhdHVzOiBtYXRjaC5zdGF0dXMsXG4gICAgfSlcbiAgICAuc2VsZWN0KClcbiAgICAuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgY3JlYXRpbmcgbWF0Y2g6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlTWF0Y2goaWQ6IHN0cmluZywgdXBkYXRlczogUGFydGlhbDxNYXRjaD4pOiBQcm9taXNlPE1hdGNoIHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UuZnJvbShcIm1hdGNoZXNcIikudXBkYXRlKHVwZGF0ZXMpLmVxKFwiaWRcIiwgaWQpLnNlbGVjdCgpLnNpbmdsZSgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIHVwZGF0aW5nIG1hdGNoOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoibVVBS3NCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:fca627 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"404d7fc399578dfa5599f932fd11e33c2b8ab37f0e":"getNumberSlots"},"Downloads/snooker-tournament-app/lib/actions/number-slots.ts",""] */ __turbopack_context__.s([
    "getNumberSlots",
    ()=>getNumberSlots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getNumberSlots = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("404d7fc399578dfa5599f932fd11e33c2b8ab37f0e", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getNumberSlots"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vbnVtYmVyLXNsb3RzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHNlcnZlclwiXG5cbmltcG9ydCB7IGNyZWF0ZUNsaWVudCB9IGZyb20gXCJAL2xpYi9zdXBhYmFzZS9zZXJ2ZXJcIlxuaW1wb3J0IHR5cGUgeyBOdW1iZXJTbG90IH0gZnJvbSBcIkAvbGliL3R5cGVzXCJcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldE51bWJlclNsb3RzKHRvdXJuYW1lbnRJZDogc3RyaW5nKTogUHJvbWlzZTxOdW1iZXJTbG90W10+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJudW1iZXJfc2xvdHNcIilcbiAgICAuc2VsZWN0KFwiKlwiKVxuICAgIC5lcShcInRvdXJuYW1lbnRfaWRcIiwgdG91cm5hbWVudElkKVxuICAgIC5vcmRlcihcInBvc2l0aW9uXCIsIHsgYXNjZW5kaW5nOiB0cnVlIH0pXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIG51bWJlciBzbG90czpcIiwgZXJyb3IpXG4gICAgcmV0dXJuIFtdXG4gIH1cblxuICByZXR1cm4gZGF0YSB8fCBbXVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5pdGlhbGl6ZU51bWJlclNsb3RzKHRvdXJuYW1lbnRJZDogc3RyaW5nLCBtYXhQbGF5ZXJzOiBudW1iZXIpOiBQcm9taXNlPE51bWJlclNsb3RbXT4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgLy8gQ2hlY2sgaWYgc2xvdHMgYWxyZWFkeSBleGlzdFxuICBjb25zdCBleGlzdGluZ1Nsb3RzID0gYXdhaXQgZ2V0TnVtYmVyU2xvdHModG91cm5hbWVudElkKVxuICBpZiAoZXhpc3RpbmdTbG90cy5sZW5ndGggPiAwKSB7XG4gICAgcmV0dXJuIGV4aXN0aW5nU2xvdHNcbiAgfVxuXG4gIGNvbnN0IHVuaXF1ZU51bWJlcnMgPSBNYXRoLmZsb29yKG1heFBsYXllcnMgLyAyKVxuICBjb25zdCBudW1iZXJzOiBudW1iZXJbXSA9IFtdXG5cbiAgLy8gQ3JlYXRlIHBhaXJzXG4gIGZvciAobGV0IGkgPSAxOyBpIDw9IHVuaXF1ZU51bWJlcnM7IGkrKykge1xuICAgIG51bWJlcnMucHVzaChpLCBpKVxuICB9XG5cbiAgLy8gRmlzaGVyLVlhdGVzIHNodWZmbGVcbiAgZm9yIChsZXQgaSA9IG51bWJlcnMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKVxuICAgIDtbbnVtYmVyc1tpXSwgbnVtYmVyc1tqXV0gPSBbbnVtYmVyc1tqXSwgbnVtYmVyc1tpXV1cbiAgfVxuXG4gIGNvbnN0IHNsb3RzID0gbnVtYmVycy5tYXAoKG51bSwgaWR4KSA9PiAoe1xuICAgIHRvdXJuYW1lbnRfaWQ6IHRvdXJuYW1lbnRJZCxcbiAgICBudW1iZXI6IG51bSxcbiAgICBwb3NpdGlvbjogaWR4LFxuICAgIGlzX3NlbGVjdGVkOiBmYWxzZSxcbiAgfSkpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UuZnJvbShcIm51bWJlcl9zbG90c1wiKS5pbnNlcnQoc2xvdHMpLnNlbGVjdCgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGluaXRpYWxpemluZyBudW1iZXIgc2xvdHM6XCIsIGVycm9yKVxuICAgIHJldHVybiBbXVxuICB9XG5cbiAgcmV0dXJuIGRhdGEgfHwgW11cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNlbGVjdE51bWJlclNsb3QoXG4gIHRvdXJuYW1lbnRJZDogc3RyaW5nLFxuICBwb3NpdGlvbjogbnVtYmVyLFxuICBwbGF5ZXJJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxOdW1iZXJTbG90IHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgLy8gRmlyc3QgY2hlY2sgaWYgc2xvdCBpcyBhdmFpbGFibGVcbiAgY29uc3QgeyBkYXRhOiBzbG90LCBlcnJvcjogZmV0Y2hFcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcIm51bWJlcl9zbG90c1wiKVxuICAgIC5zZWxlY3QoXCIqXCIpXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwicG9zaXRpb25cIiwgcG9zaXRpb24pXG4gICAgLnNpbmdsZSgpXG5cbiAgaWYgKGZldGNoRXJyb3IgfHwgIXNsb3QpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgc2xvdDpcIiwgZmV0Y2hFcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgaWYgKHNsb3QuaXNfc2VsZWN0ZWQpIHtcbiAgICAvLyBTbG90IGFscmVhZHkgdGFrZW5cbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgLy8gVXBkYXRlIHRoZSBzbG90XG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJudW1iZXJfc2xvdHNcIilcbiAgICAudXBkYXRlKHtcbiAgICAgIGlzX3NlbGVjdGVkOiB0cnVlLFxuICAgICAgc2VsZWN0ZWRfYnk6IHBsYXllcklkLFxuICAgIH0pXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwicG9zaXRpb25cIiwgcG9zaXRpb24pXG4gICAgLmVxKFwiaXNfc2VsZWN0ZWRcIiwgZmFsc2UpIC8vIEV4dHJhIHNhZmV0eSBjaGVja1xuICAgIC5zZWxlY3QoKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBzZWxlY3RpbmcgbnVtYmVyOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoib1VBS3NCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:a276ed [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"60ceb6103233a6e26c20305bdd57ee127962550446":"initializeNumberSlots"},"Downloads/snooker-tournament-app/lib/actions/number-slots.ts",""] */ __turbopack_context__.s([
    "initializeNumberSlots",
    ()=>initializeNumberSlots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var initializeNumberSlots = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("60ceb6103233a6e26c20305bdd57ee127962550446", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "initializeNumberSlots"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vbnVtYmVyLXNsb3RzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHNlcnZlclwiXG5cbmltcG9ydCB7IGNyZWF0ZUNsaWVudCB9IGZyb20gXCJAL2xpYi9zdXBhYmFzZS9zZXJ2ZXJcIlxuaW1wb3J0IHR5cGUgeyBOdW1iZXJTbG90IH0gZnJvbSBcIkAvbGliL3R5cGVzXCJcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldE51bWJlclNsb3RzKHRvdXJuYW1lbnRJZDogc3RyaW5nKTogUHJvbWlzZTxOdW1iZXJTbG90W10+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJudW1iZXJfc2xvdHNcIilcbiAgICAuc2VsZWN0KFwiKlwiKVxuICAgIC5lcShcInRvdXJuYW1lbnRfaWRcIiwgdG91cm5hbWVudElkKVxuICAgIC5vcmRlcihcInBvc2l0aW9uXCIsIHsgYXNjZW5kaW5nOiB0cnVlIH0pXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIG51bWJlciBzbG90czpcIiwgZXJyb3IpXG4gICAgcmV0dXJuIFtdXG4gIH1cblxuICByZXR1cm4gZGF0YSB8fCBbXVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5pdGlhbGl6ZU51bWJlclNsb3RzKHRvdXJuYW1lbnRJZDogc3RyaW5nLCBtYXhQbGF5ZXJzOiBudW1iZXIpOiBQcm9taXNlPE51bWJlclNsb3RbXT4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgLy8gQ2hlY2sgaWYgc2xvdHMgYWxyZWFkeSBleGlzdFxuICBjb25zdCBleGlzdGluZ1Nsb3RzID0gYXdhaXQgZ2V0TnVtYmVyU2xvdHModG91cm5hbWVudElkKVxuICBpZiAoZXhpc3RpbmdTbG90cy5sZW5ndGggPiAwKSB7XG4gICAgcmV0dXJuIGV4aXN0aW5nU2xvdHNcbiAgfVxuXG4gIGNvbnN0IHVuaXF1ZU51bWJlcnMgPSBNYXRoLmZsb29yKG1heFBsYXllcnMgLyAyKVxuICBjb25zdCBudW1iZXJzOiBudW1iZXJbXSA9IFtdXG5cbiAgLy8gQ3JlYXRlIHBhaXJzXG4gIGZvciAobGV0IGkgPSAxOyBpIDw9IHVuaXF1ZU51bWJlcnM7IGkrKykge1xuICAgIG51bWJlcnMucHVzaChpLCBpKVxuICB9XG5cbiAgLy8gRmlzaGVyLVlhdGVzIHNodWZmbGVcbiAgZm9yIChsZXQgaSA9IG51bWJlcnMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKVxuICAgIDtbbnVtYmVyc1tpXSwgbnVtYmVyc1tqXV0gPSBbbnVtYmVyc1tqXSwgbnVtYmVyc1tpXV1cbiAgfVxuXG4gIGNvbnN0IHNsb3RzID0gbnVtYmVycy5tYXAoKG51bSwgaWR4KSA9PiAoe1xuICAgIHRvdXJuYW1lbnRfaWQ6IHRvdXJuYW1lbnRJZCxcbiAgICBudW1iZXI6IG51bSxcbiAgICBwb3NpdGlvbjogaWR4LFxuICAgIGlzX3NlbGVjdGVkOiBmYWxzZSxcbiAgfSkpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UuZnJvbShcIm51bWJlcl9zbG90c1wiKS5pbnNlcnQoc2xvdHMpLnNlbGVjdCgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGluaXRpYWxpemluZyBudW1iZXIgc2xvdHM6XCIsIGVycm9yKVxuICAgIHJldHVybiBbXVxuICB9XG5cbiAgcmV0dXJuIGRhdGEgfHwgW11cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNlbGVjdE51bWJlclNsb3QoXG4gIHRvdXJuYW1lbnRJZDogc3RyaW5nLFxuICBwb3NpdGlvbjogbnVtYmVyLFxuICBwbGF5ZXJJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxOdW1iZXJTbG90IHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgLy8gRmlyc3QgY2hlY2sgaWYgc2xvdCBpcyBhdmFpbGFibGVcbiAgY29uc3QgeyBkYXRhOiBzbG90LCBlcnJvcjogZmV0Y2hFcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcIm51bWJlcl9zbG90c1wiKVxuICAgIC5zZWxlY3QoXCIqXCIpXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwicG9zaXRpb25cIiwgcG9zaXRpb24pXG4gICAgLnNpbmdsZSgpXG5cbiAgaWYgKGZldGNoRXJyb3IgfHwgIXNsb3QpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgc2xvdDpcIiwgZmV0Y2hFcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgaWYgKHNsb3QuaXNfc2VsZWN0ZWQpIHtcbiAgICAvLyBTbG90IGFscmVhZHkgdGFrZW5cbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgLy8gVXBkYXRlIHRoZSBzbG90XG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJudW1iZXJfc2xvdHNcIilcbiAgICAudXBkYXRlKHtcbiAgICAgIGlzX3NlbGVjdGVkOiB0cnVlLFxuICAgICAgc2VsZWN0ZWRfYnk6IHBsYXllcklkLFxuICAgIH0pXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwicG9zaXRpb25cIiwgcG9zaXRpb24pXG4gICAgLmVxKFwiaXNfc2VsZWN0ZWRcIiwgZmFsc2UpIC8vIEV4dHJhIHNhZmV0eSBjaGVja1xuICAgIC5zZWxlY3QoKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBzZWxlY3RpbmcgbnVtYmVyOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiMlVBc0JzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:2e7c91 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"70fd721f254684983783b02b1cf94e3cdb971ef2e4":"selectNumberSlot"},"Downloads/snooker-tournament-app/lib/actions/number-slots.ts",""] */ __turbopack_context__.s([
    "selectNumberSlot",
    ()=>selectNumberSlot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var selectNumberSlot = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("70fd721f254684983783b02b1cf94e3cdb971ef2e4", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "selectNumberSlot"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vbnVtYmVyLXNsb3RzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHNlcnZlclwiXG5cbmltcG9ydCB7IGNyZWF0ZUNsaWVudCB9IGZyb20gXCJAL2xpYi9zdXBhYmFzZS9zZXJ2ZXJcIlxuaW1wb3J0IHR5cGUgeyBOdW1iZXJTbG90IH0gZnJvbSBcIkAvbGliL3R5cGVzXCJcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldE51bWJlclNsb3RzKHRvdXJuYW1lbnRJZDogc3RyaW5nKTogUHJvbWlzZTxOdW1iZXJTbG90W10+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJudW1iZXJfc2xvdHNcIilcbiAgICAuc2VsZWN0KFwiKlwiKVxuICAgIC5lcShcInRvdXJuYW1lbnRfaWRcIiwgdG91cm5hbWVudElkKVxuICAgIC5vcmRlcihcInBvc2l0aW9uXCIsIHsgYXNjZW5kaW5nOiB0cnVlIH0pXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIG51bWJlciBzbG90czpcIiwgZXJyb3IpXG4gICAgcmV0dXJuIFtdXG4gIH1cblxuICByZXR1cm4gZGF0YSB8fCBbXVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5pdGlhbGl6ZU51bWJlclNsb3RzKHRvdXJuYW1lbnRJZDogc3RyaW5nLCBtYXhQbGF5ZXJzOiBudW1iZXIpOiBQcm9taXNlPE51bWJlclNsb3RbXT4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgLy8gQ2hlY2sgaWYgc2xvdHMgYWxyZWFkeSBleGlzdFxuICBjb25zdCBleGlzdGluZ1Nsb3RzID0gYXdhaXQgZ2V0TnVtYmVyU2xvdHModG91cm5hbWVudElkKVxuICBpZiAoZXhpc3RpbmdTbG90cy5sZW5ndGggPiAwKSB7XG4gICAgcmV0dXJuIGV4aXN0aW5nU2xvdHNcbiAgfVxuXG4gIGNvbnN0IHVuaXF1ZU51bWJlcnMgPSBNYXRoLmZsb29yKG1heFBsYXllcnMgLyAyKVxuICBjb25zdCBudW1iZXJzOiBudW1iZXJbXSA9IFtdXG5cbiAgLy8gQ3JlYXRlIHBhaXJzXG4gIGZvciAobGV0IGkgPSAxOyBpIDw9IHVuaXF1ZU51bWJlcnM7IGkrKykge1xuICAgIG51bWJlcnMucHVzaChpLCBpKVxuICB9XG5cbiAgLy8gRmlzaGVyLVlhdGVzIHNodWZmbGVcbiAgZm9yIChsZXQgaSA9IG51bWJlcnMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKVxuICAgIDtbbnVtYmVyc1tpXSwgbnVtYmVyc1tqXV0gPSBbbnVtYmVyc1tqXSwgbnVtYmVyc1tpXV1cbiAgfVxuXG4gIGNvbnN0IHNsb3RzID0gbnVtYmVycy5tYXAoKG51bSwgaWR4KSA9PiAoe1xuICAgIHRvdXJuYW1lbnRfaWQ6IHRvdXJuYW1lbnRJZCxcbiAgICBudW1iZXI6IG51bSxcbiAgICBwb3NpdGlvbjogaWR4LFxuICAgIGlzX3NlbGVjdGVkOiBmYWxzZSxcbiAgfSkpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UuZnJvbShcIm51bWJlcl9zbG90c1wiKS5pbnNlcnQoc2xvdHMpLnNlbGVjdCgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGluaXRpYWxpemluZyBudW1iZXIgc2xvdHM6XCIsIGVycm9yKVxuICAgIHJldHVybiBbXVxuICB9XG5cbiAgcmV0dXJuIGRhdGEgfHwgW11cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNlbGVjdE51bWJlclNsb3QoXG4gIHRvdXJuYW1lbnRJZDogc3RyaW5nLFxuICBwb3NpdGlvbjogbnVtYmVyLFxuICBwbGF5ZXJJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxOdW1iZXJTbG90IHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgLy8gRmlyc3QgY2hlY2sgaWYgc2xvdCBpcyBhdmFpbGFibGVcbiAgY29uc3QgeyBkYXRhOiBzbG90LCBlcnJvcjogZmV0Y2hFcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcIm51bWJlcl9zbG90c1wiKVxuICAgIC5zZWxlY3QoXCIqXCIpXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwicG9zaXRpb25cIiwgcG9zaXRpb24pXG4gICAgLnNpbmdsZSgpXG5cbiAgaWYgKGZldGNoRXJyb3IgfHwgIXNsb3QpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgc2xvdDpcIiwgZmV0Y2hFcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgaWYgKHNsb3QuaXNfc2VsZWN0ZWQpIHtcbiAgICAvLyBTbG90IGFscmVhZHkgdGFrZW5cbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgLy8gVXBkYXRlIHRoZSBzbG90XG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJudW1iZXJfc2xvdHNcIilcbiAgICAudXBkYXRlKHtcbiAgICAgIGlzX3NlbGVjdGVkOiB0cnVlLFxuICAgICAgc2VsZWN0ZWRfYnk6IHBsYXllcklkLFxuICAgIH0pXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwicG9zaXRpb25cIiwgcG9zaXRpb24pXG4gICAgLmVxKFwiaXNfc2VsZWN0ZWRcIiwgZmFsc2UpIC8vIEV4dHJhIHNhZmV0eSBjaGVja1xuICAgIC5zZWxlY3QoKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBzZWxlY3RpbmcgbnVtYmVyOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoic1VBOERzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:0416d8 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"708a2bdd4ba37dbb3fd36e82862149634310497c90":"findMatchingPlayer"},"Downloads/snooker-tournament-app/lib/actions/players.ts",""] */ __turbopack_context__.s([
    "findMatchingPlayer",
    ()=>findMatchingPlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var findMatchingPlayer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("708a2bdd4ba37dbb3fd36e82862149634310497c90", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "findMatchingPlayer"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vcGxheWVycy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIlxuXG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQC9saWIvc3VwYWJhc2Uvc2VydmVyXCJcbmltcG9ydCB0eXBlIHsgUGxheWVyIH0gZnJvbSBcIkAvbGliL3R5cGVzXCJcbmltcG9ydCB7IGluY3JlbWVudFJlZ2lzdGVyZWRQbGF5ZXJzIH0gZnJvbSBcIi4vdG91cm5hbWVudHNcIlxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0UGxheWVyKGlkOiBzdHJpbmcpOiBQcm9taXNlPFBsYXllciB8IG51bGw+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnNlbGVjdChcIipcIikuZXEoXCJpZFwiLCBpZCkuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgcGxheWVyOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFBsYXllcnNCeVRvdXJuYW1lbnQodG91cm5hbWVudElkOiBzdHJpbmcpOiBQcm9taXNlPFBsYXllcltdPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZS5mcm9tKFwicGxheWVyc1wiKS5zZWxlY3QoXCIqXCIpLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHBsYXllcnM6XCIsIGVycm9yKVxuICAgIHJldHVybiBbXVxuICB9XG5cbiAgcmV0dXJuIGRhdGEgfHwgW11cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGlzTmlja25hbWVUYWtlbih0b3VybmFtZW50SWQ6IHN0cmluZywgbmlja25hbWU6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcInBsYXllcnNcIilcbiAgICAuc2VsZWN0KFwiaWRcIilcbiAgICAuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcbiAgICAuaWxpa2UoXCJuaWNrbmFtZVwiLCBuaWNrbmFtZSlcbiAgICAubGltaXQoMSlcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgY2hlY2tpbmcgbmlja25hbWU6XCIsIGVycm9yKVxuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgcmV0dXJuIChkYXRhPy5sZW5ndGggfHwgMCkgPiAwXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVQbGF5ZXIocGxheWVyOiBPbWl0PFBsYXllciwgXCJpZFwiIHwgXCJyZWdpc3RlcmVkX2F0XCI+KTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwicGxheWVyc1wiKVxuICAgIC5pbnNlcnQoe1xuICAgICAgdG91cm5hbWVudF9pZDogcGxheWVyLnRvdXJuYW1lbnRfaWQsXG4gICAgICBuaWNrbmFtZTogcGxheWVyLm5pY2tuYW1lLFxuICAgICAgd2hhdHNhcHBfbnVtYmVyOiBwbGF5ZXIud2hhdHNhcHBfbnVtYmVyLFxuICAgICAgcGF5bWVudF9zdGF0dXM6IHBsYXllci5wYXltZW50X3N0YXR1cyxcbiAgICB9KVxuICAgIC5zZWxlY3QoKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBjcmVhdGluZyBwbGF5ZXI6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICAvLyBJbmNyZW1lbnQgdG91cm5hbWVudCByZWdpc3RlcmVkIHBsYXllcnMgY291bnRcbiAgYXdhaXQgaW5jcmVtZW50UmVnaXN0ZXJlZFBsYXllcnMocGxheWVyLnRvdXJuYW1lbnRfaWQpXG5cbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZVBsYXllcihpZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPFBsYXllcj4pOiBQcm9taXNlPFBsYXllciB8IG51bGw+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnVwZGF0ZSh1cGRhdGVzKS5lcShcImlkXCIsIGlkKS5zZWxlY3QoKS5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciB1cGRhdGluZyBwbGF5ZXI6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZFBsYXllckJ5SWRlbnRpZmllcih0b3VybmFtZW50SWQ6IHN0cmluZywgaWRlbnRpZmllcjogc3RyaW5nKTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICAvLyBDbGVhbiB1cCBwaG9uZSBudW1iZXIgZm9yIGNvbXBhcmlzb25cbiAgY29uc3QgY2xlYW5lZElkZW50aWZpZXIgPSBpZGVudGlmaWVyLnJlcGxhY2UoL1xcRC9nLCBcIlwiKVxuXG4gIC8vIFRyeSB0byBmaW5kIGJ5IG5pY2tuYW1lIGZpcnN0IChjYXNlIGluc2Vuc2l0aXZlKVxuICBjb25zdCB7IGRhdGE6IGJ5Tmlja25hbWUgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJwbGF5ZXJzXCIpXG4gICAgLnNlbGVjdChcIipcIilcbiAgICAuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcbiAgICAuaWxpa2UoXCJuaWNrbmFtZVwiLCBpZGVudGlmaWVyKVxuICAgIC5saW1pdCgxKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChieU5pY2tuYW1lKSByZXR1cm4gYnlOaWNrbmFtZVxuXG4gIC8vIFRyeSB0byBmaW5kIGJ5IHBob25lIG51bWJlclxuICBjb25zdCB7IGRhdGE6IGJ5UGhvbmUgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnNlbGVjdChcIipcIikuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcblxuICAvLyBDaGVjayBwaG9uZSBudW1iZXJzIChjbGVhbmVkKVxuICBjb25zdCBwbGF5ZXIgPSBieVBob25lPy5maW5kKChwKSA9PiBwLndoYXRzYXBwX251bWJlci5yZXBsYWNlKC9cXEQvZywgXCJcIikgPT09IGNsZWFuZWRJZGVudGlmaWVyKVxuXG4gIHJldHVybiBwbGF5ZXIgfHwgbnVsbFxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZE1hdGNoaW5nUGxheWVyKFxuICB0b3VybmFtZW50SWQ6IHN0cmluZyxcbiAgbnVtYmVyOiBudW1iZXIsXG4gIGV4Y2x1ZGVQbGF5ZXJJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwicGxheWVyc1wiKVxuICAgIC5zZWxlY3QoXCIqXCIpXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwiYXNzaWduZWRfbnVtYmVyXCIsIG51bWJlcilcbiAgICAuZXEoXCJwYXltZW50X3N0YXR1c1wiLCBcImNvbmZpcm1lZFwiKVxuICAgIC5uZXEoXCJpZFwiLCBleGNsdWRlUGxheWVySWQpXG4gICAgLmxpbWl0KDEpXG4gICAgLnNpbmdsZSgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgLy8gTm8gbWF0Y2hpbmcgcGxheWVyIGZvdW5kXG4gICAgcmV0dXJuIG51bGxcbiAgfVxuXG4gIHJldHVybiBkYXRhXG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Im1VQWtIc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:db34a8 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"406855f40758e2e6a4812448501c2f49bb75c795b7":"getPlayer"},"Downloads/snooker-tournament-app/lib/actions/players.ts",""] */ __turbopack_context__.s([
    "getPlayer",
    ()=>getPlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getPlayer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("406855f40758e2e6a4812448501c2f49bb75c795b7", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getPlayer"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vcGxheWVycy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIlxuXG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQC9saWIvc3VwYWJhc2Uvc2VydmVyXCJcbmltcG9ydCB0eXBlIHsgUGxheWVyIH0gZnJvbSBcIkAvbGliL3R5cGVzXCJcbmltcG9ydCB7IGluY3JlbWVudFJlZ2lzdGVyZWRQbGF5ZXJzIH0gZnJvbSBcIi4vdG91cm5hbWVudHNcIlxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0UGxheWVyKGlkOiBzdHJpbmcpOiBQcm9taXNlPFBsYXllciB8IG51bGw+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnNlbGVjdChcIipcIikuZXEoXCJpZFwiLCBpZCkuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgcGxheWVyOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFBsYXllcnNCeVRvdXJuYW1lbnQodG91cm5hbWVudElkOiBzdHJpbmcpOiBQcm9taXNlPFBsYXllcltdPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZS5mcm9tKFwicGxheWVyc1wiKS5zZWxlY3QoXCIqXCIpLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHBsYXllcnM6XCIsIGVycm9yKVxuICAgIHJldHVybiBbXVxuICB9XG5cbiAgcmV0dXJuIGRhdGEgfHwgW11cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGlzTmlja25hbWVUYWtlbih0b3VybmFtZW50SWQ6IHN0cmluZywgbmlja25hbWU6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcInBsYXllcnNcIilcbiAgICAuc2VsZWN0KFwiaWRcIilcbiAgICAuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcbiAgICAuaWxpa2UoXCJuaWNrbmFtZVwiLCBuaWNrbmFtZSlcbiAgICAubGltaXQoMSlcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgY2hlY2tpbmcgbmlja25hbWU6XCIsIGVycm9yKVxuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgcmV0dXJuIChkYXRhPy5sZW5ndGggfHwgMCkgPiAwXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVQbGF5ZXIocGxheWVyOiBPbWl0PFBsYXllciwgXCJpZFwiIHwgXCJyZWdpc3RlcmVkX2F0XCI+KTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwicGxheWVyc1wiKVxuICAgIC5pbnNlcnQoe1xuICAgICAgdG91cm5hbWVudF9pZDogcGxheWVyLnRvdXJuYW1lbnRfaWQsXG4gICAgICBuaWNrbmFtZTogcGxheWVyLm5pY2tuYW1lLFxuICAgICAgd2hhdHNhcHBfbnVtYmVyOiBwbGF5ZXIud2hhdHNhcHBfbnVtYmVyLFxuICAgICAgcGF5bWVudF9zdGF0dXM6IHBsYXllci5wYXltZW50X3N0YXR1cyxcbiAgICB9KVxuICAgIC5zZWxlY3QoKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBjcmVhdGluZyBwbGF5ZXI6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICAvLyBJbmNyZW1lbnQgdG91cm5hbWVudCByZWdpc3RlcmVkIHBsYXllcnMgY291bnRcbiAgYXdhaXQgaW5jcmVtZW50UmVnaXN0ZXJlZFBsYXllcnMocGxheWVyLnRvdXJuYW1lbnRfaWQpXG5cbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZVBsYXllcihpZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPFBsYXllcj4pOiBQcm9taXNlPFBsYXllciB8IG51bGw+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnVwZGF0ZSh1cGRhdGVzKS5lcShcImlkXCIsIGlkKS5zZWxlY3QoKS5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciB1cGRhdGluZyBwbGF5ZXI6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZFBsYXllckJ5SWRlbnRpZmllcih0b3VybmFtZW50SWQ6IHN0cmluZywgaWRlbnRpZmllcjogc3RyaW5nKTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICAvLyBDbGVhbiB1cCBwaG9uZSBudW1iZXIgZm9yIGNvbXBhcmlzb25cbiAgY29uc3QgY2xlYW5lZElkZW50aWZpZXIgPSBpZGVudGlmaWVyLnJlcGxhY2UoL1xcRC9nLCBcIlwiKVxuXG4gIC8vIFRyeSB0byBmaW5kIGJ5IG5pY2tuYW1lIGZpcnN0IChjYXNlIGluc2Vuc2l0aXZlKVxuICBjb25zdCB7IGRhdGE6IGJ5Tmlja25hbWUgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJwbGF5ZXJzXCIpXG4gICAgLnNlbGVjdChcIipcIilcbiAgICAuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcbiAgICAuaWxpa2UoXCJuaWNrbmFtZVwiLCBpZGVudGlmaWVyKVxuICAgIC5saW1pdCgxKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChieU5pY2tuYW1lKSByZXR1cm4gYnlOaWNrbmFtZVxuXG4gIC8vIFRyeSB0byBmaW5kIGJ5IHBob25lIG51bWJlclxuICBjb25zdCB7IGRhdGE6IGJ5UGhvbmUgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnNlbGVjdChcIipcIikuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcblxuICAvLyBDaGVjayBwaG9uZSBudW1iZXJzIChjbGVhbmVkKVxuICBjb25zdCBwbGF5ZXIgPSBieVBob25lPy5maW5kKChwKSA9PiBwLndoYXRzYXBwX251bWJlci5yZXBsYWNlKC9cXEQvZywgXCJcIikgPT09IGNsZWFuZWRJZGVudGlmaWVyKVxuXG4gIHJldHVybiBwbGF5ZXIgfHwgbnVsbFxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZE1hdGNoaW5nUGxheWVyKFxuICB0b3VybmFtZW50SWQ6IHN0cmluZyxcbiAgbnVtYmVyOiBudW1iZXIsXG4gIGV4Y2x1ZGVQbGF5ZXJJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwicGxheWVyc1wiKVxuICAgIC5zZWxlY3QoXCIqXCIpXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwiYXNzaWduZWRfbnVtYmVyXCIsIG51bWJlcilcbiAgICAuZXEoXCJwYXltZW50X3N0YXR1c1wiLCBcImNvbmZpcm1lZFwiKVxuICAgIC5uZXEoXCJpZFwiLCBleGNsdWRlUGxheWVySWQpXG4gICAgLmxpbWl0KDEpXG4gICAgLnNpbmdsZSgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgLy8gTm8gbWF0Y2hpbmcgcGxheWVyIGZvdW5kXG4gICAgcmV0dXJuIG51bGxcbiAgfVxuXG4gIHJldHVybiBkYXRhXG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjBUQU1zQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:9c5228 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"6004a6d89dccf773fb454dbec23c125cca58db5dee":"updatePlayer"},"Downloads/snooker-tournament-app/lib/actions/players.ts",""] */ __turbopack_context__.s([
    "updatePlayer",
    ()=>updatePlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var updatePlayer = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("6004a6d89dccf773fb454dbec23c125cca58db5dee", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "updatePlayer"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vcGxheWVycy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIlxuXG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQC9saWIvc3VwYWJhc2Uvc2VydmVyXCJcbmltcG9ydCB0eXBlIHsgUGxheWVyIH0gZnJvbSBcIkAvbGliL3R5cGVzXCJcbmltcG9ydCB7IGluY3JlbWVudFJlZ2lzdGVyZWRQbGF5ZXJzIH0gZnJvbSBcIi4vdG91cm5hbWVudHNcIlxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0UGxheWVyKGlkOiBzdHJpbmcpOiBQcm9taXNlPFBsYXllciB8IG51bGw+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnNlbGVjdChcIipcIikuZXEoXCJpZFwiLCBpZCkuc2luZ2xlKClcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgcGxheWVyOlwiLCBlcnJvcilcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFBsYXllcnNCeVRvdXJuYW1lbnQodG91cm5hbWVudElkOiBzdHJpbmcpOiBQcm9taXNlPFBsYXllcltdPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZS5mcm9tKFwicGxheWVyc1wiKS5zZWxlY3QoXCIqXCIpLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHBsYXllcnM6XCIsIGVycm9yKVxuICAgIHJldHVybiBbXVxuICB9XG5cbiAgcmV0dXJuIGRhdGEgfHwgW11cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGlzTmlja25hbWVUYWtlbih0b3VybmFtZW50SWQ6IHN0cmluZywgbmlja25hbWU6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpXG5cbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcInBsYXllcnNcIilcbiAgICAuc2VsZWN0KFwiaWRcIilcbiAgICAuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcbiAgICAuaWxpa2UoXCJuaWNrbmFtZVwiLCBuaWNrbmFtZSlcbiAgICAubGltaXQoMSlcblxuICBpZiAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgY2hlY2tpbmcgbmlja25hbWU6XCIsIGVycm9yKVxuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgcmV0dXJuIChkYXRhPy5sZW5ndGggfHwgMCkgPiAwXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVQbGF5ZXIocGxheWVyOiBPbWl0PFBsYXllciwgXCJpZFwiIHwgXCJyZWdpc3RlcmVkX2F0XCI+KTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwicGxheWVyc1wiKVxuICAgIC5pbnNlcnQoe1xuICAgICAgdG91cm5hbWVudF9pZDogcGxheWVyLnRvdXJuYW1lbnRfaWQsXG4gICAgICBuaWNrbmFtZTogcGxheWVyLm5pY2tuYW1lLFxuICAgICAgd2hhdHNhcHBfbnVtYmVyOiBwbGF5ZXIud2hhdHNhcHBfbnVtYmVyLFxuICAgICAgcGF5bWVudF9zdGF0dXM6IHBsYXllci5wYXltZW50X3N0YXR1cyxcbiAgICB9KVxuICAgIC5zZWxlY3QoKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBjcmVhdGluZyBwbGF5ZXI6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICAvLyBJbmNyZW1lbnQgdG91cm5hbWVudCByZWdpc3RlcmVkIHBsYXllcnMgY291bnRcbiAgYXdhaXQgaW5jcmVtZW50UmVnaXN0ZXJlZFBsYXllcnMocGxheWVyLnRvdXJuYW1lbnRfaWQpXG5cbiAgcmV0dXJuIGRhdGFcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZVBsYXllcihpZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPFBsYXllcj4pOiBQcm9taXNlPFBsYXllciB8IG51bGw+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKVxuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnVwZGF0ZSh1cGRhdGVzKS5lcShcImlkXCIsIGlkKS5zZWxlY3QoKS5zaW5nbGUoKVxuXG4gIGlmIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciB1cGRhdGluZyBwbGF5ZXI6XCIsIGVycm9yKVxuICAgIHJldHVybiBudWxsXG4gIH1cblxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZFBsYXllckJ5SWRlbnRpZmllcih0b3VybmFtZW50SWQ6IHN0cmluZywgaWRlbnRpZmllcjogc3RyaW5nKTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICAvLyBDbGVhbiB1cCBwaG9uZSBudW1iZXIgZm9yIGNvbXBhcmlzb25cbiAgY29uc3QgY2xlYW5lZElkZW50aWZpZXIgPSBpZGVudGlmaWVyLnJlcGxhY2UoL1xcRC9nLCBcIlwiKVxuXG4gIC8vIFRyeSB0byBmaW5kIGJ5IG5pY2tuYW1lIGZpcnN0IChjYXNlIGluc2Vuc2l0aXZlKVxuICBjb25zdCB7IGRhdGE6IGJ5Tmlja25hbWUgfSA9IGF3YWl0IHN1cGFiYXNlXG4gICAgLmZyb20oXCJwbGF5ZXJzXCIpXG4gICAgLnNlbGVjdChcIipcIilcbiAgICAuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcbiAgICAuaWxpa2UoXCJuaWNrbmFtZVwiLCBpZGVudGlmaWVyKVxuICAgIC5saW1pdCgxKVxuICAgIC5zaW5nbGUoKVxuXG4gIGlmIChieU5pY2tuYW1lKSByZXR1cm4gYnlOaWNrbmFtZVxuXG4gIC8vIFRyeSB0byBmaW5kIGJ5IHBob25lIG51bWJlclxuICBjb25zdCB7IGRhdGE6IGJ5UGhvbmUgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJwbGF5ZXJzXCIpLnNlbGVjdChcIipcIikuZXEoXCJ0b3VybmFtZW50X2lkXCIsIHRvdXJuYW1lbnRJZClcblxuICAvLyBDaGVjayBwaG9uZSBudW1iZXJzIChjbGVhbmVkKVxuICBjb25zdCBwbGF5ZXIgPSBieVBob25lPy5maW5kKChwKSA9PiBwLndoYXRzYXBwX251bWJlci5yZXBsYWNlKC9cXEQvZywgXCJcIikgPT09IGNsZWFuZWRJZGVudGlmaWVyKVxuXG4gIHJldHVybiBwbGF5ZXIgfHwgbnVsbFxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZE1hdGNoaW5nUGxheWVyKFxuICB0b3VybmFtZW50SWQ6IHN0cmluZyxcbiAgbnVtYmVyOiBudW1iZXIsXG4gIGV4Y2x1ZGVQbGF5ZXJJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxQbGF5ZXIgfCBudWxsPiB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KClcblxuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwicGxheWVyc1wiKVxuICAgIC5zZWxlY3QoXCIqXCIpXG4gICAgLmVxKFwidG91cm5hbWVudF9pZFwiLCB0b3VybmFtZW50SWQpXG4gICAgLmVxKFwiYXNzaWduZWRfbnVtYmVyXCIsIG51bWJlcilcbiAgICAuZXEoXCJwYXltZW50X3N0YXR1c1wiLCBcImNvbmZpcm1lZFwiKVxuICAgIC5uZXEoXCJpZFwiLCBleGNsdWRlUGxheWVySWQpXG4gICAgLmxpbWl0KDEpXG4gICAgLnNpbmdsZSgpXG5cbiAgaWYgKGVycm9yKSB7XG4gICAgLy8gTm8gbWF0Y2hpbmcgcGxheWVyIGZvdW5kXG4gICAgcmV0dXJuIG51bGxcbiAgfVxuXG4gIHJldHVybiBkYXRhXG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjZUQTJFc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/data:251390 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40df071543851b256c3b038dc365438bdc8717b2bd":"getTournament"},"Downloads/snooker-tournament-app/lib/actions/tournaments.ts",""] */ __turbopack_context__.s([
    "getTournament",
    ()=>getTournament
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getTournament = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40df071543851b256c3b038dc365438bdc8717b2bd", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getTournament"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdG91cm5hbWVudHMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCI7XG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQC9saWIvc3VwYWJhc2Uvc2VydmVyXCI7XG5pbXBvcnQgdHlwZSB7IFRvdXJuYW1lbnQgfSBmcm9tIFwiQC9saWIvdHlwZXNcIjtcblxuLy8gRmV0Y2ggYWxsIHRvdXJuYW1lbnRzXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0VG91cm5hbWVudHMoKTogUHJvbWlzZTxUb3VybmFtZW50W10+IHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKTtcbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcInRvdXJuYW1lbnRzXCIpXG4gICAgLnNlbGVjdChcIipcIilcbiAgICAub3JkZXIoXCJjcmVhdGVkX2F0XCIsIHsgYXNjZW5kaW5nOiBmYWxzZSB9KTtcbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHRvdXJuYW1lbnRzOlwiLCBlcnJvcik7XG4gICAgcmV0dXJuIFtdO1xuICB9XG4gIHJldHVybiBkYXRhIHx8IFtdO1xufVxuXG4vLyBGZXRjaCBhIHNpbmdsZSB0b3VybmFtZW50XG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0VG91cm5hbWVudChpZDogc3RyaW5nKTogUHJvbWlzZTxUb3VybmFtZW50IHwgbnVsbD4ge1xuICBjb25zdCBzdXBhYmFzZSA9IGF3YWl0IGNyZWF0ZUNsaWVudCgpO1xuICBjb25zdCB7IGRhdGEsIGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxuICAgIC5mcm9tKFwidG91cm5hbWVudHNcIilcbiAgICAuc2VsZWN0KFwiKlwiKVxuICAgIC5lcShcImlkXCIsIGlkKVxuICAgIC5zaW5nbGUoKTtcbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGZldGNoaW5nIHRvdXJuYW1lbnQ6XCIsIGVycm9yKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICByZXR1cm4gZGF0YTtcbn1cblxuLy8gQ3JlYXRlIGEgbmV3IHRvdXJuYW1lbnRcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVUb3VybmFtZW50KHRvdXJuYW1lbnQ6IFBhcnRpYWw8VG91cm5hbWVudD4pIHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKTtcbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcInRvdXJuYW1lbnRzXCIpXG4gICAgLmluc2VydChbdG91cm5hbWVudF0pO1xuICBpZiAoZXJyb3IpIHRocm93IG5ldyBFcnJvcihlcnJvci5tZXNzYWdlKTtcbiAgcmV0dXJuIGRhdGE7XG59XG5cbi8vIFVwZGF0ZSBhIHRvdXJuYW1lbnRcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiB1cGRhdGVUb3VybmFtZW50KFxuICBpZDogc3RyaW5nLFxuICB1cGRhdGVzOiBQYXJ0aWFsPFRvdXJuYW1lbnQ+XG4pIHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKTtcbiAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcbiAgICAuZnJvbShcInRvdXJuYW1lbnRzXCIpXG4gICAgLnVwZGF0ZSh1cGRhdGVzKVxuICAgIC5lcShcImlkXCIsIGlkKTtcbiAgaWYgKGVycm9yKSB0aHJvdyBuZXcgRXJyb3IoZXJyb3IubWVzc2FnZSk7XG4gIHJldHVybiBkYXRhO1xufVxuXG4vLyBEZWxldGUgYSB0b3VybmFtZW50XG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlVG91cm5hbWVudChpZDogc3RyaW5nKSB7XG4gIGNvbnN0IHN1cGFiYXNlID0gYXdhaXQgY3JlYXRlQ2xpZW50KCk7XG4gIGNvbnN0IHsgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmZyb20oXCJ0b3VybmFtZW50c1wiKS5kZWxldGUoKS5lcShcImlkXCIsIGlkKTtcbiAgaWYgKGVycm9yKSB0aHJvdyBuZXcgRXJyb3IoZXJyb3IubWVzc2FnZSk7XG4gIHJldHVybiB0cnVlO1xufVxuXG4vLyBJbmNyZW1lbnQgcmVnaXN0ZXJlZCBwbGF5ZXJzXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5jcmVtZW50UmVnaXN0ZXJlZFBsYXllcnModG91cm5hbWVudElkOiBzdHJpbmcpIHtcbiAgY29uc3Qgc3VwYWJhc2UgPSBhd2FpdCBjcmVhdGVDbGllbnQoKTtcbiAgY29uc3QgeyBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UucnBjKFwiaW5jcmVtZW50X3JlZ2lzdGVyZWRfcGxheWVyc1wiLCB7XG4gICAgdG91cm5hbWVudF9pZDogdG91cm5hbWVudElkLFxuICB9KTtcbiAgaWYgKGVycm9yKSB7XG4gICAgY29uc3QgdG91cm5hbWVudCA9IGF3YWl0IGdldFRvdXJuYW1lbnQodG91cm5hbWVudElkKTtcbiAgICBpZiAodG91cm5hbWVudCkge1xuICAgICAgYXdhaXQgc3VwYWJhc2VcbiAgICAgICAgLmZyb20oXCJ0b3VybmFtZW50c1wiKVxuICAgICAgICAudXBkYXRlKHsgcmVnaXN0ZXJlZF9wbGF5ZXJzOiB0b3VybmFtZW50LnJlZ2lzdGVyZWRfcGxheWVycyArIDEgfSlcbiAgICAgICAgLmVxKFwiaWRcIiwgdG91cm5hbWVudElkKTtcbiAgICB9XG4gIH1cbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoia1VBbUJzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/lib/store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Storage keys
__turbopack_context__.s([
    "generateId",
    ()=>generateId,
    "getCurrentPlayerId",
    ()=>getCurrentPlayerId,
    "setCurrentPlayerId",
    ()=>setCurrentPlayerId
]);
const STORAGE_KEYS = {
    TOURNAMENTS: "snooker_tournaments",
    PLAYERS: "snooker_players",
    MATCHES: "snooker_matches",
    PAYMENTS: "snooker_payments",
    NUMBER_SLOTS: "snooker_number_slots"
};
// Session storage for current player (client-side only)
const CURRENT_PLAYER_KEY = "snooker_current_player_id";
function setCurrentPlayerId(playerId) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (playerId) {
        sessionStorage.setItem(CURRENT_PLAYER_KEY, playerId);
    } else {
        sessionStorage.removeItem(CURRENT_PLAYER_KEY);
    }
}
function getCurrentPlayerId() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return sessionStorage.getItem(CURRENT_PLAYER_KEY);
}
function generateId() {
    return crypto.randomUUID();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SelectNumberPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$match$2d$found$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/match-found-modal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$number$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/number-grid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$selection$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/selection-modal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/alert.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$54e8ee__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:54e8ee [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$58ee70__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:58ee70 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$fca627__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:fca627 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$a276ed__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:a276ed [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$2e7c91__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:2e7c91 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$0416d8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:0416d8 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$db34a8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:db34a8 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$9c5228__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:9c5228 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$251390__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/data:251390 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function SelectNumberPage() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const playerId = searchParams.get("player");
    const [tournament, setTournament] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [player, setPlayer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [slots, setSlots] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [isPending, startTransition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"])();
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Selection flow state
    const [selectedPosition, setSelectedPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showConfirmModal, setShowConfirmModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [revealingPosition, setRevealingPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined);
    // Match result state
    const [showMatchModal, setShowMatchModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [assignedNumber, setAssignedNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [opponent, setOpponent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SelectNumberPage.useEffect": ()=>{
            async function loadData() {
                if (!playerId) {
                    setIsLoading(false);
                    return;
                }
                const [t, p] = await Promise.all([
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$251390__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getTournament"])(params.id),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$db34a8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getPlayer"])(playerId)
                ]);
                setTournament(t);
                setPlayer(p);
                if (t && p) {
                    // Check if player already has a number
                    if (p.assigned_number !== undefined && p.assigned_number !== null) {
                        // Already selected, check for match
                        const existingMatch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$58ee70__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getMatchByPlayerId"])(p.id);
                        if (existingMatch) {
                            router.push(`/tournament/${t.id}/match?player=${p.id}`);
                        } else {
                            router.push(`/tournament/${t.id}/awaiting?player=${p.id}`);
                        }
                        return;
                    }
                    // Check if player payment is confirmed
                    if (p.payment_status !== "confirmed") {
                        router.push(`/tournament/${t.id}/payment?player=${p.id}`);
                        return;
                    }
                    // Get or initialize number slots
                    let currentSlots = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$fca627__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getNumberSlots"])(t.id);
                    if (currentSlots.length === 0) {
                        currentSlots = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$a276ed__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["initializeNumberSlots"])(t.id, t.max_players);
                    }
                    setSlots(currentSlots);
                }
                setIsLoading(false);
            }
            loadData();
        }
    }["SelectNumberPage.useEffect"], [
        params.id,
        playerId,
        router
    ]);
    const handleSelectSlot = (position)=>{
        // if (!player || player.assigned_number !== undefined) return;
        if (!player || player.assigned_number !== null && player.assigned_number !== undefined) return;
        setSelectedPosition(position);
        setShowConfirmModal(true);
    };
    const handleConfirmSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "SelectNumberPage.useCallback[handleConfirmSelection]": async ()=>{
            if (selectedPosition === null || !player || !tournament) return;
            startTransition({
                "SelectNumberPage.useCallback[handleConfirmSelection]": async ()=>{
                    setShowConfirmModal(false);
                    // Start reveal animation
                    setRevealingPosition(selectedPosition);
                    await new Promise({
                        "SelectNumberPage.useCallback[handleConfirmSelection]": (resolve)=>setTimeout(resolve, 1500)
                    }["SelectNumberPage.useCallback[handleConfirmSelection]"]);
                    // Select the number
                    const selectedSlot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$2e7c91__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["selectNumberSlot"])(tournament.id, selectedPosition, player.id);
                    if (!selectedSlot) {
                        setError("This number has already been selected. Please choose another.");
                        setRevealingPosition(undefined);
                        // Refresh slots
                        const refreshedSlots = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$fca627__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getNumberSlots"])(tournament.id);
                        setSlots(refreshedSlots);
                        return;
                    }
                    // Update player with assigned number
                    const updatedPlayer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$9c5228__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["updatePlayer"])(player.id, {
                        assigned_number: selectedSlot.number
                    });
                    if (updatedPlayer) {
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCurrentPlayerId"])(updatedPlayer.id);
                        setPlayer(updatedPlayer);
                    }
                    // Check for matching player
                    const matchingPlayer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$0416d8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["findMatchingPlayer"])(tournament.id, selectedSlot.number, player.id);
                    // If match found, create match record
                    if (matchingPlayer) {
                        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$54e8ee__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["createMatch"])({
                            tournament_id: tournament.id,
                            player1_id: matchingPlayer.id,
                            player2_id: player.id,
                            status: "awaiting"
                        });
                    }
                    setAssignedNumber(selectedSlot.number);
                    setOpponent(matchingPlayer);
                    // Refresh slots to show updated state
                    const refreshedSlots = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$data$3a$fca627__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getNumberSlots"])(tournament.id);
                    setSlots(refreshedSlots);
                    setRevealingPosition(undefined);
                    // Show result modal
                    await new Promise({
                        "SelectNumberPage.useCallback[handleConfirmSelection]": (resolve)=>setTimeout(resolve, 500)
                    }["SelectNumberPage.useCallback[handleConfirmSelection]"]);
                    setShowMatchModal(true);
                }
            }["SelectNumberPage.useCallback[handleConfirmSelection]"]);
        }
    }["SelectNumberPage.useCallback[handleConfirmSelection]"], [
        selectedPosition,
        player,
        tournament
    ]);
    const handleContinue = ()=>{
        if (!tournament || !player) return;
        if (opponent) {
            router.push(`/tournament/${tournament.id}/match?player=${player.id}`);
        } else {
            router.push(`/tournament/${tournament.id}/awaiting?player=${player.id}`);
        }
    };
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-background",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                    lineNumber: 202,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "container py-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-3xl mx-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-96 bg-muted rounded-lg animate-pulse"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                            lineNumber: 205,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                        lineNumber: 204,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                    lineNumber: 203,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
            lineNumber: 201,
            columnNumber: 7
        }, this);
    }
    if (!tournament || !player) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-background",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                    lineNumber: 215,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "container py-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-lg mx-auto text-center space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-bold",
                                children: "Session Not Found"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                lineNumber: 218,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-muted-foreground",
                                children: "Your session has expired or is invalid."
                            }, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                lineNumber: 219,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    children: "Back to Tournaments"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                lineNumber: 222,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                        lineNumber: 217,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                    lineNumber: 216,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
            lineNumber: 214,
            columnNumber: 7
        }, this);
    }
    const playerHasSelected = player.assigned_number !== undefined && player.assigned_number !== null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "container py-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-3xl mx-auto space-y-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                        className: "border-border/50 bg-card/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                            className: "h-6 w-6 text-primary"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                            lineNumber: 244,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 243,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: "Select Your Number"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 246,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        className: "text-base",
                                        children: [
                                            "Each number appears twice. Players with matching numbers become opponents.",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 250,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-foreground font-medium",
                                                children: "Choose wisely - you can only select once!"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 251,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 247,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                lineNumber: 242,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between rounded-lg bg-muted/50 p-3 mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: "Playing as"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 261,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-semibold",
                                                        children: player.nickname
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 260,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: "Tournament"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 265,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-semibold",
                                                        children: tournament.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 266,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 264,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 259,
                                        columnNumber: 15
                                    }, this),
                                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Alert"], {
                                        variant: "destructive",
                                        className: "mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 272,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AlertDescription"], {
                                                children: error
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 273,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 271,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$number$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NumberGrid"], {
                                        slots: slots,
                                        onSelectSlot: handleSelectSlot,
                                        playerHasSelected: playerHasSelected,
                                        revealingPosition: revealingPosition
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 278,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-4 justify-center mt-6 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-4 h-4 rounded bg-muted/50 border border-border/50"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 288,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "Available"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 287,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-4 h-4 rounded bg-primary/20 border border-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 292,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "Selected"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                        lineNumber: 293,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                                lineNumber: 291,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                        lineNumber: 286,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                                lineNumber: 257,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                        lineNumber: 241,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                    lineNumber: 239,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$selection$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectionModal"], {
                isOpen: showConfirmModal,
                onClose: ()=>setShowConfirmModal(false),
                onConfirm: handleConfirmSelection,
                selectedPosition: selectedPosition,
                isConfirming: isPending
            }, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                lineNumber: 302,
                columnNumber: 7
            }, this),
            assignedNumber !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$components$2f$match$2d$found$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MatchFoundModal"], {
                isOpen: showMatchModal,
                assignedNumber: assignedNumber,
                opponent: opponent,
                onContinue: handleContinue
            }, void 0, false, {
                fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
                lineNumber: 312,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/snooker-tournament-app/app/tournament/[id]/select-number/page.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
_s(SelectNumberPage, "0DVL78yHt30dLGtjwVaRcV5dVpk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"]
    ];
});
_c = SelectNumberPage;
var _c;
__turbopack_context__.k.register(_c, "SelectNumberPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_snooker-tournament-app_0142410b._.js.map