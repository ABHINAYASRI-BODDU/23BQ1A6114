
fetch("http://4.224.186.213/evaluation-service/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email: "abhinayasriboddu287@gmail.com",
    name: "Boddu Abhinayasri",
    mobileNo: "8519944286",
    githubUsername: "https://github.com/ABHINAYASRI-BODDU",
    rollNo: "23BQ1A6114",
    accessCode: "QQdEYy"
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err));