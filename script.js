const btnSosmed = document.getElementById("btn-sosmed")
const btnAbout = document.getElementById("btn-about")
const btnProject = document.getElementById("btn-project")

const panelSosmed = document.getElementById("panel-sosmed")
const panelAbout = document.getElementById("panel-about")
const panelProject = document.getElementById("panel-project")

const closeSosmed = document.getElementById("close-sosmed")
const closeAbout = document.getElementById("close-about")
const closeProject = document.getElementById("close-project")

function tutupSemua() {
    panelSosmed.classList.remove("aktif")
    panelAbout.classList.remove("aktif")
    panelProject.classList.remove("aktif")
}

function bukaPanel(panel) {
    tutupSemua()
    panel.classList.add("aktif")
}

btnSosmed.addEventListener("click", function(e) {
    e.preventDefault()
    bukaPanel(panelSosmed)
})

btnAbout.addEventListener("click", function(e) {
    e.preventDefault()
    bukaPanel(panelAbout)
})

btnProject.addEventListener("click", function(e) {
    e.preventDefault()
    bukaPanel(panelProject)
})

closeSosmed.addEventListener("click", function() {
    tutupSemua()
})

closeAbout.addEventListener("click", function() {
    tutupSemua()
})

closeProject.addEventListener("click", function() {
    tutupSemua()
})