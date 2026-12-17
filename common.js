function getData(key) {
    let data = localStorage.getItem(key);

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function makeId() {
    return Date.now();
}

if (localStorage.getItem("studySubjects") === null) {
    saveData("studySubjects", [
        {id: 1, name: "Mathematics"},
        {id: 2, name: "Physics"},
        {id: 3, name: "Chemistry"},
        {id: 4, name: "Computer Science"}
    ]);
}