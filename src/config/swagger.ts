import swaggerUi from "swagger-ui-express";
import { Express } from "express";
import { generateSwaggerSpec } from "./swaggerOptions";

const setupSwagger = (app: Express): void => {
    const specs = generateSwaggerSpec();

    app.use(
        "/api-docs",
        swaggerUi.serve,
        swaggerUi.setup(specs, {
            customSiteTitle: "Timur Karimov API Docs",
            customCss: ".swagger-ui .topbar { display: none }"
        })
    );
};

export default setupSwagger;