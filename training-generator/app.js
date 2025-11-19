let exercises = null;
let profiles = null;

Promise.all([
    fetch('./exercises.json').then(r => r.json()),
    fetch('./profiles.json').then(r => r.json())
]).then(([exData, prData]) => {
    exercises = exData.baantraining.stations;
    profiles = prData.profiles;
    renderExercisePages();
});

const exercisePages = document.getElementById('exercisePages');
const printBtn = document.getElementById('printBtn');

function getVariantIdx(profileNumber, category) {
    if (!profiles || !profiles[profileNumber]) return 0;
    const breakdown = profiles[profileNumber].breakdown;
    if (!breakdown) return 0;
    return breakdown[category] ? breakdown[category] - 1 : 0;
}

function renderProfileTable(category) {
    let html = "<div style='display:flex;gap:10px;'>";
    for (let col = 0; col < 3; col++) {
        html += "<table class='profile-table'><tr><th>Profiel</th><th>Variant</th></tr>";
        for (let i = 1 + col * 27; i <= (col + 1) * 27; i++) {
            const variantIdx = getVariantIdx(i, category);
            html += `<tr><td>${profiles[i].name}</td><td>${['Laag','Gemiddeld','Hoog'][variantIdx]}</td></tr>`;
        }
        html += "</table>";
    }
    html += "</div>";
    return html;
}

function renderExercisePages() {
    if (!exercises) {
        exercisePages.innerHTML = '<div style="color:red">Oefeningen niet gevonden.</div>';
        return;
    }
    let html = '';
    exercises.forEach(station => {
        station.oefeningen.forEach(ex => {
            html += `<div class='exercise-page'>`;
            html += `<div class='exercise-header'>`;
            html += `<div class='exercise-title'>${ex.naam}</div>`;
            html += `<div class='exercise-category'>Categorie: ${station.categorie.charAt(0).toUpperCase() + station.categorie.slice(1)}</div>`;
            html += `</div>`;
            html += `<div class='exercise-body-row'>`;
            html += `<img src='${ex.afbeelding}' class='exercise-img' alt='${ex.naam}'>`;
            html += `<table class='variant-table'>`;
            html += `<tr><th>Variant</th><th>Sets</th><th>Herhalingen</th><th>Duur</th><th>Beschrijving</th></tr>`;
            ex.variaties.forEach((variant, idx) => {
                html += `<tr>`;
                html += `<td>${['Laag','Gemiddeld','Hoog'][idx]}</td>`;
                html += `<td>${variant.sets ?? '-'}</td>`;
                html += `<td>${variant.herhalingen ?? '-'}</td>`;
                html += `<td>${variant.duur ?? '-'}</td>`;
                html += `<td>${variant.beschrijving}</td>`;
                html += `</tr>`;
            });
            html += `</table>`;
            html += `</div>`;
            html += `<div class='profile-table-row'>`;
            html += renderProfileTable(station.categorie);
            html += `</div>`;
            html += `</div>`;
        });
    });
    exercisePages.innerHTML = html;
}

printBtn.addEventListener('click', () => {
    window.print();
});
