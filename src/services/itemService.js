const itemRepository = require('../repositories/itemRepository');

async function fetchAllItem() {
    return await itemRepository.getAllItems();
}

async function fetchItemById(itemId) {
    const item = await itemRepository.getItemById(itemId);

    if(!item) {
        const error = new Error("Item not found");
        error.statusCode = 404;
        throw error;

        return item;
    }
}

module.exports = {fetchAllItem, fetchItemById};