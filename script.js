const tabella = document.getElementById('tabella')
const bk_btn = document.querySelector('[action="back"]')
const reset_btn = document.querySelector('[action="reset"]')

let active = 0
let history=[]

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

function use_cell(index){
    const cell = document.querySelector(`[index='${index}']`)
    cell.textContent=`${history.length+1}`
    history.push(index)
} 

const tds = crea_griglia(8)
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

bk_btn.addEventListener('click',()=>{
    const cell = document.querySelector(`[index='${history.at(-1)}']`)
    cell.textContent=''
    history.pop()
})

reset_btn.addEventListener('click',()=>{
    history=[]
    tds.forEach((x)=>x.textContent='')
})