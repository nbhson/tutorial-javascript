function sql(strings, ...values) {
  const escaped = values.map(v =>
    typeof v === "string" ? `'${v.replace(/'/g, "''")}'` : v
  );
  return strings[0] + escaped.reduce((acc, v, i) => acc + v + strings[i+1], "");
}

const query = sql`SELECT * FROM users WHERE name = ${name} AND age > ${25}`;
