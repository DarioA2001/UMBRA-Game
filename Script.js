
const textElement = document.getElementById('text')
const optionButtonsElement = document.getElementById('option-buttons')

let state = {}

function startGame() {
    state = {}
    showTextNode(1)
}

function showTextNode(textNodeIndex) {
    let textNode

    for (let i = 0; i < textNodes.length; i++) {
        if (textNodes[i].id === textNodeIndex) {
            textNode = textNodes[i]
        }
    }

    textElement.innerText = textNode.text

    optionButtonsElement.innerHTML = ''

    for (let i = 0; i < textNode.options.length; i++) {
        let option = textNode.options[i]

        let showButton = true

        if (option.requiredState) {
            if (!option.requiredState(state)) {
                showButton = false
            }
        }

        if (showButton) {
            let button = document.createElement('button')

            button.innerText = option.text
            button.classList.add('btn')

            button.option = option
            button.addEventListener('click', handleOptionClick)

            optionButtonsElement.appendChild(button)
        }
    }
}

function handleOptionClick() {
    selectOption(this.option)
}

function selectOption(option) {
    let nextTextNodeId = option.nextText

    if (nextTextNodeId <= 0) {
        startGame()
        return
    }

    if (option.setState) {
        for (let key in option.setState) {
            state[key] = option.setState[key]
        }
    }

    showTextNode(nextTextNodeId)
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
    },
]
startGame()