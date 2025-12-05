const localStorage = window.localStorage
const emptyHeader = 'empty-row'

function getStorage() {
    const currentStorage = localStorage
    updateTable()
}

function updateTable() {
    const tbody = document.getElementById('table-body')
    tbody.innerHTML = ''

    const data = []
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        const value = localStorage.getItem(key)
        data.push({ key, value })
    }

    if (data.length === 0) {
        const emptyRow = document.createElement('tr')
        emptyRow.id = emptyHeader
        const emptyCell = document.createElement('td')
        emptyCell.colSpan = 3
        emptyCell.className = 'empty-message'
        emptyCell.textContent = 'Нет данных для отображения'
        emptyRow.appendChild(emptyCell)
        tbody.appendChild(emptyRow)
        return
    }

    data.forEach(item => {
        const row = document.createElement('tr')

        const keyCell = document.createElement('td')
        keyCell.textContent = item.key
        row.appendChild(keyCell)

        const valueCell = document.createElement('td')
        valueCell.textContent = item.value
        row.appendChild(valueCell)

        const deleteCell = document.createElement('td')
        const deleteSpan = document.createElement('span')
        deleteSpan.textContent = 'X'
        deleteSpan.className = 'delete-btn'
        deleteSpan.onclick = function () {
            deleteItem(item.key)
        }
        deleteCell.appendChild(deleteSpan)
        row.appendChild(deleteCell)

        tbody.appendChild(row)
    })
}

function saveItem(key, value) {
    localStorage.setItem(key, value)
    updateTable()
}

function clearStorage() {
    if (confirm("Вы уверены, что хотите полностью очистить локальное хранилище?")) {
        localStorage.clear()
        updateTable()
    }
}

function deleteItem(key) {
    if (confirm(`Удалить запись "${key}"?`)) {
        localStorage.removeItem(key)
        updateTable()
    }
}

window.onload = function () {
    updateTable()

    document.getElementById('addItem').addEventListener('click', function () {
        const keyInput = document.getElementById('nameInput')
        const valueInput = document.getElementById('valueInput')

        const key = keyInput.value.trim()
        const value = valueInput.value.trim()

        if (key && value) {
            saveItem(key, value)
            keyInput.value = ''
            valueInput.value = ''
            keyInput.focus()
        } else {
            alert('Пожалуйста, заполните оба поля')
        }
    })

    document.getElementById('clearStorage').addEventListener('click', clearStorage)

    document.getElementById('nameInput').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            document.getElementById('addItem').click()
        }
    })

    document.getElementById('valueInput').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            document.getElementById('addItem').click()
        }
    })
}