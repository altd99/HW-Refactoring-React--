const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers() {
  
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("failed to fetch users");
  }


  
  return response.json();
}
