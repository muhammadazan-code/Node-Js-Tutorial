const express = require("express");
const app = express();
const user = require("./MOCK_DATA.json");
const port = 8000;

// Routes
//
app.get("/users", (req, res) => {
  /* 
    <ul>
       <li>my name </li>
    </ul>
    */
  const html = `<ul><
   ${user.map(
     (users) => `<li>
    ${users.first_name}</li>`
   )}
   </ul>`;
  res.send(html);
});
/// REST APIs
app.get("/api/users", (req, res) => {
  return res.json(user);
});

app.get("/api/users/:id", (req, res) => {
  // Get the id
  const id = Number(req.params.id);
  // Find the user match with route given id
  const users = user.find((userId) => userId.id == id);
  return res.json(users);
});

app.post("/api/post/users", (req, res) => {
  /// TODO: Create new users
  return res.json({ status: "Pending" });
});

app.patch("/api/users/:id", (req, res) => {
  /// TODO: Edit the user with ID
  return res.json({ status: "Patch Request" });
});
app.delete("/api/users/:id", (req, res) => {
  /// TODO: Delete the user with ID
  return res.json({ status: "Delete Request" });
});
/// We can merge the request
app
  .route("/api/user/:id")
  .get((req, resp) => {
    const getId = Number(req.params.id);
    const getUser = user.find((specificUser) => specificUser.id === id);
    return res.json(getUser);
  })
  .patch((req, resp) => {
    /// TODO: Edit the user with ID

    return resp.json({ status: "Pending" });
  })
  .delete((req, resp) => {
    /// TODO: Delete the user with ID

    return resp.json({ status: "Pending" });
  });
app.listen(port, () => console.log("Server Started."));
