export interface Resource {
    id: number;
    title: string;
    type: string;
    url: string;
    description: string;
    createdAt: string;
}

interface CreateResourceInput {
    title: string;
    type: string;
    url: string;
    description?: string;
}

interface UpdateResourceInput {
    title?: string;
    type?: string;
    url?: string;
    description?: string;
}

const initialResources: Resource[] = [
    {
        id: 1,
        title: "Express.js Guide",
        type: "documentation",
        url: "https://expressjs.com/en/guide",
        description: "Official Express.js documentation",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        title: "TypeScript Basics",
        type: "video",
        url: "https://example.com/ts-basics",
        description: "Introduction to TypeScript",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        title: "REST API Design",
        type: "article",
        url: "https://example.com/rest-design",
        description: "Best practices for REST API design",
        createdAt: new Date().toISOString()
    },
    {
        id: 4,
        title: "Jest Testing Tutorial",
        type: "tutorial",
        url: "https://example.com/jest-tutorial",
        description: "Complete guide to testing with Jest",
        createdAt: new Date().toISOString()
    }
];

let resources: Resource[] = [...initialResources];

export const getAllResources = (): Resource[] => {
    return resources;
};

export const getResourceById = (resourceId: number): Resource | null => {
    const foundResource = resources.find((resource) => resource.id === resourceId);
    return foundResource || null;
};

export const createResource = (resourceData: CreateResourceInput): Resource => {
    const newResource: Resource = {
        id:
            resources.length > 0
                ? Math.max(...resources.map((resource) => resource.id)) + 1
                : 1,
        title: resourceData.title,
        type: resourceData.type,
        url: resourceData.url,
        description: resourceData.description || "",
        createdAt: new Date().toISOString()
    };

    resources.push(newResource);

    return newResource;
};

export const updateResource = (
    resourceId: number,
    updatedData: UpdateResourceInput
): Resource | null => {
    const resourceIndex = resources.findIndex(
        (resource) => resource.id === resourceId
    );

    if (resourceIndex === -1) {
        return null;
    }

    resources[resourceIndex] = {
        ...resources[resourceIndex],
        ...updatedData
    };

    return resources[resourceIndex];
};

export const deleteResource = (resourceId: number): Resource | null => {
    const existingResource = getResourceById(resourceId);

    if (!existingResource) {
        return null;
    }

    resources = resources.filter((resource) => resource.id !== resourceId);

    return existingResource;
};

export const resetResources = (): void => {
    resources = [...initialResources];
};