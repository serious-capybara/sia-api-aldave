// 3. Aldave

const supabase = required("../config/supabaseClient"); // conneccting

async function getAllItems() {
    const {date, error} = await supabase
        .from ("items")
        .select ("*")
        .order("created_at", {ascending: false}); //requesting the data using sql command.

    if (error) {
        throw error;
    }

    return data;
}

async function getItemById(itemId) {
    const {data, error} = await supabase
        .from('items')
        .select('*')
        .eq("id", itemId)
        .single();

    if (error) {
        if (error.code === "PGRST116") {
            return null;
        }

        throw error;
    }

    return data;
}

module.exports = {getAllItems, getItemById};