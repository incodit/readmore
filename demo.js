import "./demo-globals.js"; // must stay first: defines window.jQuery
import "./index.js";

$(function () {
  $(".item").readMore({
    moreLabel: "... Read more",
    lessLabel: "... Read less",
    moreClass: "read-more-link",
    lessClass: "read-less-link",
    wordsCount: 50,
  });
});
