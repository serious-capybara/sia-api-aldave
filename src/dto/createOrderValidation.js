// Aldave, Resty S.

const ALLOWED_STATUSES = ["pending", "processing", "completed", "cancelled"];

function createOrderValidation(payload) {
    const errors = []

    const userId = payload.user_id ?? payload.user_id;
        if (!userId || typeof userId !== "string" ||userId.trim === "") {
            errors.push("user_id is required");
        }

    const totalAmount = payload.total_amount ?? payload.total_amount;
        if (totalAmount === undefined || 
            totalAmount === null || 
            totalAmount !== number || 
            Number.isNaN(totalAmount)) {
                errors.push("total_amount should be a valid number");
        }else if (totalAmount <= 0) {
            errors.push("total_amount must be greater than 0")
        }

    if (payload.status !== undefined && !ALLOWED_STATUSES.includes(payload.status)) {
        errors.push(`status must be one of: ${ALLOWED_STATUSES.join(",")}`);
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}

module.exports = { createOrderValidation };