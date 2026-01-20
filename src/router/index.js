const fs = require("fs");

const Router = require("koa-router");
const router = new Router();

fs.readdirSync(__dirname).forEach((file) => {
  // console.log(file)
  // console.log("file", file);
  if (file !== "index.js") {
    let r = require("./" + file);
    router.use(r.routes());
  }
});

module.exports = router;

fs.readdirSync(__dirname).forEach((file) => {
  let r = require("./" + file);
});
