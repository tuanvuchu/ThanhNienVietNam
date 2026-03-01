import { writeFileSync } from "fs";

function getQuestions(token) {
  const options = {
    method: "GET",
    headers: {
      "User-Agent":
        "Mozilla/5.0 (iPhone; CPU iPhone OS 16_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148",
      UnitCode: "TW",
      AppId: "2",
      Authorization: `Bearer ${token}`,
      "Accept-Language": "vi-VN,vi;q=0.9",
      "Content-Type": "application/json; charset=UTF-8",
      Origin: "https://m-thitructuyen-twd.vivas.vn",
      Referer: "https://m-thitructuyen-twd.vivas.vn/",
    },
  };

  fetch(
    "https://competition-app.vivas.vn/v1/competitions/289/get-detail",
    options,
  )
    .then((response) => response.json())
    .then((result) => {
      const data = result;
      writeFileSync("questions.json", JSON.stringify(data, null, 2), "utf-8");
    })
    .catch((error) => console.log("error", error));
}

getQuestions();
