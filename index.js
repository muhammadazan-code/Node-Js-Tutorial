const express = require("express");
const app = express();
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const port = 8000;
/// Middleware
app.use(express.urlencoded({ extended: false }));

app.use((req, resp, next) => {
  // console.log(`Hello from Middleware 1`);
  // req.myUserName = "Azan";
  // console.log(`Request from Midlle ware 1 ${req.myUserName}`);

  // return resp.json({ status: "Hello from Middleware 1" });
  fs.appendFile(
    "log.txt",
    `\n${Date.now()}: ${req.method}: ${req.path}`,
    (err, data) => {
      next();
    }
  );
});
// app.use((req, resp, next) => {
//   console.log(`Hello from Middleware 2`);
//   console.log(`Request from Midlle ware 2 ${req.myUserName}`);
//   req.creditNumber = "133";

//   // return resp.json({ status: "Hello from Middleware 2" });
//   next();
// });
//     return resp.json({ status: "Pending" });
//   });

/// This below code is for web user.
app.get("/webUsers", (req, res) => {
  const html = `<ul>
   ${users
     .map(
       (user) => `<div>Name: <strong>
       ${user.first_name}\n${user.last_name}</strong></div>
    <div>Email: ${user.email}</div>
        <div>Male: ${user.gender}</div>
    <div>Id: ${user.id}</div><br> `
     )
     .join("")}
   </ul>`;
  console.log("Request send from web browser.");
  // console.log(`i AM IN wEB GET ROUTE ${req.myUserName}`);

  return res.send(html);
});

/// This below code is for mobile applications. User can get the users and aslo create the new users.
app
  .route("/api/users")
  .get((req, res) => {
    /// Get the data
    console.log("Request send from mobile apps.");
    // console.log(`i AM IN GET ROUTE ${req.myUserName}`);

    return res.json(users);
  })
  .post((req, resp) => {
    /// Create the new user.
    const body = req.body;
    users.push({ id: users.length + 1, ...body });
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (error, data) => {
      return resp.json({
        statud: "Account Created Successfully",
        userId: users.length,
      });
    });
  });

/// This code below will return the specific user with ID.
app
  .route("/user/:id")
  .get((req, res) => {
    console.log("Get Method Call");

    /// Get the id from the routes
    const id = req.params.id;
    /// Convert id into  Number
    const conversionOfId = Number(id);
    /// Search the user from the MOCK_DATA. json file
    const searchResult = users.find(
      (idOfUser) => idOfUser.id === conversionOfId
    );
    if (searchResult === undefined) {
      /// If search result is undefined then return the status that user does not exist
      return res.json({ status: `User does not exist with ${id} id` });
    } else {
      /// Return the response.
      console.log(`User Id: ${searchResult.id}`);
      return res.json(searchResult);
    }
  })
  .patch((req, res) => {
    console.log("Patch Method Call.");
    /// Get the ID from the route
    const id = req.params.id;
    /// Convert it into number
    const convertIdToNumber = Number(id);

    /// Search the result
    const body = req.body;
    /// Here check the id is exist or not.
    const result = users.find((uId) => uId.id === convertIdToNumber);

    if (result === undefined) {
      return res.json({ status: `No user exist with ${id}` });
    } else {
      fs.readFile("./MOCK_DATA.json", "utf-8", (error, data) => {
        const parseData = JSON.parse(data);
        for (let index = 0; index < parseData.length; index++) {
          /// Get the Id from the Parse Data
          const element = parseData[index]["id"];
          // Compare the id with the path given id. If both Id are same then update the values.
          if (element === convertIdToNumber) {
            parseData[index].first_name = body.first_name;
            parseData[index].last_name = body.last_name;
            parseData[index].email = body.email;
            parseData[index].gender = body.gender;
            parseData[index].job_title = body.job_title;
          }
        }
        fs.writeFile(
          "./MOCK_DATA.json",
          JSON.stringify(parseData),
          (err, datas) => {
            return res.json({
              status: "Successfully Patched",
              Error: err === null ? "No Error" : `${err}`,
            });
          }
        );
      });
    }
  })
  .delete((req, res) => {
    console.log("Delete Method Call.");
    /// Get the ID from the route
    const id = req.params.id;
    /// Convert it into number
    const convertIdToNumber = Number(id);

    /// Search the result
    const body = req.body;
    /// Here check the id is exist or not.
    const result = users.find((uId) => uId.id === convertIdToNumber);

    if (result === undefined) {
      return res.json({ status: `User not found with ${id}.` });
    } else {
      fs.readFile("./MOCK_DATA.json", "utf-8", (error, data) => {
        const parsea = JSON.parse(data);
        for (let index = 0; index < parsea.length; index++) {
          const element = parsea[index]["id"];
          if (element === convertIdToNumber) {
            const remove = parsea.splice(index, 1);
            fs.writeFile(
              "./MOCK_DATA.json",
              JSON.stringify(parsea),
              (error, data) => {
                return res.json({ Status: "Account Deleted Successfully." });
              }
            );
          }
        }
      });
    }
  });

app.listen(port, () => {
  console.log("Server Started");
});
