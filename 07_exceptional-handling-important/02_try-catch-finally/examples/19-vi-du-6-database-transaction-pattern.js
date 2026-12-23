function transferMoney(from, to, amount) {
  const conn = openConnection();
  try {
    conn.execute(`UPDATE accounts SET balance = balance - ${amount} WHERE id = ${from}`);
    conn.execute(`UPDATE accounts SET balance = balance + ${amount} WHERE id = ${to}`);
    conn.commit();
    return { success: true };
  } catch (e) {
    conn.rollback(); // rollback nếu có lỗi
    throw new Error(`Transfer failed: ${e.message}`);
  } finally {
    conn.close(); // luôn đóng connection
  }
}
