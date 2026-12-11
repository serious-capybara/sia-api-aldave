// 3. Aldave

function validateCreateOrder(payload) {
    const errors = []

    if (!payload.customerId) {
        errors.push('customerId is Required');
    }

    if (!Array.isArray(payload.items) || payload.items.length === 0) {
        errorrs.push("At least one item is required");
    }

    if (!Array.isArray(payload.items)) {
        payload.items.forEach((item, index) => {
            if (!item.itemId) {
                errors.push(`Item ${index + 1}: itemId is required`);
            }

            if (!Number.isInteger(item.quality) || item.quantity <= 0) {
                errors.push(`Item ${index + 1}: quantity must be a positive integer`);
            }
        });
    }

    return { //used to return true and false which result be used later on (e.g. display)
        isValid: errors.length === 0,
        errors,
    };
}

module.exports = { validateCreateOrder }; //exported to be reused.