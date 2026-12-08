const tabella = document.getElementById('tabella')
const table_dim = document.getElementById('table-dim')
function crea_griglia(dimensions){
    for (let j=0; j<dimensions; j++){
        const line = document.createElement('tr')
        for (let i=0; i<dimensions; i++){
            let cell = document.createElement('td')
            cell.setAttribute('column', i)
            cell.setAttribute('row', j)
            cell.setAttribute('index', dimensions*j+i)
            cell.textContent=cell.getAttribute('index')
            line.appendChild(cell)
            }
        tabella.appendChild(line)
    }
}
crea_griglia(table_dim.value)
table_dim.addEventListener('input', ()=>{
    tabella.replaceChildren()
    crea_griglia(table_dim.value)
})