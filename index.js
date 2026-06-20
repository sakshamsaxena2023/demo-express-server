require('dotenv').config();
const express = require('express');
const app = express();

const githubData= {
  "login": "sakshamsaxena2023",
  "id": 158808129,
  "node_id": "U_kgDOCXc4QQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/158808129?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/sakshamsaxena2023",
  "html_url": "https://github.com/sakshamsaxena2023",
  "followers_url": "https://api.github.com/users/sakshamsaxena2023/followers",
  "following_url": "https://api.github.com/users/sakshamsaxena2023/following{/other_user}",
  "gists_url": "https://api.github.com/users/sakshamsaxena2023/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/sakshamsaxena2023/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/sakshamsaxena2023/subscriptions",
  "organizations_url": "https://api.github.com/users/sakshamsaxena2023/orgs",
  "repos_url": "https://api.github.com/users/sakshamsaxena2023/repos",
  "events_url": "https://api.github.com/users/sakshamsaxena2023/events{/privacy}",
  "received_events_url": "https://api.github.com/users/sakshamsaxena2023/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "developer",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": ".",
  "twitter_username": null,
  "public_repos": 5,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2024-02-04T08:49:18Z",
  "updated_at": "2026-02-14T07:03:06Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

app.get('/contact', (req, res) => {
  res.send('This is the contact page.');
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});

app.get('/github', (req, res) => {
  res.json(githubData);
});