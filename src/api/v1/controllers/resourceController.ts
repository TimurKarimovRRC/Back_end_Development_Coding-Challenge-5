import { Request, Response } from "express";
import {
    HTTP_STATUS_BAD_REQUEST,
    HTTP_STATUS_CREATED,
    HTTP_STATUS_NOT_FOUND,
    HTTP_STATUS_OK
} from "../../../constants/httpConstants";
import {
    createResource,
    deleteResource,
    getAllResources,
    getResourceById,
    updateResource
} from "../services/resourceService";

export const getHealth = (_request: Request, response: Response): void => {
    response.status(HTTP_STATUS_OK).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
};

export const getResources = (_request: Request, response: Response): void => {
    const resources = getAllResources();

    response.status(HTTP_STATUS_OK).json({
        count: resources.length,
        data: resources
    });
};

export const getResource = (request: Request, response: Response): void => {
    const resourceId = Number(request.params.id);

    if (Number.isNaN(resourceId)) {
        response.status(HTTP_STATUS_BAD_REQUEST).json({
            message: "Resource ID must be a valid number"
        });
        return;
    }

    const resource = getResourceById(resourceId);

    if (!resource) {
        response.status(HTTP_STATUS_NOT_FOUND).json({
            message: "Resource not found"
        });
        return;
    }

    response.status(HTTP_STATUS_OK).json(resource);
};

export const createNewResource = (
    request: Request,
    response: Response
): void => {
    const { title, type, url, description } = request.body;

    if (!title || !type || !url) {
        response.status(HTTP_STATUS_BAD_REQUEST).json({
            message: "title, type, and url are required"
        });
        return;
    }

    const newResource = createResource({
        title,
        type,
        url,
        description
    });

    response.status(HTTP_STATUS_CREATED).json(newResource);
};

export const updateExistingResource = (
    request: Request,
    response: Response
): void => {
    const resourceId = Number(request.params.id);

    if (Number.isNaN(resourceId)) {
        response.status(HTTP_STATUS_BAD_REQUEST).json({
            message: "Resource ID must be a valid number"
        });
        return;
    }

    const updatedResource = updateResource(resourceId, request.body);

    if (!updatedResource) {
        response.status(HTTP_STATUS_NOT_FOUND).json({
            message: "Resource not found"
        });
        return;
    }

    response.status(HTTP_STATUS_OK).json(updatedResource);
};

export const deleteExistingResource = (
    request: Request,
    response: Response
): void => {
    const resourceId = Number(request.params.id);

    if (Number.isNaN(resourceId)) {
        response.status(HTTP_STATUS_BAD_REQUEST).json({
            message: "Resource ID must be a valid number"
        });
        return;
    }

    const deletedResource = deleteResource(resourceId);

    if (!deletedResource) {
        response.status(HTTP_STATUS_NOT_FOUND).json({
            message: "Resource not found"
        });
        return;
    }

    response.status(HTTP_STATUS_OK).json({
        message: "Resource deleted successfully",
        data: deletedResource
    });
};