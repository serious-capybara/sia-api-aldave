const itemServicefrom = require ('../services/itemService');

async function getAllItems(req, res) {
    try{
        const items = await itemService.fetchAllItem();

        return res.status(200).json({
            success: true,
            message: "Item retrieved successfully",
            data: items,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

async function getItemById(req, res){
    try {
        const { id } = req.params;

        const item = await itemService.fetchItemById(id);

        return res.status(200).json({
            success: true,
            message: "Item retrieved successfully",
            data: item,
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
}

module.exports = {getAllItems, getItemById};