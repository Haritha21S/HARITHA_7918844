console.log("Welcome to the Community Portal");

window.onload = function () {
    alert("Page Fully Loaded");
};

/* ===========================
   OBJECTS AND PROTOTYPES
=========================== */

class Event {

    constructor(name, date, category, seats) {

        this.name = name;
        this.date = date;
        this.category = category;
        this.seats = seats;
    }
}

Event.prototype.checkAvailability = function () {

    return this.seats > 0;
};

/* ===========================
   DATA TYPES
=========================== */

const portalName = "Community Portal";

let totalSeats = 100;

totalSeats++;

console.log(`${portalName} Total Seats: ${totalSeats}`);

/* ===========================
   ARRAY OF EVENTS
=========================== */

let events = [

    new Event(
        "Music Festival",
        "2026-06-20",
        "Music",
        5
    ),

    new Event(
        "Baking Workshop",
        "2026-06-25",
        "Workshop",
        10
    ),

    new Event(
        "Dance Night",
        "2026-06-30",
        "Music",
        3
    )

];

/* ===========================
   FUNCTIONS
=========================== */

function addEvent(event) {

    events.push(event);
}

function registerUser(eventName) {

    try {

        let event =
            events.find(
                e => e.name === eventName
            );

        if (!event) {

            throw new Error(
                "Event Not Found"
            );
        }

        if (event.seats <= 0) {

            throw new Error(
                "No Seats Available"
            );
        }

        event.seats--;

        alert(
            `Registered for ${event.name}`
        );

        displayEvents(events);

    }

    catch(error) {

        alert(error.message);
    }
}

function filterEventsByCategory(category) {

    return events.filter(
        event =>
        event.category === category
    );
}

/* ===========================
   CLOSURE
=========================== */

function registrationCounter() {

    let count = 0;

    return function () {

        count++;

        return count;
    };
}

const musicCounter =
    registrationCounter();

console.log(musicCounter());
console.log(musicCounter());

/* ===========================
   OBJECT ENTRIES
=========================== */

Object.entries(events[0])
.forEach(([key,value]) => {

    console.log(key,value);
});

/* ===========================
   ARRAY METHODS
=========================== */

let musicEvents =
    events.filter(
        e => e.category === "Music"
    );

console.log(musicEvents);

let cards =
    events.map(
        e => `Event: ${e.name}`
    );

console.log(cards);

/* ===========================
   DOM DISPLAY
=========================== */

function displayEvents(eventList) {

    const container =
        document.querySelector(
            "#eventContainer"
        );

    container.innerHTML = "";

    eventList.forEach(event => {

        if(
            event.checkAvailability()
        ){

            const card =
                document.createElement(
                    "div"
                );

            card.className = "card";

            card.innerHTML = `

                <h3>${event.name}</h3>

                <p>Date:
                ${event.date}</p>

                <p>Category:
                ${event.category}</p>

                <p>Seats:
                ${event.seats}</p>

                <button
                onclick="registerUser('${event.name}')">
                Register
                </button>

            `;

            container.appendChild(
                card
            );
        }
    });
}

displayEvents(events);

/* ===========================
   EVENT HANDLING
=========================== */

document
.getElementById(
    "categoryFilter"
)
.onchange = function(){

    let category =
        this.value;

    if(category==="All"){

        displayEvents(events);
    }

    else{

        displayEvents(
            filterEventsByCategory(
                category
            )
        );
    }
};

document
.getElementById(
    "searchBox"
)
.addEventListener(
    "keydown",
    function(){

        let text =
            this.value
            .toLowerCase();

        let result =
            events.filter(
                event =>
                event.name
                .toLowerCase()
                .includes(text)
            );

        displayEvents(result);
    }
);

/* ===========================
   FETCH API
=========================== */

fetch(
    "https://jsonplaceholder.typicode.com/posts"
)

.then(response =>
    response.json()
)

.then(data => {

    console.log(
        "Fetched Data",
        data.slice(0,3)
    );
})

.catch(error => {

    console.log(error);
});

/* ===========================
   ASYNC AWAIT
=========================== */

async function loadEvents(){

    try{

        document
        .getElementById(
            "loading"
        ).style.display="block";

        const response =
            await fetch(
            "https://jsonplaceholder.typicode.com/posts"
            );

        await response.json();

        document
        .getElementById(
            "loading"
        ).style.display="none";

    }

    catch(error){

        console.log(error);
    }
}

loadEvents();

/* ===========================
   ES6 FEATURES
=========================== */

const firstEvent =
    events[0];

const {
    name,
    date
} = firstEvent;

console.log(name,date);

const copiedEvents =
    [...events];

function greet(user="Guest"){

    console.log(
        `Welcome ${user}`
    );
}

greet();

/* ===========================
   FORM VALIDATION
=========================== */

document
.getElementById(
    "registerForm"
)
.addEventListener(
    "submit",

    function(event){

        event.preventDefault();

        const name =
            this.elements
            .username.value;

        const email =
            this.elements
            .email.value;

        const error =
            document
            .getElementById(
                "errorMsg"
            );

        if(
            name==="" ||
            email===""
        ){

            error.innerText =
                "All Fields Required";

            return;
        }

        error.innerText = "";

        setTimeout(()=>{

            fetch(
            "https://jsonplaceholder.typicode.com/posts",

            {

                method:"POST",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:JSON.stringify({

                    name,
                    email
                })
            }
            )

            .then(response =>
                response.json()
            )

            .then(data => {

                console.log(data);

                alert(
                    "Registration Submitted Successfully"
                );
            })

            .catch(error => {

                alert(
                    "Submission Failed"
                );

                console.log(error);
            });

        },2000);
    }
);

/* ===========================
   DEBUGGING
=========================== */

console.log(
    "Debugging Started"
);

/* ===========================
   JQUERY
=========================== */

$("#registerBtn").click(function(){

    console.log(
        "jQuery Click Detected"
    );
});

$(".card").fadeIn();