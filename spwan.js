const { spawn } = require("child_process");

const child = spawn("node", ["--version"]);

child.stdout.on("data", (data) => {

  console.log(data.toString());
});

child.stderr.on("err", (err) => {

  console.error(err.toString());
});

child.on("close", (code) => {

  console.log(code.toString());
});