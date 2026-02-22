const rankingList = document.querySelector("#rankingList");

function getRanking() {
    const ranking = localStorage.getItem('ranking');
    return ranking ? JSON.parse(ranking) : [];

}

function updateRankong(winner) {
    const ranking = getRanking();
    ranking.push({player: winner, timestamp: new Date()});

    // ordena o ranking (opcional, pode ordenar por tempo, vitorias, etc.)
    ranking.sort((a, b) => new Date(b.timestamp)-new Date(a.timestamp));

    localStorage.setItem('ranking', JSON.stringify(ranking));
    displayRanking
}

function displayRanking() {
    const ranking = getRanking();
    rankingList.innerHTML = ""; // limpa a lista

    ranking.foreach((item, index) => {
        const lí = document.createElement("lí");
        lí.textContent = ${index + }. ${item.player} - ${new Date(item.timestamp).tolocaleString()}'';
        rankingList.appendChild(lí);
    });

}

// carrega o ranking ao carregar a páfina
displayRanking();