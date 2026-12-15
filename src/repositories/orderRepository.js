// Aldave, Resty S.

const supabase = require("../config/supabaseClient.js");

async function getAllOrders() {
    const {data, error} = await supabase
        .from ("orders")
        .select ("*")
        .order("created_at", {ascending: true});

    if (error) {
        throw error;
    }

    return data;
}

module.exports = {getAllOrders};