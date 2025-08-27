const apiKey = "TmDjH9atTH2j4ZIEfl5XKdFDf587L7QsIZemZtalWVpIpxjRqwb1oizQ";
const baseURL = "https://api.pexels.com/v1";
const baseURLV = "https://api.pexels.com/videos";

const searchParams = new URLSearchParams();

export const getImagesAsync = async(perPage) => 
{
    searchParams.append("per_page", perPage);

    const response = await fetch(`${baseURL}/curated?${searchParams}`,{
        headers:{
            Authorization: apiKey
        }
    });

    searchParams.delete("per_page", perPage);

    const data = await response.json();
    return data;
};

export const searchImagesAsync = async(query, perPage) => 
{
    if(query)
        searchParams.append("query", encodeURIComponent(query));

    searchParams.append("per_page", perPage);

    const response = await fetch(`${baseURL}/search?${searchParams}`,{
        headers:{
            Authorization: apiKey
        }
    });

    if(query)
        searchParams.delete("query", query);

    searchParams.delete("per_page", perPage);

    const data = await response.json();
    return data;
};

export const getImagesByURLAsync = async(url) => 
{
    const response = await fetch(url,{
        headers:{
            Authorization: apiKey
        }
    });

    const data = await response.json();
    return data;
};