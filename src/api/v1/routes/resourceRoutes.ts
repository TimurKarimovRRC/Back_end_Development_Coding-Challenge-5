import express from "express";
import {
    createNewResource,
    deleteExistingResource,
    getHealth,
    getResource,
    getResources,
    updateExistingResource
} from "../controllers/resourceController";

export const resourceRoutes = express.Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Returns API health information
 *     tags: [Health]
 *     description: Returns health check details including status, uptime, timestamp, and version.
 *     responses:
 *       '200':
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 *                 uptime:
 *                   type: number
 *                   example: 123.45
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 version:
 *                   type: string
 *                   example: 1.0.0
 */
resourceRoutes.get("/health", getHealth);

/**
 * @openapi
 * /resources:
 *   get:
 *     summary: Retrieve all resources
 *     tags: [Resources]
 *     description: Returns all educational resources with the total count.
 *     responses:
 *       '200':
 *         description: Successfully retrieved resources
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   example: 4
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       title:
 *                         type: string
 *                         example: Express.js Guide
 *                       type:
 *                         type: string
 *                         example: documentation
 *                       url:
 *                         type: string
 *                         example: https://expressjs.com/en/guide
 *                       description:
 *                         type: string
 *                         example: Official Express.js documentation
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 */
resourceRoutes.get("/resources", getResources);

/**
 * @openapi
 * /resources/{id}:
 *   get:
 *     summary: Retrieve a single resource by ID
 *     tags: [Resources]
 *     description: Returns one resource matching the provided numeric ID.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the resource
 *     responses:
 *       '200':
 *         description: Successfully retrieved resource
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 title:
 *                   type: string
 *                 type:
 *                   type: string
 *                 url:
 *                   type: string
 *                 description:
 *                   type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *       '400':
 *         description: Invalid resource ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Resource ID must be a valid number
 *       '404':
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Resource not found
 */
resourceRoutes.get("/resources/:id", getResource);

/**
 * @openapi
 * /resources:
 *   post:
 *     summary: Create a new resource
 *     tags: [Resources]
 *     description: Creates a new educational resource using the provided request body.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - url
 *             properties:
 *               title:
 *                 type: string
 *                 example: Node.js Crash Course
 *               type:
 *                 type: string
 *                 example: video
 *               url:
 *                 type: string
 *                 example: https://example.com/node-course
 *               description:
 *                 type: string
 *                 example: A beginner Node.js resource
 *     responses:
 *       '201':
 *         description: Resource created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 title:
 *                   type: string
 *                 type:
 *                   type: string
 *                 url:
 *                   type: string
 *                 description:
 *                   type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *       '400':
 *         description: Invalid input data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: title, type, and url are required
 */
resourceRoutes.post("/resources", createNewResource);

/**
 * @openapi
 * /resources/{id}:
 *   put:
 *     summary: Update a specific resource
 *     tags: [Resources]
 *     description: Updates a resource using its numeric ID.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the resource
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               type:
 *                 type: string
 *               url:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Resource updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 title:
 *                   type: string
 *                 type:
 *                   type: string
 *                 url:
 *                   type: string
 *                 description:
 *                   type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *       '400':
 *         description: Invalid resource ID
 *       '404':
 *         description: Resource not found
 */
resourceRoutes.put("/resources/:id", updateExistingResource);

/**
 * @openapi
 * /resources/{id}:
 *   delete:
 *     summary: Delete a resource
 *     tags: [Resources]
 *     description: Deletes a resource if the provided numeric ID exists.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the resource
 *     responses:
 *       '200':
 *         description: Resource deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Resource deleted successfully
 *       '400':
 *         description: Invalid resource ID
 *       '404':
 *         description: Resource not found
 */
resourceRoutes.delete("/resources/:id", deleteExistingResource);