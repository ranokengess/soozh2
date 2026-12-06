const API = "https://jsonplaceholder.typicode.com/todos";
const $ = id => document.getElementById(id);
const loadBtn = $("loadBtn"), retryBtn = $("retryBtn"), backupBtn = $("backupBtn"), filter = $("apiFilter"), list = $("apiList"), status = $("apiStatus"), form = $("apiForm"), postStatus = $("postStatus");
let tasks = [], source = "", loaded = false;
class HttpError extends Error { constructor(code) { super(`HTTP ${code}`); this.code = code; } }
function message(el, text, type) { el.textContent = text; el.className = type; }
function valid(t) { return t && Number.isInteger(t.id) && typeof t.title === "string" && typeof t.completed === "boolean"; }
async function requestJSON(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) throw new HttpError(response.status);
    return await response.json();
}
function errorText(error) {
    if (error instanceof HttpError) return `HTTP қатесі: ${error.code}. Қайта жүктеп көріңіз.`;
    if (error instanceof TypeError) return "Желі қатесі. Интернет байланысын тексеріңіз.";
    return "Деректерді өңдеу қатесі.";
}
function render() {
    list.replaceChildren();
    if (!loaded) return;
    const visible = tasks.filter(t => filter.value === "all" || t.completed === (filter.value === "completed"));
    if (!visible.length) { message(status, "Дерек табылмады", "empty"); return; }
    for (const task of visible) {
        const card = document.createElement("article");
        card.className = "api-task" + (task.completed ? " completed" : "");
        const title = document.createElement("h3"); title.textContent = task.title;
        const id = document.createElement("p"); id.textContent = `ID: ${task.id}`;
        const state = document.createElement("p"); state.textContent = task.completed ? "Мәртебесі: Орындалған" : "Мәртебесі: Орындалмаған";
        card.append(title, id, state); list.append(card);
    }
    message(status, `${visible.length} тапсырма көрсетілді. Дерек көзі: ${source}`, "success");
}
async function loadTasks(url, label) {
    loaded = false; tasks = []; list.replaceChildren();
    message(status, "Жүктелуде...", "loading");
    const controls = [loadBtn, retryBtn, backupBtn, filter];
    controls.forEach(el => el.disabled = true);
    try {
        const data = await requestJSON(url);
        if (!Array.isArray(data) || !data.every(valid)) throw new Error("JSON құрылымы дұрыс емес");
        tasks = data; source = label; loaded = true; filter.value = "all"; render();
    } catch (error) { message(status, errorText(error), "error"); console.warn(error.message); }
    finally { controls.forEach(el => el.disabled = false); }
}
loadBtn.addEventListener("click", () => loadTasks(API + "?_limit=10", "REST API"));
retryBtn.addEventListener("click", () => loadTasks(API + "?_limit=10", "REST API"));
backupBtn.addEventListener("click", () => loadTasks("data/tasks.json", "Жергілікті JSON"));
filter.addEventListener("change", render);
form.addEventListener("submit", async event => {
    event.preventDefault();
    const title = $("apiTitle").value.trim();
    if (!title || title.length > 150) { message(postStatus, "Тапсырма атауын дұрыс енгізіңіз!", "error"); return; }
    const button = form.querySelector("button"); button.disabled = true;
    message(postStatus, "Жіберілуде...", "loading");
    try {
        const newTask = {userId: 1, title, completed: false};
        const result = await requestJSON(API, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(newTask)});
        if (!valid(result)) throw new Error("API жауабы дұрыс емес");
        message(postStatus, `Сұраныс сәтті орындалды! ID: ${result.id}. Тақырып: ${result.title}`, "success"); form.reset();
    } catch (error) { message(postStatus, errorText(error), "error"); console.warn(error.message); }
    finally { button.disabled = false; }
});
