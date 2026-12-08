const tabella = document.getElementById('tabella')
function crea_griglia(dimensions){
    const line = document.createElement('tr')
    for (let i=0; i<dimensions; i++){
        let cell = document.createElement('td')
        line.appendChild(cell)
    }
    tabella.appendChild(line)
}
crea_griglia(5)