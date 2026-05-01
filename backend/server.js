import express from "express";

const app = express();
app.use(express.static('dist'));

// app.get("/", (req, res) => {
//   res.send("Server is ready");
// });

//get a list of 5 jokes

app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "A joke",
      content: "Because they make up everything!"
    },
    {
      id: 2,
      title: "Another joke",
      content: "Why don't scientists trust atoms? Because they make up everything!"
    },
    {
      id: 3,
      title: "Yet another joke",
      content: "Why did the scarecrow win an award? Because he was outstanding in his field!"
    },
    {
      id: 4,
      title: "A fourth joke",
      content: "What do you call a fake noodle? An impasta!"
    },
    {
      id: 5,
      title: "A fifth joke",
      content: "Why did the bicycle fall over? Because it was two tired!"
    }
  ];
  res.send(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
