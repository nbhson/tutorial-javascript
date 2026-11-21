function loadData() {
  let connection;
  try {
    connection = openConnection();
    const data = queryDatabase(connection);
    return data;
  } catch (e) {
    console.error("Query failed:", e.message);
    throw e; // re-throw sau khi log
  } finally {
    if (connection) closeConnection(connection); // luôn đóng connection
  }
}
