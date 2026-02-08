
const savedEvents = localStorage.getItem("myEvents");
const loadedEvents = JSON.parse(savedEvents);

let events = loadedEvents || [];

const eventName = document.getElementById("event-name");
const eventDate = document.getElementById("event-date");
const submitBtn = document.getElementById("submit-btn");
const eventsContainer =document.getElementById("app-events");

renderEvent();

function save(){
    localStorage.setItem("myEvents", JSON.stringify(events));
}

document.querySelector("form").addEventListener("submit", (e)=>{
    e.preventDefault();
    submitBtn.disabled = true;
    addEvent();
    setTimeout(() => (submitBtn.disabled = false), 1000);   
});

function addEvent(){
    try {
        if (eventName.value.trim() === "" ) {
            throw new Error("Event name is required.");
        }
        if (eventDate.value === "" || dateDiff(eventDate.value) < 0){
            throw new Error("Event date must be in the future.");
        }
    } catch (error) {
        alert("Error: ",error.message);
        eventName.value = "";
        eventDate.value = "";
        return;
    }

    const cleanTitle = sanitize(eventName.value.trim());
    
    const newEvent = {
        id: Math.random().toString(36).substring(2, 9),
        title: cleanTitle,
        date: eventDate.value
    }
    
    events.push(newEvent);
    
    save();
    renderEvent();

    eventName.value = "";
    eventDate.value = "";
}

function sanitize(str) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };
    const reg = /[&<>"']/g;
    return str.replace(reg, (match) => map[match]);
}

function renderEvent(){
    eventTags = events.map((evt)=>{
        return `
        <div class="event">
            <span class="event__title">${evt.title}</span>
            <span class="event__days">Days left: ${Math.ceil(dateDiff(evt.date))}</span>
            <div class="event__btn">
                <button class="event__btn--delete" data-id="${evt.id}">Delete</button>
            </div>   
        </div>
        `;
    });
    
   eventsContainer.innerHTML = eventTags.join("");
}

function dateDiff(targetDate){
    const end = new Date(targetDate);
    const start = new Date();
    const diff = end.getTime() - start.getTime();
    return diff / (1000*60*60*24); 
}

eventsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("event__btn--delete")) {
        const id = e.target.getAttribute('data-id');
        
        events = events.filter((evtn) => evtn.id !== id);
        save();
        renderEvent();
    }
});