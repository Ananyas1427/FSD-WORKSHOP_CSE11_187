const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());


app.get("/api/employees", (req, res) => {
    res.send("Employees management system");
});


app.get("/api/employees/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Employee details of ${id}`);
});


app.post("/api/employees", (req, res) => {
    res.send("Employee added successfully");
});


app.put("/api/employees/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Employee ${id} updated successfully`);
});


app.delete("/api/employees/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Employee ${id} deleted successfully`);
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


