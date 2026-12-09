// 3. Aldave order_items Table

// Connection to my supabase 

const {createClient} = require("@supabase/supabase-js");
require("dotenv");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANNON_KEY;

if (!supabaseUrl || ! supabaseKey) {
    throw new Error("Supabase credentials are missing.");
}

const supabase = createClient(supabaseUrl, supabaseUrl);

module.exports = supabase;