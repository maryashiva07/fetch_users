// Write your code below:
const api_url = "https://crudcrud.com/api/5fac1b2d58204b76a7ee9a3a044386aa/users";

document.addEventListener("DOMContentLoaded", () => {
    axios.get(api_url).then((res) => {
        res.data.forEach((user) => {
            showUserOnScreen(user);
        });
    }).catch((err) => console.log(err));
});

function handleFormSubmit(event) {
    event.preventDefault();
    const userDetails = {
        username: event.target.username.value,
        email: event.target.email.value,
        phone: event.target.phone.value
    };

    axios.post(api_url, userDetails).then((res) => {
        showUserOnScreen(res.data);
    })
        .catch((err) => console.log(err));
}

function showUserOnScreen(user) {
    const parentNode = document.getElementById("listOfItems");

    const childHTML = `<li id="${user._id}">
     ${user.username} - ${user.email} - ${user.phone}
    </li>`;

    parentNode.innerHTML += childHTML;
}

// Do not touch the code below
module.exports = handleFormSubmit;
