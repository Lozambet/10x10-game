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
            line.appendChild(cell)
            }
        tabella.appendChild(line)
    }
    return document.querySelectorAll('td')
}

// table_dim.addEventListener('input', ()=>{
//     tabella.replaceChildren()
//     const tds = crea_griglia(table_dim.value)
// })

let active = 0
let history=[]

function use_cell(index){
    const cell = document.querySelector(`[index='${index}']`)
    cell.textContent=`${history.length+1}`
    history.push(index)
} 

const tds = crea_griglia(table_dim.value)
tds.forEach((cell)=>cell.addEventListener('mouseover', ()=>{
    if (cell.textContent === ''){
        cell.classList.add('hover')
    }
    }))
tds.forEach((cell)=>cell.addEventListener('mouseout', ()=>{
        cell.classList.remove('hover')
    }))
tds.forEach((cell)=>cell.addEventListener('click', ()=>{
    if (cell.textContent === ''){
        use_cell(cell.getAttribute('index'))
    }
    }))