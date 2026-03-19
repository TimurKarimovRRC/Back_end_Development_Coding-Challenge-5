import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Timur Karimov Resource Library API",
            version: "1.0.0",
            description: "API documentation created by Timur Karimov"
        },
        servers: [
            {
                url: "http://localhost:3000/api/v1",
                description: "Local server"
            }
        ]
    },
    apis: ["./src/api/v1/routes/*.ts"]
};

export const generateSwaggerSpec = (): object => {
    return swaggerJsdoc(swaggerOptions);
};