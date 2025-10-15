import axios from "axios";

const instance = axios.create({
    baseURL: "https://picsum.photos",
    headers: { "Content-Type": "application/json" },
});

export const fetchPhotos = async ({ pageParam }: { pageParam: number }) => {
    const limit = 8;
    const maxPages = 4;

    const { data } = await instance.get(
        `/v2/list?page=${pageParam}&limit=${limit}`
    );

    return {
        data: data,
        currentPage: pageParam,
        nextPage: pageParam < maxPages ? pageParam + 1 : null,
    };
};

export const fetchPhotoById = async (id: string) => {
    const { data } = await instance.get(`/id/${id}/info`);

    return data;
};
