const apiClient = {
  baseUrl: "https://jsonplaceholder.typicode.com",
  async fetchData(endpoint) {
    const res = await fetch(`${this.baseUrl}${endpoint}`);
    // arrow giữ this = apiClient xuyên suốt chain
    return res.json();
  }
};
apiClient.fetchData("/posts/1").then(data => console.log(data));
