// 🔐 LOGIN LOGIC
let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let email = document.getElementById("emailtext").value;
        let password = document.getElementById("passwordtext").value;

        // 🔗 LOGIN API ENDPOINT
        fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        })

        .then(res => res.json())
        .then(data => {

            if (data.success) {
                window.location.href = "abc.html";
            } else {
                alert("Invalid credentials");
            }

        })
        .catch(err => console.log(err));

    });
}


// 🆕 SIGNUP LOGIC
let signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("nametext").value;
        let email = document.getElementById("emailtext").value;
        let password = document.getElementById("passwordtext").value;

        // 🔗 SIGNUP API ENDPOINT
        fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        })

        .then(res => res.json())
        .then(data => {

            if (data.success) {
                alert("Signup successful ✅");
                window.location.href = "intro.html";
            } else {
                alert(data.message);
            }

        })
        .catch(err => console.log(err));

    });
}


// 🎯 QUESTIONS SHOW/HIDE LOGIC + SUBMIT BUTTON CONTROL
let options = document.getElementById("options");

if (options) {

    options.addEventListener("change", function() {

        let choice = options.value;

        let softwareBox = document.getElementById("softwarequesc");
        let aimlBox = document.getElementById("aimlquesc");
        let submitBtn = document.getElementById("submitAnswers");

        // hide all
        softwareBox.style.display = "none";
        aimlBox.style.display = "none";
        submitBtn.style.display = "none";

        // show based on selection
        if (choice === "Software Engineer") {
            softwareBox.style.display = "block";
            submitBtn.style.display = "block";
        } 
        else if (choice === "AIML Engineering") {
            aimlBox.style.display = "block";
            submitBtn.style.display = "block";
        }

    });
}


// 🚀 QUESTIONS API (ANSWERS SEND + FEEDBACK RECEIVE)
let submitBtn = document.getElementById("submitAnswers");

if (submitBtn) {

    submitBtn.addEventListener("click", function() {

        let choice = document.getElementById("options").value;

        let answers = {};

        // SOFTWARE QUESTIONS
        if (choice === "Software Engineer") {

            answers.q1 = document.querySelector('input[name="q1"]:checked')?.value;
            answers.q2 = document.querySelector('input[name="q2"]:checked')?.value;
            answers.q3 = document.querySelector('input[name="q3"]:checked')?.value;
            answers.q4 = document.querySelector('input[name="q4"]:checked')?.value;
            answers.q5 = document.querySelector('input[name="q5"]:checked')?.value;

        } 
        // AIML QUESTIONS
        else if (choice === "AIML Engineering") {

            answers.q1 = document.querySelector('input[name="q1"]:checked')?.value;
            answers.q2 = document.querySelector('input[name="q2"]:checked')?.value;
            answers.q3 = document.querySelector('input[name="q3"]:checked')?.value;

        }

        // 🔗 QUESTIONS API
        fetch("http://localhost:3000/questions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                career: choice,
                answers: answers
            })
        })

        .then(res => res.json())
        .then(data => {

            let resultBox = document.getElementById("result");

            resultBox.innerHTML = `
                <h3>Feedback:</h3>
                <p>${data.feedback}</p>
                <p><b>Score:</b> ${data.score}</p>
            `;

        })

        .catch(err => console.log(err));

    });
}


// 🤖 CHATBOT LOGIC
let sendBtn = document.getElementById("sendMsg");

if (sendBtn) {

    sendBtn.addEventListener("click", function() {

        let msgInput = document.getElementById("chatInput");
        let message = msgInput.value;

        let chatBox = document.getElementById("chatBox");

        // user message
        chatBox.innerHTML += `<p><b>You:</b> ${message}</p>`;

        // 🔗 CHAT API
        fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        })

        .then(res => res.json())
        .then(data => {

            // bot reply
            chatBox.innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;

        })

        .catch(err => console.log(err));

        msgInput.value = "";

    });
}