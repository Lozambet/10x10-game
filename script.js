lucide.createIcons()

const tabella = document.getElementById('tabella')
const theme_switch = document.getElementById("theme_switch")
const progress = document.getElementById("progress")
const html = document.documentElement
const bk_btn = document.querySelector('[action="back"]')
const reset_btn = document.querySelector('[action="reset"]')
const hints_btn = document.querySelector('[action="hints"]')

const dims=10

let history=[]
let active = {
    row: null,
    column: null
}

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
    document.getElementById('top-bar').style.width=`${tabella.offsetWidth-30}px`
    return document.querySelectorAll('td')
}

// non worka
function upgrade_active_ui(index){
    const tds = document.querySelectorAll('td')
    tds.forEach((cell)=>cell.classList.remove('active'))
    const cell = document.querySelector( `[index=${index}]`)
    cell.classList.add('active')
}

function use_cell(index){
    const cell = document.querySelector(`[index='${index}']`)
    cell.textContent=`${history.length+1}`
    history.push(index)
    active.row=Number(cell.getAttribute('row'))
    active.column=Number(cell.getAttribute('column'))
    progress.textContent=Number(progress.textContent)+1
} 

const tds = crea_griglia(dims)

use_cell(0)

tds.forEach((cell)=>cell.addEventListener('mouseover', ()=>{
    const row = Number(cell.getAttribute('row'))
    const column = Number(cell.getAttribute('column'))
    if (
        (column === active.column && Math.abs(row-active.row)===3 ||
        row === active.row && Math.abs(column-active.column)===3 ||
        Math.abs(row-active.row)===2 && Math.abs(column-active.column)===2)
        && cell.textContent === ''
    ){
        cell.classList.add('hover')
        cell.addEventListener('click', ()=>{
            if (cell.textContent === ''){
                // upgrade_active_ui('14')
                use_cell(cell.getAttribute('index'))
            }
        })
    }
}))
                
tds.forEach((cell)=>cell.addEventListener('mouseout', ()=>{
        cell.classList.remove('hover')
    }))

bk_btn.addEventListener('click',()=>{
    const cell = document.querySelector(`[index='${history.at(-1)}']`)
    if (history.length>1){
        cell.textContent=''
        history.pop()
        active.column=history.at(-1)%dims
        active.row=Math.floor(history.at(-1)/dims)
        progress.textContent=Number(progress.textContent)-1
    }
})

reset_btn.addEventListener('click',()=>{
    history=[]
    tds.forEach((x)=>x.textContent='')
    active.row=''
    active.column=''
    progress.textContent=0
    use_cell(0)
})

theme_switch.addEventListener('click', ()=> {
    html.setAttribute('theme', html.getAttribute('theme')==='light' ? 'dark':'light')
    theme_switch.setAttribute('src', html.getAttribute('theme')==='light' ? '../static/sun.svg':'../static/moon.svg')
})





// not working
hints_btn.addEventListener('click',()=>{
    let cells=[]
    let indexs=[]
    const offsets=[[-2,+2],[-1,+1]]
    for (const el0 of offsets)
        for (const el1 of el0){
            for (const el2 of el0){
                indexs.push([active.row+el1, active.row+el2])
            }
        }
    console.log(typeof active.row, typeof active.column);
    for (const i of indexs){
        const cella = document.querySelector(`[row=${i[0]}][column=${i[1]}]`)
        if (cella){
            cells.push(cella)
        }
    }
    console.log(cells)
        // cells.push(document.querySelector(`[index="17"]`))
    cells.forEach((cell)=>{
        cell.classList.add('hinted')
        setTimeout(()=>{
            cell.classList.remove('hinted')
        }, 800)
    })
})
