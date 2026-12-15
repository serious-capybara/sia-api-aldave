// Aldave, Resty S.

const ALLOWED_STATUSES = ["pending", "processing", "completed", "cancelled"];

function createOrderValidation(payload) {
    const errors = []

    const order = payload && typeof payload === "object" ? payload : {};

    const userId = order.user_id;
    if (typeof userId !== "string" || userId.trim() === "") {
        errors.push("user_id is required");
    }

    const totalAmount = order.total_amount;
    if (typeof totalAmount !== "number" ||
        !Number.isFinite(totalAmount)) {
        errors.push("total_amount should be a valid number");
    } else if (totalAmount <= 0) {
        errors.push("total_amount must be greater than 0");
    }

    if (order.status !== undefined && !ALLOWED_STATUSES.includes(order.status)) {
        errors.push(`status must be one of: ${ALLOWED_STATUSES.join(", ")}`);
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}
module.exports = { createOrderValidation };