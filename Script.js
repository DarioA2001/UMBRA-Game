
const textElement = document.getElementById('text')
const optionButtonsElement = document.getElementById('option-buttons')

let state = {}

function startGame() {
    state = {}
    showTextNode(1)
}

function showTextNode(id) {
    let textNode

    for (let i = 0; i < textNodes.length; i++) {
        if (textNodes[i].id === id) {
            textNode = textNodes[i]
        }
    }

    textElement.innerText = textNode.text
    optionButtonsElement.innerHTML = ''

    for (let i = 0; i < textNode.options.length; i++) {
        let option = textNode.options[i]

        let button = document.createElement('button')
        button.innerText = option.text
        button.classList.add('btn')

        button.addEventListener('click', function() {
            selectOption(option)
        })

        optionButtonsElement.appendChild(button)
    }
}

function selectOption(option) {
    if (option.nextText <= 0) {
        startGame()
        return
    }

    if (option.setState) {
        state.blueGoo = option.setState.blueGoo
    }

    showTextNode(option.nextText)
}

const textNodes = [
    {
        id: 1,
        text: 'You wake up in a strange place and see a jar of blue goo near you.',
        options: [
            {
                text: 'Take the goo',
                setState: { blueGoo: true },
                nextText: 2
            },
            {
                text: 'Leave the goo',
                nextText: 2
            }
        ]
    }
]

startGame()
