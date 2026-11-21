// Trong tab Tests của Postman, viết JavaScript:

pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has courses array", function () {
    const response = pm.response.json();
    pm.expect(response).to.be.an("array");
    pm.expect(response.length).to.be.greaterThan(0);
});

pm.test("First course has id", function () {
    const response = pm.response.json();
    pm.expect(response[0].id).to.exist;
});
