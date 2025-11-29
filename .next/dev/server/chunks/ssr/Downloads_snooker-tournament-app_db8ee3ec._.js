module.exports = [
"[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createClient",
    ()=>createClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/@supabase/ssr/dist/module/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/@supabase/ssr/dist/module/createServerClient.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/headers.js [app-rsc] (ecmascript)");
;
;
async function createClient() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createServerClient"])(("TURBOPACK compile-time value", "https://mtvrefzsdkrjciituzke.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10dnJlZnpzZGtyamNpaXR1emtlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMDQzNDYsImV4cCI6MjA3ODc4MDM0Nn0.nZqID0Z_HFPlpFYqGNp8VcyqWoF6UbZz0RXYIqf-YuE"), {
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
"[project]/Downloads/snooker-tournament-app/lib/actions/matches.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40a8e486626dabd4603687df581159004d69ccaa04":"getMatchByPlayerId","40b16c27a4d6ffc3c560071ab315fa4411fa82d51b":"createMatch","602c8853e3854674ef5b75b80631d56b3da43485ef":"updateMatch"},"",""] */ __turbopack_context__.s([
    "createMatch",
    ()=>createMatch,
    "getMatchByPlayerId",
    ()=>getMatchByPlayerId,
    "updateMatch",
    ()=>updateMatch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getMatchByPlayerId(playerId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("matches").select("*").or(`player1_id.eq.${playerId},player2_id.eq.${playerId}`).limit(1).single();
    if (error) {
        // No match found
        return null;
    }
    return data;
}
async function createMatch(match) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("matches").insert({
        tournament_id: match.tournament_id,
        player1_id: match.player1_id,
        player2_id: match.player2_id,
        status: match.status
    }).select().single();
    if (error) {
        console.error("Error creating match:", error);
        return null;
    }
    return data;
}
async function updateMatch(id, updates) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("matches").update(updates).eq("id", id).select().single();
    if (error) {
        console.error("Error updating match:", error);
        return null;
    }
    return data;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getMatchByPlayerId,
    createMatch,
    updateMatch
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMatchByPlayerId, "40a8e486626dabd4603687df581159004d69ccaa04", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createMatch, "40b16c27a4d6ffc3c560071ab315fa4411fa82d51b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateMatch, "602c8853e3854674ef5b75b80631d56b3da43485ef", null);
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/number-slots.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"404d7fc399578dfa5599f932fd11e33c2b8ab37f0e":"getNumberSlots","60ceb6103233a6e26c20305bdd57ee127962550446":"initializeNumberSlots","70fd721f254684983783b02b1cf94e3cdb971ef2e4":"selectNumberSlot"},"",""] */ __turbopack_context__.s([
    "getNumberSlots",
    ()=>getNumberSlots,
    "initializeNumberSlots",
    ()=>initializeNumberSlots,
    "selectNumberSlot",
    ()=>selectNumberSlot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getNumberSlots(tournamentId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("number_slots").select("*").eq("tournament_id", tournamentId).order("position", {
        ascending: true
    });
    if (error) {
        console.error("Error fetching number slots:", error);
        return [];
    }
    return data || [];
}
async function initializeNumberSlots(tournamentId, maxPlayers) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    // Check if slots already exist
    const existingSlots = await getNumberSlots(tournamentId);
    if (existingSlots.length > 0) {
        return existingSlots;
    }
    const uniqueNumbers = Math.floor(maxPlayers / 2);
    const numbers = [];
    // Create pairs
    for(let i = 1; i <= uniqueNumbers; i++){
        numbers.push(i, i);
    }
    // Fisher-Yates shuffle
    for(let i = numbers.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [
            numbers[j],
            numbers[i]
        ];
    }
    const slots = numbers.map((num, idx)=>({
            tournament_id: tournamentId,
            number: num,
            position: idx,
            is_selected: false
        }));
    const { data, error } = await supabase.from("number_slots").insert(slots).select();
    if (error) {
        console.error("Error initializing number slots:", error);
        return [];
    }
    return data || [];
}
async function selectNumberSlot(tournamentId, position, playerId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    // First check if slot is available
    const { data: slot, error: fetchError } = await supabase.from("number_slots").select("*").eq("tournament_id", tournamentId).eq("position", position).single();
    if (fetchError || !slot) {
        console.error("Error fetching slot:", fetchError);
        return null;
    }
    if (slot.is_selected) {
        // Slot already taken
        return null;
    }
    // Update the slot
    const { data, error } = await supabase.from("number_slots").update({
        is_selected: true,
        selected_by: playerId
    }).eq("tournament_id", tournamentId).eq("position", position).eq("is_selected", false) // Extra safety check
    .select().single();
    if (error) {
        console.error("Error selecting number:", error);
        return null;
    }
    return data;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getNumberSlots,
    initializeNumberSlots,
    selectNumberSlot
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getNumberSlots, "404d7fc399578dfa5599f932fd11e33c2b8ab37f0e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(initializeNumberSlots, "60ceb6103233a6e26c20305bdd57ee127962550446", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(selectNumberSlot, "70fd721f254684983783b02b1cf94e3cdb971ef2e4", null);
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getTournaments() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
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
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").select("*").eq("id", id).single();
    if (error) {
        console.error("Error fetching tournament:", error);
        return null;
    }
    return data;
}
async function createTournament(tournament) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").insert([
        tournament
    ]);
    if (error) throw new Error(error.message);
    return data;
}
async function updateTournament(id, updates) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("tournaments").update(updates).eq("id", id);
    if (error) throw new Error(error.message);
    return data;
}
async function deleteTournament(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { error } = await supabase.from("tournaments").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
}
async function incrementRegisteredPlayers(tournamentId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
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
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getTournaments,
    getTournament,
    createTournament,
    updateTournament,
    deleteTournament,
    incrementRegisteredPlayers
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTournaments, "00275b767d728182d9b960349ed921facd2d6ad5e2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTournament, "40df071543851b256c3b038dc365438bdc8717b2bd", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createTournament, "40b3f6791ac3f0a9f4748211dc9a3128c7b8337012", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateTournament, "607acaeb2161ea7930d6c25a16d5515aef97175164", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteTournament, "40fe775a407bd06641f3b7d5b9e5bda043f7dcb175", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(incrementRegisteredPlayers, "40c6a6abf558a4e94f8244141f84abf2642711fb52", null);
}),
"[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getPlayer(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("*").eq("id", id).single();
    if (error) {
        console.error("Error fetching player:", error);
        return null;
    }
    return data;
}
async function getPlayersByTournament(tournamentId) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("*").eq("tournament_id", tournamentId);
    if (error) {
        console.error("Error fetching players:", error);
        return [];
    }
    return data || [];
}
async function isNicknameTaken(tournamentId, nickname) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("id").eq("tournament_id", tournamentId).ilike("nickname", nickname).limit(1);
    if (error) {
        console.error("Error checking nickname:", error);
        return false;
    }
    return (data?.length || 0) > 0;
}
async function createPlayer(player) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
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
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["incrementRegisteredPlayers"])(player.tournament_id);
    return data;
}
async function updatePlayer(id, updates) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").update(updates).eq("id", id).select().single();
    if (error) {
        console.error("Error updating player:", error);
        return null;
    }
    return data;
}
async function findPlayerByIdentifier(tournamentId, identifier) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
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
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data, error } = await supabase.from("players").select("*").eq("tournament_id", tournamentId).eq("assigned_number", number).eq("payment_status", "confirmed").neq("id", excludePlayerId).limit(1).single();
    if (error) {
        // No matching player found
        return null;
    }
    return data;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getPlayer,
    getPlayersByTournament,
    isNicknameTaken,
    createPlayer,
    updatePlayer,
    findPlayerByIdentifier,
    findMatchingPlayer
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPlayer, "406855f40758e2e6a4812448501c2f49bb75c795b7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPlayersByTournament, "40164b79dc27dc5ce7fbdf40b1b6540d3a6dd495b7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(isNicknameTaken, "604187210211e2a51657086d22b4c342e289492c57", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createPlayer, "400df1f1a09674957b0a06c2ef7538bc3183355029", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updatePlayer, "6004a6d89dccf773fb454dbec23c125cca58db5dee", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(findPlayerByIdentifier, "60b34527f5905559eaf610c38582e53a31f99f4889", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(findMatchingPlayer, "708a2bdd4ba37dbb3fd36e82862149634310497c90", null);
}),
"[project]/Downloads/snooker-tournament-app/.next-internal/server/app/tournament/[id]/select-number/page/actions.js { ACTIONS_MODULE0 => \"[project]/Downloads/snooker-tournament-app/lib/actions/matches.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/Downloads/snooker-tournament-app/lib/actions/number-slots.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE2 => \"[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE3 => \"[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$matches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/matches.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$number$2d$slots$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/number-slots.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
}),
"[project]/Downloads/snooker-tournament-app/.next-internal/server/app/tournament/[id]/select-number/page/actions.js { ACTIONS_MODULE0 => \"[project]/Downloads/snooker-tournament-app/lib/actions/matches.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/Downloads/snooker-tournament-app/lib/actions/number-slots.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE2 => \"[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE3 => \"[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "404d7fc399578dfa5599f932fd11e33c2b8ab37f0e",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$number$2d$slots$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getNumberSlots"],
    "406855f40758e2e6a4812448501c2f49bb75c795b7",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPlayer"],
    "40a8e486626dabd4603687df581159004d69ccaa04",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$matches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMatchByPlayerId"],
    "40b16c27a4d6ffc3c560071ab315fa4411fa82d51b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$matches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createMatch"],
    "40df071543851b256c3b038dc365438bdc8717b2bd",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTournament"],
    "6004a6d89dccf773fb454dbec23c125cca58db5dee",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updatePlayer"],
    "60ceb6103233a6e26c20305bdd57ee127962550446",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$number$2d$slots$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["initializeNumberSlots"],
    "708a2bdd4ba37dbb3fd36e82862149634310497c90",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findMatchingPlayer"],
    "70fd721f254684983783b02b1cf94e3cdb971ef2e4",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$number$2d$slots$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["selectNumberSlot"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f2e$next$2d$internal$2f$server$2f$app$2f$tournament$2f5b$id$5d2f$select$2d$number$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$matches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$number$2d$slots$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE2__$3d3e$__$225b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE3__$3d3e$__$225b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/Downloads/snooker-tournament-app/.next-internal/server/app/tournament/[id]/select-number/page/actions.js { ACTIONS_MODULE0 => "[project]/Downloads/snooker-tournament-app/lib/actions/matches.ts [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/Downloads/snooker-tournament-app/lib/actions/number-slots.ts [app-rsc] (ecmascript)", ACTIONS_MODULE2 => "[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-rsc] (ecmascript)", ACTIONS_MODULE3 => "[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$matches$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/matches.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$number$2d$slots$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/number-slots.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$players$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/players.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$snooker$2d$tournament$2d$app$2f$lib$2f$actions$2f$tournaments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/snooker-tournament-app/lib/actions/tournaments.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=Downloads_snooker-tournament-app_db8ee3ec._.js.map