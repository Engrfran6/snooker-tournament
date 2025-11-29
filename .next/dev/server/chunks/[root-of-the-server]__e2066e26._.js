module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createClient",
    ()=>createClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/@supabase/ssr/dist/module/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/@supabase/ssr/dist/module/createServerClient.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/headers.js [app-route] (ecmascript)");
;
;
async function createClient() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])(("TURBOPACK compile-time value", "https://mtvrefzsdkrjciituzke.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10dnJlZnpzZGtyamNpaXR1emtlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMDQzNDYsImV4cCI6MjA3ODc4MDM0Nn0.nZqID0Z_HFPlpFYqGNp8VcyqWoF6UbZz0RXYIqf-YuE"), {
        cookies: {
            getAll () {
                return cookieStore.getAll();
            },
            setAll (cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options })=>cookieStore.set(name, value, options));
                } catch  {
                // The "setAll" method was called from a Server Component.
                // This can be ignored if you have middleware refreshing user sessions.
                }
            }
        }
    });
}
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/payments.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40165bf086d3a69eb851cd756e78d0ae480e5f7e5b":"getPaymentByPlayerId","40473b298225199659a5c24806996d44813bbf59e7":"createPayment","40bdb23cc7a36322ba7fc10150898a8461c933fc44":"getPaymentByReference","6014981a25fa7fd520bd3f846aa03211de0b2a0d74":"updatePayment"},"",""] */ __turbopack_context__.s([
    "createPayment",
    ()=>createPayment,
    "getPaymentByPlayerId",
    ()=>getPaymentByPlayerId,
    "getPaymentByReference",
    ()=>getPaymentByReference,
    "updatePayment",
    ()=>updatePayment
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-route] (ecmascript)");
;
;
async function getPaymentByPlayerId(playerId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("payments").select("*").eq("player_id", playerId).order("created_at", {
        ascending: false
    }).limit(1).single();
    if (error) {
        console.error("Error fetching payment:", error);
        return null;
    }
    return data;
}
async function createPayment(payment) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("payments").insert({
        player_id: payment.player_id,
        tournament_id: payment.tournament_id,
        amount: payment.amount,
        status: payment.status
    }).select().single();
    if (error) {
        console.error("Error creating payment:", error);
        return null;
    }
    return data;
}
async function updatePayment(id, updates) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("payments").update(updates).eq("id", id).select().single();
    if (error) {
        console.error("Error updating payment:", error);
        return null;
    }
    return data;
}
async function getPaymentByReference(reference) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data } = await supabase.from("payments").select("*").eq("opay_reference", reference).single();
    return data;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getPaymentByPlayerId,
    createPayment,
    updatePayment,
    getPaymentByReference
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getPaymentByPlayerId, "40165bf086d3a69eb851cd756e78d0ae480e5f7e5b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(createPayment, "40473b298225199659a5c24806996d44813bbf59e7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(updatePayment, "6014981a25fa7fd520bd3f846aa03211de0b2a0d74", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getPaymentByReference, "40bdb23cc7a36322ba7fc10150898a8461c933fc44", null);
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00275b767d728182d9b960349ed921facd2d6ad5e2":"getTournaments","40b3f6791ac3f0a9f4748211dc9a3128c7b8337012":"createTournament","40c6a6abf558a4e94f8244141f84abf2642711fb52":"incrementRegisteredPlayers","40df071543851b256c3b038dc365438bdc8717b2bd":"getTournament","40fe775a407bd06641f3b7d5b9e5bda043f7dcb175":"deleteTournament","607acaeb2161ea7930d6c25a16d5515aef97175164":"updateTournament"},"",""] */ __turbopack_context__.s([
    "createTournament",
    ()=>createTournament,
    "deleteTournament",
    ()=>deleteTournament,
    "getTournament",
    ()=>getTournament,
    "getTournaments",
    ()=>getTournaments,
    "incrementRegisteredPlayers",
    ()=>incrementRegisteredPlayers,
    "updateTournament",
    ()=>updateTournament
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-route] (ecmascript)");
;
;
async function getTournaments() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").select("*").order("created_at", {
        ascending: false
    });
    if (error) {
        console.error("Error fetching tournaments:", error);
        return [];
    }
    return data || [];
}
async function getTournament(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").select("*").eq("id", id).single();
    if (error) {
        console.error("Error fetching tournament:", error);
        return null;
    }
    return data;
}
async function createTournament(tournament) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").insert([
        tournament
    ]);
    if (error) throw new Error(error.message);
    return data;
}
async function updateTournament(id, updates) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").update(updates).eq("id", id);
    if (error) throw new Error(error.message);
    return data;
}
async function deleteTournament(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { error } = await supabase.from("tournaments").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
}
async function incrementRegisteredPlayers(tournamentId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { error } = await supabase.rpc("increment_registered_players", {
        tournament_id: tournamentId
    });
    if (error) {
        const tournament = await getTournament(tournamentId);
        if (tournament) {
            await supabase.from("tournaments").update({
                registered_players: tournament.registered_players + 1
            }).eq("id", tournamentId);
        }
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getTournaments,
    getTournament,
    createTournament,
    updateTournament,
    deleteTournament,
    incrementRegisteredPlayers
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getTournaments, "00275b767d728182d9b960349ed921facd2d6ad5e2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getTournament, "40df071543851b256c3b038dc365438bdc8717b2bd", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(createTournament, "40b3f6791ac3f0a9f4748211dc9a3128c7b8337012", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(updateTournament, "607acaeb2161ea7930d6c25a16d5515aef97175164", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteTournament, "40fe775a407bd06641f3b7d5b9e5bda043f7dcb175", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(incrementRegisteredPlayers, "40c6a6abf558a4e94f8244141f84abf2642711fb52", null);
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"400df1f1a09674957b0a06c2ef7538bc3183355029":"createPlayer","40164b79dc27dc5ce7fbdf40b1b6540d3a6dd495b7":"getPlayersByTournament","406855f40758e2e6a4812448501c2f49bb75c795b7":"getPlayer","6004a6d89dccf773fb454dbec23c125cca58db5dee":"updatePlayer","604187210211e2a51657086d22b4c342e289492c57":"isNicknameTaken","60b34527f5905559eaf610c38582e53a31f99f4889":"findPlayerByIdentifier","708a2bdd4ba37dbb3fd36e82862149634310497c90":"findMatchingPlayer"},"",""] */ __turbopack_context__.s([
    "createPlayer",
    ()=>createPlayer,
    "findMatchingPlayer",
    ()=>findMatchingPlayer,
    "findPlayerByIdentifier",
    ()=>findPlayerByIdentifier,
    "getPlayer",
    ()=>getPlayer,
    "getPlayersByTournament",
    ()=>getPlayersByTournament,
    "isNicknameTaken",
    ()=>isNicknameTaken,
    "updatePlayer",
    ()=>updatePlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-route] (ecmascript)");
;
;
;
async function getPlayer(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("*").eq("id", id).single();
    if (error) {
        console.error("Error fetching player:", error);
        return null;
    }
    return data;
}
async function getPlayersByTournament(tournamentId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("*").eq("tournament_id", tournamentId);
    if (error) {
        console.error("Error fetching players:", error);
        return [];
    }
    return data || [];
}
async function isNicknameTaken(tournamentId, nickname) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("id").eq("tournament_id", tournamentId).ilike("nickname", nickname).limit(1);
    if (error) {
        console.error("Error checking nickname:", error);
        return false;
    }
    return (data?.length || 0) > 0;
}
async function createPlayer(player) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").insert({
        tournament_id: player.tournament_id,
        nickname: player.nickname,
        whatsapp_number: player.whatsapp_number,
        payment_status: player.payment_status
    }).select().single();
    if (error) {
        console.error("Error creating player:", error);
        return null;
    }
    // Increment tournament registered players count
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["incrementRegisteredPlayers"])(player.tournament_id);
    return data;
}
async function updatePlayer(id, updates) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").update(updates).eq("id", id).select().single();
    if (error) {
        console.error("Error updating player:", error);
        return null;
    }
    return data;
}
async function findPlayerByIdentifier(tournamentId, identifier) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    // Clean up phone number for comparison
    const cleanedIdentifier = identifier.replace(/\D/g, "");
    // Try to find by nickname first (case insensitive)
    const { data: byNickname } = await supabase.from("players").select("*").eq("tournament_id", tournamentId).ilike("nickname", identifier).limit(1).single();
    if (byNickname) return byNickname;
    // Try to find by phone number
    const { data: byPhone } = await supabase.from("players").select("*").eq("tournament_id", tournamentId);
    // Check phone numbers (cleaned)
    const player = byPhone?.find((p)=>p.whatsapp_number.replace(/\D/g, "") === cleanedIdentifier);
    return player || null;
}
async function findMatchingPlayer(tournamentId, number, excludePlayerId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("*").eq("tournament_id", tournamentId).eq("assigned_number", number).eq("payment_status", "confirmed").neq("id", excludePlayerId).limit(1).single();
    if (error) {
        // No matching player found
        return null;
    }
    return data;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getPlayer,
    getPlayersByTournament,
    isNicknameTaken,
    createPlayer,
    updatePlayer,
    findPlayerByIdentifier,
    findMatchingPlayer
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getPlayer, "406855f40758e2e6a4812448501c2f49bb75c795b7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getPlayersByTournament, "40164b79dc27dc5ce7fbdf40b1b6540d3a6dd495b7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(isNicknameTaken, "604187210211e2a51657086d22b4c342e289492c57", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(createPlayer, "400df1f1a09674957b0a06c2ef7538bc3183355029", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(updatePlayer, "6004a6d89dccf773fb454dbec23c125cca58db5dee", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(findPlayerByIdentifier, "60b34527f5905559eaf610c38582e53a31f99f4889", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(findMatchingPlayer, "708a2bdd4ba37dbb3fd36e82862149634310497c90", null);
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/Downloads/snooker-tournament-app/app/api/opay/verify/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$payments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/payments.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/server.js [app-route] (ecmascript)");
;
;
;
;
;
const OPayBaseURL = "https://testapi.opaycheckout.com/api/v1/international/cashier/status";
async function POST(req) {
    try {
        const { reference } = await req.json();
        // ✅ Dev mode: mock success to avoid OPay test environment issues
        if ("TURBOPACK compile-time truthy", 1) {
            const payment = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$payments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPaymentByReference"])(reference);
            if (!payment) return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false
            });
            const now = new Date().toISOString();
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$payments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updatePayment"])(payment.id, {
                status: "confirmed",
                confirmed_at: now
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updatePlayer"])(payment.player_id, {
                payment_status: "confirmed",
                payment_confirmed_at: now
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true
            });
        }
        //TURBOPACK unreachable
        ;
        // Prod mode: call OPay API
        const body = undefined;
        const signature = undefined;
        const response = undefined;
        const status = undefined;
    } catch (error) {
        console.log("VERIFY ERROR:", error.response?.data || error.message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error.message
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e2066e26._.js.map