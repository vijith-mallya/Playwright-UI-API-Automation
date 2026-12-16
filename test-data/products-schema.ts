export const productsSchema = {
    type: 'object',
    required: ['responseCode', 'products'],
    properties: {
        responseCode: {
            type: 'number'
        },
        products: {
            type: 'array',
            items: {
                type: 'object',
                required: ['id', 'name', 'price'],
                properties: {
                    id: {
                        type: 'number'
                    },
                    name: {
                        type: 'string'
                    },
                    price: {
                        type: 'string'
                    }
                }
            }
        }
    }
};