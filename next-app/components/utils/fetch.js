const BASE_URL = "https://jsonplaceholder.typicode.com";

const getFetch = async (url, headers = {}) => {
  const res = await fetch(`${BASE_URL}${url}`, {
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
  });

  if (!res.ok) {
    throw new Error(`Error! Failed to load data, code: ${res.status}`);
  }

  return await res.json();
};

const postFetch = async (url, body, headers = {}) => {
  const res = await fetch(`${BASE_URL}${url}`, {
    cache: "no-store",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Error! Failed to create data, code: ${res.status}`);
  }

  return await res.json();
};

const putFetch = async (url, body, headers = {}) => {
  const res = await fetch(`${BASE_URL}${url}`, {
    cache: "no-store",
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Error! Failed to update data, code: ${res.status}`);
  }

  return await res.json();
};

const deleteFetch = async (url) => {
  const res = await fetch(`${BASE_URL}${url}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(`Error! Failed to delete data, code: ${res.status}`);
  }

  return true;
};

export { getFetch, postFetch, putFetch, deleteFetch };
