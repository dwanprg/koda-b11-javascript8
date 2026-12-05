const link = "https://jsonplaceholder.typicode.com/users";

function toLowerCase(str) {
  let result = "";
  for (let x = 0; x < str.length; x++) {
    const code = str.charCodeAt(x);
    if (code >= 65 && code <= 90) {
      result += String.fromCharCode(code + 32);
    } else {
      result += str[x];
    }
  }
  return result;
}

function getEmailsSync() {
  fetch(link)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Link error! ${response.status}`);
      }
      return response.json();
    })
    .then((users) => {
      const withBuiltIn = users.map((user) => user.email.toLowerCase());
      const withoutBuiltIn = [];
      for (let x = 0; x < users.length; x++) {
        withoutBuiltIn[x] = toLowerCase(users[x].email);
      }
      console.log("===== RESULT SYNC =====");
      console.log("1. With built-in method : ", withBuiltIn);
      console.log("2. With out built-in method : ", withoutBuiltIn);
    })
    .catch((error) => {
      console.error("Error sync : ", error.message);
    });
}

async function getEmailsAsync() {
  try {
    const response = await fetch(link);
    if (!response.ok) {
      throw new Error(`Link error! ${response.status}`);
    }
    const users = await response.json();
    const withBuiltIn = users.map((user) => user.email.toLowerCase());
    const withoutBuiltIn = [];
    for (let x = 0; x < users.length; x++) {
      withoutBuiltIn[x] = toLowerCase(users[x].email);
    }
    console.log("\n===== RESULT ASYNC =====");
    console.log("1. With built-in method : ", withBuiltIn);
    console.log("2. With out built-in method : ", withoutBuiltIn);
  } catch (error) {
    console.error("Error async : ", error.message);
  }
}

getEmailsSync();
getEmailsAsync();
