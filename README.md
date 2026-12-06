# Study Planner — СОӨЖ №2
К. Рано, 2026. Алдыңғы көпбетті жобаға REST API бөлімі қосылды.
## Іске қосу
ZIP архивін ашып, soozh2 бумасын VS Code арқылы ашыңыз. index.html → Open with Live Server. API тапсырмалары бөліміне өтіңіз. Балама: `python -m http.server 8000` және http://localhost:8000.
## API
HTTPS: https://jsonplaceholder.typicode.com/todos. GET ?_limit=10 (200), POST (201). JSON өрістері: userId, id, title, completed. POST тестілік, тұрақты сақталмайды. Резерв: data/tasks.json.
## Қауіпсіздік
textContent, форма мен JSON құрылымын тексеру, HTTP және желілік қателерді бөлек өңдеу. Құпия кілттер жоқ. CORS және HTTPS Network арқылы тексеріледі.
## Жариялау
GitHub-та public soozh2 репозиторийін құрыңыз. Буманың ішіндегі барлық файлдарды жүктеп, Add REST API integration commit жасаңыз. Тест нәтижелерін README-ге қосып, Document test results commit жасаңыз. Settings → Pages → Deploy from a branch → main → /(root) → Save. Берілген сілтемені ашып, навигация мен API жұмысын тексеріңіз.
## Тестілеу
GET, POST, loading, offline, 404, бос жауап, резерв, сүзгі, қауіпсіз мәтін, Console, мобильді нұсқа және жарияланған нұсқа тексеріледі.
## GitHub Pages

Жобаның жариялану мекенжайы:
https://ranokengess.github.io/soozh2/
