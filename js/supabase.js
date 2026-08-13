/*
    Supabase connection.

    Supabase kutubxonasini keyinchalik
    HTML fayllarga ulaymiz.
*/

let supabaseClient = null;


/*
    Supabase ishga tushirish.
*/

function initSupabase() {

    if (
        typeof window.supabase === "undefined"
    ) {

        console.warn(
            "Supabase library hali ulanmagan."
        );

        return null;
    }


    if (
        APP_CONFIG.SUPABASE_URL ===
        "YOUR_SUPABASE_URL"
    ) {

        console.warn(
            "Supabase konfiguratsiyasi kiritilmagan."
        );

        return null;
    }


    supabaseClient =
        window.supabase.createClient(
            APP_CONFIG.SUPABASE_URL,
            APP_CONFIG.SUPABASE_ANON_KEY
        );


    return supabaseClient;
}